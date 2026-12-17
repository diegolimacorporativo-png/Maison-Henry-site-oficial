MAISON HENRY — VERSÃO FINAL

Publicação Netlify:
1. Envie todo o conteúdo desta pasta para a Netlify ou compacte a pasta inteira.
2. A página inicial é index.html.
3. Perfumes: perfumes.html
4. Velas: velas.html
5. O arquivo _redirects deve permanecer na raiz.

Imagens:
- assets/hero-maison-henry.jpg = hero principal preservado e exibido sem texto HTML sobreposto, sem corte da fotografia.
- assets/familia-maison-henry.jpg = pai + filho, com object-fit: cover e object-position: center top.
- assets/perfume-padrao.jpg = imagem padrão para os perfumes.
- assets/vela-padrao.jpg = imagem padrão das velas.
- assets/hero-velas.jpg = espaço reservado para futura imagem comercial de hero das velas; enquanto não existir, velas.html usa automaticamente vela-padrao.jpg.

Catálogo:
- 35 perfumes nesta versão (33 anteriores + Delina + Azzaro The Wanted).
- Lattafa foi definido como Yara.
- 34 velas.
- Perfumes: 50 ml R$ 100,00 | 100 ml R$ 159,90.
- Velas: R$ 40,00.

Não há checkout, carrinho ou login. A conversão é feita por WhatsApp.


Estrutura de coleções:
- perfumes.html = Maison Henry masculino, unissex e criação autoral.
- maria-helena.html = Collection Maria Helena, somente fragrâncias femininas.
- A capa da Home não recebe legenda HTML sobre a foto; o texto incorporado na fotografia original permanece intacto.


SUPABASE
Projeto configurado: https://tpfnzzlqilnfdjzflcqo.supabase.co
Para ativar a conexão, edite supabase-config.js e cole somente a chave ANON/PUBLISHABLE do projeto. Nunca use service_role/secret no frontend.


ADMINISTRAÇÃO
- Rota protegida: /admin (Netlify entrega admin.html).
- Execute supabase-schema.sql no SQL Editor do projeto Supabase.
- Crie um usuário em Supabase Auth e promova seu UUID para role admin em public.profiles.
- O frontend usa somente a chave publishable/anon; nunca coloque service_role no site.
- Body Splash: EM BREVE LANÇAMENTO, 200 ml, sem preço ou CTA de compra.
- Home Spray: 120 ml R$ 29,90 e 200 ml R$ 39,90.
