# Maison Henry — site oficial

Site estático (HTML, CSS e JS puros), publicado na Netlify. O banco de dados e o login usam o Supabase.

## Como funciona hoje
- **Pedidos:** o cliente monta o carrinho e, no checkout, o pedido é enviado para o WhatsApp da Maison Henry (5511985646821). Frete e pagamento são combinados por lá. O pedido também fica salvo no painel quando o banco aceita.
- **Login:** com Google (botão "Continuar com Google") ou com e-mail e senha, em `/conta`.
- O número de pedidos fica em `checkout.js` (`PEDIDOS_WHATSAPP`). O dos botões do site fica em `script.js` (`WA_NUMBER`).

## Ativar o login com Google (uma vez só)
1. Google Cloud Console → APIs e serviços → Credenciais → Criar ID do cliente OAuth (Aplicativo da Web).
   - Origens JavaScript autorizadas: `https://maison-henry-dior.netlify.app`
   - URI de redirecionamento autorizado: `https://tpfnzzlqilnfdjzflcqo.supabase.co/auth/v1/callback`
2. Supabase → Authentication → Sign In / Providers → Google → ativar e colar o Client ID e o Client Secret.
3. Supabase → Authentication → URL Configuration:
   - Site URL: `https://maison-henry-dior.netlify.app`
   - Redirect URLs: `https://maison-henry-dior.netlify.app/**`
   (Quando tiver domínio próprio, adicione-o nos dois lugares.)

## Publicar
Na Netlify: Site configuration → Build & deploy → Link repository → este repositório, sem comando de build e com a pasta de publicação `/`. A cada push no `main` o site atualiza sozinho.

## Rotas (`_redirects`)
`/conta`, `/carrinho`, `/checkout`, `/produto`, `/admin`, `/admin/midia`. O curinga `/*` precisa ficar sempre por último.
