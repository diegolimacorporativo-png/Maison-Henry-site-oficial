// Maison Henry — configuração do Supabase
// Esta é a chave PUBLICÁVEL (publishable/anon). Ela pode ficar no frontend.
// NUNCA use aqui uma service_role/secret key.
window.MAISON_HENRY_SUPABASE_URL = 'https://pwfabmrsaowyeduqsgpy.supabase.co';
window.MAISON_HENRY_SUPABASE_ANON_KEY = 'sb_publishable_14W8j_cng8OcGDiPGckp2Q_-LOnnofA';

window.maisonSupabase = null;

if (window.supabase && window.MAISON_HENRY_SUPABASE_ANON_KEY) {
  window.maisonSupabase = window.supabase.createClient(
    window.MAISON_HENRY_SUPABASE_URL,
    window.MAISON_HENRY_SUPABASE_ANON_KEY
  );
}

// O banco ainda não é usado para alterar o catálogo.
// A conexão fica pronta para a próxima etapa, quando criarmos
// tabelas de produtos, estoque e pedidos com RLS.
