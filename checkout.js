(() => {
// Checkout Maison Henry — por enquanto o pedido vai para o WhatsApp (sem pagamento no site).
const PEDIDOS_WHATSAPP = '5511985646821';
const $ = s => document.querySelector(s);
const db = window.maisonSupabase;
const msg = t => $('#checkoutMessage').innerHTML = t ? `<div class="checkout-msg">${t}</div>` : '';

function summary() {
  const items = MaisonCart.items();
  $('#checkoutItems').innerHTML = items.length
    ? items.map(i => `<p>${i.quantity}× ${i.name} ${i.volume || ''} — ${MaisonCart.money(i.price * i.quantity)}</p>`).join('')
    : 'Carrinho vazio.';
  $('#checkoutSubtotal').textContent = MaisonCart.money(MaisonCart.subtotal());
}

async function preencherCliente() {
  if (!db) return;
  const { data: { user } } = await db.auth.getUser();
  if (!user) return;
  const meta = user.user_metadata || {};
  const p = await db.from('profiles').select('name,phone').eq('id', user.id).maybeSingle();
  if (!$('#customerName').value) $('#customerName').value = p.data?.name || meta.full_name || meta.name || '';
  if (!$('#customerPhone').value) $('#customerPhone').value = p.data?.phone || meta.phone || '';
  const a = await db.from('addresses').select('*').eq('user_id', user.id).order('updated_at', { ascending: false }).limit(1).maybeSingle();
  if (a.data && !$('#cep').value) {
    [['cep','cep'],['street','street'],['number','number'],['complement','complement'],['neighborhood','neighborhood'],['city','city'],['state','state']]
      .forEach(([id, k]) => { $('#' + id).value = a.data[k] || ''; });
  }
}

$('#cep').onblur = async () => {
  const cep = $('#cep').value.replace(/\D/g, '');
  if (cep.length !== 8) return;
  try {
    const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const d = await r.json();
    if (d.erro) return msg('CEP não encontrado.');
    $('#street').value = d.logradouro || ''; $('#neighborhood').value = d.bairro || '';
    $('#city').value = d.localidade || ''; $('#state').value = d.uf || '';
    msg('Endereço encontrado. Confira e informe o número.');
  } catch (_) { msg('Não foi possível consultar o CEP agora.'); }
};

// Guarda o pedido no painel (se o banco aceitar). Se falhar, o pedido segue pelo WhatsApp mesmo assim.
async function salvarPedido(user, items, endereco) {
  try {
    const r = await db.from('orders').insert({ user_id: user.id, status: 'pending', subtotal: MaisonCart.subtotal(), shipping_cost: 0, total: MaisonCart.subtotal(), payment_status: 'pending' }).select('id').single();
    if (r.error) return null;
    await db.from('order_addresses').insert({ order_id: r.data.id, ...endereco });
    await db.from('order_items').insert(items.map(i => ({ order_id: r.data.id, product_id: i.productId || null, variant_id: i.variantId || null, product_name: i.name, volume: i.volume || '', quantity: i.quantity, unit_price: i.price })));
    return r.data.id;
  } catch (_) { return null; }
}

$('#checkoutForm').onsubmit = async e => {
  e.preventDefault();
  const items = MaisonCart.items();
  if (!items.length) return msg('Adicione um produto ao carrinho antes de continuar.');
  if (!db) return msg('Supabase ainda não configurado.');
  const { data: { user } } = await db.auth.getUser();
  if (!user) return location.href = '/conta?next=checkout';

  const btn = $('#checkoutForm button[type=submit]');
  btn.disabled = true; btn.textContent = 'Abrindo o WhatsApp…';

  const endereco = { cep: $('#cep').value, street: $('#street').value, number: $('#number').value, complement: $('#complement').value, neighborhood: $('#neighborhood').value, city: $('#city').value, state: $('#state').value };
  const id = await salvarPedido(user, items, endereco);

  const linhas = [
    `Olá! Quero fazer um pedido na Maison Henry${id ? ` (nº ${id.slice(0, 8)})` : ''}:`,
    '',
    ...items.map(i => `• ${i.quantity}× ${i.name}${i.volume ? ' — ' + i.volume : ''}: ${MaisonCart.money(i.price * i.quantity)}`),
    '',
    `Subtotal: ${MaisonCart.money(MaisonCart.subtotal())}`,
    '',
    `Nome: ${$('#customerName').value}`,
    `WhatsApp: ${$('#customerPhone').value}`,
    `E-mail: ${user.email || '-'}`,
    `Endereço: ${endereco.street}, ${endereco.number}${endereco.complement ? ' — ' + endereco.complement : ''}, ${endereco.neighborhood}, ${endereco.city}/${endereco.state} — CEP ${endereco.cep}`,
    $('#notes').value ? `Observações: ${$('#notes').value}` : '',
    '',
    'Podemos combinar o frete e o pagamento?'
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '');

  MaisonCart.clear();
  summary();
  msg('Pedido montado! Se o WhatsApp não abrir sozinho, <a id="waLink" href="#">toque aqui</a>.');
  const url = `https://wa.me/${PEDIDOS_WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`;
  $('#waLink').href = url;
  btn.disabled = false; btn.textContent = 'Enviar pedido pelo WhatsApp';
  location.href = url;
};

summary();
preencherCliente();
})();
