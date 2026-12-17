(() => {
const db = window.maisonSupabase;
const $ = selector => document.querySelector(selector);
const show = (id, text, ok = false) => { const el = $(id); if (el) el.innerHTML = text ? `<div class="account-msg ${ok ? 'account-success' : 'account-error'}">${text}</div>` : ''; };

// Para onde voltar depois do login (ex.: checkout)
const params = new URLSearchParams(location.search);
if (params.get('next')) sessionStorage.setItem('maisonNext', params.get('next'));
function goNext() {
  const next = sessionStorage.getItem('maisonNext');
  if (next && /^[a-z0-9\-\/.]+$/i.test(next)) { sessionStorage.removeItem('maisonNext'); location.href = next.startsWith('/') ? next : '/' + next; return true; }
  return false;
}

async function loadAccount() {
  if (!db) return;
  const { data: { user } } = await db.auth.getUser();
  if (!user) return;
  if (goNext()) return;
  const roleCheck = await db.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (roleCheck.data?.role === 'admin' && !location.pathname.endsWith('/admin.html')) {
    location.href = 'admin.html';
    return;
  }
  $('#authBox').hidden = true;
  $('#profileBox').hidden = false;
  $('#accountEmail').textContent = user.email ? 'Conectado como ' + user.email : 'Sessão ativa';
  const profile = await db.from('profiles').select('name,phone').eq('id', user.id).maybeSingle();
  const meta = user.user_metadata || {};
  $('#profileName').value = profile.data?.name || meta.full_name || meta.name || '';
  $('#profilePhone').value = profile.data?.phone || meta.phone || '';
  const address = await db.from('addresses').select('*').eq('user_id', user.id).order('updated_at', { ascending: false }).limit(1).maybeSingle();
  if (address.data) {
    [['addressCep','cep'],['addressStreet','street'],['addressNumber','number'],['addressComplement','complement'],['addressNeighborhood','neighborhood'],['addressCity','city'],['addressState','state']].forEach(([id, key]) => { $('#' + id).value = address.data[key] || ''; });
  }
  const orders = await db.from('orders').select('id,status,total,created_at').eq('user_id', user.id).order('created_at', { ascending: false });
  $('#ordersBox').innerHTML = orders.error ? orders.error.message : orders.data?.length ? orders.data.map(x => `<p>Pedido ${x.id.slice(0, 8)} · ${x.status} · ${MaisonCart.money(x.total)}</p>`).join('') : 'Nenhum pedido encontrado.';
  await MaisonCart.syncUserCart();
}

$('#googleBtn').onclick = async () => {
  if (!db) return show('#googleMsg', 'Supabase ainda não configurado.');
  const r = await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/conta' } });
  if (r.error) show('#googleMsg', r.error.message.includes('not enabled') ? 'O login com Google ainda não foi ativado no Supabase.' : r.error.message);
};
$('#loginForm').onsubmit = async e => { e.preventDefault(); if (!db) return show('#loginMsg', 'Supabase ainda não configurado.'); const r = await db.auth.signInWithPassword({ email: $('#loginEmail').value, password: $('#loginPassword').value }); if (r.error) show('#loginMsg', r.error.message); else { show('#loginMsg', 'Login realizado.', true); await loadAccount(); } };
$('#signupForm').onsubmit = async e => { e.preventDefault(); if (!db) return show('#signupMsg', 'Supabase ainda não configurado.'); const r = await db.auth.signUp({ email: $('#signupEmail').value, password: $('#signupPassword').value, options: { data: { name: $('#signupName').value, phone: $('#signupPhone').value } } }); if (r.error) show('#signupMsg', r.error.message); else show('#signupMsg', 'Cadastro realizado. Verifique seu e-mail se a confirmação estiver habilitada.', true); };
$('#recoverBtn').onclick = async () => { if (!db) return; const r = await db.auth.resetPasswordForEmail($('#loginEmail').value, { redirectTo: location.origin + '/account.html' }); show('#loginMsg', r.error ? r.error.message : 'Se o e-mail existir, enviaremos as instruções.', !r.error); };
$('#logoutBtn').onclick = () => db.auth.signOut().then(() => location.reload());
$('#profileForm').onsubmit = async e => { e.preventDefault(); const { data: { user } } = await db.auth.getUser(); const r = await db.from('profiles').update({ name: $('#profileName').value, phone: $('#profilePhone').value, updated_at: new Date().toISOString() }).eq('id', user.id); show('#profileMsg', r.error ? r.error.message : 'Dados salvos.', !r.error); };
$('#addressForm').onsubmit = async e => { e.preventDefault(); const { data: { user } } = await db.auth.getUser(); const data = { user_id: user.id, cep: $('#addressCep').value, street: $('#addressStreet').value, number: $('#addressNumber').value, complement: $('#addressComplement').value, neighborhood: $('#addressNeighborhood').value, city: $('#addressCity').value, state: $('#addressState').value, updated_at: new Date().toISOString() }; const old = await db.from('addresses').select('id').eq('user_id', user.id).limit(1).maybeSingle(); const r = old.data ? await db.from('addresses').update(data).eq('id', old.data.id) : await db.from('addresses').insert(data); show('#profileMsg', r.error ? r.error.message : 'Endereço salvo.', !r.error); };
db?.auth.onAuthStateChange(() => loadAccount());
loadAccount();
})();
