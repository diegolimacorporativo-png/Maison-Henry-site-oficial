# Maison Henry — site oficial

Site estático (HTML, CSS e JS puros), publicado na **Vercel** em https://maison-henry-oficial.vercel.app.
A cada push no `main`, a Vercel publica sozinha. O banco de dados e o login usam o **Supabase** (projeto "Maison Henry Site", região São Paulo).

## Como funciona
- **Pedidos:** o cliente monta o carrinho e, no checkout, o pedido vai para o WhatsApp (5511985646821). Frete e pagamento são combinados por lá. O pedido também fica salvo no painel `/admin`.
- **Login:** com Google ou com e-mail e senha, em `/conta`.
- **Catálogo no banco:** 36 perfumes (30, 50 e 100 ml), 34 velas, 10 home sprays (120 e 200 ml) e 36 body splash em pré-lançamento. Preços e fotos podem ser editados no `/admin`.
- O número de pedidos fica em `checkout.js` (`PEDIDOS_WHATSAPP`). O dos botões do site fica em `script.js` (`WA_NUMBER`).

## Virar administrador
1. Crie sua conta em `/conta`.
2. No Supabase → SQL Editor, rode:
   `update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'SEU-EMAIL');`
3. Entre em `/admin`.

## Ativar o login com Google (uma vez só)
1. Google Cloud Console → APIs e serviços → Credenciais → Criar ID do cliente OAuth (Aplicativo da Web).
   - Origens JavaScript autorizadas: `https://maison-henry-oficial.vercel.app`
   - URI de redirecionamento autorizado: `https://pwfabmrsaowyeduqsgpy.supabase.co/auth/v1/callback`
2. Supabase → Authentication → Sign In / Providers → Google → ativar e colar o Client ID e o Client Secret.
3. Supabase → Authentication → URL Configuration:
   - Site URL: `https://maison-henry-oficial.vercel.app`
   - Redirect URLs: `https://maison-henry-oficial.vercel.app/**`

## Rotas (`vercel.json`)
URLs sem `.html` (`/perfumes`, `/velas`, `/checkout`, `/privacidade`...), mais `/conta`, `/carrinho`, `/produto` (arquivos com esses nomes), `/admin` e `/admin/midia`. Endereços que não existem mostram o `404.html`.
