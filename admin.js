const db=window.maisonSupabase;
const $=s=>document.querySelector(s);
const loginView=$('#loginView'),dashboardView=$('#dashboardView'),loginMessage=$('#loginMessage'),dashboardMessage=$('#dashboardMessage');
let products=[];let mediaRows=[];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg=(el,t,type='error')=>{if(el)el.innerHTML=`<div class="admin-${type}">${esc(t)}</div>`};
const money=v=>v==null||v===''?'—':Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const badge=s=>`<span class="admin-badge ${s==='active'?'active':s==='coming_soon'?'soon':'inactive'}">${esc(s)}</span>`;

async function getProfile(user){
  const r=await db.from('profiles').select('role,name').eq('id',user.id).maybeSingle();
  if(r.error)throw r.error;
  return r.data;
}
async function load(){
  const [p,o,c,ca,m]=await Promise.all([
    db.from('products').select('*, product_variants(*)').order('created_at',{ascending:false}),
    db.from('orders').select('id,status,total,created_at').order('created_at',{ascending:false}).limit(50),
    db.from('profiles').select('id,name,role,created_at').limit(100),
    db.from('carts').select('id,user_id,status,updated_at').order('updated_at',{ascending:false}).limit(50),
    db.from('product_media').select('*').order('created_at',{ascending:true})
  ]);
  if(p.error)throw p.error;
  mediaRows=m?.error?[]:(m.data||[]);products=(p.data||[]).map(x=>({...x,product_media:mediaRows.filter(y=>y.product_id===x.id)}));
  $('#productCount').textContent=products.length;
  $('#orderCount').textContent=o.error?'—':(o.data||[]).length;
  $('#customerCount').textContent=c.error?'—':(c.data||[]).filter(x=>x.role!=='admin').length;
  $('#productsTable').innerHTML=products.length?products.map((x,i)=>{const v=x.product_variants?.[0];return `<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.category||'')}</td><td>${money(v?.price)}</td><td>${esc(v?.stock??'—')}</td><td>${badge(x.launch_status)}</td><td><button class="btn small" data-edit="${i}">Editar</button></td></tr>`}).join(''):'<tr><td colspan="6">Nenhum produto.</td></tr>';
  $('#ordersList').innerHTML=o.error?esc(o.error.message):(o.data?.length?o.data.map(x=>`<div>${esc(x.status)} · ${money(x.total)}</div>`).join(''):'Nenhum pedido.');
  $('#customersList').innerHTML=c.error?esc(c.error.message):(c.data?.length?c.data.filter(x=>x.role!=='admin').map(x=>`<div>${esc(x.name||'Cliente')}</div>`).join(''):'Nenhum cliente.');
  $('#cartsList').innerHTML=ca.error?esc(ca.error.message):(ca.data?.length?ca.data.map(x=>`<div>${esc(x.status)} · Carrinho</div>`).join(''):'Nenhum carrinho.');
  document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit(products[+b.dataset.edit]));
}
function edit(p){
  const v=p.product_variants?.[0]||{};
  $('#productEditor').classList.remove('admin-hidden');$('#editorTitle').textContent='Editar produto';
  const vals={productId:p.id,productName:p.name,productFragrance:p.collection||'',productCategory:p.category,productVolume:v.volume||'',productPrice:v.price??'',productStock:v.stock??0,productStatus:(p.launch_status||'active').toUpperCase(),productImage:p.image_url,productDescription:p.description,productVariants:p.product_variants?.length?JSON.stringify(p.product_variants.map(x=>({volume:x.volume,price:x.price,stock:x.stock,weight_grams:x.weight_grams,height_cm:x.height_cm,width_cm:x.width_cm,length_cm:x.length_cm})),null,2):''};
  Object.entries(vals).forEach(([id,v])=>{const e=$('#'+id);if(e)e.value=v??''});renderProductMedia(p.product_media||[]);window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
}
function clearEditor(){$('#productForm').reset();$('#productId').value='';$('#productStock').value=0;$('#productStatus').value='ACTIVE';$('#mediaList').innerHTML='';$('#mediaMessage').innerHTML='';$('#productEditor').classList.add('admin-hidden')}
function renderProductMedia(rows){const el=$('#mediaList');if(!el)return;el.innerHTML=rows.length?rows.map(x=>`<div class="admin-media-item">${x.media_type==='video'?`<video src="${esc(x.url)}" controls muted></video>`:`<img src="${esc(x.url)}" alt="">`}<small>${esc(x.kind||'gallery')} · ${esc(x.file_name||'mídia')}</small><button class="btn small" type="button" data-delete-media="${x.id}">Excluir</button></div>`).join(''):'<span class="admin-muted">Nenhuma mídia cadastrada.</span>';el.querySelectorAll('[data-delete-media]').forEach(b=>b.onclick=()=>deleteMedia(b.dataset.deleteMedia))}
async function deleteMedia(id){const r=await db.from('product_media').delete().eq('id',id);if(r.error)return msg($('#mediaMessage'),r.error.message);mediaRows=mediaRows.filter(x=>x.id!==id);const p=products.find(x=>x.id===$('#productId').value);if(p)renderProductMedia(mediaRows.filter(x=>x.product_id===p.id));msg($('#mediaMessage'),'Mídia excluída.','success')}
async function uploadFiles(inputId,productId,kind,messageId){if(kind!=='hero'&&!productId)return msg($('#'+messageId),'Salve o produto antes de enviar a mídia.');const files=[...($('#'+inputId)?.files||[])];if(!files.length)return msg($('#'+messageId),'Escolha pelo menos um arquivo.');if(!db)return msg($('#'+messageId),'Supabase não configurado.');for(const file of files){const safe=file.name.toLowerCase().replace(/[^a-z0-9._-]+/g,'-');const path=`${productId||'site'}/${Date.now()}-${safe}`;const up=await db.storage.from('maison-media').upload(path,file,{upsert:false,contentType:file.type});if(up.error)return msg($('#'+messageId),`Upload interrompido: ${up.error.message}. Crie o bucket maison-media no Supabase.`);const url=db.storage.from('maison-media').getPublicUrl(path).data.publicUrl;const row={product_id:productId||null,kind,media_type:file.type.startsWith('video/')?'video':'image',url,file_name:file.name,mime_type:file.type,active:true};const r=await db.from('product_media').insert(row).select('*').single();if(r.error)return msg($('#'+messageId),r.error.message);mediaRows.push(r.data);if(productId&&kind==='cover'){await db.from('products').update({image_url:url,updated_at:new Date().toISOString()}).eq('id',productId)}}msg($('#'+messageId),'Mídia enviada com sucesso.','success');if(productId)renderProductMedia(mediaRows.filter(x=>x.product_id===productId));else loadHeroMedia()}
async function loadHeroMedia(){const el=$('#heroMediaList');if(!el)return;const rows=mediaRows.filter(x=>x.kind==='hero'&&x.product_id===null);el.innerHTML=rows.length?rows.map(x=>`<div class="admin-media-item">${x.media_type==='video'?`<video src="${esc(x.url)}" controls muted></video>`:`<img src="${esc(x.url)}" alt="">`}<small>${esc(x.file_name||'hero')}</small></div>`).join(''):'Nenhuma mídia carregada.'}
function showLogin(t=''){loginView.classList.remove('admin-hidden');dashboardView.classList.add('admin-hidden');$('#logoutBtn').classList.add('admin-hidden');$('#adminExitLink')?.classList.add('admin-hidden');if(t)msg(loginMessage,t)}
function showDash(){loginView.classList.add('admin-hidden');dashboardView.classList.remove('admin-hidden');$('#logoutBtn').classList.remove('admin-hidden');$('#adminExitLink')?.classList.remove('admin-hidden');$('#adminUser').textContent='Sessão administrativa ativa';loginMessage.innerHTML=''}
async function boot(){
  if(!db)return showLogin('Configuração do Supabase ausente.');
  const {data,error}=await db.auth.getSession();
  if(error)throw error;
  const session=data?.session;
  if(!session)return showLogin();
  const profile=await getProfile(session.user);
  if(!profile||profile.role!=='admin'){await db.auth.signOut();return showLogin('Este usuário não possui permissão administrativa.')}
  showDash();
  try{await load();loadHeroMedia()}catch(e){msg(dashboardMessage,'Login realizado, mas não foi possível carregar os dados agora. Tente Atualizar.')} 
}
async function login(e){
  e.preventDefault();
  if(!db)return msg(loginMessage,'Supabase não configurado.');
  const button=$('#loginForm button[type="submit"]');if(button)button.disabled=true;
  loginMessage.innerHTML='';
  try{
    const r=await db.auth.signInWithPassword({email:$('#email').value.trim(),password:$('#password').value});
    if(r.error)throw r.error;
    await boot();
  }catch(err){showLogin(err.message||'Não foi possível entrar.');}
  finally{if(button)button.disabled=false;}
}
$('#loginForm').addEventListener('submit',login);
$('#logoutBtn').onclick=async()=>{await db.auth.signOut();location.href='admin.html?logout=1'};$('#adminExitLink')?.addEventListener('click',async e=>{e.preventDefault();await db.auth.signOut();location.href='admin.html?logout=1'});$('#uploadMediaBtn')?.addEventListener('click',()=>uploadFiles('mediaFiles',$('#productId').value||null,$('#mediaKind').value,'mediaMessage'));$('#uploadHeroBtn')?.addEventListener('click',()=>uploadFiles('heroFiles',null,'hero','heroMessage'));if(new URLSearchParams(location.search).get('logout')==='1'){db?.auth.signOut().finally(()=>history.replaceState({},'',location.pathname))};
$('#refreshBtn').onclick=()=>load().catch(e=>msg(dashboardMessage,e.message));
$('#newProductBtn').onclick=()=>{$('#productEditor').classList.remove('admin-hidden');window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'})};
$('#cancelEditBtn').onclick=clearEditor;
$('#productForm').onsubmit=async e=>{e.preventDefault();let vars=[];try{vars=$('#productVariants').value?JSON.parse($('#productVariants').value):[{volume:$('#productVolume').value,price:Number($('#productPrice').value||0),stock:Number($('#productStock').value||0)}]}catch(_){return msg(dashboardMessage,'Volumes e preços precisa conter JSON válido.')}const slug=($('#productName').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||`produto-${Date.now()}`);const id=$('#productId').value;const data={name:$('#productName').value.trim(),slug,description:$('#productDescription').value.trim(),collection:$('#productFragrance').value.trim(),category:$('#productCategory').value.trim(),image_url:$('#productImage').value.trim(),active:$('#productStatus').value!=='INACTIVE',launch_status:$('#productStatus').value.toLowerCase(),updated_at:new Date().toISOString()};const r=id?await db.from('products').update(data).eq('id',id).select('id').single():await db.from('products').insert(data).select('id').single();if(r.error)return msg(dashboardMessage,r.error.message);if(id)await db.from('product_variants').delete().eq('product_id',id);const rows=vars.map(v=>({...v,product_id:r.data.id,price:Number(v.price||0),stock:Number(v.stock||0),active:true}));const vr=await db.from('product_variants').insert(rows);if(vr.error)return msg(dashboardMessage,vr.error.message);msg(dashboardMessage,'Produto salvo com sucesso.','success');clearEditor();load()};
boot().catch(e=>showLogin(e.message||'Não foi possível iniciar a área administrativa.'));
