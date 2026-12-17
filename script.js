const WA_NUMBER='5511985646821';
const waMessage=(text)=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const $=(s,r=document)=>r.querySelector(s); const $$=(s,r=document)=>[...r.querySelectorAll(s)];
function setupMobileShortcutRail(){if(document.querySelector('.mobile-shortcuts-rail'))return;const rail=document.createElement('nav');rail.className='mobile-shortcuts-rail';rail.setAttribute('aria-label','Atalhos rápidos');rail.innerHTML='<span class="mobile-shortcut-label">Atalhos</span><a href="perfumes.html">Perfumes</a><a href="maria-helena.html">Maria Helena</a><a href="velas.html">Velas</a>';document.body.appendChild(rail)}
function setupHeader(){setupMobileShortcutRail();const h=$('.header');window.addEventListener('scroll',()=>h?.classList.toggle('scrolled',scrollY>20),{passive:true});const t=$('.menu-toggle'),p=$('.mobile-panel'),back=document.querySelector('.mobile-menu-backdrop');let lockedScroll=0;const setOpen=open=>{if(!p||!t)return;if(open){lockedScroll=window.scrollY;p.classList.add('open');back?.classList.add('open');p.setAttribute('aria-hidden','false');t.setAttribute('aria-expanded','true');document.body.classList.add('mobile-menu-open');document.body.style.top=`-${lockedScroll}px`;document.body.style.position='fixed';document.body.style.width='100%'}else{p.classList.remove('open');back?.classList.remove('open');p.setAttribute('aria-hidden','true');t.setAttribute('aria-expanded','false');document.body.classList.remove('mobile-menu-open');document.body.style.position='';document.body.style.top='';document.body.style.width='';window.scrollTo(0,lockedScroll)}};t?.setAttribute('aria-controls','mobileMenu');t?.setAttribute('aria-expanded','false');t?.addEventListener('click',()=>setOpen(!p?.classList.contains('open')));document.addEventListener('click',e=>{if(e.target.closest('[data-mobile-menu-close]'))setOpen(false);if(e.target.closest('.mobile-panel a:not(.mobile-auth-logout)'))setOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});const logout=p?.querySelector('.mobile-auth-logout');window.maisonSupabase?.auth.getUser().then(({data})=>{if(data?.user){const u=data.user,m=u.user_metadata||{},nome=String(m.full_name||m.name||m.nome||(u.email||'').split('@')[0]||'').trim().split(/\s+/)[0];document.querySelectorAll('a[href="/conta#login"],a[href="/conta#signup"],.nav-account-login,.nav-account-signup').forEach(a=>a.remove());const sec=logout?.closest('.mobile-panel-section');if(sec&&!sec.querySelector('.mobile-welcome')){const w=document.createElement('p');w.className='mobile-welcome';w.textContent='Seja bem-vindo(a)'+(nome?', '+nome.charAt(0).toUpperCase()+nome.slice(1):'')+'!';sec.querySelector('.mobile-panel-label')?.after(w)}}if(data?.user&&logout){logout.hidden=false;logout.textContent='Sair da conta';logout.onclick=async e=>{e.preventDefault();await window.maisonSupabase.auth.signOut();setOpen(false);location.href='/conta'}}});const shortcut=$('.shortcuts-toggle'),wrap=$('.nav-shortcuts');shortcut?.addEventListener('click',e=>{e.preventDefault();wrap?.classList.toggle('open')});document.addEventListener('click',e=>{if(wrap&&!wrap.contains(e.target))wrap.classList.remove('open')});$$('.shortcuts-menu a').forEach(a=>a.addEventListener('click',()=>wrap?.classList.remove('open')))}
function setupReveal(){const els=$$('.reveal'); if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('visible'));return} const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08}); els.forEach(e=>io.observe(e))}
function setupHeroScroll(){const b=$('.hero-scroll-indicator');if(!b)return;b.addEventListener('click',()=>{const next=$('#hero-next-section');next?.scrollIntoView({behavior:'smooth',block:'start'})})}
function setupWhatsApp(){ $$('.js-wa').forEach(a=>a.href=waMessage(a.dataset.message||'Olá! Conheci a Maison Henry pelo site e gostaria de conhecer os produtos.')); const f=$('.wa'); if(f) f.href=waMessage('Olá! Conheci a Maison Henry pelo site e gostaria de conhecer os produtos.'); }
function setupCartButtons(){}
function escapeHtml(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function pyramidMarkup(pyramid){if(!pyramid)return '';const items=[['Saída',pyramid.top||''],['Coração',pyramid.heart||''],['Fundo',pyramid.base||'']];return `<section class="olfactory-pyramid" aria-label="Pirâmide olfativa"><div class="pyramid-heading"><span class="eyebrow">Pirâmide olfativa</span><span class="pyramid-caption">baseada na inspiração</span></div><div class="pyramid-graphic">${items.map((item,i)=>`<div class="pyramid-level pyramid-level-${i+1}"><span class="pyramid-level-name">${item[0]}</span><strong>${escapeHtml(item[1])}</strong></div>`).join('')}</div></section>`}
function openModal(data){const m=$('#detailModal'); if(!m)return; m.querySelector('.modal-visual img').src=data.image||'assets/perfume-padrao.jpg'; m.querySelector('.modal-visual img').alt=data.name; m.querySelector('.modal-eyebrow').textContent=data.eyebrow||''; m.querySelector('h2').textContent=data.name; m.querySelector('.ref').textContent=data.ref||''; const grid=m.querySelector('.detail-grid'); grid.innerHTML=(data.details||[]).map(d=>`<div class="detail"><small>${escapeHtml(d[0])}</small><strong>${escapeHtml(d[1])}</strong></div>`).join(''); const pyramid=m.querySelector('.olfactory-pyramid-block'); if(pyramid){pyramid.innerHTML=pyramidMarkup(data.pyramid);pyramid.hidden=!data.pyramid} m.querySelector('.modal-description').textContent=data.description||''; const prices=m.querySelector('.modal-price'); prices.innerHTML=(data.prices||[]).map(p=>`<div class="price-box"><small>${escapeHtml(p[0])}</small><strong>${escapeHtml(p[1])}</strong></div>`).join(''); const btn=m.querySelector('.modal-wa'); btn.href=waMessage(data.message||`Olá! Tenho interesse em ${data.name} na Maison Henry.`); m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open')}
function closeModal(){const m=$('#detailModal');m?.classList.remove('open');m?.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
function setupModal(){document.addEventListener('click',e=>{if(e.target.matches('[data-close-modal]')||e.target.classList.contains('modal'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});}
const perfumes=[
['One Million','Paco Rabanne','Masculinos','Amadeirado especiado','Mandarina sanguínea, toranja e menta','Canela, notas especiadas e rosa','Âmbar, couro, notas amadeiradas e patchouli indiano','Noite / ocasiões especiais','Alta','Marcante, quente e envolvente, com contraste entre frescor especiado e um fundo adocicado.'],
['Sauvage','Dior','Masculinos','Aromático fresco','Bergamota da Calábria e pimenta','Pimenta de Sichuan, lavanda, pimenta-rosa, vetiver, patchouli, gerânio e elemi','Ambroxan, cedro e ládano','Dia ou noite','Alta','Fresco, limpo e intenso, com presença versátil e assinatura amadeirada.'],
['Sauvage Elixir','Dior','Masculinos','Aromático especiado','Toranja, canela e noz-moscada','Lavanda e especiarias','Alcaçuz, madeiras e âmbar','Noite / clima ameno','Muito alta','Uma leitura mais densa e concentrada do perfil Sauvage, com especiarias e madeiras.'],
['Althaïr','Parfums de Marly','Unissex','Ambarado gourmand','Bergamota, mandarina e elemi','Flor de laranjeira, canela e cardamomo','Baunilha Bourbon, madeira de guaiaco e pralinê','Noite / ocasiões especiais','Alta','Baunilhado elegante e cremoso, equilibrando doçura, especiarias e calor ambarado.'],
['MYSELF','Yves Saint Laurent','Masculinos','Amadeirado floral','Bergamota e acorde verde','Flor de laranjeira','Madeiras e patchouli','Dia / encontros','Média-alta','Luminoso no início e mais amadeirado ao secar, com um lado floral contemporâneo.'],
['MYSELF Absolu','Yves Saint Laurent','Masculinos','Amadeirado floral','Notas cítricas e especiadas','Flor de laranjeira e acorde floral','Madeiras intensas','Noite / assinatura','Alta','Mais encorpado e profundo, mantendo a elegância floral sobre uma base amadeirada.'],
['CK Be','Calvin Klein','Unissex','Aromático floral','Bergamota, zimbro e menta','Jasmim, pêssego e magnólia','Musk, sândalo, baunilha e âmbar','Dia / casual','Média','Limpo, confortável e compartilhável, com frescor suave e fundo almiscarado.'],
['God of Fire','Stephane Humbert Lucas 777','Unissex','Frutal ambarado','Manga, limão e pimenta','Jasmim e osmanthus','Âmbar, cedro e musk','Noite / destaque','Alta','Frutado luminoso e exuberante, com especiarias e um fundo quente e sofisticado.'],
['212 VIP Black','Carolina Herrera','Masculinos','Aromático gourmand','Absinto e anis','Lavanda','Baunilha, musk e madeiras','Noite / festa','Alta','Noturno, sedutor e levemente adocicado, pensado para presença marcante.'],
['Le Male','Jean Paul Gaultier','Masculinos','Aromático fougère','Lavanda e menta','Canela, flor de laranjeira e cominho','Baunilha, tonka, cedro e sândalo','Noite / assinatura','Alta','Clássico fougère que mistura frescor aromático com um fundo cremoso e quente.'],
['Le Male Elixir','Jean Paul Gaultier','Masculinos','Ambarado gourmand','Lavanda e menta','Benjoim e baunilha','Mel, tonka e tabaco','Noite / frio','Muito alta','Denso, doce e envolvente, com mel, baunilha e facetas quentes.'],
['Malbec','O Boticário','Masculinos','Amadeirado frutado','Uva e notas cítricas','Madeiras e especiarias','Âmbar e madeiras','Dia ou noite','Média-alta','Amadeirado sofisticado com faceta frutada e toque quente.'],
['Bleu de Chanel','Chanel','Masculinos','Amadeirado aromático','Limão, grapefruit e hortelã','Gengibre e notas aromáticas','Incenso, cedro, sândalo e patchouli','Dia ou noite','Alta','Elegante e versátil, combinando frescor cítrico, aromáticos e madeiras profundas.'],
['Scandal Pour Homme','Jean Paul Gaultier','Masculinos','Ambarado gourmand','Sálvia e mandarina','Caramelo','Fava tonka e vetiver','Noite','Alta','Doce e ousado, com caramelo evidente e fundo amadeirado.'],
['Armani Code','Giorgio Armani','Masculinos','Ambarado especiado','Limão e bergamota','Azeitona, anis e flor de oliveira','Fava tonka, couro e tabaco','Noite / elegante','Alta','Elegante e sensual, com saída fresca e um fundo quente e sofisticado.'],
['La Vie Est Belle','Lancôme','Femininos','Floral gourmand','Groselha negra (cassis) e pera','Íris, jasmim e flor de laranjeira','Pralinê, baunilha, patchouli e fava tonka','Dia ou noite','Alta','Doce e floral, com assinatura gourmand cremosa e elegante.'],
['212 VIP Rose','Carolina Herrera','Femininos','Floral frutado','Champagne e frutas','Pêssego, flor de pêssego e almíscar','Madeiras e âmbar','Dia / celebrações','Média-alta','Frutado floral luminoso com sensação festiva e feminina.'],
['Royal Amber','Orientica','Unissex','Ambarado oriental','Notas cítricas e especiadas','Floral e âmbar','Baunilha, musk e madeiras','Noite / ocasiões especiais','Alta','Quente, elegante e envolvente, com perfil oriental e ambarado.'],
['Valaya','Parfums de Marly','Femininos','Floral almiscarado','Pêssego, bergamota e mandarina','Flor de laranjeira e flores brancas','Musk, baunilha e madeiras','Dia / elegante','Média-alta','Luminoso e delicado, com frutas claras, flores e musk macio.'],
['Paradoxe','Prada','Femininos','Floral ambarado','Pera, bergamota e mandarina','Neroli, flor de laranjeira e jasmim','Âmbar, baunilha, benjoim e musk','Dia ou noite','Alta','Floral moderno com faceta ambarada e doce, equilibrando brilho e profundidade.'],
['Scandal','Jean Paul Gaultier','Femininos','Floral gourmand','Laranja sanguínea e mandarina','Mel, gardênia e flor de laranjeira','Patchouli, caramelo e alcaçuz','Noite / festa','Alta','Floral gourmand exuberante, com mel e um fundo quente e adocicado.'],
['Egeo Choc','O Boticário','Femininos','Gourmand','Chocolate e frutas','Florais cremosos','Baunilha, musk e madeiras suaves','Noite / casual','Média-alta','Doce e divertido, com sensação cremosa de chocolate e baunilha.'],
['La Belle Elixir','Jean Paul Gaultier','Femininos','Floral gourmand','Frutas vermelhas','Íris e flores brancas','Baunilha e fava tonka','Noite','Alta','Doce e sensual, com frutas e baunilha em uma composição intensa.'],
['1 Million Gold','Rabanne','Unissex','Amadeirado floral','Cardamomo e mandarina','Íris, jasmim e açafrão','Madeiras, sândalo e musk','Noite / ocasiões especiais','Alta','Luxuoso e luminoso, combinando flores, especiarias e madeiras cremosas.'],
['Good Girl','Carolina Herrera','Femininos','Floral oriental','Amêndoa','Jasmim Sambac e tuberosa','Fava-tonka e cacau','Noite / assinatura','Alta','Contraste entre flores brancas, café e um fundo doce e envolvente.'],
['Yara','Lattafa','Femininos','Floral gourmand','Orquídea, heliotrópio e tangerina','Frutas tropicais e notas florais','Baunilha, musk e sândalo','Dia / casual','Média-alta','Cremoso, frutado e confortável, com baunilha e musk no fundo.'],
['J’adore','Dior','Femininos','Floral','Bergamota e pera','Jasmim, ylang-ylang, rosa e lírio','Madeiras e musk','Dia / ocasiões especiais','Média-alta','Floral elegante e luminoso, com bouquet refinado e acabamento macio.'],
['Bad Boy','Carolina Herrera','Masculinos','Amadeirado especiado','Pimenta preta e cítricos','Cedro e notas aromáticas','Fava tonka e cacau','Noite / assinatura','Alta','Marcante, especiado e envolvente, com contraste entre frescor, madeiras e um fundo adocicado.'],
['Criação autoral','Maison Henry','Criação autoral','Assinatura Maison Henry','A definir com a coleção','A definir com a coleção','A definir com a coleção','A definir','A definir','Uma criação autoral Maison Henry apresentada como assinatura própria.'],
['Coco Mademoiselle','Chanel','Femininos','Amadeirado oriental','Laranja','Jasmim e rosa de maio','Patchouli e vetiver','Dia ou noite','Alta','Cítrico-floral elegante sobre uma base de patchouli e madeiras.'],
['Burberry Goddess','Burberry','Femininos','Aromático gourmand','Lavanda','Baunilha e lavanda','Baunilha e notas ambaradas','Dia ou noite','Média-alta','Baunilha cremosa com lavanda, criando um perfil confortável e sofisticado.'],
['Sublime Vanille','Creed','Unissex','Cítrico gourmand','Limão e bergamota','Baunilha e íris','Âmbar e musk','Dia ou noite','Média-alta','Baunilha refinada iluminada por cítricos, com acabamento macio e elegante.'],
['Aventus','Creed','Masculinos','Frutado amadeirado','Bergamota da Calábria, limão siciliano e acorde de folha de groselha-preta','Acorde de abacaxi, pimenta-rosa e acorde de jasmim','Bétula, patchouli e acorde de almíscar','Dia ou noite','Alta','Frutado amadeirado de presença marcante, com contraste entre frescor e profundidade.'],
['Olympea','Rabanne','Femininos','Ambarado floral','Jasmim aquático, tangerina verde e gengibre','Baunilha salgada','Âmbar, sândalo e cashmeran','Noite / assinatura','Alta','Doce, salgado e ambarado, com baunilha cremosa e sensação envolvente.'],
['Delina','Parfums de Marly','Femininos','Floral frutado amadeirado','Bergamota, lichia e ruibarbo','Rosa-damascena e noz-moscada','Cashmeran, musk e vetiver','Dia ou noite','Alta','Floral frutado luminoso, com rosa marcante, acidez delicada e fundo macio.'],
['Azzaro The Wanted','Azzaro','Masculinos','Amadeirado especiado','Limão, gengibre e cardamomo','Junípero e acorde amadeirado','Fava tonka e âmbar','Noite / encontros','Alta','Fresco e especiado no início, evoluindo para um fundo quente e amadeirado.']
].map((p,i)=>({name:p[0],ref:p[1],gender:p[2],family:p[3],top:p[4],heart:p[5],base:p[6],moment:p[7],intensity:p[8],description:p[9],no:i+1,image:'assets/perfume-padrao.jpg'}));
const candleBase=[
['Coffee & Whisky','Amadeiradas / gourmand','Café torrado e faceta licorosa, com calor e profundidade.','Aconchegante, intenso e noturno.',['café torrado','whisky','madeiras'],true],
['Panamá','Amadeiradas','Perfil quente e elegante, com sensação de madeiras e especiarias suaves.','Quente e sofisticado.',['amadeirado','especiado'],false],
['Cereja e Avelã','Gourmand / doces','Cereja e avelã formam um acorde doce e envolvente, apoiado por baunilha e caramelo.','Doce, sensual e aconchegante.',['cereja','avelã','baunilha','caramelo'],true],
['Limão Siciliano','Cítricas','Fresco, cítrico e luminoso, com sensação limpa e energizante.','Leve e revigorante.',['limão siciliano','cítricos'],true],
['Capim Limão','Cítricas / frescas','Verde, cítrico e herbal, com sensação limpa e refrescante.','Fresco e vibrante.',['capim-limão','herbal'],true],
['Flor de Cerejeira','Florais','Floral delicado e harmonioso, com sensação suave e limpa.','Delicado e sereno.',['floral','cerejeira'],true],
['Lavanda','Florais / frescas','Floral aromático, macio e relaxante, ideal para uma atmosfera tranquila.','Sereno e confortável.',['lavanda','floral'],true],
['Coconut','Gourmand / doces','Coco cremoso com facetas de amêndoa, baunilha, açúcar mascavo e especiarias.','Doce, cremoso e acolhedor.',['coco','baunilha','amêndoa'],true],
['Caramelo','Gourmand','Doce e cremoso, com sensação quente de caramelo recém-feito.','Aconchegante e indulgente.',['caramelo','doce'],false],
['Peônia','Florais','Floral elegante, fresco e delicado, com sensação de pétalas macias.','Romântico e luminoso.',['peônia','floral'],false],
['Botanic','Frescas / herbais','Verde e natural, com sensação de folhas e jardim fresco.','Verde e contemporâneo.',['verde','herbal'],false],
['Canela Spicy','Especiadas / gourmand','Maçã, canela e pêssego ganham corpo com cravo e fundo de baunilha.','Quente, intenso e envolvente.',['canela','cravo','baunilha'],true],
['Comfort Musk','Florais / amadeiradas','Cítrico e especiado na saída, com lavanda e fundo de vetiver, sândalo e fava tonka.','Limpo, elegante e aconchegante.',['cítrico','lavanda','sândalo','musk'],true],
['Vanilla Sugar','Gourmand','Framboesa, jasmim e caramelo descansam sobre musk e baunilha.','Doce e cremoso.',['framboesa','caramelo','baunilha'],true],
['Madeiras Negras','Amadeiradas','Café e canela criam uma assinatura quente, seca e envolvente.','Intenso e sofisticado.',['café','canela','madeiras'],true],
['White Jasmin','Florais','Maçã e notas verdes abrem caminho para rosa, frésia, jasmim e lírio-do-vale.','Floral, fresco e acolhedor.',['jasmim','rosa','frésia'],true],
['Comfort Baby','Florais / suaves','Floral macio e amendoado, com pera, maçã, rosa, jasmim e lírio-do-vale.','Suave, limpo e delicado.',['floral','amendoado'],true],
['Blue Ocean','Frescas / marinhas','Pera, maçã, limão e laranja sobre flores suaves e um fundo de musk, cedro e âmbar.','Fresco, limpo e envolvente.',['marinho','cítrico','musk'],true],
['Cascas e Folhas','Cítricas / frescas','Limão, verbena, lavanda e notas verdes evocam natureza, frescor e limpeza.','Herbal, seco e refrescante.',['limão','verbena','lavanda'],true],
['Morango com Chantilly','Gourmand / doces','Morango e maçã encontram violeta e folhas de morango, com chantilly, baunilha e caramelo.','Frutado, cremoso e doce.',['morango','chantilly','baunilha'],true],
['Chá Branco','Frescas / florais','Leve, limpo e elegante, com sensação de chá delicado e frescor confortável.','Minimalista e sereno.',['chá branco','fresco'],false],
['Champagne Toast','Frutais / frescas','Um acorde cítrico e frutado com champagne, tangerina e framboesa, seguido por morango, nectarina e groselha preta e um fundo doce de baunilha.','Festivo, sofisticado e envolvente.',['champagne','tangerina','framboesa','baunilha'],true],
['White Gardênia','Florais','Floral branco cremoso e elegante, com presença envolvente.','Floral e sofisticado.',['gardênia','flores brancas'],false],
['Sakura','Florais','Floral delicado inspirado na flor de cerejeira, suave e contemplativo.','Leve e romântico.',['sakura','floral'],false],
['Raspberry Pepper','Frutais / especiadas','Framboesa vibrante com toque de pimenta, criando contraste entre doce e picante.','Frutado e ousado.',['framboesa','pimenta'],false],
['Pistachio Cream','Gourmand','Cremoso e delicadamente adocicado, inspirado na textura aveludada do pistache.','Cremoso e gourmand.',['pistache','cremoso'],false],
['Gotas do Mar','Frescas / marinhas','Aquático, limpo e leve, evocando ar úmido e brisa à beira-mar.','Fresco e arejado.',['marinho','aquático'],false],
['Flower Incense','Florais / amadeiradas','Floral envolvente com faceta de incenso e sensação quente e contemplativa.','Místico e elegante.',['floral','incenso'],false],
['Caramelate','Gourmand','Caramelo cremoso e quente, com sensação envolvente e confortável.','Doce e indulgente.',['caramelo','gourmand'],false],
['Bamboo','Frescas / herbais','Verde, atraente e fresco, com perfil herbal que combina bem com notas cítricas e folhas.','Verde e sofisticado.',['bambu','herbal'],true],
['Frutas Amarelas','Frutais','Frutado luminoso, suculento e alegre, com sensação tropical.','Vibrante e ensolarado.',['frutas amarelas','frutado'],false],
['Chá de Cidreira','Cítricas / frescas','Herbal cítrico e leve, remetendo à sensação limpa e refrescante da erva-cidreira.','Fresco e tranquilo.',['cidreira','herbal','cítrico'],false],
['La Bomba','Frutais / gourmand','Frutado intenso e doce, criado para uma presença marcante e divertida.','Ousado e envolvente.',['frutado','doce'],false],
['English Pear','Frutais / frescas','Pera, limão e bergamota trazem frescor à abertura; rosa e frésia formam um coração delicado, apoiado por musk, âmbar e patchouli.','Fresco, refinado e atemporal.',['pera','frésia','musk','patchouli'],true]
];
const candles=candleBase.map((c,i)=>({no:i+1,name:c[0],category:c[1],description:c[2],profile:c[3],tags:c[4],verified:c[5],image:'assets/vela-padrao.jpg'}));
function perfumeCard(p){const variants=[['30 ml',69.90],['50 ml',100],['100 ml',159.90]];const productUrl=`produto?name=${encodeURIComponent(p.name)}&category=Perfume&description=${encodeURIComponent(p.description||`Inspiração de ${p.ref}`)}&family=${encodeURIComponent(p.family||'')}&top=${encodeURIComponent(p.top||'')}&heart=${encodeURIComponent(p.heart||'')}&base=${encodeURIComponent(p.base||'')}&image=${encodeURIComponent(p.image)}&variants=${encodeURIComponent(JSON.stringify(variants.map(v=>({volume:v[0],price:v[1]}))))}`;const choices=variants.map(v=>`<button class="btn small" data-add-cart data-name="${escapeHtml(p.name)}" data-volume="${v[0]}" data-price="${v[1]}">Adicionar ${v[0]}</button>`).join(' ');return `<article class="product-card reveal"><a class="product-card-link" href="${productUrl}"><div class="product-image"><img src="${p.image}" alt="Frasco Maison Henry — ${escapeHtml(p.name)}" loading="lazy"></div><div class="product-body"><div class="product-no">Inspiração nº ${String(p.no).padStart(2,'0')}</div><h3>${escapeHtml(p.name)}</h3><div class="product-ref">Inspiração de ${escapeHtml(p.ref)}</div></div></a><div class="product-body"><div class="prices"><div class="price-box"><small>30 ml</small><strong>R$ 69,90</strong></div><div class="price-box"><small>50 ml</small><strong>R$ 100,00</strong></div><div class="price-box"><small>100 ml</small><strong>R$ 159,90</strong></div></div><a class="btn small" href="${productUrl}">Ver fragrância</a><div class="cart-choices">${choices}</div></div></article>`}
function candleCard(c){const productUrl=`produto?name=${encodeURIComponent(c.name)}&category=Vela&description=${encodeURIComponent(c.description)}&image=${encodeURIComponent(c.image)}&variants=${encodeURIComponent(JSON.stringify([{volume:'Vela aromática',price:40}]))}`;return `<article class="product-card candle-card reveal"><a class="product-card-link" href="${productUrl}"><div class="product-image"><img src="${c.image}" alt="Vela Maison Henry — ${escapeHtml(c.name)}" loading="lazy"></div><div class="product-body"><div class="product-no">Aroma nº ${String(c.no).padStart(2,'0')}</div><h3>${escapeHtml(c.name)}</h3><div class="candle-profile">${escapeHtml(c.description)}</div></div></a><div class="product-body"><div class="candle-tags">${c.category.split(' / ').map(x=>`<span class="tag">${escapeHtml(x)}</span>`).join('')}</div><div class="candle-price"><span>Vela aromática</span><strong>R$ 40,00</strong></div><a class="btn small" href="${productUrl}">Conhecer fragrância</a><button class="btn small" data-add-cart data-name="${escapeHtml(c.name)}" data-volume="Vela aromática" data-price="40">Adicionar</button></div></article>`}
function renderPerfumes(){
  const grid=$('#perfumeGrid');
  if(!grid)return;
  const collection=document.body.dataset.collection||'all';
  const urlCategory=new URLSearchParams(location.search).get('categoria');
  let active=collection==='maria-helena'?'Femininos':(urlCategory==='femininos'?'Femininos':'Todos'), q='';
  const matches=(p)=>{
    const collectionOk=collection==='maria-helena'?p.gender==='Femininos':true;
    const filterOk=active==='Todos'||p.gender===active;
    const text=(p.name+' '+p.ref+' '+p.family).toLowerCase();
    return collectionOk&&filterOk&&text.includes(q.toLowerCase());
  };
  function bindCards(){
    $$('[data-perfume]',grid).forEach(b=>b.onclick=()=>{
      const p=perfumes.find(x=>x.no==b.dataset.perfume); if(!p)return;
      openModal({name:p.name,ref:`Inspiração de ${p.ref}`,eyebrow:`Inspiração nº ${String(p.no).padStart(2,'0')} · ${p.gender}`,image:p.image,details:[['Família olfativa',p.family],['Notas de saída',p.top],['Notas de coração',p.heart],['Notas de fundo',p.base],['Melhor momento',p.moment],['Intensidade',p.intensity]],description:p.description,pyramid:{family:p.family,top:p.top,heart:p.heart,base:p.base},prices:[['30 ml','R$ 69,90'],['50 ml','R$ 100,00'],['100 ml','R$ 159,90']],message:`Olá! Tenho interesse na inspiração ${p.name} da Maison Henry. Gostaria de saber mais sobre 30 ml, 50 ml e 100 ml.`});
    });
  }
  function go(){
    const list=perfumes.filter(matches);
    grid.innerHTML=list.length?list.map(perfumeCard).join(''):`<div class="empty">Nenhuma fragrância encontrada.</div>`;
    setupReveal(); bindCards(); setupCartButtons();
  }
  go();
  const filterButtons=$$('.filter[data-filter]');
  const drawer=$('#mobileFilterDrawer');
  const backdrop=$('#mobileFilterBackdrop');
  const toggle=$('#mobileFilterToggle');
  const close=$('#mobileFilterClose');
  const setDrawer=(open)=>{
    drawer?.classList.toggle('open',open);
    backdrop?.classList.toggle('open',open);
    toggle?.setAttribute('aria-expanded',String(open));
    drawer?.setAttribute('aria-hidden',String(!open));
    document.body.classList.toggle('filter-drawer-open',open);
  };
  filterButtons.forEach(b=>b.onclick=()=>{
    if(b.dataset.filter==='Femininos' && collection!=='maria-helena'){
      location.href='maria-helena.html';
      return;
    }
    filterButtons.forEach(x=>x.classList.remove('active'));
    filterButtons.filter(x=>x.dataset.filter===b.dataset.filter).forEach(x=>x.classList.add('active'));
    active=b.dataset.filter;
    go();
    setDrawer(false);
  });
  toggle?.addEventListener('click',()=>setDrawer(true));
  close?.addEventListener('click',()=>setDrawer(false));
  backdrop?.addEventListener('click',()=>setDrawer(false));
  $('#catalogSearch')?.addEventListener('input',e=>{q=e.target.value;go()});
}
function renderCandles(){const grid=$('#candleGrid');if(!grid)return;let active='Todos';let q='';function go(){const list=candles.filter(c=>(active==='Todos'||c.category.toLowerCase().includes(active.toLowerCase()))&&(c.name+' '+c.category+' '+c.description).toLowerCase().includes(q.toLowerCase()));grid.innerHTML=list.length?list.map(candleCard).join(''):`<div class="empty">Nenhum aroma encontrado.</div>`;setupReveal();$$('[data-candle]').forEach(b=>b.onclick=()=>{const c=candles.find(x=>x.no==b.dataset.candle);openModal({name:c.name,ref:`Aroma nº ${String(c.no).padStart(2,'0')}`,eyebrow:c.category,image:c.image,details:[['Perfil',c.profile],['Categorias',c.category],['Características',c.tags.join(', ')]],description:c.description,pyramid:null,prices:[['Vela aromática','R$ 40,00']],message:`Olá! Tenho interesse na vela ${c.name} da Maison Henry. Gostaria de saber mais.`})})}go();$$('.filter[data-candle-filter]').forEach(b=>b.onclick=()=>{$$('.filter[data-candle-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.candleFilter;go()});$('#candleSearch')?.addEventListener('input',e=>{q=e.target.value;go()})}

const homeSprays=[
  ['Manga Verde','Frutado fresco','Manga tropical com frescor luminoso e toque verde.'],
  ['Vanilla Black','Gourmand ambarado','Baunilha cremosa e envolvente com fundo quente.'],
  ['Roma & Vanilla','Ambarado gourmand','Elegância quente de baunilha com faceta sofisticada.'],
  ['Capim Limão','Cítrico herbal','Verde, cítrico e refrescante.'],
  ['Verbena','Cítrico fresco','Leve, limpo e vibrante, com sensação de frescor.'],
  ['Tangerina','Cítrico frutado','Tangerina suculenta e luminosa, alegre e fresca.'],
  ['Lavanda Francesa','Floral aromático','Lavanda macia, limpa e relaxante.'],
  ['Roma da Turquia','Amadeirado oriental','Quente, elegante e envolvente, com facetas orientais.'],
  ['Oceania','Fresco marinho','Fresco, aquático e confortável para ambientes.'],
  ['Roma','Amadeirado aromático','Aroma sofisticado, equilibrado e acolhedor.']
];
const BODY_SPLASH_IMAGE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MDAgOTAwIj4KPGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjVlZmU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZDhjZGJiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+CjxyZWN0IHdpZHRoPSI3MDAiIGhlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2cpIi8+CjxlbGxpcHNlIGN4PSIzNTAiIGN5PSI4MjAiIHJ4PSIxOTAiIHJ5PSIyNCIgZmlsbD0iIzhmODA2ZCIgb3BhY2l0eT0iLjE4Ii8+CjxyZWN0IHg9IjMwMCIgeT0iMTU1IiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjkwIiByeD0iMTIiIGZpbGw9IiMyMDIwMjAiLz4KPHJlY3QgeD0iMzEwIiB5PSIxMjAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI1NSIgcng9IjgiIGZpbGw9IiMxNTE1MTUiLz4KPHJlY3QgeD0iMjQ1IiB5PSIyMjUiIHdpZHRoPSIyMTAiIGhlaWdodD0iNTU1IiByeD0iNDIiIGZpbGw9IiNmOWY2ZjAiIHN0cm9rZT0iI2IzOWE2MiIgc3Ryb2tlLXdpZHRoPSI1Ii8+CjxyZWN0IHg9IjI3MCIgeT0iMzQ1IiB3aWR0aD0iMTYwIiBoZWlnaHQ9IjI1NSIgcng9IjgiIGZpbGw9IiNmYmZhZjciIHN0cm9rZT0iI2MxYTY2YyIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjx0ZXh0IHg9IjM1MCIgeT0iNDA1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iR2VvcmdpYSxzZXJpZiIgZm9udC1zaXplPSIzNCIgZmlsbD0iI2IwOGI0NSI+TUFJU09OPC90ZXh0Pgo8dGV4dCB4PSIzNTAiIHk9IjQ1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9Ikdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNDAiIGZpbGw9IiNiMDhiNDUiPkhFTlJZPC90ZXh0Pgo8bGluZSB4MT0iMzAwIiB5MT0iNDgwIiB4Mj0iNDAwIiB5Mj0iNDgwIiBzdHJva2U9IiNiMDhiNDUiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIzNTAiIHk9IjUyNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjIiIGxldHRlci1zcGFjaW5nPSIzIiBmaWxsPSIjMjkyOTI5Ij5CT0RZIFNQTEFTSDwvdGV4dD4KPHRleHQgeD0iMzUwIiB5PSI1NjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBsZXR0ZXItc3BhY2luZz0iMiIgZmlsbD0iIzc3NyI+MjAwIE1MPC90ZXh0Pgo8L3N2Zz4=";

const HOME_SPRAY_IMAGE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MDAgOTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjRlZWU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZDljZGJiIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFtYmVyIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2I0YjIyIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iI2E1NjgyZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzRkMmQxNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI3MDAiIGhlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2JnKSIvPjxlbGxpcHNlIGN4PSIzNTAiIGN5PSI4MjAiIHJ4PSIxODUiIHJ5PSIyNCIgZmlsbD0iIzZiNTk0NyIgb3BhY2l0eT0iLjIiLz48cmVjdCB4PSIyODUiIHk9IjE1MCIgd2lkdGg9IjEzMCIgaGVpZ2h0PSI4OCIgcng9IjEwIiBmaWxsPSIjMTcxNzE3Ii8+PHJlY3QgeD0iMzA1IiB5PSIxMTUiIHdpZHRoPSI5MCIgaGVpZ2h0PSI0OCIgcng9IjciIGZpbGw9IiMxMTEiLz48cmVjdCB4PSIyNDAiIHk9IjIxNSIgd2lkdGg9IjIyMCIgaGVpZ2h0PSI1NjUiIHJ4PSIzNCIgZmlsbD0idXJsKCNhbWJlcikiIHN0cm9rZT0iI2I2OWE2MyIgc3Ryb2tlLXdpZHRoPSI1Ii8+PHJlY3QgeD0iMjYzIiB5PSIzNjUiIHdpZHRoPSIxNzQiIGhlaWdodD0iMjIwIiByeD0iNSIgZmlsbD0iI2Y3ZjNlYiIgc3Ryb2tlPSIjYjY5YTYzIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSIzNTAiIHk9IjQxNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9Ikdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iMzEiIGZpbGw9IiNhYTg0NDkiPkhFTlJZPC90ZXh0Pjx0ZXh0IHg9IjM1MCIgeT0iNDU3IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iR2VvcmdpYSxzZXJpZiIgZm9udC1zaXplPSIzMCIgZmlsbD0iI2FhODQ0OSI+SE9NRTwvdGV4dD48bGluZSB4MT0iMzAwIiB5MT0iNDgyIiB4Mj0iNDAwIiB5Mj0iNDgyIiBzdHJva2U9IiNiNjlhNjMiIHN0cm9rZS13aWR0aD0iMiIvPjx0ZXh0IHg9IjM1MCIgeT0iNTI1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOSIgbGV0dGVyLXNwYWNpbmc9IjMiIGZpbGw9IiMyODIzMWQiPkhPTUUgU1BSQVk8L3RleHQ+PHRleHQgeD0iMzUwIiB5PSI1NTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXNpemU9IjE1IiBsZXR0ZXItc3BhY2luZz0iMiIgZmlsbD0iIzc3NyI+MTIwIC8gMjAwIE1MPC90ZXh0Pjwvc3ZnPg==";

function simpleProductCard(name, eyebrow, description, no, type){
  const image = type === 'Body Splash' ? BODY_SPLASH_IMAGE : type === 'Home Spray' ? HOME_SPRAY_IMAGE : 'assets/vela-padrao.jpg';
  let prices = '';
  if(type === 'Home Spray'){
    prices = `<div class="prices"><div class="price-box"><small>120 ml</small><strong>R$ 29,90</strong></div><div class="price-box"><small>200 ml</small><strong>R$ 39,90</strong></div></div>`;
  } else if(type === 'Body Splash'){
    prices = `<div class="prices"><div class="price-box"><small>Status</small><strong>EM BREVE LANÇAMENTO</strong></div></div>`;
  } else {
    prices = `<div class="prices"><div class="price-box"><small>Disponibilidade</small><strong>Consulte</strong></div></div>`;
  }
  const productUrl = `produto?name=${encodeURIComponent(name)}&category=${encodeURIComponent(type)}&description=${encodeURIComponent(description)}&image=${encodeURIComponent(image)}`;
  const action = type === 'Body Splash' ? '' : `<a class="btn small js-wa" data-message="Olá! Tenho interesse no ${escapeHtml(type).toLowerCase()} ${escapeHtml(name)} da Maison Henry." href="#">Tenho interesse</a>`;
  const cart = type === 'Home Spray' ? `<div class="cart-choices"><button class="btn small" data-add-cart data-name="${escapeHtml(name)}" data-volume="120 ml" data-price="29.90">Adicionar 120 ml</button><button class="btn small" data-add-cart data-name="${escapeHtml(name)}" data-volume="200 ml" data-price="39.90">Adicionar 200 ml</button></div>` : '';
  return `<article class="product-card reveal"><a class="product-card-link" href="${productUrl}"><div class="product-image"><img src="${image}" alt="${escapeHtml(type)} Maison Henry — ${escapeHtml(name)}" loading="lazy"></div></a><div class="product-body"><div class="product-no">${escapeHtml(eyebrow)} nº ${String(no).padStart(2,'0')}</div><h3>${escapeHtml(name)}</h3><div class="product-ref">${escapeHtml(description)}</div>${prices}${action}${cart}</div></article>`;
}
function renderHomeSprays(){
  const grid=$('#homeSprayGrid'); if(!grid)return;
  grid.innerHTML=homeSprays.map((x,i)=>simpleProductCard(x[0], 'Home Spray', x[2], i+1, 'Home Spray')).join('');
  setupReveal(); setupWhatsApp(); setupCartButtons();
}
function renderBodySplashes(){
  const grid=$('#bodySplashGrid'); if(!grid)return;
  let active='Todos', q='';
  const buttons=$$('[data-body-filter]');
  const drawer=$('#bodySplashFilterDrawer');
  const backdrop=$('#bodySplashFilterBackdrop');
  const toggle=$('#bodySplashFilterToggle');
  const close=$('#bodySplashFilterClose');
  const setDrawer=(open)=>{
    drawer?.classList.toggle('open',open);
    backdrop?.classList.toggle('open',open);
    toggle?.setAttribute('aria-expanded',String(open));
    drawer?.setAttribute('aria-hidden',String(!open));
    document.body.classList.toggle('filter-drawer-open',open);
  };
  function go(){
    const term=q.toLowerCase();
    const list=perfumes.filter(p=>{
      const genderOk=active==='Todos'||p.gender===active;
      const text=(p.name+' '+p.ref+' '+p.family).toLowerCase();
      return genderOk&&text.includes(term);
    });
    grid.innerHTML=list.length?list.map((p,i)=>simpleProductCard(p.name,'Body Splash',`Inspirado na fragrância ${p.name}. ${p.description}`,i+1,'Body Splash')).join(''):`<div class="empty">Nenhuma fragrância encontrada.</div>`;
    setupReveal(); setupWhatsApp(); setupCartButtons();
  }
  buttons.forEach(b=>b.onclick=()=>{
    buttons.forEach(x=>x.classList.remove('active'));
    buttons.filter(x=>x.dataset.bodyFilter===b.dataset.bodyFilter).forEach(x=>x.classList.add('active'));
    active=b.dataset.bodyFilter;
    go();
    setDrawer(false);
  });
  toggle?.addEventListener('click',()=>setDrawer(true));
  close?.addEventListener('click',()=>setDrawer(false));
  backdrop?.addEventListener('click',()=>setDrawer(false));
  $('#bodySplashSearch')?.addEventListener('input',e=>{q=e.target.value;go()});
  go();
}
function renderManagedCard(p,type,i){
  const coming=p.launch_status==='coming_soon';
  const variants=Array.isArray(p.product_variants)&&p.product_variants.length?p.product_variants:(type==='Home Spray'?[{volume:'120 ml',price:29.90},{volume:'200 ml',price:39.90}]:[{volume:'200 ml',price:59.90}]);
  const prices=coming?'<div class="prices"><div class="price-box"><small>Status</small><strong>EM BREVE LANÇAMENTO</strong></div></div>':`<div class="prices">${variants.map(v=>`<div class="price-box"><small>${escapeHtml(v.volume||'')}</small><strong>${Number(v.price||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</strong></div>`).join('')}</div>`;
  const productUrl=`produto?id=${encodeURIComponent(p.id||'')}&name=${encodeURIComponent(p.name)}&category=${encodeURIComponent(type)}&description=${encodeURIComponent(p.description||p.fragrance||'')}&image=${encodeURIComponent(p.image_url||'assets/vela-padrao.jpg')}`;
  const action=coming?'':`<a class="btn small js-wa" data-message="Olá! Tenho interesse no ${escapeHtml(type.toLowerCase())} ${escapeHtml(p.name)} da Maison Henry." href="#">Tenho interesse</a>`;
  const cart=type==='Home Spray'&&!coming?`<div class="cart-choices">${variants.map(v=>`<button class="btn small" data-add-cart data-name="${escapeHtml(p.name)}" data-volume="${escapeHtml(v.volume||'')}" data-price="${Number(v.price||0)}" data-product-id="${escapeHtml(p.id||'')}" data-variant-id="${escapeHtml(v.id||'')}">Adicionar ${escapeHtml(v.volume||'')}</button>`).join('')}</div>`:'';
  return `<article class="product-card reveal"><a class="product-card-link" href="${productUrl}"><div class="product-image"><img src="${escapeHtml(p.image_url||'assets/vela-padrao.jpg')}" alt="${escapeHtml(type)} Maison Henry — ${escapeHtml(p.name)}" loading="lazy"></div></a><div class="product-body"><div class="product-no">${escapeHtml(type)} nº ${String(i+1).padStart(2,'0')}</div><h3>${escapeHtml(p.name)}</h3><div class="product-ref">${escapeHtml(p.description||p.fragrance||'')}</div>${prices}${action}${cart}</div></article>`;
}
async function syncManagedCatalog(){
  if(!window.maisonSupabase)return;
  const {data,error}=await window.maisonSupabase.from('products').select('*, product_variants(*)').in('category',['Home Spray','Body Splash']).order('created_at',{ascending:true});
  if(error||!data?.length)return;
  const active=data.filter(p=>p.active!==false&&p.launch_status!=='inactive');
  const homes=active.filter(p=>p.category==='Home Spray');
  const bodies=active.filter(p=>p.category==='Body Splash');
  const hg=$('#homeSprayGrid'); if(hg&&homes.length){hg.innerHTML=homes.map((p,i)=>renderManagedCard(p,'Home Spray',i)).join('');setupReveal();setupWhatsApp()}
  const bg=$('#bodySplashGrid'); if(bg&&bodies.length){bg.innerHTML=bodies.map((p,i)=>renderManagedCard(p,'Body Splash',i)).join('');setupReveal();setupWhatsApp()}
}
async function hydrateStaticCatalogFromSupabase(){
  const db=window.maisonSupabase;
  if(!db)return;
  const {data,error}=await db.from('products').select('id,name,category,active,launch_status,product_variants(id,volume,price,active)').in('category',['Perfume','Vela']).limit(1000);
  if(error||!data?.length)return;
  const byKey=new Map(data.map(p=>[`${p.category}:${p.name}`,p]));
  $$('.product-card').forEach(card=>{
    const title=card.querySelector('h3')?.textContent?.trim();
    if(!title)return;
    const type=card.classList.contains('candle-card')?'Vela':'Perfume';
    const p=byKey.get(`${type}:${title}`);
    if(!p)return;
    if(p.active===false||p.launch_status==='inactive'){card.hidden=true;return}
    const variants=(p.product_variants||[]).filter(v=>v.active!==false);
    card.querySelectorAll('[data-add-cart]').forEach(button=>{
      const volume=button.dataset.volume||'';
      const variant=variants.find(v=>v.volume===volume)||variants[0];
      if(variant){button.dataset.productId=p.id;button.dataset.variantId=variant.id;button.dataset.price=String(variant.price)}
    });
    card.querySelectorAll('.price-box').forEach(box=>{
      const volume=box.querySelector('small')?.textContent?.trim();
      const variant=variants.find(v=>v.volume===volume);
      if(variant){const strong=box.querySelector('strong');if(strong)strong.textContent=Number(variant.price).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
    });
  });
}
async function syncHeroMedia(){return;const db=window.maisonSupabase;if(!db)return;try{const r=await db.from('product_media').select('*').is('product_id',null).eq('kind','hero').eq('media_type','video').eq('active',true).order('created_at',{ascending:false}).limit(1).maybeSingle();if(r.error||!r.data)return;const old=document.querySelector('#homeHeroMediaAsset');if(!old)return;if(r.data.media_type==='video'){const v=document.createElement('video');v.id='homeHeroMediaAsset';v.className=old.className;v.autoplay=true;v.muted=true;v.loop=true;v.playsInline=true;v.preload='metadata';v.setAttribute('aria-label','Vídeo da campanha Maison Henry');const source=document.createElement('source');source.src=r.data.url;source.type=r.data.mime_type||'video/mp4';v.appendChild(source);old.replaceWith(v)}else{old.src=r.data.url}}catch(_){} }
document.addEventListener('DOMContentLoaded',async()=>{setupHeader();setupHeroScroll();setupReveal();setupWhatsApp();setupModal();await syncHeroMedia();renderPerfumes();renderCandles();renderHomeSprays();renderBodySplashes();await hydrateStaticCatalogFromSupabase();await syncManagedCatalog();const y=$('.year');if(y)y.textContent=new Date().getFullYear()});
