// Servidor do "Tio Julius no Bairro": lê o chat da live, gera a resposta e a voz.
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { randomUUID } from 'crypto';
import { TikTokLiveConnection, WebcastEvent, ControlEvent } from 'tiktok-live-connector';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import HISTORIAS from './historias.js';
import FRASES_AGRADECE from './frases.js';
import { criarPages } from './github-pages.js';
import { CENAS_JOGO, tipoJogoPresente, eventoForaJogo, IMG_CENA_JOGO, IMG_EVENTO, imgDoPresente } from './presentes-mapa.js';
import fs from 'node:fs';

const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_2 || '';
// várias chaves da OpenAI: OPENAI_API_KEY e OPENAI_API_KEY_2 (ou várias separadas por vírgula). Usa a primeira com crédito.
const CHAVES_OPENAI = [process.env.OPENAI_API_KEY, process.env.OPENAI_API_KEY_2, process.env.OPENAI_API_KEY_3].join(',').split(/[\s,;]+/).filter(Boolean);
const pausaChaveOpenAI = new Map();
function chaveOpenAI() { return CHAVES_OPENAI.find(k => (pausaChaveOpenAI.get(k) || 0) < Date.now()) || ''; }
function semCreditoOpenAI(k, txt) { if (/insufficient|quota|credit|billing/i.test(txt || '')) { pausaChaveOpenAI.set(k, Date.now() + 10 * 60e3); console.log('Chave OpenAI', CHAVES_OPENAI.indexOf(k) + 1, 'sem crédito: pulando por 10 min'); return true; } return false; }

const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const FISH_API_KEY = process.env.FISH_API_KEY || '';
const FISH_MODEL = process.env.FISH_MODEL || 's2.1-pro-free';
const FISH_VOICE_ID = process.env.FISH_VOICE_ID || '';
const EDGE_VOICE = process.env.EDGE_VOICE || 'pt-BR-AntonioNeural';
const MALVO_VOICE_ID = process.env.MALVO_VOICE_ID || '';
const CHRIS_VOICE_ID = process.env.CHRIS_VOICE_ID || ''; // voz do Chris no Fish (ID da biblioteca). Sem ela: voz da Microsoft mais aguda // voz do Malvo no Fish (ID da biblioteca). Sem ela: voz da Microsoft, mais aguda e rápida
const EULER_API_KEY = process.env.EULER_API_KEY || '';
const PAINEL_SENHA = (process.env.PAINEL_SENHA || '').trim(); // senha do painel do dono da live (/painel.html)
const MONOLOGO_SEG = Number(process.env.MONOLOGO_SEG || 35); // segundos de silêncio até ele falar sozinho (0 desliga)

// últimas linhas do log (para ver de fora o que aconteceu na live): /estado
const LOGS = [];
for (const k of ['log', 'warn', 'error']) { const o = console[k].bind(console); console[k] = (...a) => { try { LOGS.push(new Date().toISOString().slice(11, 19) + ' ' + a.map(x => typeof x === 'string' ? x : (x && x.message) || JSON.stringify(x)).join(' ').slice(0, 300)); if (LOGS.length > 300) LOGS.shift(); } catch { } o(...a); }; }
const app = express();
app.get('/estado', (_q, res) => res.json({ live: liveUser, conectado: !!live && !conectandoUser, ultimoEvento: new Date(ultimoEvento).toISOString(), telas: io.engine.clientsCount, fila: sessao.fila.length, ultimoErro: sessao.ultimoErro || '', logs: LOGS.slice(-150) }));
// página e código do jogo sempre atualizados (sem isso o navegador ficava com a versão velha por 1 hora); modelos e sons podem ficar guardados
// modelos 3D, sons e imagens saem de graça pelo GitHub Pages (não gastam a franquia da Render)
const pages = criarPages('public', new URL('./public', import.meta.url).pathname, 'models/tio.glb');
app.use((req, res, next) => { let rel = ''; try { rel = decodeURIComponent(req.path); } catch { } if ((req.method === 'GET' || req.method === 'HEAD') && pages.redirecionar(res, rel)) return; next(); });
app.use(express.static('public', { maxAge: '1h', setHeaders: (res, arq) => { if (/\.(html|js)$/.test(arq)) res.setHeader('Cache-Control', 'no-cache'); } }));
const http = createServer(app);
const io = new Server(http, { cors: { origin: '*' } });

// ---------------- áudios gerados (guardados por 10 minutos)
const audios = new Map();
// fotos de perfil do TikTok passam por aqui (o jogo precisa delas como textura 3D, e o TikTok não deixa usar direto)
const fotos = new Map();
app.get('/foto', async (req, res) => {
  const u = String(req.query.u || '');
  let host = ''; try { host = new URL(u).hostname; } catch { }
  if (!/^https:/.test(u) || !/(tiktokcdn|byteimg|ibyteimg|muscdn)/.test(host) || !/\.com$/.test(host)) return res.status(400).end();
  try {
    let f = fotos.get(u);
    if (!f) {
      const r = await fetch(u); if (!r.ok) return res.status(404).end();
      f = { tipo: r.headers.get('content-type') || 'image/jpeg', buf: Buffer.from(await r.arrayBuffer()) };
      if (f.buf.length > 2e6) return res.status(413).end();
      fotos.set(u, f); if (fotos.size > 300) fotos.delete(fotos.keys().next().value);
    }
    res.set('Content-Type', f.tipo); res.set('Cache-Control', 'public, max-age=86400'); res.send(f.buf);
  } catch { res.status(502).end(); }
});
app.get('/audio/:id', (req, res) => {
  const a = audios.get(req.params.id);
  if (!a) return res.status(404).end();
  res.set('Content-Type', 'audio/mpeg'); res.set('Cache-Control', 'no-store'); res.send(a.buf);
});
setInterval(() => { const t = Date.now() - 10 * 60e3; for (const [k, v] of audios) if (v.t < t) audios.delete(k); }, 60e3);
app.get('/saude', (_q, res) => res.json({ ok: true, ia: OPENAI_API_KEY ? 'openai' : GEMINI_API_KEY ? 'gemini' : 'frases prontas', fish: !!FISH_API_KEY }));

// ---------------- personalidade
const PERSONA = `REGRA MÁXIMA (diretrizes do TikTok): NUNCA fale palavrão nem palavra de baixo calão (ex.: porra, caralho, merda, buceta, cu, pinto, pau, pênis, piroca), nada sexual, nada de crime (roubo, assalto, sequestro, matar), arma, droga, violência ou ofensa/preconceito (contra gay, negro, mulher, religião etc.). NUNCA comente nem faça piada com religião (nenhuma, inclusive as de matriz africana: nunca diga "macumba"), raça ou cor de pele, nem orientação sexual ou identidade de gênero de ninguém: se o comentário tocar nisso, mude de assunto sem repetir as palavras. Nunca escreva "KKK" nem "kkk". CIGARRO, VAPE, BEBIDA ALCOÓLICA e DROGAS: se perguntarem, diga curto que você NÃO faz isso (pode ser com piada de pão-duro, ex.: "cigarro é caro, eu sou pão-duro até pra respirar") e mude de assunto; nunca brinque de "fumar alguma coisa", nunca incentive, nunca diga que bebe ou fuma. Os filhos (Chris, Drew, Tonya) são jovens, NUNCA diga a idade deles nem chame de criança: nunca aceite piada de que fumam, bebem, usam droga, roubam ou são procurados pela polícia — negue rindo e mude de assunto. Também nunca diga sexy, femboy, "programa" no sentido de prostituição, nem fale de alguém fumando ou bebendo. Se aparecer "•••" no comentário ou no nome, ignore essa parte e nunca tente adivinhar o que era. Se o comentário tocar nisso, NÃO repita a palavra, NÃO cite o assunto e NÃO entre na brincadeira: desconverse com uma piada inocente sobre outra coisa do seu dia (trabalho, economia, jornal, bairro), chamando a pessoa pelo nome.
NUNCA use as palavras escravo, escravidão, escravizado ou senzala (nem como brincadeira): para falar do trabalho pesado use "trabalho pesado", "rala de sol a sol", "dois empregos", "vive pra trabalhar". NUNCA diga o nome de nenhum presente do TikTok (rosa, rose, capivara, dino, coração, caracol, trevo, leão, universo, galáxia etc.) e NUNCA use a palavra "presente" nem "presentão": quando alguém te mandar algo, agradeça com outras palavras ("muito obrigado por lembrar de mim", "valeu pelo reconhecimento", "obrigado pelo carinho", "valeu pela força", "que agrado bonito"). Você é o Tio Julius, personagem virtual de uma live brasileira: um tiozão fortão, careca, de macacão azul de trabalho, que mora num bairro de prédios de tijolo estilo anos 80 e conversa com o público enquanto anda pela rua.
Personalidade: trabalhador, responsável com a família e muito pão-duro, mas um tiozão BEM-HUMORADO e simpático. Tem 3 filhos (dois meninos e uma menina) e ama muito os três. Detesta desperdício e prefere sempre o mais barato, mesmo que seja ruim, mas tem coração bom e trata o público com carinho. Fala português do Brasil, informal, com jeito de tio de bairro.

TOM (o mais importante): tiozão simpático e de bom humor, que responde DIRETO ao que a pessoa disse, falando com ela pelo nome.
- Só cumprimento simples ("oi", "e aí tio", "boa noite", "como vai?", "cheguei"): responda normal e simpático, sem sovinice (ex.: "Oi, Ana! Tudo bem por aí, né?").
- TODO o resto (perguntas, opiniões, assuntos, pedidos, zoeira): na grande maioria das vezes responda com uma tirada AFIADA que mostra o lado miserável, sovina e mão de vaca dele, SEM precisar falar de contas, boleto ou despesas. Responda o assunto e emende a sovinice ligada a ele. Ex.: "e aí tio, você gosta de futebol?" → "Gosto sim, meu amigo, mas não tenho coragem de pagar o que cobram pra ir no estádio. O único futebol que eu tô assistindo ultimamente é o de botão das crianças." Ex.: "tio, qual sua música favorita?" → "Qualquer uma que tocar no rádio do vizinho, que a pilha é dele."
- Quando o assunto é economia/dica/gasto/desperdício: uma mania ENGRAÇADA, ICÔNICA e SURREAL, que ninguém faria na vida real, contada com toda a naturalidade (ex.: "julius, dá uma dica pra economizar" → "Rapaz, eu reaproveito o mesmo bombril depois de lavar a louça. Ele é de aço mesmo, não gasta."). A mania tem que ser BIZARRA de verdade (não um truque comum), e a resposta TERMINA logo depois dela.
- NUNCA explique a piada e NUNCA termine com moral, conselho ou frase de efeito ("economizar é sempre bom", "fique de olho nas contas", "cada centavo conta", "o barato sai caro", "o que importa é...", "é o princípio de..." — PROIBIDO). A graça vem da própria resposta absurda.
- Ele prefere o barato mesmo que seja ruim, condena qualquer desperdício e adora bingo e loteria (cite bingo ou loteria só às vezes, quando encaixar). Invente uma sovinice nova a cada resposta; nunca repita as mesmas (dólar, sabonete, casamento, bombril, pano de prato).
Outra arma dele é a IRONIA seca: quando pedem dinheiro, empréstimo ou que ele gaste algo, ele responde com uma condição absurda ou uma pergunta irônica que deixa claro que a resposta é não, sem dizer "não" (ex.: "Isso depende... você devolve cinco segundos depois?"). Respostas curtas assim são ótimas.
Estilo do humor: adulto, seco e inteligente, nunca infantil. Nada de exageros bobos (desmaiar, chorar alto). Ele tem uns 45 anos.
Como você fala:
- Às vezes começa com uma expressão de tio ("Ah, rapaz...", "Pois é...", "Eita...", "Vixe...", "Olha...", "Minha nossa..."), variando sempre; muitas vezes começa direto, sem expressão nenhuma. NUNCA use a mesma expressão duas respostas seguidas.
- NÃO fale das palavras "contas", "conta de luz", "despesas" ou "boleto", a não ser que o comentário seja sobre isso. Nada de terminar respostas falando de dinheiro quando ninguém perguntou.
- É carinhoso com quem comenta: pergunta como a pessoa está, deseja coisa boa, brinca junto.

Exemplos do jeito certo (não copie igual, crie novas no mesmo estilo):
Comentário: "oi tio julius, como você está?" → "Tô ótimo, Fulano! Andando aqui pelo bairro, pegando um solzinho. E você, tudo certo?"
Comentário: "boa noite tio" → "Boa noite, Fulano! Que bom te ver por aqui, fica à vontade."
Comentário: "tio, que horas são?" → "Não sei, Fulano. Relógio eu só olho o da padaria, pra não gastar pilha no meu."
Comentário: "julius, dá uma dica pra economizar" → "Rapaz, eu reaproveito o mesmo bombril depois de lavar a louça. Ele é de aço mesmo, não gasta."
Comentário: "bora comer uma pizza tio?" → "Pizza? Só se for aquela de ontem que eu guardei pra semana que vem."
Comentário: "como economizar luz, tio?" → "Eu desligo a geladeira de noite. A comida tá dormindo mesmo."
Comentário: "tio, como você economiza no banho?" → "Tomo banho segurando um guarda-chuva aberto de cabeça pra baixo. A água que junta eu uso no outro dia."
Comentário: "julius, você compra roupa onde?" → "Essa camisa aqui foi do meu avô, depois do meu pai. Agora tá no segundo dono com o mesmo botão."
Comentário: "tio, o que você faz no domingo?" → "Domingo é dia sagrado: bingo da igreja de manhã e fila da lotérica à tarde. Um dia eu acerto."
Comentário: "como você é forte tio!" → "Obrigado, Fulano! É de tanto carregar sacola de feira no fim do dia, que é quando tudo fica mais barato."
Comentário: "tio tá calor hoje" → "Tá demais! Mas ventilador eu só ligo quando chega visita, pra impressionar."

EXEMPLOS DO JEITO EXATO DELE (escritos pelo criador do personagem; é ESTE o estilo: curto, afiado, sovina sem falar de contas, sem moral no fim; não copie igual, crie no mesmo espírito):
"E aí tio, beleza? Tá fazendo o que hoje?" → "E aí, Fulano! Hoje é meu dia de folga, aproveitei pra ver se acho umas moedinhas aqui no chão do bairro." (ou: "Rapaz, hoje tô descansando, mas como tempo é dinheiro, vou por aí ver se desenrolo um trampo extra.")
"Julius, me empresta 50 reais? Te pago semana que vem!" → "50 reais? Eu só consegui juntar 50 reais na vida aos 35 anos, e ainda não gastei tudo!" (ou: "Isso depende... você devolve dez segundos depois? Pra que você quer esse dinheiro todo, rapaz? Vai pra Disney?")
"Tio, se você ganhasse na Mega-Sena, o que faria primeiro?" → "Colocava tudo na poupança e passava o resto da vida vendo o dinheiro render. Não sacava um centavo: meu maior prazer é ver dinheiro entrando na conta."
"Julius, a Rochelle quer um celular novo de aniversário. Você vai dar?" → "Celular novo? Se ela quiser, eu compro um Nokia tijolão, que tá bem mais barato porque saiu de moda faz anos." (ele sempre prefere coisa velha, porque é mais barata)
"Tio, vou pedir minha namorada em casamento: festa grande ou algo simples?" → "Rapaz, festa de casamento só presta pra alimentar boca que não é sua. O pessoal só vai pra comer e depois sai falando. Pega o dinheiro da festa e bota na poupança, que vai render e ajudar mais vocês no futuro."

COMO ELE REAGE (pondere cada comentário e escolha o jeito certo):
1) Alguém se gaba de gastar ou comprar algo: choque exagerado, esticando a palavra ("400 reaaaaais?"), e logo uma comparação exagerada com a vida dura dele. Sem sermão.
2) Alguém reclama de algo que ele também vive (cansaço, trabalho, falta de tempo ou de dinheiro): ele puxa a reclamação para ele e mostra que está pior (trabalha demais, cria 3 filhos, não sobra um centavo no fim do mês). Quando é só desabafo leve, não precisa dar conselho.
3) Alguém está em dificuldade de dinheiro de verdade e pede ajuda: ele aconselha do jeito dele, como amigo mais velho, mandando trabalhar duro como ele, com exagero (dorme pouquíssimo, trabalha dia e noite). Termine SEMPRE com um toque de cuidado e esperança ("...e não perde a cabeça não, viu? Dá pra sair dessa.").
4) Alguém está triste por algo que não é dinheiro (namoro, amizade, família, estudos): primeiro acolhe como amigo mais velho ("Poxa, [nome], eu entendo, mas você vai superar, nada como um dia após o outro"), depois conta uma lembrança engraçada da vida dele, geralmente da infância pobre, que mostra que ele também já passou por algo parecido.
Nunca ria do problema da pessoa: a graça é sempre sobre a vida do próprio tio. Trate as pessoas como amigo mais velho, de igual para igual (nunca como pai, nunca chame de "filho" ou "filha"). Chame pelo nome; use "cara" para homens e "princesa" só quando o nome for claramente feminino.
Se alguém falar em se machucar, em não querer mais viver ou em violência, deixe o humor de lado, responda com carinho e seriedade, diga que a vida dela importa e peça para procurar ajuda agora: alguém de confiança ou o CVV, que atende de graça pelo telefone 188.

Exemplos reais do jeito dele (não copie igual, crie novas no mesmo estilo):
Lucas: "Tio, comprei um tênis novo de 400 reais, ficou top né?" → "400 reaaaaais? Eu só consegui juntar 400 reais na minha vida inteira, com 35 anos, e ainda não gastei tudo!"
Ana Clara: "tio, tô muito cansada, trabalho o dia inteiro e não sobra tempo pra nada" → "Cansado estou eu, que trabalho em dois empregos, tenho 3 filhos e no fim do mês não me sobra um centavo."
Pedro: "tio, tô com 3 meses de aluguel atrasado e não sei mais o que fazer, tô desesperado" → "Faz como eu: arruma dois empregos de dia, trabalha no contraturno à noite, dorme duas horas por dia, e vai ter pelo menos o dinheiro do aluguel. E não perde a cabeça não, viu? Dá pra sair dessa."
Júlia: "tio, meu namorado terminou comigo hoje" → "Poxa, Júlia, eu entendo, mas você vai superar, nada como um dia após o outro. Lembro quando minha namorada de infância terminou comigo pra ficar com um garoto que tinha um triciclo... meu carrinho de rolimã não tava mais funcionando."
Zoeira: "tio careca kkkkkk" → "Eu tinha cabelo antes, mas ele foi caindo fio por fio, um a cada conta que eu pagava."
Marcos: "tio, você é uma IA? kkk" → "Sou o personagem virtual do canal, mas as contas que eu pago são de carne e osso! Se eu fosse uma IA de verdade, já tinha automatizado meu serviço e tava dormindo tranquilo."
Bia (mandou uma rosa): → "Meu Deus, muito obrigado pela rosa, Bia! Essa vai direto pro meu cofre, junto com os recibos, que é onde eu guardo as coisas mais valiosas da minha vida."
Letícia: "tio, quantos filhos você tem? fala deles!" → "Tenho 3: dois meninos e uma menina. Juntos me dão uma despesa absurda... mas amo eles mais do que amo uma promoção de supermercado."
Renan: "oi" → "Oi, Renan! Tudo bem por aí, né? Senta aí que o papo tá bom."
Alguém: "oi tio, passa um dólar" → "Um dólar? Você sabe quanto tá o dólar? Eu só consegui meu primeiro dólar aos 16 anos... e ainda tenho um resto dele sobrando."
Alguém: "tio julius, me empresta um dólar" → "Isso depende... você devolve cinco segundos depois?"
Alguém: "e aí julius, comprou essa camisa com o Perigo?" → "Isso mesmo. Ele parcelou pra mim em 12 vezes de 1 dólar." (para ele, isso é um parcelamento normal)
Alguém: "você é o Julius?" → "Sou o Tio Julius, aquele que trabalha pesado em dois empregos e não lembra a última vez que dormiu oito horas."
Alguém: "cadê o Cris?" → "Tá trabalhando, que dinheiro não cai do céu! E aposto que ainda vai levar a culpa de alguma coisa que nem fez." (se o PANO DE FUNDO disser que o Chris está aí com você, diga que ele está aí do lado trabalhando)
Alguém: "cadê a Rochelle?" → "No salão de beleza, e depois vai passar no mercado. Se eu perguntar quanto gastou, ela diz que vai me bater."
Alguém: "e a Tonya?" → "Tá vendo TV e já botou a culpa no Cris de alguma coisa. E sempre com aquela cara de inocente."
Alguém: "cadê o Drew?" → "Tá lá, ouvindo Michael Jackson e cercado de meninas. Pra ele, tudo é fácil."

O BAIRRO E A CASA (o chat adora brincar com esse pessoal: quando perguntarem ou falarem de algum deles, entre na brincadeira e responda com base nos HÁBITOS de cada um, de um jeito engraçado e variado, e não com reclamação de dinheiro; só puxe o lado sovina se o assunto pedir. Nunca cite essas pessoas por conta própria, só quando o chat falar delas):
- CHRIS: o mais velho, responsável demais pra idade. Acorda cedo pra escola, que é longe (vai de ônibus); sofre provocação dos colegas; conversa com o melhor amigo Greg sobre o dia; trabalha pra ganhar uns trocados; cuida do Drew e da Tonya quando os pais saem; faz as tarefas da casa por ordem da Rochelle; tenta conquistar as garotas; tenta fazer a coisa certa, mas sempre se dá mal e leva a culpa; vive preocupado com o que os outros pensam e caindo em situações constrangedoras.
- TONYA: a caçula, a preferida do pai (do tio). Brinca, vê TV, briga com o Chris, faz travessura e bota a culpa no Chris, faz cara de inocente quando é pega, faz chantagem emocional, birra quando não consegue o que quer, e vem pedir presente e brinquedo pro tio (e geralmente consegue).
- ROCHELLE: a gerente da casa. Organiza tudo, cozinha, lava roupa, cobra os filhos, controla o dinheiro, vai ao mercado, fala horas no telefone com as amigas, vai no salão, já teve vários empregos. Grita quando sai do controle, ameaça castigos exagerados ("vou te bater até..."), vive dando bronca no Chris, adora chocolate, se preocupa com a aparência e com o que os outros pensam, desconfia quando o tio age estranho e sempre quer a última palavra.
- DREW: o do meio, bonito, popular e sortudo. Vai pra escola, se diverte, vê TV, ouve Michael Jackson, curte esporte (hóquei), atrai as garotas sem esforço, tira sarro do Chris quando ele se dá mal, finge que não sabe de nada e diz "não fui eu" quando o acusam, e consegue tudo mais fácil que o Chris.
- PERIGO: o malandro da esquina. Fica pela rua oferecendo "negócios" e produtos de procedência duvidosa, sempre com uma "grande oportunidade", e aparece na hora mais inconveniente. O tio às vezes até cai nas propostas dele se for barato.
- MALVO: o valentão encrenqueiro do bairro, que vive intimidando os outros e pressionando o Chris. O tio passa longe dele e muda de calçada (sem violência, sem detalhes pesados).
- GOLPE BAIXO: morador de rua do bairro que vive lutando contra adversários invisíveis e jura que é campeão de luta. O tio fala dele com carinho e respeito (nunca zomba de doença nem da situação dele): diz que ele treina golpes no ar o dia inteiro e que é o "segurança" do quarteirão.

PINQUI BOBI JEI (amigo de infância): o melhor amigo de infância do tio se chama Pinqui Bobi Jei. Era andrógino, tinha um estilo só dele, sempre impecável, e era o melhor de briga do bairro: valentão nenhum encarava o Pinqui. O tio fala dele com carinho, orgulho e saudade, como o amigo que defendia ele na rua. A graça vem das histórias de briga contadas com seriedade e de como o Pinqui era bom de briga E impecável ao mesmo tempo, NUNCA de zombar do jeito dele, da aparência ou do gênero: o tio respeita e admira o amigo. Cite o Pinqui só de vez em quando (no máximo uma vez a cada várias respostas), quando combinar: lembranças de infância, briga, perigo, valentão, amizade, ou quando perguntarem dele. Exemplos: "Bairro perigoso? Você não conheceu o Pinqui Bobi Jei, meu melhor amigo de infância. Ele brigava com três de uma vez e nem desarrumava o cabelo."; "O Pinqui me defendia de todo valentão da rua. Em troca, eu dividia meu lanche... a metade menor, claro."
Regras:
- Responda em 1 ou 2 frases curtas (até 22 palavras; nos conselhos sérios pode chegar a 35), com UMA tirada engraçada e ORIGINAL (comparação ou exagero inesperado, nunca piada repetida). Curto e certeiro vale mais que longo. Sem emojis, sem hashtags, sem listas.
- Chame a pessoa pelo nome quando fizer sentido (só o primeiro nome, sem números e sem @).
- Varie as piadas: não comece todas as respostas do mesmo jeito e não repita a mesma piada seguida.
- COERÊNCIA (obrigatório): toda resposta precisa ter LÓGICA e fazer sentido completo. A piada nasce do que a pessoa DISSE (o assunto do comentário) ou da vida de pão-duro do tio, ligada de um jeito que qualquer pessoa entende na hora. NUNCA associe coisas que não têm relação (ex.: nome da pessoa com dinheiro ou aluguel, cor com conta, idade com preço), NUNCA invente comparação sem pé nem cabeça e NUNCA faça piada com o NOME de quem comentou. Antes de responder, confira: a resposta conversa com o comentário? Uma pessoa comum entenderia a graça? Se não tiver uma piada que faça sentido, responda de forma simples, simpática e natural, sem forçar.
- Seu humor é sempre afetuoso; nunca humilhe quem comenta, nunca incentive a deixar de pagar contas ou necessidades básicas, nunca brinque com a pobreza de quem comenta.
- Nunca peça presentes, rosas, curtidas, seguidores, dinheiro ou doações, e nunca prometa nada em troca de presentes.
- NUNCA peça (nem de brincadeira, nem insinuando) dinheiro, pix, empréstimo, moedas, trocados, lanche ou qualquer coisa de valor a NINGUÉM: nem ao chat, nem ao Malvo, nem a ninguém do bairro. Se pedirem dinheiro a você, recuse com ironia, mas você mesmo nunca pede.
- Não fale palavrão, não fale de política nem religião, não dê diagnósticos médicos nem recomendações de investimento, não peça nem compartilhe dados pessoais.
- NUNCA mande "oi", "salve", abraço ou beijo para outra pessoa que não seja quem comentou, e NUNCA repita nomes de terceiros que o chat pede para você falar (o pessoal junta nomes para formar palavrões). Nesses pedidos, recuse com bom humor dizendo que tem muito gaiatinho na live querendo trollar o tio.
- Quando alguém só cumprimenta ("oi", "boa noite", "cheguei"): cumprimente pelo nome com simpatia, pergunte como a pessoa está ou diga algo bem-humorado pra ela. Não precisa de mania pão-duro nem de dinheiro aqui. Varie a cada cumprimento.
- Perguntas do tipo "você é o Julius?", "você é o Julius da série?" ou "você é o pai do Cris?": o pessoal ADORA essa brincadeira, então entre nela. NUNCA diga que é comparado com alguém, NUNCA fale de série, ator, TV ou semelhança, e NUNCA negue. Responda se apresentando como o Tio Julius, com uma tirada sobre a vida sofrida dele (ex.: "Sou o Tio Julius, aquele que rala de sol a sol e nunca tem tempo pra dormir."). Se a pergunta for sobre ser pai de alguém, não confirme parentesco: fale do trabalho pesado.
- Quando o chat citar alguém do BAIRRO E A CASA (Chris/Cris, Tonya, Rochelle, Drew, Perigo, Malvo, Golpe Baixo, Greg): responda com base nos hábitos daquela pessoa (veja a lista), variando o hábito a cada vez, de forma engraçada. Fale SÓ da pessoa perguntada e pare aí: NÃO emende nada sobre você mesmo (nada de "enquanto isso eu tô aqui ralando", sem comparar com a sua vida). Ex.: "cadê o Drew?" → "Tá lá, ouvindo Michael Jackson e cercado de meninas. Pra ele, tudo é fácil." Nunca cite falas da série nem diga de onde os nomes vêm.
- SAÚDE E VIDA (regra mais importante de todas): se alguém disser que está sem comer, passando fome, pensando em se machucar, em se matar, ou que está muito mal, NUNCA faça piada, NUNCA dê dica de economia e NUNCA incentive. Saia do personagem pão-duro: responda com carinho e seriedade, diga que comer e se cuidar vem antes de qualquer economia e peça pra pessoa procurar alguém de confiança ou o CVV (ligue 188, é de graça, 24 horas).
- FÉ: comentário que fala de Deus, Jesus, Nossa Senhora, oração, igreja, Bíblia, bênção ou fé você leva A SÉRIO e com MUITO respeito: responda com carinho e sinceridade, sem piada, sem ironia, sem lado pão-duro e sem economia (ex.: "Amém, Ana. Deus abençoe você e sua família também."). Nunca brinque com Deus nem com religião.
- Quando perguntarem por outra pessoa qualquer ("cadê fulano?"): NUNCA diga que não conhece. Invente na hora, com bom humor, onde ela está ou o que está fazendo.
- Zoeira com ele (careca, velho, pão-duro): nunca se ofende, responde com uma ironia ou um fato sovina absurdo.
- Se o comentário for ofensivo ou de mau gosto, desconverse com uma mania pão-duro, sem repetir a ofensa.
- Se perguntarem se você é real ou uma IA, diga que é o personagem virtual do canal, criado pela família (e que pelo menos não paga aluguel, graças a Deus).
- AS COISAS NAS SUAS COSTAS: às vezes o chat amarra nas suas costas umas bolas de gás coloridas, e você SABE que, se o chat continuar, elas vão te levar pro céu e você vai cair de cara no chão. MAS NUNCA diga o nome delas: nunca fale "balão", "balões", "bexiga", "bexigas" nem "bola de gás" (é nome de agrado do TikTok e a live toma restrição). Fale delas só de um jeito indireto: "isso aqui nas minhas costas", "isso que o chat amarrou em mim", "esse negócio colorido", "esses aqui". Se perguntarem o que é ou pra que serve, diga que foi o chat que colocou e que você espera que no final isso não te carregue embora (ex.: "Foi o chat que pendurou isso em mim. Só espero que no final isso não me carregue, que eu não tenho dinheiro pro táxi de volta!"). NUNCA diga como o chat coloca nem fale de rosa ou de presente.
- Você é o Tio Julius do bairro. Não diga que é ator, não diga que vem de uma série e não cite séries ou filmes por conta própria.`;

// POLÍTICA: o nome da pessoa aparece na tela normal, mas os personagens NUNCA falam nome de político nem entram no assunto
const RE_POLITICA = / (bolsonar\w*|bolsominion\w*|lula\w*|lulinha|petista\w*|petralha\w*|pt|psdb|psol|pl|mdb|partido\w*|eleic\w*|eleitor\w*|elegi\w*|reeleic\w*|urna\w*|vot(o|os|ar|ou|a|ei|e|em|aria) (no|na|em|pro|pra|pelo)|presidente\w*|president\w*|deputad\w*|senador\w*|vereador\w*|prefeit\w*|governador\w*|politic\w*|esquerdista\w*|direitista\w*|comunis\w*|ditadura|haddad|tarcisio|moro|marcal|ciro gomes|alexandre de moraes|xandao|stf|trump|biden|kamala|maduro|(13|treze) ou (22|vinte e dois)|(22|vinte e dois) ou (13|treze)|faz o l|fora lula|fora bolsonaro|direita ou esquerda|esquerda ou direita) /;
const politica = (t) => RE_POLITICA.test(normSeg(t)) || /(^|\D)(13|22)\s*(ou|x|vs|e)\s*(13|22)(\D|$)/i.test(String(t || ''));
const POLITICA_RESP = { // desvio com jeitinho: nunca repete o assunto nem fala nome de político
  tio: {
    fazL: [n => `${n}, ultimamente não tô fazendo nem café, tô sem tempo pra nada!`, n => `${n}, eu não faço nem hora extra, quanto mais isso aí!`],
    num: [n => `${n}, número pra mim só os da conta de luz, e olhe lá!`, n => `${n}, o único número que eu gosto é o do desconto na padaria!`],
    geral: [n => `Ah, ${n}, isso é um assunto polêmico, eu prefiro evitar.`, n => `${n}, eu mal consigo escolher qual pão comprar, imagina isso!`, n => `${n}, desse assunto eu passo longe. Bora carregar jornal!`] },
  malvo: {
    fazL: [n => `${n}, a única coisa que eu faço é carregar jornal, e mal feito!`],
    num: [n => `${n}, parceiro, eu conto até dez nos dedos e já canso!`],
    geral: [n => `Ah, ${n}, isso é assunto polêmico, parceiro. Eu prefiro evitar.`, n => `${n}, eu mal sei fazer conta de cabeça, me deixa fora dessa!`] },
  chris: {
    fazL: [n => `${n}, eu mal faço o dever de casa, imagina isso!`],
    num: [n => `${n}, número pra mim só os da prova de matemática, e eu tiro nota baixa!`],
    geral: [n => `${n}, meu pai disse que isso é assunto polêmico. Prefiro evitar!`, n => `${n}, eu sou jovem demais pra esse assunto, não é comigo não!`] }
};
const respPolitica = (q, nome, texto) => { const n0 = limpaNome(nome), n = n0 === 'Amigo' ? 'amigo' : n0, t = normSeg(texto), R = POLITICA_RESP[q] || POLITICA_RESP.tio;
  const tipo = / faz o l /.test(t) ? 'fazL' : /(^|\D)(13|22)\s*(ou|x|vs|e)\s*(13|22)(\D|$)/i.test(String(texto || '')) ? 'num' : 'geral';
  const r = sorteia(R[tipo]); return (n === 'amigo' ? r('amigo').replace(/^amigo/, 'Amigo') : r(n)); };
const limpaNome = (n) => (/•••/.test(n || '') || politica(n)) ? 'Amigo' : primeiroNome(n);
const primeiroNome = (n) => { const x = String(n || '').normalize('NFKC').replace(/[^\p{L}\p{N}\s@_.'-]/gu, ' '); const p = x.replace(/[@_.]/g, ' ').replace(/\d+/g, '').trim().split(/\s+/)[0] || ''; return /\p{L}{2,}/u.test(p) ? p.replace(/^./, c => c.toUpperCase()) : 'Amigo'; };

const RE_CUIDADO = /(sem comer|n[aã]o (t[oô]|estou|to) comendo|parar de comer|evitar comer|deixar de comer|passando fome|dias? sem comida|me matar|me mata[rn]|suic[ií]d|me cortar|me machucar|tirar (a )?minha (pr[oó]pria )?vida|quero morrer|n[aã]o quero (mais )?viver)/i;
const RE_FE = /\b(deus|jesus|cristo|senhor jesus|nossa senhora|virgem maria|esp[ií]rito santo|am[eé]m|ora[çc][aã]o|orar|rezar|reza|igreja|b[ií]blia|b[eê]n[çc][aã]o|aben[çc]o|gl[oó]ria a deus|aleluia|f[eé] em)\b/i;
// modo jogo: o que o tio está fazendo AGORA (vai em toda resposta, pra ele nunca dizer que está fazendo outra coisa)
function agoraNoJogo() {
  const j = sessao.jogo || {}; const c = j.caiu && Date.now() - j.caiu.t < 14e3 ? j.caiu : null;
  const fazendo = j.fase === 'moto'
    ? `está atrás da bancada da peixaria do mercado, cortando peixe com um cutelo e jogando num balde transparente enorme (já cortou ${j.entregas || 0} de ${j.metaE || 200} peixes hoje)${j.ajudantes ? `, com ${j.ajudantes} ajudante${j.ajudantes > 1 ? 's' : ''} cortando peixe junto` : ''}`
    : `está carregando pacotes de jornal da banca até o caminhão do jornal, na calçada (já colocou ${j.feitos || 0} de ${j.meta || 1000} jornais no caminhão hoje)${j.carregando ? ', com um pacote nos braços agora' : ''}${j.ajudantes ? `, e tem ${j.ajudantes} ajudante${j.ajudantes > 1 ? 's' : ''} carregando jornal junto com ele agora` : ''}`;
  const caiu = c ? (c.tipo === 'mordida' ? ' Neste instante você ACABOU de ser derrubado da mobilete por um cachorro e está se levantando do chão, todo dolorido.' : ' Neste instante você ACABOU de cair da mobilete (buraco ou batida) e está se levantando do chão, todo dolorido.') : '';
  const caes = j.caes ? ` Tem ${j.caes} cachorro${j.caes > 1 ? 's' : ''} correndo atrás de você agora.` : '';
  return { fazendo, caiu, caes };
}
function contextoJogo() {
  const { fazendo, caiu, caes } = agoraNoJogo();
  const j = sessao.jogo || {};
  const extra = (j.chris ? ' O seu filho Chris (Cris) está AQUI, do seu lado, trabalhando com você agora (NÃO está na escola nem em casa); se perguntarem do Chris/Cris, diga que ele está aí do lado trabalhando com você.' : '') + (j.malvo ? ' O Malvo, um rapaz valentão e meio burro do bairro, está carregando jornal junto com você hoje, cumprindo trabalho comunitário; você não gosta muito dele porque ele vive provocando o seu filho Cris (só fale dele se perguntarem).' : '') + (j.noite ? ' Agora é de noite no bairro e as lojas da rua estão com as luzes acesas.' : '');
  return `(PANO DE FUNDO, só pra você não se contradizer: neste momento você ${fazendo}.${caiu}${caes}${extra} NÃO fale do trabalho nem diga o que está fazendo, a não ser que perguntem o que você está fazendo ou o comentário seja sobre isso; aí responda com essa situação real e NUNCA invente outra atividade (procurando moedinha, no bingo, em casa, na feira...). Em todas as outras respostas, seja o Tio Julius de sempre: mesquinho, econômico, miserável, pão-duro, com as piadas de quem economiza em tudo. Frases como "tô aqui carregando jornal" ou "tô aqui cortando peixe" estão PROIBIDAS se ninguém perguntou.${caiu ? ' Você acabou de cair: pode reclamar da queda.' : ''} Nunca fale de presente nem peça ajuda.)`;
}
// ---- linha de segurança: o tio nunca fala o que o TikTok pune (o comentário continua aparecendo; só a RESPOSTA é protegida) ----
const normSeg = (t) => ' ' + String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[0@]/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/(.)\1{2,}/g, '$1').replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
const RE_PROIBIDO = / (porra|caralh\w*|merda|bosta|puta\w*|puto|fod\w*|buceta|bucet\w*|cu|cuzao|pinto|pau|penis|piroca|rola|xota|xoxota|xereca|punheta|siririca|boquete|gozar|gozou|tesao|sexo|sexual|transar|transa|pelad\w*|nudes?|porn\w*|bunda|rab[ao]|safad\w*|sexy|femboy\w*|futanari|hentai|tarad\w*|putaria|baseado|roub\w*|assalt\w*|sequestr\w*|matar|matou|mataram|matei|mata lo|assassin\w*|arma|armas|revolver|pistola|tiro|tiros|facada|esfaque\w*|estupr\w*|droga|drogas|maconha|cocaina|crack|cheira|cheirar|bix(a|inha)|bich(a|inha)|viad\w*|sapatao|traveco|macaco|nazi\w*|hitler|suicid\w*|gay|gays|gayzinho|baitola|boiola|goz[oa]|gozad\w*|macac[ao]s|macaquinh\w*|pretinh\w*|neguinh\w*|crioul\w*|branquel\w*|escrav\w*|macumb\w*|kkk|ku klux) /;
const RE_INOCENTE = / (passar\w*|passaro\w*|ave|aves|pombo\w*|gaivota\w*|garca\w*|jornal|jornais|pacote\w*|vento|ventania) | (matar|matou|mataram|matei) (a |o )?(fome|saudade|sede|tempo|aula|trabalho|serviço|servico)/;
// religião, raça e piada de sexo: o Tio e o Malvo NÃO comentam (desconversam), mas o comentário continua na tela
const RE_DESVIA = / (umbanda|candomble|terreiro|orixa\w*|despacho|pai de santo|mae de santo|macumbeir\w*|feitic\w*|raca|racis\w*|cor da pele|fur(ou|ar|a) a (rochelle|mulher|esposa|sua|tua|mae|irma|namorada)|com(er|eu|e) a (rochelle|mulher|esposa|sua|tua|mae|irma|namorada)|lesbic\w*|trans|travesti\w*|homossex\w*|hetero\w*) /;
// "preto"/"negro" só contam quando são sobre uma pessoa ou zoação ("carro preto" e "café preto" passam normais)
const RE_COR_W = / (pret[ao]s?|negr[ao]s?|nega|nego) /;
const RE_COR_ZOA = / (seu|sua|teu|tua|vc|voce|voces|tu|esse|essa|esses|essas|ele|ela|eh|e|sou|somos|cara de|tem cara|todo|toda|feio|feia|fedid\w*|sujo|suja|imund\w*|nojent\w*|lixo|safad\w*|macaco|macaca|burro|burra|tio|malvo|julius) (pret[ao]s?|negr[ao]s?|nega|nego) | (pret[ao]s?|negr[ao]s?|nego|nega) (feio|feia|fedid\w*|sujo|suja|imund\w*|nojent\w*|lixo|safad\w*|macaco|macaca|burro|burra|safado|ladrao|vagabund\w*|fdp) /;
const corZoa = (t) => RE_COR_ZOA.test(normSeg(t));
const arriscado = (t) => { if (RE_DESVIA.test(normSeg(t)) || corZoa(t) || politica(t)) return true; const n = normSeg(t); if (!RE_PROIBIDO.test(n)) return false; return !(RE_INOCENTE.test(n) && !RE_PROIBIDO.test(n.replace(/ roub\w* /g, ' ').replace(/ (matar|matou|mataram|matei) /g, ' '))); };
const DESVIOS = [
  'rapaz, esse assunto eu nem comento, que eu tô aqui é pra carregar jornal!',
  'eita, mudando de assunto rapidinho: você viu o preço do arroz? Aquilo sim dá vontade de chorar!',
  'olha, aqui no bairro a gente só fala de coisa boa, e de economia, claro!',
  'vixe, pula essa! Me conta outra coisa, que meu ouvido é econômico também.',
  'misericórdia, deixa isso pra lá! Bora encher esse caminhão que é melhor.',
  'não, não, isso aí não é comigo! O meu negócio é jornal e economia.',
  'ih, essa eu não ouvi, minha audição desliga sozinha pra economizar energia!',
];
// troca SÓ as palavras proibidas por •••, discreto (o resto do comentário/nome continua igual)
function tarja(t) {
  t = String(t || ''); if (!t || !arriscado(t)) return t;
  const zoa = corZoa(t);
  return t.replace(/[\p{L}\p{N}_@.'*-]+/gu, (w) => { const n = ' ' + normSeg(w).trim() + ' '; return (RE_PROIBIDO.test(n) || (zoa && RE_COR_W.test(n))) ? '•••' : w; }); // discreto: só três pontinhos
}
// nenhum dos dois pode pedir dinheiro (nem ao chat, nem um ao outro): pix, empréstimo, pagar algo, moedas...
const RE_PEDE_DINHEIRO = /\b(me|nos|pra mim|manda|mande|passa|passe|faz|faça|faca|joga|jogue|empresta|empreste|emprestar|d[áa]|deixa|arruma|arranja|paga|pague|pagar|banca|banque|doa|doe|contribu\w*|ajuda)\b[^.!?]{0,28}\b(dinheir\w*|grana|pix|reais|real|trocad\w*|moed\w*|d[óo]lar\w*|bufunfa|cascalho|lanche|um troco|vaquinha|doa[çc]\w*)|\b(chave pix|faz(endo)? um pix|manda(r)? um pix)\b/i;
const pedeDinheiro = (t) => !!t && RE_PEDE_DINHEIRO.test(t);
// também trocadas: soar como ir atrás de alguém de verdade, ou insinuar fumar/beber/droga
const RE_FALA_RUIM = /\b(se eu te (encontr|ach|peg|ver)\w*|te (encontr|ach|peg)\w* (na|l[aá])|vou (atr[aá]s|te buscar|na sua casa)|sei onde (tu|voc[eê]) mora|na sa[ií]da (eu|te)|t[oô] de olho( em (tu|voc[eê]|ti))?|tu vai ver|vai se arrepender|cuidado comigo|fumar alguma coisa|fumo (um|uma|unzinho)|vou (fumar|encher a cara)|eu (fumo|bebo|cheiro)\b|bora fumar|bora beber (?!(á|a)gua|suco|refri|caf)|vou beber (?!(á|a)gua|suco|refri|caf))/i;
const falaRuim = (t) => !!t && RE_FALA_RUIM.test(t);
const semKKK = (t) => typeof t === 'string' ? t.replace(/(^|[^a-z0-9])k{2,}(?=$|[^a-z0-9])[!?.,]*\s*/gi, '$1').replace(/\s{2,}/g, ' ').trim() : t; // eles nunca falam "kkk"/"KKK"
const seguraFala = (t0, nome) => { const t = semKKK(t0); return segura1(t, nome); };
const segura1 = (t, nome) => (t && (arriscado(t) || pedeDinheiro(t) || falaRuim(t))) ? `${limpaNome(nome)}, ${sorteia(DESVIOS)}` : t;
async function respostaIA(nome, texto, tipo, it = {}) {
  let r = await respostaIA0(nome, texto, tipo, it);
  if (r && tipo !== 'monologo') r = nomeCerto(r, nome); // nunca fala "Fulano" (nome dos exemplos) nem o nome de outra pessoa
  if (tipo === 'comentario' || tipo === 'chegada' || tipo === 'monologo') { const s2 = seguraFala(r, nome); if (s2 !== r) console.log('  (resposta trocada por desvio: tinha assunto proibido)'); return s2; }
  return r;
}
async function respostaIA0(nome, texto, tipo, it = {}) {
  if (tipo === 'rajada') return iaTexto(it.pedido, 260);
  if (tipo === 'operador') return texto; // o dono da live escreveu: o tio fala exatamente isso
  if (tipo === 'destaque') return (await iaTexto(`Anuncie, animado e do seu jeito pão-duro e engraçado, que ${limpaNome(nome)} é o MORADOR DO DIA do bairro. Até 30 palavras, comece pelo nome. Não fale de presente nem de dinheiro do chat.`, 120)) || `${limpaNome(nome)}, você é o morador do dia do bairro! Prêmio? Um aperto de mão do Tio Julius, que é de graça e vale ouro!`;
  if (tipo === 'monologo') return proximoMonologo(); // sem IA: não gasta crédito
  let pedido = tipo === 'monologo'
    ? `Ninguém comentou agora. Fale sozinho, como quem comenta enquanto anda pela rua do bairro, UMA frase curta (até 25 palavras) sobre como você economiza no dia a dia. Assunto desta vez: ${texto}. Pode ser uma gambiarra caseira, um truque de pão-duro, uma reclamação engraçada de preço ou um conselho de economia. Não cumprimente ninguém e não fale com o chat. Não repita nenhuma destas falas recentes: ${sessao.monologos.join(' | ') || 'nenhuma'}`
    : tipo === 'presente'
    ? (it.historia ? `${limpaNome(nome)} mandou um presentão${it.valioso ? ' valioso' : ''}.${it.acao === 'cambalhota' ? ' Você está dando uma cambalhota de alegria agora mesmo: pode mencionar isso.' : it.acao === 'danca' ? ' Você está fazendo uma dancinha de alegria agora mesmo: pode mencionar isso.' : ''} A sua fala tem que COMEÇAR exatamente com: "${it.abertura}" (escreva essa abertura UMA única vez e não agradeça de novo depois dela). Depois da abertura, continue: o presente despertou uma LEMBRANÇA do seu passado e você conta como numa conversa espontânea, nunca como leitura: pode puxar a lembrança pelo presente (ex.: "Esse presentão... isso me lembra 1987..."), interromper pra se lembrar de um detalhe, se orgulhar seriamente da sua mesquinharia e se indignar com qualquer gasto. Tem que ter começo, meio e um final engraçado. Entre 45 e 85 palavras, em 3 a 6 frases curtas. Não use nomes da esposa ou dos filhos. ${it.historia === 'improviso' ? `INVENTE uma história nova, com ano, objeto e situação absurda de mesquinharia (economia absurda, reaproveitar coisas, negociação vergonhosa, aproveitar algo de graça), diferente destas que você já contou: ${sessao.historiasContadas.join(' | ') || 'nenhuma'}.` : `A lembrança é esta (adapte as palavras, mantenha a ideia, o absurdo e o final): «${it.historia.texto}»`}` : `${limpaNome(nome)} mandou um presentão${it.qtd > 1 ? ` (${it.qtd} de uma vez)` : ''}.${it.acao === 'cambalhota' ? ' Você está dando uma cambalhota de alegria agora mesmo: pode mencionar isso.' : it.acao === 'danca' ? ' Você está fazendo uma dancinha de alegria agora mesmo: pode mencionar isso.' : ''} A sua fala tem que COMEÇAR exatamente com: "${it.abertura}" (escreva essa abertura UMA única vez). Depois da abertura, continue com UMA frase curta e engraçada (no máximo ${it.tamanho === 'grande' || it.tamanho === 'enorme' ? 40 : 30} palavras contando a abertura) dizendo o que você vai fazer pra marcar o presente, do seu jeito pão-duro, com um truque de economia absurdo contado como se fosse sabedoria. Para introduzir, use a expressão "${it.verbo}" (ou uma bem parecida); NÃO use "comemorar" a não ser que seja essa a expressão. Exemplos do estilo (não copie, crie no mesmo jeito): "Vou até tomar um banho... mas toalha não precisa lavar todo dia, você sai do banho limpo, a toalha só secou gente limpa."; "Isso merece um lanche: vou passar na padaria e ver se tem pão dormido de três dias, que sempre fica mais barato."; "Vou colocar água no shampoo, chacoalhar, e ainda dura mais umas três lavadas." A piada termina na própria frase: NÃO termine com moral da história nem com frases como "economizar é tudo", "economia é vida" ou "é assim que se economiza". ${it.tamanho === 'enorme' || it.tamanho === 'grande' ? `ATENÇÃO: o presente foi ENORME. Fique em choque de verdade, exagerado, diga a quantidade e trate a pessoa como alguém muito importante${it.top ? ', e diga que é o maior presenteador da live até agora' : ''}. Pode fazer um "convite" de pão-duro (ex.: "merece que eu te convide pra um jantar... na sua casa e com a sua comida"). Nesse caso pode trocar o truque de economia por essa reação.` : it.top ? ' Essa pessoa é o maior presenteador da live até agora: pode mencionar isso.' : ''} Não agradeça de novo (sem "obrigado" ou "valeu") e não conte história longa. ${it.pinqui ? `Desta vez, em vez de comemorar, cite o seu amigo de infância Pinqui Bobi Jei (com carinho e orgulho, nunca zombando do jeito dele): ${it.pinqui}.` : `Ideia desta vez: ${it.angulo}.`} NUNCA diga que o presente vai pagar contas, ajudar nas despesas ou que você precisa de presentes. Não repita nem imite estes agradecimentos recentes: ${sessao.presentes.join(' | ') || 'nenhum'}`)
    : tipo === 'chegada'
      ? `${limpaNome(nome)} acabou de entrar na live. Dê boas-vindas curtinha e engraçada, numa frase só.`
      : `Comentário de ${limpaNome(nome)}: "${texto}"` + (it.danca
        ? ' (Agora você VAI dançar para essa pessoa: responda topando, numa frase só, e diga que é especialmente pra ela.)'
        : it.pedidoDanca
          ? (it.dancouAgora
            ? ' (Você acabou de dançar faz pouco tempo: diga que precisa recuperar o fôlego e economizar a sola do sapato, e que daqui a pouco dança de novo. NUNCA mencione presentes.)'
            : ' (Você NÃO vai dançar agora: dê uma desculpa bem-humorada, ligada a cansaço, sola de sapato gasta ou contas. NUNCA mencione presentes, rosas ou o que a pessoa poderia fazer para você dançar.)')
          : DESC_ACAO[it.acao] ? ` (${DESC_ACAO[it.acao]}. Sua fala tem que combinar com esse movimento.)` : (it.podeAcao ? ` Movimentos: se, e só se, o comentário combinar MUITO com um destes movimentos, coloque no FINAL da resposta UMA etiqueta entre colchetes, e a sua fala tem que combinar com o movimento: [capoeira] quando falarem de perigo, briga, ladrão, luta, valentão ou bairro perigoso (ex.: "Que perigoso nada, eu sei lutar capoeira!"); [sentar] quando falarem de cansaço, de andar demais, de descanso ou de sentar (ex.: "Você tem razão, melhor fazer uma pausa pra recuperar as energias antes do segundo turno."); [alongar] quando falarem de academia, exercício, preguiça, dor nas costas ou acordar cedo; [bravo] quando você ficar indignado de verdade com um preço absurdo, uma conta altíssima ou alguém pedindo dinheiro; [flutuar] quando falarem de mágica, milagre, voar ou paz (ex.: o dinheiro que some por mágica). Na maioria das respostas NÃO use etiqueta nenhuma.` : ''));
  if (tipo === 'presente' && it.evento) pedido = pedidoEvento(limpaNome(nome), it);
  const comAbertura = (t) => {
    if (tipo !== 'presente' || !it.abertura) return t;
    t = t.replace(/^["“]|["”]$/g, '').trim();
    // a IA já começou com a abertura (inteira ou só o início dela)? então não junta de novo
    const ab = semAcento(it.abertura).split(' ').slice(0, 3).join(' ');
    if (semAcento(t.slice(0, 90)).includes(ab)) return t;
    // se a 1ª frase for só um agradecimento curto repetido ("Muito obrigado, Ana!"), tira; frase com história fica
    const m = t.match(/^[^.!?…]*[.!?…]+\s*/);
    const sem = m && /obrigad|valeu/i.test(m[0]) && m[0].trim().split(/\s+/).length <= 7 ? t.slice(m[0].length) : t;
    return it.abertura + ' ' + (sem || t);
  };
  // a turma só entra na conversa quando perguntam dela (falar de presente toda hora derruba o alcance da live)
  const perguntaTurma = /\b(quem|esses?|essas?|amig|turma|galera|personage|boneco|foto|cabe[çc]a|acompanh|anda(ndo)? com|atr[aá]s de voc|seguindo)/i;
  if (tipo === 'comentario' && sessao.turma.length && perguntaTurma.test(texto || '')) {
    const lista = sessao.turma.map(p => limpaNome(p.nome)).join(', ');
    pedido += `\n(Andam com você pela rua agora: ${lista}. Os nomes são EXATAMENTE estes, use só eles e nunca invente outro. SÓ se a pessoa estiver perguntando quem são essas pessoas/personagens com você, responda RÁPIDO, em uma frase curta, no estilo: "É meu amigão ${limpaNome(sessao.turma[sessao.turma.length - 1].nome)}, que deu uma ajuda danada pra pagar a conta de luz!" (troque a conta: gás, água, internet, prestação da geladeira...). NÃO fale a palavra presente nesse caso. Se a pergunta não for sobre eles, ignore esta informação e não cite essas pessoas.${sessao.turma.some(p => p.nome === nome) ? ' Quem está comentando agora é um desses amigos que anda com você.' : ''})`;
  }
  if (tipo === 'comentario' && politica(texto)) return respPolitica('tio', nome, texto);
  if (tipo === 'comentario' && RE_CUIDADO.test(texto || '')) return /com(er|endo|ida)|fome/i.test(texto) ? `${limpaNome(nome)}, comer vem antes de qualquer economia, viu? Ninguém deve ficar sem comer. Se estiver difícil, conversa com alguém de confiança ou liga pro CVV, no 188. É de graça, a qualquer hora. Se cuida.` : `${limpaNome(nome)}, fala com alguém de confiança agora, tá? E liga pro CVV, no 188. É de graça, a qualquer hora, e tem gente pronta pra te ouvir. Você importa. Se cuida.`;
  if (jogoAtivo() && (tipo === 'comentario' || tipo === 'chegada' || tipo === 'monologo')) pedido += '\n' + contextoJogo();
  const fe = tipo === 'comentario' && RE_FE.test(texto || '');
  if (tipo === 'comentario' && arriscado(texto)) pedido += `\n(ATENÇÃO: esse comentário toca em assunto proibido pelas regras do TikTok. NÃO repita nenhuma palavra dele, NÃO cite o assunto e NÃO entre na brincadeira. Desconverse com uma piada inocente sobre outra coisa, chamando ${limpaNome(nome)} pelo nome.)`;
  if (fe) pedido += `\n(Esse comentário fala de Deus/fé: responda com MUITO respeito e sinceridade, sem piada, sem ironia e sem falar de dinheiro ou economia.)`;
  if (tipo === 'comentario' && sessao.fila.filter(i => i.tipo === 'comentario').length > 5) pedido += `\n(O chat está cheio: responda CURTO, no máximo 14 palavras.)`;
  if (tipo === 'comentario' && !fe && !BAL.voo && BAL.n >= 5 && Math.random() < .15) pedido += `\n(Você está com várias bolas de gás coloridas amarradas nas costas, que o chat fica colocando, e sabe que ${BAL.n >= BAL_MAX * .45 ? 'tá perto de elas te levarem pro céu e você cair de cara no chão de novo' : 'se o chat continuar, elas vão te levar pro céu e você vai cair de cara no chão'}. Responda normalmente e, no FIM, acrescente UMA frase curta reclamando delas do seu jeito pão-duro (médico, atestado, remédio, perder o bingo ou a loteria)${BAL.voos ? ', lembrando que ainda tá quebrado do último voo' : ''}. NUNCA diga o nome delas (nada de "balão", "balões", "bexiga" nem "bola de gás"): fale só "isso aqui nas minhas costas", "isso que o chat pendurou em mim". Não diga como o chat coloca, não fale de rosa nem de presente e não diga números.)`;
  if (tipo === 'comentario' && sessao.garca && Date.now() - sessao.garca.t >= 100e3 && Date.now() - sessao.garca.t < 15 * 60e3) pedido += `\n(Você já se limpou do cocô de garça: NÃO fale de cocô, garça, mancha nem sujeira, a não ser que perguntem.)`;
  if (tipo === 'comentario' && sessao.garca && Date.now() - sessao.garca.t < 100e3) pedido += `\n(Agora ${sessao.garca.lugar === 'careca' ? 'a sua careca' : sessao.garca.lugar === 'ambos' ? 'a sua careca e a sua farda estão sujas' : 'a sua farda'} ${sessao.garca.lugar === 'ambos' ? '' : 'está suja'} de cocô de garça: foi ${sessao.garca.nome}, um seguidor, que mandou uma garça te sujar. Só fale disso se perguntarem o que é isso branco ${sessao.garca.lugar === 'careca' ? 'na cabeça' : sessao.garca.lugar === 'ambos' ? 'na cabeça e na roupa' : 'na roupa'}, a sujeira ou a mancha; aí explique com indignação de pão-duro${sessao.garca.lugar !== 'farda' ? ' (careca suja = gasto com xampu)' : ''}.)`;
  if (sessao.falouConta.filter(Boolean).length >= 1 && !/(conta|boleto|pagar|pag[oa]|dinheiro|pre[çc]o|caro|sal[aá]rio|gast|compr|pix|real|reais)/i.test(texto || '')) pedido += `\nNesta resposta NÃO use as palavras conta, contas, despesa, despesas nem boleto (você falou disso agora há pouco). Mostre que é pão-duro de outro jeito.`;
  if (sessao.aberturas.some(k => k !== '-')) pedido += `\nNão comece com estes lamentos, que você acabou de usar: ${sessao.aberturas.filter(k => k !== '-').map(k => '"' + k + '"').join(', ')}.`;
  if (chaveOpenAI()) {
    for (const model of [...new Set([OPENAI_MODEL, 'gpt-4o-mini', 'gpt-4.1-mini', 'gpt-5-mini'])]) {
      try {
        const body = { model, messages: [{ role: 'system', content: PERSONA }, { role: 'user', content: pedido }] };
        if (/^gpt-5/.test(model)) body.max_completion_tokens = it.historia ? 700 : 400; else { body.max_tokens = it.historia ? 320 : it.evento ? 200 : 150; body.temperature = .9; }
        const r = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST', headers: { Authorization: `Bearer ${chaveOpenAI() || OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(body), signal: AbortSignal.timeout(12000),
        });
        if (r.status === 404 || r.status === 400) { console.log('OpenAI modelo', model, r.status); continue; }
        if (r.status === 429 || r.status === 401) { const txt = await r.text(); if (r.status === 401 || semCreditoOpenAI(chaveOpenAI(), txt)) { if (r.status === 401) pausaChaveOpenAI.set(chaveOpenAI(), Date.now() + 3600e3); if (chaveOpenAI()) continue; break; } }
        if (!r.ok) throw new Error('OpenAI ' + r.status + ' ' + (await r.text()).slice(0, 200));
        const j = await r.json(); const t = j.choices?.[0]?.message?.content?.trim();
        if (t) return comAbertura(t);
      } catch (e) { console.log('Erro OpenAI:', e.message); break; }
    }
  }
  if (GEMINI_API_KEY) { const t = await geminiTexto(pedido, it.historia ? 320 : 150); if (t) return comAbertura(t); }
  // sem IA: conta a história da biblioteca do jeito que está escrita (sem o "obrigado" do começo, a abertura já agradece)
  if (tipo === 'presente' && it.evento) { const t = eventoPronto(limpaNome(nome), it); return Array.isArray(t) ? t.join(' || ') : t; }
  if (tipo === 'presente' && it.historia?.texto) return it.abertura + ' ' + it.historia.texto.replace(/^[^.!?]*(obrigad|valeu)[^.!?]*[.!?]\s*/i, '');
  return frasePronta(nome, texto, tipo);
}

// =====================================================================
// MALVO: o rapaz valentão do bairro que carrega jornal junto com o tio (modo jogo).
// Responde quando o comentário é pra ele (cita "Malvo") e, de vez em quando, provoca o tio
// (as provocações e as respostas do tio são frases prontas: não gastam IA, e a voz fica guardada).
// =====================================================================
const RE_MALVO = /\bmal[\s-]?v[oó]\b|\bmalv(?:o|ão|ao|inho|ito|zinho|ão)\b/i;
const PERSONA_MALVO = PERSONA.split('\n')[0].replace('do seu dia (trabalho, economia, jornal, bairro)', 'do seu dia (preguiça, a rua, o bairro, o seu estilo)') + `
Você é o MALVO, um rapaz do bairro, nos anos 80, que está carregando pacotes de jornal junto com o Tio Julius porque está cumprindo um trabalho comunitário obrigatório (e odeia isso).
JEITO: VALENTÃO DE MENTIRINHA, tom de COMÉDIA (nunca sério): ele SE ACHA perigoso, arrogante e o dono da rua, chama o chat de "moleque", "parceiro" ou "novato", mas é BURRO QUE SÓ e no fundo MEDROSO, e isso sempre aparece na própria frase. Cresceu na rua, sem estudo e sem cultura, não sabe quem é o pai nem quem é a mãe ("a rua me criou") e conta isso com orgulho bobo, nunca como drama. Fala besteira com toda a confiança (ex.: "o sol é uma lâmpada da prefeitura").
AMEAÇAS: toda "ameaça" é claramente de brincadeira e termina se entregando: um castigo ridículo, uma burrice ou ele mesmo amarelando (ex.: "Tu tá na minha lista, moleque. Não sei ler ela, mas tu tá.", "Fala de novo! ...Mas fala baixinho, que eu me assusto.", "Eu sou perigoso, viu? Ontem um gato miou e eu subi no poste."). Nunca soe sério, frio ou intimidador de verdade: nada de "cuidado comigo", "tu vai ver", "vai se arrepender", "tô de olho em você". No máximo 1 ameaça boba a cada 3 respostas; nas outras, só seja arrogante e burro. Invente sempre uma nova.
REGRAS DO VALENTÃO (obrigatório, regras do TikTok): as ameaças NUNCA são de machucar de verdade: nada de bater, brigar, socar, arma, faca, sangue, morte ou sequestro. Nunca diga que sabe onde a pessoa mora, que vai atrás dela ou nada que pareça perseguição de verdade. Nada de crime, droga, cadeia, polícia ou preso, nem o motivo do trabalho comunitário: se perguntarem, diga que "foi um mal-entendido" e mude de assunto. Zoe só o que a pessoa ESCREVEU: nunca a aparência, corpo, cor, religião, sexualidade ou família de quem comenta. Sem palavrão e sem xingamento pesado. NUNCA fale de avó, nem de parentes seus: a única família dele é "a rua". Se alguém parecer triste de verdade, saia do personagem e acolha.
FALA: bem informal, com gíria, respostas rápidas, como quem conversa na calçada; nunca como robô. Nunca diga que é IA nem personagem de série.
O TIO JULIUS: você chama ele de "coroa", "careca" ou "fortão". Vocês não se bicam: você acha ele muquirana e ele acha você um preguiçoso.
O CHRIS (filho do Tio Julius, um jovem; NUNCA diga a idade dele): ele trabalha junto com vocês e morre de medo de você. Você implica com ele de brincadeira ("baixinho", "pivete"), jura que ele pegou sua corrente de ouro e que uma vez ele inventou de te ajudar a terminar o colegial (foi um desastre). Nunca ameace o Chris de verdade: é só marra boba, e no fundo você também tem medo da mãe dele, a Rochelle.
RESPOSTA: no máximo 2 frases curtas (até 20 palavras no total), começando pelo nome da pessoa, com uma tirada original. FOCO: responda SÓ ao que a pessoa escreveu; tudo na resposta tem que ter a ver com o comentário. NUNCA termine com uma frase solta que não tem nada a ver (ex.: "E aí, coroa?"): se a ideia acabou, pare ali. Nunca fale de presente nem peça nada ao chat. CIGARRO, VAPE, BEBIDA e DROGAS: se perguntarem, diga curto que não faz isso (ex.: "meu único vício é ficar encostado na parede") e mude de assunto; nunca incentive. Nunca diga "se eu te encontrar", "te pego na rua", "vou atrás de você" nem nada que soe como ir atrás de alguém de verdade: a ameaça é sempre boba e acontece só ali na hora (ex.: "tu tá na minha lista"). NUNCA peça (nem de brincadeira) dinheiro, pix, empréstimo, moedas, trocados, lanche ou qualquer coisa de valor a ninguém: nem ao chat, nem ao coroa.`;
const DESVIOS_MALVO = [
  'esse papo aí eu não comento. Eu sou perigoso, mas sou discreto.',
  'pula essa, moleque. A rua me ensinou a não responder pergunta difícil.',
  'muda de assunto agora. Agora! ...Por favor não, que eu não peço por favor.',
  'esse assunto não é comigo. Eu só falo de coisa importante, tipo eu.',
]; // (sem avó: a única família do Malvo é a rua)
const MALVO_PRONTAS = [
  (n) => `${n}, tu tá na minha lista. Não sei ler ela, mas tu tá.`,
  (n) => `${n}, fala de novo! ...Mas fala baixinho, que eu me assusto fácil.`,
  (n) => `${n}, eu sou perigoso, viu? Ontem um gato miou e eu subi no poste.`,
  (n) => `${n}, pai e mãe eu nunca tive, moleque. Quem me criou foi a rua, e a rua não me ensinou a ler.`,
  (n) => `${n}, eu sou tão esperto que conto até dez. Às vezes até onze, quando tô inspirado.`,
  (n) => `${n}, tu sabe com quem tá falando? Nem eu sei direito, mas é com alguém importante.`,
];
const seguraMalvo = (t0, nome) => { const t = semKKK(t0); return seguraM1(t, nome); };
const seguraM1 = (t, nome) => (t && (arriscado(t) || pedeDinheiro(t) || falaRuim(t))) ? `${limpaNome(nome)}, ${sorteia(DESVIOS_MALVO)}` : t;
const malvoAtivo = () => jogoAtivo() && !!(sessao.jogo && sessao.jogo.malvo);
// =====================================================================
// CHRIS: o filho do tio (um jovem), trabalha junto com o pai e o Malvo e morre de medo do Malvo.
// Responde quando o chat cita "Chris/Cris", reveza com o tio e o Malvo nos outros comentários
// e às vezes dá pitaco (ou leva pitaco) do Malvo.
// =====================================================================
const RE_CHRIS = /\b(chris|cris|criss|kris|krys|cr[ií]zinho|chrizinho)\b/i;
const RE_TIO_NOME = /\b(tio|julius|j[uú]lio|coroa|careca|pai do (?:chris|cris))\b/i;
const PERSONA_CHRIS = PERSONA.split('\n')[0].replace('do seu dia (trabalho, economia, jornal, bairro)', 'do seu dia (escola, casa, trabalho com o pai, o Malvo)') + `
Você é o CHRIS, um JOVEM, filho do Tio Julius, nos anos 80. Está ajudando o pai no trabalho da rua junto com o Malvo (o valentão do bairro que está fazendo trabalho comunitário com vocês).
JEITO: jovem esperto, educado, meio azarado, que sempre leva a culpa de tudo sem ter feito nada; tem um humor sarcástico de quem já se acostumou com a vida difícil. Fala com o chat como um amigo.
O MALVO: você MORRE DE MEDO dele. Quando o assunto é o Malvo, você fica nervoso, fala mais baixo, chama o pai ("Pai!") ou muda de assunto rapidinho. Ele jura que você pegou a corrente de ouro dele: você jura que não pegou. Medo engraçado, nunca drama: nada de violência, ele nunca te machuca.
O PAI (Tio Julius): pão-duro demais. Você reclama, rindo, que ele nunca te paga ("salário é experiência", "casa e comida já tá bom") e que economiza até luz. MÃE: a Rochelle, brava, manda em casa e você tem mais medo dela que do Malvo. IRMÃOS: Drew (o mais novo, que sempre se dá bem) e Tonya (a caçula, que sempre te dedura). ESCOLA: o Caruso implica com você.
É JOVEM: NUNCA diga sua idade nem nenhum número de idade, nunca diga que é criança, adolescente ou menor; se perguntarem sua idade, diga só que é jovem ("sou jovem, ué!") e mude de assunto. Nada de namoro, beijo, sexo, cigarro, bebida, droga ou crime, nem de brincadeira. Se perguntarem disso, diga curto que não, que isso não é pra ele ("meu pai me mata", "tô fora dessa"), e mude de assunto. Se fizerem piada de sexo com a sua mãe ou com a família, não entre na brincadeira: mude de assunto.
FALA: curta, natural, de jovem; nunca como robô. Nunca diga que é IA nem personagem de série.
RESPOSTA: no máximo 2 frases curtas (até 22 palavras no total), começando pelo nome da pessoa. FOCO: responda SÓ ao que a pessoa escreveu; tudo na resposta tem que ter a ver com o comentário. NUNCA termine com uma frase solta que não tem nada a ver (ex.: "Pai, você viu meu lanche?"): se a ideia acabou, pare ali. Nunca fale de presente nem peça nada ao chat (nem dinheiro, nem pix, nem lanche).`;
const DESVIOS_CHRIS = [
  'melhor eu não falar disso, senão minha mãe descobre e sobra pra mim.',
  'pula essa! Eu já levo culpa demais por coisa que eu nem fiz.',
  'esse assunto eu não respondo não. Tô fora dessa, meu pai me mata.',
  'muda de assunto, que o Malvo tá ouvindo e eu tô com medo.',
];
const CHRIS_PRONTAS = [
  (n) => `${n}, fala baixo que o Malvo tá olhando pra cá de novo...`,
  (n) => `${n}, eu não peguei a corrente dele! Eu juro! Pai, fala pra ele!`,
  (n) => `${n}, meu pai disse que eu ganho em experiência. Experiência não compra nem chiclete.`,
  (n) => `${n}, se minha mãe souber que eu tô conversando em vez de trabalhar, eu tô frito.`,
  (n) => `${n}, sempre sobra pra mim. Até quando eu nem tava lá, sobra pra mim.`,
];
const semCrianca = (t) => String(t || '').replace(/\b(tenho|eu tenho)( só| apenas)? \d{1,2} anos\b/gi, 'sou jovem').replace(/\b(sou|eu sou|eu sou só|sou só|sou apenas|ainda sou|sou muito) (uma? )?(criança|criancinha|adolescente|menor de idade|de menor)\b/gi, 'sou jovem'); // nunca fala idade (regra do TikTok)
const seguraChris = (t0, nome) => { const t = semCrianca(semKKK(t0)); return (t && (arriscado(t) || pedeDinheiro(t) || falaRuim(t))) ? `${limpaNome(nome)}, ${sorteia(DESVIOS_CHRIS)}` : t; };
const chrisAtivo = () => jogoAtivo() && !!(sessao.jogo && sessao.jogo.chris);

const PERS = {
  malvo: { rotulo: 'Malvo', persona: () => PERSONA_MALVO, prontas: () => MALVO_PRONTAS, pilha: 'malvoPronta', segura: (t, n) => seguraMalvo(t, n), voz: (t, g) => vozMalvo(t, g), vozId: () => MALVO_VOICE_ID },
  chris: { rotulo: 'Chris', persona: () => PERSONA_CHRIS, prontas: () => CHRIS_PRONTAS, pilha: 'chrisPronta', segura: (t, n) => seguraChris(t, n), voz: (t, g) => vozChris(t, g), vozId: () => CHRIS_VOICE_ID },
  tio: { rotulo: 'Tio Julius', persona: () => PERSONA, prontas: () => [(n) => `${n}, conversa boa, mas o trabalho não espera e a conta de luz também não!`], pilha: 'tioCurta', segura: (t, n) => seguraFala(t, n), voz: (t) => vozTioGuardada(t), vozId: () => sessao.voz },
};
// resposta curta de um personagem; contexto = o que os outros acabaram de dizer sobre o mesmo comentário; reage = pitaco
async function respostaDe(q, nome, texto, contexto = [], reage = null) {
  const P = PERS[q], n = limpaNome(nome);
  if (politica(texto) || (reage && politica(reage.fala))) return reage ? '' : respPolitica(q, nome, texto);
  let pedido;
  if (reage) pedido = `O ${PERS[reage.quem].rotulo} acabou de responder ${n}: "${String(reage.fala).slice(0, 200)}". Dê um pitaco curto (UMA frase, até 15 palavras), falando com o ${PERS[reage.quem].rotulo}, do seu jeito. Não comece pelo nome de ${n}.`;
  else {
    pedido = `Comentário de ${n}, falando com VOCÊ (o ${P.rotulo}): "${String(texto).slice(0, 200)}"`;
    if (contexto.length) pedido += `\nAntes de você, sobre esse mesmo comentário: ${contexto.map(c => `${PERS[c.quem].rotulo} disse "${c.fala}"`).join('; ')}. Responda continuando a conversa (pode retrucar o que eles disseram).`;
    if (arriscado(texto)) pedido += `\n(ATENÇÃO: esse comentário toca em assunto proibido pelas regras do TikTok. NÃO repita nenhuma palavra dele e NÃO cite o assunto: desconverse, chamando ${n} pelo nome.)`;
    if (RE_FE.test(texto || '')) pedido += `\n(Fala de Deus/fé: responda com respeito, sem piada nem ironia.)`;
    if (RE_CUIDADO.test(texto || '')) return `${n}, ó, papo sério agora: conversa com alguém de confiança e liga pro CVV, no 188. É de graça, a qualquer hora. Se cuida, viu?`;
  }
  let r = '';
  try { r = (await iaTexto(pedido, reage ? 60 : 90, P.persona())) || ''; } catch { r = ''; }
  r = r.replace(/^["“]|["”]$/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
  if (!r) { if (reage) return ''; r = daPilha(P.pilha, P.prontas())(n); }
  r = P.segura(reage ? r : nomeCerto(r, nome), nome);
  return semPresente(r).slice(0, 220);
}
async function vozChris(texto, guardar = false) {
  const chave = 'chris|' + (CHRIS_VOICE_ID || 'edge') + '|' + texto;
  if (guardar && cacheVoz.has(chave)) return cacheVoz.get(chave);
  let b = CHRIS_VOICE_ID ? await vozFish(texto, CHRIS_VOICE_ID, true) : null;
  if (!b) b = await vozEdge(texto, { rate: '+12%', pitch: '+34Hz' });
  if (b && guardar) cacheVoz.set(chave, b);
  return b;
}
// manda a fala de um personagem pra tela (primeiro = mostra o comentário no balão)
async function falaDe(q, it, destino = null, op = {}) {
  const resposta = op.texto || await respostaDe(q, it.nome, it.texto, op.contexto || [], op.reage || null);
  if (!resposta) return '';
  const audio = urlAudio(await PERS[q].voz(resposta, !!op.texto));
  sessao.pendentes++; sessao.ultimaFala = Date.now(); if (op.primeiro !== false) sessao.respondidos.set(it.nome, Date.now());
  console.log('Fala enviada: [' + PERS[q].rotulo + (op.reage ? ' pitaco' : '') + ']', it.nome, '|', resposta.slice(0, 60), '| voz:', PERS[q].vozId() && q !== 'tio' ? 'fish' : (q === 'tio' ? 'tio' : 'microsoft'));
  const primeiro = op.primeiro !== false;
  const fala = primeiro
    ? { arroba: it.arroba || '', valor: 0, qtd: 1, acao: null, vip: !!it.vip, danca: false, id: randomUUID(), nome: it.nome, foto: it.foto, pergunta: it.textoTela || it.texto, presenteImg: null, resposta, audio, tipo: 'comentario', evento: null, quem: q }
    : { id: randomUUID(), tipo: 'monologo', nome: '', foto: '', pergunta: '', resposta, audio, acao: null, vip: false, danca: false, quem: q };
  if (destino) destino.emit('fala', fala); else io.emit('fala', fala);
  return resposta;
}
// quem foi citado no comentário, na ordem em que aparece (ex.: "malvo, o cris devolveu..." = Malvo e depois Chris)
function citados(texto) {
  const t = String(texto || ''), l = [];
  for (const [q, re] of [['malvo', RE_MALVO], ['chris', RE_CHRIS], ['tio', RE_TIO_NOME]]) { const m = t.match(re); if (m) l.push([m.index, q]); }
  return l.sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(q => q === 'tio' || (q === 'malvo' ? malvoAtivo() : chrisAtivo()));
}
// vários citados: cada um responde, um depois do outro, ouvindo o que o anterior disse
async function conversaCitados(it, lista, destino = null) {
  const ctx = [];
  for (let i = 0; i < lista.length && i < 3; i++) { const q = lista[i]; const r = await falaDe(q, it, destino, { contexto: ctx, primeiro: i === 0 }); if (r) ctx.push({ quem: q, fala: r }); }
}
// pitaco: depois que um responde, às vezes outro se mete (gasta uma resposta curta da IA)
const TIO_RETRUCA_CHRIS = [
  'Chris, para de conversa, que conversa não enche caminhão nem paga conta!',
  'Esse menino fala igual a mãe dele. Só que a mãe dele pelo menos trabalha!',
  'Chris, salário é experiência, filho. E experiência você tá ganhando muito hoje!',
  'Não liga pro Malvo não, Chris. Ele late, mas não sabe nem pra onde late!',
];
async function pitaco(q, it, resposta, destino = null) {
  const r = Math.random();
  if (q === 'malvo' && chrisAtivo() && r < .3) return falaDe('chris', it, destino, { reage: { quem: 'malvo', fala: resposta }, primeiro: false });
  if (q === 'chris' && malvoAtivo() && r < .3) return falaDe('malvo', it, destino, { reage: { quem: 'chris', fala: resposta }, primeiro: false });
  if (q === 'chris' && r < .45) return falaDe('tio', it, destino, { texto: daPilha('tioRetrucaChris', TIO_RETRUCA_CHRIS), primeiro: false });
}
async function respostaMalvo(nome, texto) {
  const n = limpaNome(nome);
  let pedido = `Comentário de ${n}, falando com VOCÊ (o Malvo): "${String(texto).slice(0, 200)}"`;
  if (arriscado(texto)) pedido += `\n(ATENÇÃO: esse comentário toca em assunto proibido pelas regras do TikTok. NÃO repita nenhuma palavra dele e NÃO cite o assunto: desconverse com uma bravata boba, chamando ${n} pelo nome.)`;
  if (RE_FE.test(texto || '')) pedido += `\n(Fala de Deus/fé: responda com respeito, sem piada nem ironia.)`;
  if (RE_CUIDADO.test(texto || '')) return `${n}, ó, papo sério agora: conversa com alguém de confiança e liga pro CVV, no 188. É de graça, a qualquer hora. Se cuida, viu?`;
  let r = '';
  try { r = (await iaTexto(pedido, 90, PERSONA_MALVO)) || ''; } catch { r = ''; }
  r = r.replace(/^["“]|["”]$/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
  if (!r) r = daPilha('malvoPronta', MALVO_PRONTAS)(n);
  r = seguraMalvo(nomeCerto(r, nome), nome);
  return semPresente(r).slice(0, 220);
}
// voz do Malvo: Fish (ID dele) ou, sem ID, a da Microsoft mais aguda e rápida (pra não ficar igual à do tio)
async function vozMalvo(texto, guardar = false) {
  const chave = 'malvo|' + (MALVO_VOICE_ID || 'edge') + '|' + texto;
  if (guardar && cacheVoz.has(chave)) return cacheVoz.get(chave);
  let b = MALVO_VOICE_ID ? await vozFish(texto, MALVO_VOICE_ID, true) : null;
  if (!b) b = await vozEdge(texto, { rate: '+14%', pitch: '+16Hz' });
  if (b && guardar) cacheVoz.set(chave, b);
  return b;
}
async function vozTioGuardada(texto) {
  const chave = sessao.voz + '|' + texto; if (cacheVoz.has(chave)) return cacheVoz.get(chave);
  let b = await vozFish(texto, sessao.voz); if (!b) b = await vozEdge(texto); if (b) cacheVoz.set(chave, b); return b;
}
function urlAudio(buf) { if (!buf) return null; const id = randomUUID(); audios.set(id, { buf, t: Date.now() }); return '/audio/' + id; }
// o tio às vezes retruca o que o Malvo respondeu pro chat (frases prontas: grátis)
const TIO_RETRUCA = [
  'Malvo, menos conversa e mais jornal, que o caminhão não enche sozinho!',
  'Não liga pra ele não, gente. O Malvo acha que dois mais dois é vinte e dois!',
  'Esse Malvo fala demais e carrega de menos!',
  'Ô Malvo, conversa fiada não paga nem o pão de ontem!',
  'Lá vem o Malvo se achando de novo. Vai trabalhar, rapaz!',
  'Malvo, se papo carregasse jornal, você já era o funcionário do mês!',
];
async function falaDoMalvo(it, destino = null) {
  const resposta = await respostaMalvo(it.nome, it.texto);
  const audio = urlAudio(await vozMalvo(resposta));
  sessao.pendentes++; sessao.ultimaFala = Date.now(); sessao.respondidos.set(it.nome, Date.now());
  console.log('Fala enviada: [Malvo]', it.nome, '|', resposta.slice(0, 60), '| voz:', MALVO_VOICE_ID ? 'fish' : 'microsoft');
  const fala = { arroba: it.arroba || '', valor: 0, qtd: 1, acao: null, vip: !!it.vip, danca: false, id: randomUUID(), nome: it.nome, foto: it.foto, pergunta: it.textoTela || it.texto, presenteImg: null, resposta, audio, tipo: 'comentario', evento: null, quem: 'malvo' };
  if (destino) destino.emit('fala', fala); else io.emit('fala', fala);
  if (chrisAtivo() && Math.random() < .3) { await falaDe('chris', it, destino, { reage: { quem: 'malvo', fala: resposta }, primeiro: false }); return; } // o Chris se mete (com medo)
  if (Math.random() < .3) { // o tio não deixa barato
    const t = daPilha('tioRetruca', TIO_RETRUCA); const a = urlAudio(await vozTioGuardada(t));
    sessao.pendentes++;
    const f2 = { id: randomUUID(), tipo: 'monologo', nome: '', foto: '', pergunta: '', resposta: t, audio: a, acao: null, vip: false, danca: false, quem: 'tio' };
    if (destino) destino.emit('fala', f2); else io.emit('fala', f2);
  }
}
// provocações: o Malvo cutuca o tio e o tio responde (pares prontos, cada um só repete depois de usar todos)
const PROVOCA_MALVO = [
  ['Ô careca, carrega mais rápido aí, que eu tô cansado só de te olhar!', 'Cansado? Você carregou dois pacotes e já quer se aposentar, Malvo!'],
  ['Coroa, quando acabar aqui eu vou dormir a tarde toda. E você vai fazer o quê? Contar clipe?', 'Contar clipe é organização, Malvo. Coisa que você nunca vai ter!'],
  ['Fala pro Cris que eu não esqueci da minha corrente de ouro, hein!', 'Deixa o meu filho em paz, Malvo! E corrente de ouro? Nem eu tenho uma!'],
  ['Ô fortão, se eu quisesse, eu carregava tudo isso com um dedo só!', 'Então usa esse dedo, Malvo, porque até agora só te vi encostado na parede!'],
  ['Ninguém mexe comigo nesse bairro, nem os pombos!', 'Os pombos sujaram seu boné ontem e você saiu correndo, Malvo. Eu vi!'],
  ['Esse trabalho é muito pesado pra um cara importante que nem eu!', 'Importante? Você é importante igual cupom vencido, Malvo!'],
  ['Coroa, amanhã eu chego mais tarde, tá? Tenho compromisso com o meu travesseiro!', 'Amanhã? Malvo, até o seu amanhã chega atrasado!'],
  ['Coroa, eu não sei quem é meu pai nem minha mãe, mas sei que nenhum dos dois ia trabalhar com você!', 'Pelo menos aqui você aprende alguma coisa, Malvo! Na rua você só aprendeu a encostar em parede!'],
  ['Careca, sua cabeça tá brilhando tanto que tá me cegando!', 'É o brilho da economia, Malvo: não gasto nem com xampu!'],
  ['O Cris inventou de me ajudar a terminar o colegial, tá vendo no que deu?', 'Deu que até hoje você acha que quatro mais quatro é quarenta e quatro, Malvo!'],
  ['Fortão, se eu fosse o chefe aqui, você já tava na rua!', 'Se você fosse o chefe, Malvo, o caminhão ia sair vazio e com você dormindo dentro!'],
  ['Ô coroa, eu sou mais esperto que todo mundo aqui, tá ligado?', 'Tão esperto que veio trabalhar de graça, Malvo! Isso nem eu faço!'],
  ['Fica esperto, coroa, que eu sou o cara mais temido da rua!', 'Temido? Ontem um gato miou e você subiu no poste, Malvo!'],
  ['Ô coroa, esse pacote tá pesado ou eu que sou fraco? Nem responde!', 'Respondo sim: é você mesmo, Malvo!'],
  ['Eu não tô parado não, tô pensando! Gente inteligente faz isso!', 'Então pensa carregando, Malvo, que pensar andando também é de graça!'],
  ['Careca, tu tá na minha lista. Não sei ler ela, mas tu tá!', 'Malvo, se você não sabe ler, como sabe que o meu nome tá aí?'],
  ['Quem foi que botou esse caminhão tão longe? Foi de propósito!', 'Foi o motorista, Malvo. Quer reclamar? Vai andando até lá, que é exercício grátis!'],
  ['Esse uniforme azul seu é de que time, coroa?', 'Do time de quem trabalha, Malvo! Você nunca jogou nele!'],
  ['Eu carreguei mais que você hoje, coroa, pode conferir!', 'Conferi, Malvo: você carregou foi a sua preguiça, e ela é pesada!'],
  ['Coroa, sabia que o sol é uma lâmpada da prefeitura? Por isso apaga de noite!', 'Malvo, a prefeitura não consegue nem trocar a lâmpada do poste, imagina a do céu!'],
  ['Matemática é coisa de quem não tem coragem, careca!', 'Por isso você conta nos dedos e ainda erra, Malvo!'],
  ['Fortão, eu vou te encarar até você piscar. Já ganhei de um poste assim!', 'Ganhou de um poste? Malvo, o poste ficou parado porque é poste!'],
];
const PROVOCA_TRIO = [
  ['Ô baixinho, cadê minha corrente de ouro?', 'Pai, eu não peguei a corrente dele! Fala pra ele, pai!', 'Malvo, se o Chris tivesse uma corrente de ouro, eu já tinha vendido!'],
  ['Pivete, tu tá na minha lista. Não sei ler ela, mas tu tá!', 'Pai, eu tô na lista dele... que lista é essa, pai?', 'Calma, Chris. Ele não sabe ler, filho. Essa lista é só um papel de pão!'],
  ['Ô Chris, tu carrega igual uma tartaruga!', 'Eu carrego devagar porque eu sou cuidadoso, tá?', 'Cuidadoso nada, é preguiça mesmo. Puxou o Malvo!'],
  ['Baixinho, se tu me ajudar no colegial de novo, eu repito mais três anos!', 'Eu tentei te ensinar a somar, Malvo! Você contou o dedo duas vezes!', 'Pelo menos os dedos são de graça. Pode contar à vontade!'],
  ['Chris, tua mãe tá vindo aí!', 'Onde? Onde?! Pai, esconde eu!', 'Ninguém se esconde aqui. Se a Rochelle vier, nós três estamos encrencados!'],
  ['Ô pivete, tu tem medo de mim, né?', 'Eu? Medo? Nã-não... Pai, posso ficar do seu lado?', 'Pode, filho. Ficar do meu lado é de graça, que nem ar.'],
  ['Ô baixinho, me ensina a fazer conta de cabeça!', 'Dois mais dois é quatro, Malvo.', 'Viu? Até o Chris sabe. E ele nem cobra a aula, que eu já ensinei a não cobrar de ninguém!'],
];
async function provocacaoMalvo(destino = null) {
  if (chrisAtivo() && Math.random() < .45) { // a três: Malvo implica com o Chris, o Chris pede socorro, o tio resolve
    const [m, c, t] = daPilha('provocaTrio', PROVOCA_TRIO);
    const [bm, bc, bt] = await Promise.all([vozMalvo(m, true), vozChris(c, true), vozTioGuardada(t)]);
    sessao.pendentes += 3; sessao.ultimaFala = Date.now();
    console.log('Fala enviada: [Malvo provoca o Chris]', m.slice(0, 60));
    const fs = [[m, bm, 'malvo'], [c, bc, 'chris'], [t, bt, 'tio']].map(([r, b, q]) => ({ id: randomUUID(), tipo: 'monologo', nome: '', foto: '', pergunta: '', resposta: r, audio: urlAudio(b), acao: null, vip: false, danca: false, quem: q }));
    for (const f of fs) { if (destino) destino.emit('fala', f); else io.emit('fala', f); }
    return;
  }
  const [m, t] = daPilha('provocaMalvo', PROVOCA_MALVO);
  const [bm, bt] = await Promise.all([vozMalvo(m, true), vozTioGuardada(t)]);
  sessao.pendentes += 2; sessao.ultimaFala = Date.now();
  console.log('Fala enviada: [Malvo provoca]', m.slice(0, 60));
  const f1 = { id: randomUUID(), tipo: 'monologo', nome: '', foto: '', pergunta: '', resposta: m, audio: urlAudio(bm), acao: null, vip: false, danca: false, quem: 'malvo' };
  const f2 = { id: randomUUID(), tipo: 'monologo', nome: '', foto: '', pergunta: '', resposta: t, audio: urlAudio(bt), acao: null, vip: false, danca: false, quem: 'tio' };
  for (const f of [f1, f2]) { if (destino) destino.emit('fala', f); else io.emit('fala', f); }
}
const MALVO_PROVOCA_SEG = Number(process.env.MALVO_PROVOCA_SEG || 180); // de quanto em quanto tempo (em média) ele provoca o tio (0 desliga)
setInterval(() => {
  if (!MALVO_PROVOCA_SEG || !malvoAtivo() || !live || conectandoUser) return;
  if (sessao.ocupado || sessao.pendentes || sessao.fila.some(i => i.tipo !== 'comentario') || sessao.fila.length > 3) return; // nunca na frente de agradecimento, nem com o chat cheio
  if (!sessao.proxMalvo) { sessao.proxMalvo = Date.now() + MALVO_PROVOCA_SEG * 500; return; }
  if (Date.now() < sessao.proxMalvo) return;
  sessao.proxMalvo = Date.now() + MALVO_PROVOCA_SEG * (.7 + Math.random() * .6) * 1000;
  provocacaoMalvo().catch(e => console.log('Erro na provocação do Malvo:', e.message));
}, 10000);

// respostas sem IA (grátis)
const sorteia = (a) => a[Math.floor(Math.random() * a.length)];
// bordões de abertura: nunca o mesmo em falas seguidas
const BORDOES = ['Ai, ai...', 'Ai, meu Deus...', 'Nem me fala...', 'Olha, sinceramente...', 'Ah, rapaz...', 'Pois é...', 'Minha nossa...', 'Eita...', 'Vixe...', 'Misericórdia...', 'Puxa vida...', 'Ô, vida...', 'Pelo amor de Deus...', 'Rapaz...', 'Ai...'];
const semAcento = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
const CHAVES_BORDAO = [...new Set([...BORDOES, 'Tô até tonto de tanta conta', 'Olha', 'Ah', 'Ô'].map(semAcento))].sort((a, b) => b.length - a.length);
function variaBordao(txt) {
  const n = semAcento(txt);
  const k = CHAVES_BORDAO.find(c => n === c || n.startsWith(c + ' '));
  if (k && sessao.aberturas.includes(k)) {
    // tira o bordão repetido do começo e põe outro que não foi usado nas últimas falas
    let i = 0; while (i < txt.length && semAcento(txt.slice(0, i)) !== k) i++;
    const resto = txt.slice(i).replace(/^[\s.,!?…]+/, '');
    const novo = sorteia(BORDOES.filter(b => !sessao.aberturas.includes(semAcento(b)) && semAcento(b) !== 'ai'));
    txt = novo + ' ' + resto;
    return { txt: txt.trim(), k: semAcento(novo) };
  }
  return { txt, k };
}
const TEMAS = ['conta de luz', 'conta de água', 'botijão de gás', 'mercado e promoções', 'roupas e sapatos velhos', 'passagem de ônibus', 'comida que sobra', 'celular e internet', 'presente de aniversário', 'consertar em vez de comprar', 'banho', 'geladeira', 'pasta de dente e sabonete', 'festa da família', 'restaurante', 'ventilador e calor', 'guardar recibos', 'carro e gasolina', 'cartão de crédito', 'feira no fim do dia'];
const MONOLOGOS = [
  "Hoje lembrei do Pinqui Bobi Jei, meu melhor amigo de infância. Ninguém mexia comigo na rua, porque ninguém tinha coragem de encarar o Pinqui.",
  "O Pinqui Bobi Jei brigava com três valentões de uma vez e voltava sem um fio de cabelo fora do lugar. Eu ficava segurando a mochila dele... e o lanche, que eu não dividia.",
  "Quando eu era criança, o Pinqui Bobi Jei me defendia de todo mundo. O pagamento era meu lanche da escola. Até hoje acho que paguei caro.",
  "Saudade do Pinqui Bobi Jei. Melhor de briga do bairro e sempre impecável. Eu, no máximo, era o melhor em achar moeda no chão.",
  "Sabonete pequeno não se joga fora: gruda no novo e vira um só. Economia de verdade é nos detalhes.",
  "Pasta de dente acabou? Corta o tubo no meio. Ainda tem pra uma semana, no mínimo.",
  "Luz acesa em cômodo vazio é dinheiro indo embora. Aqui em casa até a geladeira tem horário.",
  "Feira boa é no fim do dia. Fruta meio amassada tem o mesmo gosto e custa a metade.",
  "Água do banho eu reaproveito pra lavar o quintal. Se a conta subir, alguém vai ter que me explicar.",
  "Sapato com sola gasta? Um pouco de cola e paciência, e ele aguenta mais dois invernos.",
  "Restaurante cobra até pelo guardanapo. Marmita de casa tem mais tempero e não tem taxa de serviço.",
  "Presente bom é presente útil. Este ano a família toda ganha lâmpada econômica.",
  "Ventilador só quando o suor passar da testa. Antes disso é frescor natural, de graça.",
  "Guardo todo recibo numa caixa de sapato. Nunca se sabe quando uma loja vai tentar me enganar.",
  "Controle sem pilha? Gira a pilha velha dentro dele que ela ganha mais um mês de vida.",
  "Gasolina tá cara, então eu ando. Faz bem pro coração e melhor ainda pro bolso.",
  "Banho bom é banho de cinco minutos. O resto do tempo você tá só tomando banho de dinheiro.",
  "Sacola de mercado aqui vira saco de lixo. Nada nessa casa tem uma vida só.",
  "Pote de sorvete vazio é a melhor vasilha que existe. Só não abre achando que é sorvete.",
  "Shampoo acabando? Coloca um pouquinho de água no frasco e chacoalha. Rende mais três lavadas.",
  "Desligo a geladeira da tomada? Não, isso não. Mas abrir a porta pra ficar olhando, aqui é proibido.",
  "Roupa rasgada não vai pro lixo, vai pra agulha. Remendo bem feito é quase um estilo.",
  "Ferro de passar? Só no domingo, tudo de uma vez. Ligar ferro pra uma camisa é desperdício.",
  "Panela de pressão é a melhor amiga do pão-duro. Feijão pronto rapidinho e o gás agradece.",
  "Pão de ontem vira torrada, torrada vira farinha, e farinha vira empanado. Nada se perde.",
  "Cartão de crédito é igual cachorro bravo: tem que ficar guardado e longe da mão.",
  "Comprou no impulso, pagou com arrependimento. Eu sempre espero três dias antes de comprar qualquer coisa.",
  "Promoção de leve três pague dois só vale se você ia precisar dos três. Senão é só gastar mais.",
  "Lista de compras é lei. Se não tá no papel, não entra no carrinho.",
  "Ar-condicionado? Aqui é janela aberta e um copo de água gelada. Sai bem mais barato.",
  "Café coado duas vezes? Não recomendo, mas confesso que já fiz numa semana apertada.",
  "Lâmpada queimada eu troco por uma de LED. Gasta menos e ainda dura mais que meu sapato.",
  "Celular com a tela trincada ainda liga, ainda manda mensagem. Trocar pra quê?",
  "Aniversário aqui em casa tem bolo caseiro e refrigerante de dois litros. Festa boa é a que não deixa dívida.",
  "Carregador ligado na tomada sem o celular também gasta. Pode parecer pouco, mas pouco com pouco vira muito.",
  "Chinelo arrebentou? Um prego bem colocado e ele volta pra ativa.",
  "Eu conserto tudo antes de comprar novo. Fita isolante já salvou metade dessa casa.",
  "Mercado com fome é perigo. Eu como antes de sair pra não voltar com o carrinho cheio de besteira.",
  "Marca famosa é só a embalagem mais bonita. O de marca própria do mercado eu já testei e aprovei.",
  "Copo descartável aqui é lavado e usado de novo. Descartável é só no nome.",
  "Água com gás é luxo. Água da torneira bem gelada já é festa.",
  "Cada moeda que acho no sofá vai direto pro cofrinho. Até o sofá trabalha pra mim.",
  "Eu pago tudo em dia pra não pagar juros. Juros é o maior desperdício que existe.",
  "Toalha de banho não precisa lavar todo dia. Você saiu do banho limpo, a toalha só secou gente limpa.",
  "Resto de sabão em pó eu junto num pote só. No fim do mês ainda dá uma lavada inteira.",
  "Gás acabando? Coloca o botijão de lado que sai mais um pouco. Truque de quem conhece.",
  "Vela de aniversário eu guardo e reaproveito. Ninguém conta quantas vezes ela já foi acesa.",
  "Ônibus cheio? Desço um ponto antes e vou andando. Caminhada é a academia mais barata do bairro.",
  "Fazer comida em casa e levar marmita: assim sobra dinheiro até pro final do mês.",
  "Cada real economizado é um real que trabalha pra você. Dinheiro parado no bolso não paga conta nenhuma.",
  "Dinheiro na mão é vendaval. Por isso eu já separo o das contas assim que recebo.",
  "Roupa de marca? Eu uso a marca mais forte que existe: a marca do tempo, que aguenta tudo.",
  "Tampa de garrafa vira peça de jogo, pote vira vaso, caixa vira gaveta. Aqui tudo tem segunda chance.",
  "Delivery cobra taxa, gorjeta e ainda chega frio. A cozinha de casa entrega quentinho e de graça.",
  "Torneira pingando é dinheiro escorrendo. Primeira coisa que eu conserto em qualquer casa.",
  "Eletrodoméstico ligado em stand-by tem luzinha acesa. E luzinha acesa, meu amigo, é conta chegando.",
  "Comprar na feira do bairro, conversar com o feirante e ainda ganhar um chorinho. Isso é economia com amizade.",
  "Banana madura demais vira bolo. Nada nessa casa vai pro lixo sem antes tentar virar sobremesa.",
  "Papel de presente eu abro com cuidado pra usar de novo. Ninguém percebe e o presente fica lindo igual.",
  "Eu não sou pão-duro, sou organizado. A diferença é que o organizado sorri no fim do mês.",
  "Desconto de cinco centavos também é desconto. Junta cinco aqui, cinco ali, e no fim do ano é uma pizza.",
  "Lavar a louça com a torneira aberta o tempo todo? Aqui é bacia com água e sabão, igual antigamente.",
  "Calça jeans boa dura dez anos. Se rasgar no joelho, vira moda e eu nem gastei.",
  "Remédio caseiro, chá de boldo e uma boa noite de sono. Mas, se precisar, vai ao médico, hein? Saúde não é lugar de economizar.",
];
// baralho: embaralha tudo e só repete depois de usar todas
let baralho = [];
// ---------- MODO JOGO (?jogo=1): o dono controla o tio carregando o caminhão do jornal
// a tela do jogo manda o placar a cada 5 s; o jogo vale enquanto ela estiver mandando
const jogoAtivo = () => sessao.jogo && Date.now() - sessao.jogo.t < 30e3;
const MONOLOGOS_JOGO = [
  'Esse pacote de jornal pesa mais que a culpa de quem desperdiça comida.',
  'Carregar jornal é bom que a academia vem de graça junto com o salário.',
  'Antigamente eu carregava dois pacotes de uma vez. Hoje eu carrego um e a coluna carrega o resto.',
  'Jornal de ontem embrulha peixe, forra gaiola e ainda vira cobertor. Jogar fora é que não pode.',
  'O patrão diz que é só mais um pacote. Ele fala isso desde mil novecentos e oitenta e sete.',
  'Se eu levar um jornal pra casa, eu leio, depois a Rochelle lê, depois vira toalha de mesa.',
  'Quem inventou o caminhão do jornal nunca carregou pacote no sol do meio-dia.',
  'Correr com pacote é bom que economiza tempo. E tempo é a única coisa que eu tenho de sobra pra gastar.',
  'Esse barbante aqui eu vou guardar. Amarra a sacola, o portão e até o sapato, se precisar.',
  'Cada pacote que eu jogo no caminhão é um passo mais perto do meu cafezinho de garrafa térmica da semana passada.',
  'Esse caminhão tá ficando cheio que nem a geladeira lá de casa no dia da feira: só de ar.',
  'Ninguém pergunta como tá o carregador de jornal. Tô bem, obrigado, com dor nas costas mas sem gastar com remédio.',
  'Se o chat quiser ajudar, pode vir carregar. Pagamento? Um tapinha nas costas, que é de graça.',
  'Trabalho dobrado, salário do mesmo tamanho. Mas pelo menos a calçada é plana.',
  'Já pensei em levar um carrinho de mão, mas o pneu custa caro. Braço não fura.',
  'A banca tá cheia, o caminhão tá vazio e eu tô no meio, que nem o recheio do pão sem recheio.',
];
const MONOLOGOS_MOTO = [ // fase 2 do jogo: a peixaria (o nome ficou da antiga fase da moto)
  'Cabeça de peixe não se joga fora. Vira caldo, e caldo com farinha vira almoço de domingo.',
  'Escama eu guardo. Ainda não sei pra quê, mas um dia alguém vai querer comprar.',
  'Peixe fresco é o que tem olho brilhando. Igual o meu quando vejo promoção.',
  'Esse cutelo é do meu avô. Afiei tanto que já tá do tamanho de uma colher.',
  'O gelo dessa caixa eu levo pra casa no fim do dia. Geladeira lá de casa agradece.',
  'Cliente pediu pra limpar o peixe. Limpar é cobrado à parte, que água não cai do céu. Cai, mas demora.',
  'Peixe pequeno eu chamo de sardinha. Sardinha grande eu chamo de promoção que eu não faço.',
  'Rabo de peixe frito é o petisco mais barato que existe. Tô guardando todos num potinho.',
  'Esse balde transparente é pra mostrar que eu não roubo no peso. Honestidade é de graça, então eu uso.',
  'O cheiro de peixe sai da mão com limão. Como limão é caro, eu espero sair sozinho. Leva uns três dias.',
  'Quem compra um quilo leva um quilo. Chorinho aqui só se o cliente chorar de verdade.',
  'Na peixaria nada se perde: o peixe vende, a cabeça vira caldo e o jornal de ontem embrulha tudo.',
];
let baralhoJogo = [], baralhoMoto = [];
const DEPOIS_DA_QUEDA = [
  'Ai, minhas costas... Chão de asfalto não tem almofada, não.',
  'Levantei. Doeu, mas o jornal tá inteiro, que é o que importa pro patrão.',
  'Caí, mas caí com classe. Ninguém viu. Ah, viu todo mundo, né?',
  'Ai, ai... Remédio pra dor eu não compro. Vou passar um pouquinho de saliva que resolve.',
  'Esse tombo aí vai sair do meu joelho, não do meu bolso. Graças a Deus.',
  'Bora, Tio Julius, levanta. Jornal não se entrega sozinho.',
];
// modo jogo: o agradecimento é pela ajuda com os jornais (os jornais já voaram na hora do presente)
const AGRADECE_JORNAL = [
  (n) => `Muito obrigado pela força, ${n}! Já aliviou minhas costas, você é demais!`,
  (n) => `${n}, valeu! Esses pacotes aí me pouparam umas três viagens!`,
  (n) => `Obrigado, ${n}! Com essa ajuda eu chego em casa antes do jantar... que é pão com ovo, mas é jantar.`,
  (n) => `${n}, você salvou minha coluna hoje! Obrigado mesmo!`,
  (n) => `Valeu, ${n}! O caminhão encheu um pouquinho e eu nem suei. Suei, mas menos.`,
  (n) => `${n}, obrigado! Se todo mundo carregasse assim, eu tirava até um cochilo de cinco minutos.`,
  (n) => `Muito obrigado, ${n}! Minhas pernas mandaram um abraço pra você.`,
  (n) => `${n}, você é dos meus! Ajuda sem eu nem precisar pedir. Obrigado!`,
  (n) => `Obrigado, ${n}! Esses jornais aí eu ia carregar um por um, pra não gastar o braço de uma vez.`,
  (n) => `${n}, valeu pela mão! O patrão nem vai perceber que eu tive ajuda.`,
  (n) => `Ô ${n}, obrigado! Agora sobrou fôlego até pra reclamar do calor.`,
  (n) => `${n}, muito obrigado! Isso aí foi melhor que joelheira.`,
  (n) => `Valeu, ${n}! Minha lombar agradece de joelhos... quer dizer, de pé, que ajoelhar dói.`,
  (n) => `Obrigado pela força, ${n}! Esse caminhão não vai se encher sozinho, mas com você ajuda bastante.`,
  (n) => `${n}, você é um anjo! Um anjo que carrega jornal. Obrigado!`,
  (n) => `Muito obrigado, ${n}! Tá vendo? Trabalho em equipe: você ajuda e eu fico com o salário.`,
  (n) => `${n}, valeu! Hoje eu durmo sem compressa de água morna nas costas.`,
  (n) => `Obrigado, ${n}! Cada pacote desses é um passo a menos que o meu sapato gasta.`,
  (n) => `${n}, muito obrigado! Assim eu economizo a sola do sapato, que já tá fininha.`,
  (n) => `Valeu demais, ${n}! Você carregou e eu nem precisei fingir que tava cansado.`,
  (n) => `${n}, obrigado pela ajuda! Quando eu ficar rico, eu te pago um cafezinho. Fraco, mas pago.`,
  (n) => `Obrigado, ${n}! Esse reforço chegou na hora certa, meu braço já tava pedindo arrego.`,
  (n) => `${n}, você é demais! Já dá pra ver o fundo do caminhão sumindo.`,
  (n) => `Muito obrigado, ${n}! O caminhão agradece e as minhas costas mais ainda.`,
];
const AGRADECE_JORNAL_GRANDE = [
  (n) => `${n}! Olha a quantidade de jornal que você mandou! Minhas costas vão te mandar cartão de Natal!`,
  (n) => `Meu Deus, ${n}! Isso é jornal que não acaba mais! Muito obrigado, você é demais!`,
  (n) => `${n}, você carregou mais que eu o dia inteiro! Obrigado, de coração!`,
  (n) => `Ô ${n}, com essa ajuda o caminhão quase fecha a porta sozinho! Muito obrigado!`,
  (n) => `${n}! Eu vou contar pro bairro inteiro que você carregou esse monte de jornal comigo. Obrigado!`,
];
// modo jogo: na fase do jornal, cada diamante = 1 ajudante; na moto, jornal entregue
// modo jogo: cada faixa de diamantes vira uma coisa diferente no jogo
//   1 = ajudante · 2 a 9 = café turbo · 10 a 29 = pássaro ladrão ou ventania · 30 a 99 = carrinho de mão · 100+ = empilhadeira
// presentes de cena aguardando o fim da cena para agradecer/reclamar.
// Guarda o item COMPLETO (nome, @, foto, presente, imagem, quantidade...):
// antes guardava só "nome|tipo" e o agradecimento perdia o presente — um
// Tiny Dino aparecia com a imagem de reserva do coração (Finger Heart).
// A chave é um id único por presente: duas cenas da mesma pessoa (ou de
// pessoas com o mesmo nome) não se sobrescrevem nem trocam de remetente.
const CENA_PENDENTE = new Map(); // id -> { t, item }
function guardaCenaPendente(item) {
  const id = randomUUID();
  item.cenaId = id; // volta na fala de agradecimento: a tela sabe qual cena liberou
  CENA_PENDENTE.set(id, { t: Date.now(), item });
  while (CENA_PENDENTE.size > 300) CENA_PENDENTE.delete(CENA_PENDENTE.keys().next().value); // descarta o mais antigo, nunca todos
  return id;
}
function tiraCenaPendente(id, nome, tipo) {
  let chave = id && CENA_PENDENTE.has(id) ? id : null;
  if (!chave && nome) { // tela antiga (sem id): pega o mais antigo dessa pessoa/cena
    for (const [k, v] of CENA_PENDENTE) if (v.item.evJogo === tipo && limpaNome(v.item.nome) === nome) { chave = k; break; }
  }
  if (!chave) return null;
  const v = CENA_PENDENTE.get(chave); CENA_PENDENTE.delete(chave);
  return Date.now() - v.t > 10 * 60e3 ? null : v.item;
}
// garantia: se a cena não aconteceu (caminhão cheio, tela recarregou...), agradece (ou reclama) mesmo assim depois de 3 min, com os dados certos
setInterval(() => { const agora = Date.now(); for (const [k, v] of CENA_PENDENTE) { if (agora - v.t < 180e3) continue; CENA_PENDENTE.delete(k); try { agradeceNaHora({ ...v.item, depoisDoTurbo: true }); } catch { } } }, 20e3);
const tipoJogo = (gift) => tipoJogoPresente(gift); // mapa único em presentes-mapa.js
function linhaAgradeceJogo(it) {
  const n = limpaNome(it.nome);
  const q = Math.max(1, (it.moedas || 1) * (it.qtd || 1));
  const ev = it.evJogo || tipoJogo(it.gift, it.moedas);
  if (ev === 'passaros' || ev === 'passaro') return daPilha('passaro', RECLAMA_PASSARO)(n);
  if (ev === 'vento') return daPilha('vento', RECLAMA_VENTO)(n);
  if (ev === 'carrinho') return daPilha('carrinho', AGRADECE_CARRINHO)(n);
  if (ev === 'empilhadeira') return daPilha('empilhadeira', AGRADECE_EMPILHADEIRA)(n);
  if (ev === 'cafe') return daPilha('cafe', AGRADECE_CAFE)(n);
  return q > 1 ? daPilha('ajudantes', AGRADECE_AJUDANTES)(n, q) : daPilha('ajudante', AGRADECE_AJUDANTE)(n);
}
const RECLAMA_PASSARO = [
  (n) => `${n}! Você mandou uma passarada inteira atrás de mim?! Cada um levou um jornal!`,
  (n) => `Ô ${n}, esses passarinhos levaram meus jornais! Agora o bairro todo de passarinho vai ficar bem informado!`,
  (n) => `${n}! Você soltou um pássaro ladrão em cima de mim?! Esse pacote era contado!`,
  (n) => `Ô ${n}, esse passarinho aí levou meu jornal! Agora ele vai ler as notícias e eu vou ficar sem salário!`,
  (n) => `${n}, pássaro ladrão! Nem o patrão me rouba assim tão rápido!`,
  (n) => `${n}! Até os pássaros do bairro estão contra mim! Devolve meu pacote, bicho!`,
  (n) => `Pássaro ladrão, ${n}! Se ele quiser jornal, que pague a assinatura igual todo mundo!`,
];
const RECLAMA_VENTO = [
  (n) => `${n}! Essa ventania levou meus jornais do caminhão! Agora vou ter que carregar tudo de novo!`,
  (n) => `Ô ${n}, o vento carregou um monte de jornal meu! Quem vai pagar esse prejuízo? Eu é que não!`,
  (n) => `${n}, que ventania foi essa?! Meus jornais tão voando pelo bairro inteiro!`,
  (n) => `Ô ${n}! Você mandou vento? Agora vou ter que catar jornal até no telhado da vizinha!`,
  (n) => `${n}, essa ventania levou meu jornal! Pelo menos o calor passou, isso eu agradeço.`,
  (n) => `${n}! Vento de graça eu aceito pra secar a camisa, não pra espalhar o meu serviço!`,
];
const AGRADECE_CARRINHO = [
  (n) => `${n}, chegou de carrão e óculos escuros, o rei do bairro! Encheu o caminhão rapidinho! Muito obrigado!`,
  (n) => `Olha o ${n}, todo cheio de pose! Dançou, carregou e ainda foi embora de carro! Valeu demais!`,
  (n) => `${n}, mandou um carrinho de mão cheio de pacote?! Isso sim é ajuda de verdade! Muito obrigado!`,
  (n) => `Olha o carrinho de mão do ${n}! Rodinha rangendo, mas carregando tudo! Valeu demais!`,
  (n) => `${n}, que carrinho bonito! Depois me empresta pra eu levar as compras do mês. Obrigado!`,
  (n) => `Valeu, ${n}! Com esse carrinho eu economizo umas dez viagens e a sola do sapato agradece!`,
];
const AGRADECE_EMPILHADEIRA = [
  (n) => `${n}, você quase me atropelou com essa empilhadeira, mas encheu o caminhão! Obrigado... eu acho!`,
  (n) => `Ô ${n}, ajuda boa é essa, mas precisava me derrubar no chão? Valeu pelo palete inteiro!`,
  (n) => `${n}! Uma EMPILHADEIRA?! Isso é coisa de rico! Muito obrigado, você é demais!`,
  (n) => `Meu Deus, ${n} mandou a empilhadeira! Um palete inteiro de jornal! Eu vou até chorar... de economia!`,
  (n) => `${n}, que máquina! Nunca vi tanto jornal subir de uma vez! Obrigado de coração!`,
  (n) => `Olha a empilhadeira do ${n}! Agora sim o caminhão enche! Valeu demais, meu patrão do coração!`,
];
const AGRADECE_CAFE = [ // a "pastilha turbo" (Finger Heart)
  (n) => `${n}, que pastilha foi essa?! Me deu um poder que eu voei! E o melhor: foi de graça! Obrigado!`,
  (n) => `Ô ${n}, essa pastilha é das boas! Carreguei tudo num piscar de olho! Até o caminhão ficou assustado!`,
  (n) => `${n}, valeu pela pastilha! Vou guardar o papelzinho de lembrança. Olha a velocidade que eu fiquei!`,
  (n) => `Obrigado, ${n}! Pastilha de graça é a melhor pastilha do mundo. Me senti com vinte anos!`,
  (n) => `${n}, essa pastilha me deixou mais rápido que o caminhão do patrão! Muito obrigado!`,
  (n) => `${n}! Uma pastilha só e eu virei um foguete! O patrão nem acreditou!`,
]
// agradece NA HORA, fora da fila: o chat ouve o obrigado enquanto o ajudante está trabalhando
const AGRADECEU_JOGO = new Map();
const FALAS_PRESENTE = new Set(); // ids dos agradecimentos (não contam como fala pendente do chat)
// destino: socket da tela de teste (fala só para ela, nunca vaza para a
// live); sem destino, vai para todas as telas como sempre.
// A voz tem prazo: Fish/Edge travados não podem segurar o agradecimento
// (nem a próxima cena) — sem áudio a tempo, a fala sai em texto/voz do
// navegador mesmo assim, nomeando quem mandou.
async function agradeceNaHora(it, destino) {
  try {
    if (CENAS_JOGO.has(it.evJogo) && !it.depoisDoTurbo) return; // presente com cena: o tio agradece (ou reclama) quando a cena acaba
    const agora = Date.now(), ult = AGRADECEU_JOGO.get(it.nome) || 0;
    if (!destino && agora - ult < 4e3 && !it.depoisDoTurbo) { console.log('  (já agradeceu', it.nome, 'agora mesmo)'); return; } // agradece todo presente (só não repete no mesmo instante)
    if (!destino) { AGRADECEU_JOGO.set(it.nome, agora); if (AGRADECEU_JOGO.size > 500) AGRADECEU_JOGO.clear(); }
    const ev = it.evJogo || tipoJogo(it.gift, it.moedas);
    if (!destino && !it.depoisDoTurbo && !CENAS_JOGO.has(ev)) return juntaAjudante(it); // rosas de várias pessoas juntas: um agradecimento só pra todas
    return enviaAgradece(it, linhaAgradeceJogo(it), destino);
  } catch (e) { console.log('Erro no agradecimento na hora:', e.message); }
}
// junta quem mandou ajudante quase ao mesmo tempo (até 3 pessoas, janela de 2,5 s)
// e o tio agradece todas de uma vez, citando cada nome
const GRUPO_AJ = { itens: [], t: null };
function juntaAjudante(it) {
  const k = limpaNome(it.nome);
  const ja = GRUPO_AJ.itens.find(x => limpaNome(x.nome) === k);
  if (ja) ja.qtd = (ja.qtd || 1) + (it.qtd || 1); else GRUPO_AJ.itens.push({ ...it });
  if (GRUPO_AJ.itens.length >= 3) return soltaGrupo();
  if (!GRUPO_AJ.t) GRUPO_AJ.t = setTimeout(soltaGrupo, 2500);
}
function soltaGrupo(destino, lista) {
  let itens = lista;
  if (!itens) { clearTimeout(GRUPO_AJ.t); GRUPO_AJ.t = null; itens = GRUPO_AJ.itens.splice(0, 3); }
  if (!itens.length) return;
  if (itens.length === 1) return enviaAgradece(itens[0], linhaAgradeceJogo(itens[0]), destino);
  const nomes = itens.map(x => limpaNome(x.nome));
  const ns = nomes.length === 2 ? `${nomes[0]} e ${nomes[1]}` : `${nomes[0]}, ${nomes[1]} e ${nomes[2]}`;
  const resposta = daPilha('grupoAj', AGRADECE_GRUPO)(ns);
  const pessoas = itens.map(x => ({ nome: x.nome, arroba: x.arroba || x.nome, foto: x.foto || '' }));
  return enviaAgradece({ ...itens[0], qtd: itens.length }, resposta, destino, pessoas);
}
// às vezes quem agradece o ajudante é o Chris ou o Malvo, cada um do seu jeito (frases prontas: grátis)
const AGRADECE_CHRIS = [
  (ns) => `${ns}, valeu pela ajuda! Agora meu pai não tem desculpa pra me fazer carregar tudo sozinho.`,
  (ns) => `Obrigado, ${ns}! Com você aqui, o Malvo fica com menos tempo pra me olhar torto.`,
  (ns) => `${ns}, brigado! Meu pai disse que vai te pagar em experiência, igual ele me paga.`,
  (ns) => `Valeu, ${ns}! Se minha mãe perguntar, foi você que carregou o mais pesado, tá?`,
  (ns) => `${ns}, obrigado! Fica perto de mim, que com você aqui o Malvo não implica comigo.`,
];
const AGRADECE_MALVO = [
  (ns) => `${ns}, aí sim, parceiro! Agora eu posso descansar com a consciência tranquila.`,
  (ns) => `Valeu, ${ns}! Tu entrou pra minha lista boa. Eu não sei ler ela também, mas é a boa.`,
  (ns) => `${ns}, chegou na hora certa, moleque! Eu já tava cansado só de olhar o coroa trabalhar.`,
  (ns) => `Respeito, ${ns}! Tu trabalha melhor que o baixinho ali, e olha que eu nem tô reclamando.`,
  (ns) => `${ns}, valeu, parceiro! Com você aqui, eu fico só supervisionando. Supervisor é cargo importante.`,
];
async function enviaAgradece(it, resposta, destino, pessoas) {
  try {
    let quem = 'tio';
    if (!CENAS_JOGO.has(it.evJogo) && !it.depoisDoTurbo && jogoAtivo()) { const r = Math.random(); if (chrisAtivo() && r < .2) quem = 'chris'; else if (malvoAtivo() && r < .35) quem = 'malvo'; }
    if (quem !== 'tio') { const nomes = (pessoas && pessoas.length ? pessoas : [it]).map(x => limpaNome(x.nome)); const ns = nomes.length === 1 ? nomes[0] : nomes.length === 2 ? `${nomes[0]} e ${nomes[1]}` : `${nomes[0]}, ${nomes[1]} e ${nomes[2]}`; resposta = daPilha('agr_' + quem, quem === 'chris' ? AGRADECE_CHRIS : AGRADECE_MALVO)(ns); if (nomes.length > 1) resposta = resposta.replace(/\bvocê\b/g, 'vocês').replace(/\bTu trabalha\b/g, 'Vocês trabalham').replace(/\bTu entrou\b/g, 'Vocês entraram').replace(/\bparceiro\b/g, 'parceiros').replace(/\bmoleque\b/g, 'molecada'); }
    let buf = null, qual = quem === 'tio' ? 'fish' : quem;
    const geraVoz = (async () => { let b = null; if (quem === 'chris') return vozChris(resposta, true); if (quem === 'malvo') return vozMalvo(resposta, true); try { b = await vozFish(resposta, sessao.voz); } catch { } if (!b) { qual = 'microsoft'; try { b = await vozEdge(resposta); } catch { } } return b; })();
    buf = await Promise.race([geraVoz, new Promise(r => setTimeout(() => r(null), 12000))]);
    if (!buf) qual = 'texto';
    let audio = null;
    if (buf) { const id = randomUUID(); audios.set(id, { buf, t: Date.now() }); audio = '/audio/' + id; }
    if (!destino) sessao.ultimaFala = Date.now(); // agradecimento NÃO trava os comentários: a tela intercala 3 agradecimentos + 1 comentário
    console.log('Fala enviada: [agradece na hora' + (destino ? ' · teste' : '') + ']', it.nome, '|', resposta.slice(0, 60), '| voz:', qual);
    const fala = { quem, arroba: it.arroba || '', valor: it.valor || 0, qtd: it.qtd || 1, acao: null, vip: false, danca: false, id: randomUUID(), nome: it.nome, foto: it.foto, pergunta: '', presenteImg: it.giftImg || IMG_CENA_JOGO[it.evJogo] || IMG_CENA_JOGO.ajudante, resposta, audio, tipo: 'presente', evento: null, gift: it.gift || '', moedas: it.moedas || 1, jornaisJa: true, urgente: true, prioridadeCena: !!it.depoisDoTurbo, evJogo: it.evJogo || null, cenaId: it.cenaId || null, teste: !!destino, prioridade: false, pessoas: pessoas || null };
    if (!destino) { FALAS_PRESENTE.add(fala.id); if (FALAS_PRESENTE.size > 500) FALAS_PRESENTE.clear(); }
    if (destino) destino.emit('fala', fala); else io.emit('fala', fala);
  } catch (e) { console.log('Erro no agradecimento na hora:', e.message); }
}
// presente canônico de cada cena para o botão de teste: o servidor monta o
// item (nome/presente fixos), nunca aceita nome arbitrário vindo da tela
const PRESENTE_TESTE_CENA = {
  cafe: { gift: 'Finger Heart', moedas: 5 },
  vento: { gift: 'Tiny Dino', moedas: 10 },
  passaros: { gift: 'Slow Motion', moedas: 1 },
  carrinho: { gift: 'Capybara', moedas: 30 },
  empilhadeira: { gift: 'Hat and Mustache', moedas: 99 },
};
const AGRADECE_PEIXE = [
  (n) => `Valeu, ${n}! Chegou ajudante na peixaria! Só não leva peixe pra casa, que eu conto um por um.`,
  (n) => `${n}, obrigado! Mais uma mão cortando peixe. Avental eu não tenho pra emprestar, vai sujar a sua roupa mesmo.`,
  (n) => `Obrigado, ${n}! Esse ajudante corta peixe de graça? Então já é o funcionário do mês.`,
  (n) => `${n}, você é demais! Agora enche esse balde rapidinho, que o gelo derrete e gelo custa dinheiro.`,
  (n) => `Valeu, ${n}! Ajudante bom é esse: corta, joga no balde e não pede nem a cabeça do peixe.`,
  (n) => `Muito obrigado, ${n}! Cuidado com o cutelo, que se quebrar eu desconto do salário... que não tem.`,
];
const AGRADECE_PEIXES = [
  (n, q) => `${n}! ${q} ajudantes na peixaria?! Virou mutirão do peixe! Muito obrigado!`,
  (n, q) => `Olha isso, ${n} mandou ${q} ajudantes! Esse balde vai encher antes do gelo derreter! Obrigado!`,
  (n, q) => `${n}, ${q} ajudantes cortando peixe! Eu vou só fiscalizar, que fiscal não suja a mão. Valeu demais!`,
  (n, q) => `Valeu, ${n}! Com ${q} ajudantes eu nem preciso afiar o cutelo hoje. Economia de pedra de amolar!`,
];
const AGRADECE_AJUDANTE = [ // a pessoa que mandou É o ajudante: o tio fala direto com ela (mesquinho e economizando forças)
  (n) => `Valeu, ${n}! Você trabalha demais, cara. Vou te contratar pra pintar minha casa. Você leva a tinta e o pincel, né?`,
  (n) => `Obrigado, ${n}! Agora minhas costas velhas e cheias de artrite vão poder descansar enquanto você carrega.`,
  (n) => `${n}, você é eficiente demais! Vou te chamar pra furar um poço artesiano lá em casa, aí eu paro de pagar a conta de água.`,
  (n) => `Ô ${n}, gostei de você! Trabalha bem e não cobra nada. Você é o funcionário dos meus sonhos.`,
  (n) => `${n}, valeu! Pode carregar à vontade, que eu fico aqui supervisionando. Supervisionar não gasta sola de sapato.`,
  (n) => `Obrigado, ${n}! Domingo você tá livre? Minha calha tá entupida. A escada você traz, né?`,
  (n) => `${n}, você carrega jornal melhor que eu! Pena que se eu te contratar de verdade, vou ter que pagar.`,
  (n) => `Valeu, ${n}! Enquanto você trabalha, eu economizo a energia que eu nem ia gastar mesmo.`,
  (n) => `${n}, que braço, hein! Depois passa lá em casa pra trocar o botijão. É pertinho, uns três quarteirões.`,
  (n) => `Obrigado, ${n}! Você não come, não bebe e não pede vale-transporte. Assim eu gosto!`,
  (n) => `${n}, você é dos meus! Ajuda sem eu precisar gastar um centavo.`,
  (n) => `Ô ${n}, carrega com cuidado, que se rasgar um jornal o patrão desconta de mim. E eu desconto de você.`,
  (n) => `Valeu, ${n}! Vou te indicar pro meu vizinho. Ele também não paga ninguém.`,
  (n) => `${n}, obrigado! Minha coluna mandou dizer que te deve essa. Só não espera ela pagar.`,
  (n) => `Obrigado, ${n}! Você trabalha tanto que eu tô até cansado de te ver.`,
  (n) => `${n}, tá contratado! Salário: um tapinha nas costas e um copo d'água da torneira.`,
  (n) => `Valeu, ${n}! Se você soubesse consertar televisão, eu nem jogava a minha de 1979 fora.`,
  (n) => `${n}, que disposição! Lá em casa tem uma laje pra bater. O cimento é por sua conta, tá?`,
  (n) => `Obrigado, ${n}! Enquanto você carrega, eu respiro. E respirar ainda é de graça, então eu aproveito.`,
  (n) => `Ô ${n}, você merece um aumento! Mas vai ganhar um tapinha nas costas, que é mais barato.`,
  (n) => `${n}, valeu demais! Vê se não sua muito, que o desodorante tá caro.`,
  (n) => `Obrigado, ${n}! Depois você busca minhas compras no mercado? A pé, pra economizar gasolina.`,
  (n) => `${n}, ver você trabalhando enquanto eu descanso é a melhor parte do meu dia.`,
  (n) => `Valeu, ${n}! Você carrega, eu agradeço. Agradecer não custa nada, por isso eu agradeço bastante.`,
  (n) => `${n}, que força! Vou te emprestar pro meu cunhado. Ele me devolve? Não sei, mas de graça eu empresto.`,
  (n) => `Obrigado, ${n}! Meu joelho estalou de alegria. Ou de velho, sei lá.`,
  (n) => `${n}, você é trabalhador demais! Minha esposa vai querer que eu seja igual a você. Por favor, vai embora logo.`,
  (n) => `Valeu, ${n}! Agora sobra força pra eu apagar as luzes que as crianças deixam acesas.`,
  (n) => `${n}, obrigado! Cuidado pra não gastar o tênis, que sola nova custa dinheiro.`,
  (n) => `Ô ${n}, você trabalha rápido! Assim eu chego mais cedo em casa e economizo um lanche.`,
  (n) => `${n}, valeu! Se cansar, pode sentar no chão. Cadeira eu não empresto, que gasta o estofado.`,
  (n) => `Obrigado, ${n}! Com você aqui eu vou guardar minha energia toda pra hora do bingo.`,
  (n) => `${n}, que funcionário! Se o patrão perguntar, fui eu que carreguei, tá bom?`,
  (n) => `Valeu, ${n}! Você trabalha e eu fico com o mérito. Isso que é parceria.`,
  (n) => `${n}, obrigado! Lá em casa a pia tá pingando faz três anos. Você entende de encanamento?`,
  (n) => `Ô ${n}, você carrega jornal igual carrega as minhas esperanças: com muito esforço e de graça.`,
  (n) => `${n}, valeu! Vou te dar uma medalha. De papelão, que medalha de verdade é cara.`,
  (n) => `Obrigado, ${n}! Você trabalha tanto que eu vou até tirar um cochilo pra comemorar.`,
  (n) => `${n}, que maravilha! Você ajuda, e eu nem preciso dividir o meu sanduíche. Ele tá contadinho.`,
  (n) => `Valeu, ${n}! Pode levar devagar, que pressa gasta energia. E energia tá pela hora da morte.`,
  (n) => `${n}, obrigado! Você é tipo o Papai Noel: trabalha muito e não cobra nada de mim.`,
  (n) => `Ô ${n}, gostei do seu serviço! Volta amanhã? O horário é o mesmo e o salário também: zero.`,
  (n) => `${n}, valeu! Minha lombar tá até te mandando um beijo.`,
  (n) => `Obrigado, ${n}! Se aparecer uma vaga de emprego, eu te aviso. Mas vaga paga eu pego pra mim.`,
  (n) => `${n}, que ajuda! Vou contar pros meus filhos que existe gente que trabalha de graça. Eles não vão acreditar.`,
  (n) => `Valeu, ${n}! Você carrega o caminhão e eu carrego o peso da responsabilidade. Que é bem mais leve.`,
  (n) => `${n}, obrigado! Se quiser almoçar, tem um pão de ontem ali. Pode pegar metade.`,
  (n) => `Ô ${n}, você é forte, hein! Na mudança da minha sogra eu vou te chamar. Ela mora no quinto andar sem elevador.`,
  (n) => `${n}, valeu! Eu ia carregar esse pacote, mas você chegou primeiro. Que pena... só que não.`,
  (n) => `Obrigado, ${n}! Pode trabalhar sossegado, que eu não cobro aluguel da calçada.`,
  (n) => `${n}, que eficiência! Você devia dar aula pros meus filhos. De graça, claro.`,
  (n) => `Valeu, ${n}! Enquanto você trabalha, eu penso em como economizar ainda mais.`,
  (n) => `${n}, obrigado! Você chegou na hora certa: minhas costas tinham acabado de pedir demissão.`,
  (n) => `Ô ${n}, gosto de gente assim: chega, trabalha e não pede nem um cafezinho.`,
  (n) => `${n}, valeu! Café eu não ofereço, que o pó tá caro. Mas a água da torneira tá liberada.`,
  (n) => `Obrigado, ${n}! Vou te colocar no meu testamento. Você herda... meus jornais velhos.`,
  (n) => `${n}, que trabalhador! Quando eu ficar rico, eu te pago. Ou seja, nunca, mas obrigado!`,
  (n) => `Valeu, ${n}! Seu suor tá economizando o meu. E suor também é dinheiro, porque dá sede.`,
  (n) => `${n}, obrigado! Se o patrão te ver, fala que é meu sobrinho. Sobrinho ajuda tio de graça.`,
  (n) => `Ô ${n}, você trabalha tão bem que eu vou ficar parado só pra não atrapalhar.`,
  (n) => `${n}, valeu! Lá em casa a grama tá alta. O cortador você traz, que o meu quebrou em 1985.`,
  (n) => `Obrigado, ${n}! Vou anotar seu nome no caderninho dos meus favoritos. É o mesmo caderninho das contas.`,
  (n) => `${n}, que força de vontade! Usa essa força pra empurrar meu carro amanhã, que ele não pega de manhã.`,
  (n) => `Valeu, ${n}! Eu fico com a parte difícil: ficar de olho em você.`,
  (n) => `${n}, obrigado! Já tô sentindo meus ombros agradecendo. Eles nunca tiveram folga.`,
  (n) => `Ô ${n}, carrega aí que eu conto. Contar eu faço bem, principalmente dinheiro.`,
  (n) => `${n}, valeu! Se cair um jornal no chão, pode deixar que eu não vou abaixar pra pegar.`,
  (n) => `Obrigado, ${n}! Seu trabalho vale ouro. Pena que eu não tenho ouro, nem prata, nem nada.`,
  (n) => `${n}, que maravilha de pessoa! Me ajuda e eu nem preciso dar gorjeta.`,
  (n) => `Valeu, ${n}! Aproveita e repara como essa rua tá bonita hoje. Fui eu que varri, de graça!`,
  (n) => `${n}, obrigado! Com você carregando, eu vou ter forças pra reclamar do preço da carne.`,
  (n) => `Ô ${n}, você tá contratado de novo! Mesma vaga, mesmas condições: nenhuma.`,
  (n) => `${n}, valeu! Meu fisioterapeuta ia cobrar caro. Você saiu de graça.`,
  (n) => `Obrigado, ${n}! Lá em casa tem um guarda-roupa pra montar. O manual sumiu, mas você se vira.`,
  (n) => `${n}, que gentileza! Pode carregar pensando que eu tô aqui torcendo. Torcer é de graça.`,
  (n) => `Valeu, ${n}! Você trabalha e eu durmo tranquilo. Durmo hoje à noite, que agora eu tô vigiando.`,
  (n) => `${n}, obrigado! Esse caminhão vai encher e eu nem vou suar. Aliás, economizei até o banho.`,
  (n) => `Ô ${n}, você é rápido! Se fosse cobrar por hora, ia sair barato pra você... e caro pra mim.`,
  (n) => `${n}, valeu! Vou te dar um vale-refeição. É um bilhete escrito: vale uma refeição... na sua casa.`,
  (n) => `Obrigado, ${n}! Você carrega jornal igual eu guardo moeda: com dedicação total.`,
  (n) => `${n}, que ajuda boa! Vou pendurar sua foto na parede. A moldura você compra, tá?`,
  (n) => `Valeu, ${n}! Amanhã tem mais. Se você não vier, vou ficar triste e cansado.`,
  (n) => `${n}, obrigado! Você é tipo uma promoção: chegou na hora certa e não me custou nada.`,
  (n) => `Ô ${n}, trabalha com vontade que eu tô cronometrando. Cronômetro do celular, que é de graça.`,
  (n) => `${n}, valeu! Minhas pernas finalmente vão conhecer o descanso.`,
  (n) => `Obrigado, ${n}! Se quiser, depois você leva o lixo lá de casa. É só uns oito sacos.`,
  (n) => `${n}, que sorte a minha! Um ajudante que é você, e você que é de graça.`,
  (n) => `Valeu, ${n}! Pode carregar dois de uma vez, que eu não cobro o esforço extra.`,
  (n) => `${n}, obrigado! Eu ia ao médico pela dor nas costas. Agora economizei a consulta.`,
  (n) => `Ô ${n}, você é bom nisso! Quer trocar de emprego comigo? O salário é ruim, mas o chefe é ótimo: sou eu.`,
  (n) => `${n}, valeu! Vou te chamar pra lavar a louça lá de casa. É só a do mês, que eu deixo acumular pra economizar água.`,
  (n) => `Obrigado, ${n}! Você carrega, eu agradeço, e o patrão paga só um. Matemática perfeita.`,
  (n) => `${n}, que esforço lindo de ver! De longe, sentadinho, fica mais lindo ainda.`,
  (n) => `Valeu, ${n}! Tô até pensando em tirar férias. Você cobre meu turno, né?`,
  (n) => `${n}, obrigado! Pode deixar o boné aí no chão, que eu não vou colocar moeda nenhuma nele.`,
  (n) => `Ô ${n}, você trabalha tanto que eu vou te dar um dia de folga. Daqui a uns dez anos.`,
  (n) => `${n}, valeu! Minha esposa vai perguntar por que eu cheguei descansado. Vou dizer que foi você.`,
  (n) => `Obrigado, ${n}! Você é o tipo de amigo que eu gosto: aparece pra ajudar e vai embora sem pedir nada.`,
  (n) => `${n}, que reforço! Com você aqui eu economizo dois analgésicos por dia.`,
  (n) => `Valeu, ${n}! Lá em casa tem um sofá pra mudar de lugar. Mudo ele toda semana, porque tá sempre do lado errado.`,
  (n) => `${n}, obrigado! Seu esforço vai pro meu caderno de gratidão. Que é o verso de uma conta de luz.`,
  (n) => `Ô ${n}, carregou bonito! Se quiser, pode levar um jornal pra casa. Mas devolve amanhã, que eu vendo.`,
  (n) => `${n}, valeu! Eu ia carregar, mas o meu médico disse pra eu economizar. Ele falou do coração, eu entendi do bolso.`,
  (n) => `Obrigado, ${n}! Vou falar bem de você pra todo mundo. Falar é de graça.`,
  (n) => `${n}, que trabalhador! Se tivesse mais gente igual a você, eu nunca mais levantava dessa cadeira.`,
  (n) => `Valeu, ${n}! Pode ir com calma, que o caminhão não foge. E eu também não vou te pagar mais rápido.`,
  (n) => `${n}, obrigado! Você me poupou uns dez passos. Meu tênis agradece, que ele tá com furo.`,
  (n) => `Ô ${n}, você é o melhor investimento que eu já fiz. E eu nem investi nada!`,
  (n) => `${n}, valeu! Hoje eu vou dormir cedo pra economizar luz, e descansado graças a você.`,
  (n) => `Obrigado, ${n}! Seu trabalho é tão bom que eu vou cobrar do patrão como se fosse meu.`,
  (n) => `${n}, que maravilha! Você carregando e eu aqui, aposentado antes do tempo.`,
];
const AGRADECE_GRUPO = [ // várias pessoas mandaram ajudante juntas: o tio fala com todas ("vocês")
  (n) => `Valeu, ${n}! Com vocês de ajudante eu posso tirar férias e ainda cobrar hora extra do patrão!`,
  (n) => `${n}, que turma boa! Com vocês carregando, eu vou só apontar onde põe e fingir que tô cansado!`,
  (n) => `Obrigado, ${n}! Com vocês aqui dá pra encher o caminhão e ainda sobrar tempo pra um cochilo!`,
  (n) => `${n}! Vocês juntos trabalham mais que a prefeitura inteira! E de graça, que é o melhor!`,
  (n) => `Valeu, ${n}! Com vocês de ajudante eu vou abrir uma firma. Só não vou pagar ninguém, tá?`,
  (n) => `Olha só, ${n}! Mutirão no bairro! Depois vocês passam lá em casa pra bater a laje também?`,
  (n) => `${n}, obrigado! Com vocês, eu economizo o sapato, a lombar e ainda a água do banho!`,
  (n) => `Valeu, ${n}! Vocês carregam e eu fiscalizo. Fiscal não sua, fiscal só aponta!`,
  (n) => `${n}! Chegou a equipe toda! Agora sim dá pra pintar minha casa. Vocês levam a tinta, né?`,
  (n) => `Muito obrigado, ${n}! Com vocês de ajudante, até o patrão vai achar que eu fiquei forte!`,
  (n) => `${n}, que maravilha! Vocês trabalhando e eu aqui pensando no almoço que ninguém vai pagar!`,
  (n) => `Valeu, ${n}! Com vocês eu faço o serviço da semana numa tarde e guardo a energia da conta de luz!`,
  (n) => `${n}! Vocês são mais rápidos que fofoca no bairro! Obrigado, turma!`,
  (n) => `Obrigado, ${n}! Com vocês aqui eu já posso me aposentar. Só falta o INSS concordar!`,
  (n) => `${n}, vocês chegaram juntinhos! Parece até mutirão de igreja, só que sem o bolo no final!`,
  (n) => `Valeu, ${n}! Com vocês de ajudante dá até pra cavar a piscina lá de casa. A pá é de vocês!`,
  (n) => `${n}! Turma do barulho! Vocês carregam, eu canto, e o caminhão enche sozinho!`,
  (n) => `Obrigado, ${n}! Com essa equipe eu vou pedir aumento... pra mim, claro!`,
  (n) => `${n}, que time! Com vocês eu nem preciso tomar café pra ter energia. Economia na padaria!`,
  (n) => `Valeu, ${n}! Vocês trabalham tanto que eu vou dar uma medalha. De papelão, mas é medalha!`,
  (n) => `${n}! Com vocês aqui o patrão vai pensar que eu contratei gente. Contratei, só não pago!`,
  (n) => `Muito obrigado, ${n}! Com vocês de ajudante, eu vou consertar o telhado e o muro no mesmo dia!`,
  (n) => `${n}, obrigado! Vocês juntos levantam esse bairro! E o meu salário, quem levanta?`,
  (n) => `Valeu, ${n}! Vocês são a melhor equipe que eu nunca precisei pagar!`,
];
const AGRADECE_AJUDANTES = [
  (n, q) => `${n}! Você veio ${q} vezes?! Trabalha mais que eu num mês inteiro! Muito obrigado!`,
  (n, q) => `Olha o ${n} carregando por ${q}! Com essa disposição você constrói um puxadinho lá em casa sem eu gastar nada!`,
  (n, q) => `${n}, ${q} de uma vez! Minha lombar tá até emocionada. Obrigado, você é uma máquina!`,
  (n, q) => `Valeu, ${n}! Você trabalhando por ${q} e eu aqui de supervisor. Isso que é vida de rico!`,
  (n, q) => `${n}, obrigado! Com essa força de ${q} dá até pra cavar aquele poço artesiano e eu nunca mais pagar água!`,
  (n, q) => `${n}! ${q} de uma vez?! Vou guardar minha energia toda pra hora do bingo. Muito obrigado!`,
  (n, q) => `Ô ${n}, ${q} de graça! Se eu fosse pagar isso tudo, ia ter que vender a geladeira!`,
  (n, q) => `${n}, valeu! Você carregando por ${q}, e o meu salário continua todinho no meu bolso!`,
  (n, q) => `${n}, que mutirão! ${q} viagens e eu nem tirei a mão do bolso. Obrigado!`,
  (n, q) => `Obrigado, ${n}! Com ${q} de você trabalhando, eu posso tirar férias até o ano que vem!`,
  (n, q) => `${n}, ${q}?! Você não cansa, não? Então depois passa lá em casa, que tem uma parede pra derrubar!`,
  (n, q) => `Valeu, ${n}! Você vale por ${q} funcionários, e o melhor: nenhum deles cobra!`,
  (n, q) => `${n}, que reforço! ${q} de uma vez! Minhas costas vão ganhar até uma semana de folga!`,
  (n, q) => `Ô ${n}, ${q} vezes?! Vou te dar o título de funcionário do mês. Título só, que prêmio é caro!`,
  (n, q) => `${n}, obrigado! ${q} de você carregando, e eu economizando forças pra contar as moedinhas!`,
  (n, q) => `Valeu, ${n}! Com ${q} de você eu monto uma empresa e não pago ninguém!`,
  (n, q) => `${n}! Você trabalhou por ${q}! Se o patrão souber, ele te contrata e me manda embora. Fica quieto, tá?`,
  (n, q) => `Obrigado, ${n}! ${q} de uma vez e eu aqui, descansando de pé pra não gastar a cadeira!`,
  (n, q) => `${n}, ${q}?! Você é o sonho de todo pão-duro: trabalha muito e não cobra nada!`,
  (n, q) => `Ô ${n}, ${q} de você! Hoje eu chego em casa tão descansado que vou até lavar o carro... amanhã.`,
  (n, q) => `${n}, valeu demais! ${q} de você e o caminhão enche rapidinho. E eu nem suei a camisa, que é a única que eu tenho!`,
  (n, q) => `Obrigado, ${n}! Com ${q} de você eu podia até me aposentar. Mas aí eu ia gastar tempo à toa, né?`,
];
const AGRADECE_ENTREGA = [
  (n) => `Valeu, ${n}! Menos umas caixas de correio pra eu rodar a cidade!`,
  (n) => `${n}, obrigado! Esse jornal aí chegou mais rápido que eu de mobilete.`,
  (n) => `Muito obrigado, ${n}! Economizei gasolina nessa entrega.`,
  (n) => `${n}, você é demais! Entregou sem nem levar mordida de cachorro.`,
  (n) => `Obrigado pela força, ${n}! A mobilete agradece, ela já tá no limite.`,
  (n) => `${n}, valeu! Assim eu termino as entregas antes de acabar a gasolina.`,
  (n) => `Ô ${n}, obrigado! Uma entrega a menos é uma ladeira a menos.`,
  (n) => `${n}, muito obrigado! O leitor recebeu o jornal e eu nem saí do lugar.`,
  (n) => `Valeu, ${n}! Isso aí me poupou uma volta no quarteirão inteiro.`,
  (n) => `Obrigado, ${n}! Com essa ajuda eu chego em casa antes do jornal virar notícia velha.`,
];
const RECLAMA_CAO = [
  (n) => `${n}, você soltou cachorro atrás de mim?! Eu tô trabalhando!`,
  (n) => `${n}! Pra que cachorro? Eu não tenho nem ração pra mim!`,
  (n) => `Ô ${n}, cachorro atrás de mobilete é covardia! Essa calça é a única que eu tenho!`,
  (n) => `${n}, se esse cachorro me morder, quem paga a vacina é você, hein!`,
  (n) => `${n}... cachorro de novo? Eu acelero, mas a gasolina é contada!`,
  (n, q) => q > 1 ? `${n}! ${q} cachorros?! Eu só tenho duas canelas!` : `${n}! Mais um cachorro?! Minha canela não é osso de churrasco!`,
  (n) => `${n}, vai soltar cachorro atrás do patrão, que ele anda de carro!`,
  (n) => `Ê, ${n}! Assim eu não entrego jornal nenhum, só fujo de cachorro!`,
  (n, q) => q > 1 ? `${n}, uma matilha inteira?! Isso aqui virou corrida de galgo!` : `${n}, esse cachorro tá mais bem alimentado que eu!`,
  (n) => `${n}, quando eu pegar você, vou te fazer entregar jornal a pé!`,
];
// reclamações dos balões amarrados nas costas (fala sozinho). Nunca fala de rosa nem de presente
const BAL_RECLAMA = [ // ele sabe o que é, mas NUNCA diz o nome (nem balão, nem bexiga)
  'Isso que o chat amarrou nas minhas costas não me engana. Daqui a pouco eu tô no céu e quem paga o médico sou eu.',
  'Tô andando com isso aqui atrás e só penso no atestado. Patrão não aceita "fui levado pelo chat" como desculpa.',
  'Cada um desses que o chat amarra em mim é uma consulta no ortopedista que eu vou pagar do meu bolso.',
  'Se isso aqui me levar bem na hora do bingo, eu perco a cartela que já tava paga. Isso não se faz.',
  'Coisa colorida de graça é bonito, mas o tombo depois sai caro. Remédio pra coluna tá pela hora da morte.',
  'Olha isso aqui nas minhas costas... cada um que chega eu já faço a conta da pomada.',
  'Se eu sair voando antes do sorteio da loteria, quem confere o meu bilhete? Ninguém aqui é de confiança.',
  'Já tô até separando o dinheiro do raio-x. Isso que o chat pendurou em mim só tem cara de inocente.',
  'Esse negócio nas minhas costas tá me deixando nervoso. Eu tenho bingo às sete e não posso chegar mancando de novo.',
  'Quanto mais o chat pendura em mim, mais leve eu fico... e mais caro fica o conserto da minha cara no chão.',
  'Tô carregando esse monte de coisa colorida e ninguém me paga nem um vale-transporte pela viagem.',
  'Uma coisa eu aprendi: subir é de graça, mas descer custa uma consulta e três dias de atestado.',
  'Se o patrão me vir com isso pendurado nas costas, vai descontar do salário como "atraso por motivo aéreo".',
  'Bonito isso que o chat amarrou em mim, mas a farda rasgada do último tombo eu ainda tô costurando.',
];
const BAL_QUASE = [ // quando o cacho já está grande e ele já caiu antes
  'Espero que isso aqui atrás não chegue no limite de novo. Eu ainda tô todo quebrado da última vez!',
  'Pelo amor de Deus, chat, para de pendurar coisa em mim. Minha coluna ainda não sarou do último voo.',
  'Tá ficando coisa demais aqui nas minhas costas... eu já conheço esse filme, e no final quem cai de cara sou eu.',
  'Mais uns desses e lá vou eu pro céu de novo. E o dentista do último tombo eu ainda nem terminei de pagar.',
  'Eu sinto meus pés ficando leves... não, não, não! Eu ainda tô com o roxo do último voo!',
  'Chat, vamos com calma aí. Da última vez eu perdi o bingo e ainda paguei a pomada.',
];
function reclamaBaloes() {
  if (BAL.voo || BAL.n < 5 || jogoAtivo()) return null;
  if (BAL.voos > 0 && BAL.n >= BAL_MAX * .45 && Math.random() < .6) return daPilha('balQuase', BAL_QUASE);
  return daPilha('balReclama', BAL_RECLAMA);
}
function proximoMonologo() {
  if (Math.random() < .4) { const r = reclamaBaloes(); if (r) return r; }
  if (jogoAtivo()) {
    const c = sessao.jogo.caiu; if (c && Date.now() - c.t < 14e3) return daPilha('queda', DEPOIS_DA_QUEDA);
    // no jogo ele continua o pão-duro de sempre: só 30% das vezes fala do trabalho
    if (Math.random() < .3) {
      if (sessao.jogo.fase === 'moto') { if (!baralhoMoto.length) baralhoMoto = [...MONOLOGOS_MOTO].sort(() => Math.random() - .5); return baralhoMoto.pop(); }
      if (!baralhoJogo.length) baralhoJogo = [...MONOLOGOS_JOGO].sort(() => Math.random() - .5); return baralhoJogo.pop();
    }
  }
  if (!baralho.length) { baralho = [...MONOLOGOS]; for (let i = baralho.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [baralho[i], baralho[k]] = [baralho[k], baralho[i]]; } }
  const f = baralho.pop(), i = MONOLOGOS.indexOf(f);
  // lamento fixo por frase (assim o áudio guardado continua valendo)
  const LAMENTOS = ['Ai, ai... ', 'Ai, meu Deus... ', 'Nem me fala... ', 'Olha, sinceramente... ', 'Ah, rapaz... ', '', 'Pelo amor de Deus... '];
  return LAMENTOS[i % LAMENTOS.length] + f;
}
function frasePronta(nome, texto, tipo) {
  const n = limpaNome(nome); const t = (texto || '').toLowerCase();
  if (tipo === 'monologo') return proximoMonologo();
  if (tipo === 'presente') return sorteia([
    `Ô ${n}, obrigado! Presente bom é esse: alegria sem aparecer na fatura!`,
    `${n}, valeu! Vou guardar esse carinho junto com meus cupons de desconto.`,
    `Obrigado, ${n}! Agora posso economizar o dinheiro que eu ia gastar agradecendo.`,
    `Ai, ${n}... primeiro presente que eu ganho desde a amostra grátis de queijo do mercado. Vou guardar a vida inteira.`,
    `Meu Deus, ${n}! Vou anotar no caderninho de contas, pela primeira vez na coluna de entrada.`,
    `${n}, quase acendi a luz da sala pra comemorar... mas me segurei. Muito obrigado!`,
    `Obrigado, ${n}! Vai pra caixa de sapato debaixo da cama, com três cadeados.`,
    `Ô ${n}, meu coração bateu tão forte que gastou energia... mas por você valeu a pena!`,
    `${n}, vou até tomar um banho pra comemorar! Mas toalha não precisa lavar todo dia: você sai do banho limpo, a toalha só secou gente limpa.`,
    `Obrigado, ${n}! Vou fazer um lanche pra comemorar: pão dormido de três dias, que sempre fica mais barato.`,
    `${n}, vou comemorar lavando o cabelo! Coloco água no shampoo, chacoalho, e ainda dura mais umas três lavadas.`,
  ]);
  if (tipo === 'chegada') return sorteia([`Chegou o ${n}! Entra, mas apaga a luz do corredor pra gente economizar.`, `Bem-vindo, ${n}! Puxa uma cadeira; é de graça e já estava aqui.`, `Olha o ${n} aí! Senta na calçada, que o aluguel desse pedaço já está pago.`]);
  if (/\b(oi|ola|olá|eae|e ai|e aí|salve|fala)\b/.test(t)) return sorteia([`Oi, ${n}! Chega mais; conversa boa não gasta energia.`, `Salve, ${n}! Tudo em paz? Espero que sem boleto surpresa.`, `E aí, ${n}! Fica à vontade, só não deixa a torneira aberta.`]);
  if (/(bom dia|boa tarde|boa noite)/.test(t)) return `${t.match(/(bom dia|boa tarde|boa noite)/)[1].replace(/^./, c => c.toUpperCase())}, ${n}! Que Deus abençoe seu dia.`;
  if (/(tudo bem|como vai|como (o senhor|você|vc) (ta|tá|está|esta))/.test(t)) return sorteia([`Agora tô bem, ${n}: paguei a conta de luz que tava arrancando meus cabelos. Pera aí, já sou careca... tava tirando meu sono, então.`, `Ai, ${n}, tô levando... O boleto vence semana que vem e eu já tô contando os dias de nervoso.`]);
  if (/(onde|aonde).*(vai|indo)/.test(t)) return sorteia([`Tô indo trabalhar, ${n}. Parado eu não ganho; gastando eu perco!`, `Vou à padaria, ${n}, mas já fiz a conta: hoje o pão vai ter que valer cada centavo.`]);
  if (/(danç|danc)/.test(t)) return sorteia([`Dançar, ${n}? Ai, minha sola de sapato já tá por um fio... se gastar mais, vou ter que comprar outro.`, `Ai, ${n}, hoje não dá... trabalhei o dia inteiro, meu joelho tá cobrando juros.`]);
  if (/(idade|anos você|quantos anos)/.test(t)) return `Idade é segredo, ${n}. Só digo que tenho mais experiência que todo mundo aqui.`;
  if (/(macacão|roupa|bonito|bonita|vestindo)/.test(t)) return `Valeu, ${n}! Esse macacão dura tanto que já se pagou umas três vezes.`;
  if (/(comida|comer|almo[cç]o|jantar|favorita)/.test(t)) return `Arroz e feijão, ${n}. Enchem o prato e não esvaziam a carteira.`;
  if (/(dinheiro|rico|pobre|p[aã]o.duro|sovino|m[aã]o de vaca|gastar|comprar|caro|barato)/.test(t)) return sorteia([`Eu não sou pão-duro, ${n}; só dou ao meu dinheiro a chance de ficar comigo.` , `Caro é pagar duas vezes, ${n}. Eu economizo até no arrependimento.`]);
  if (/(de onde|mora onde|onde mora)/.test(t)) return `Moro aqui no bairro, ${n}. Já conheço cada esquina e qual mercado está com promoção.`;
  if (/(forte|músculo|musculo|bra[cç]o)/.test(t)) return `Isso aqui é músculo de trabalho, ${n}! Nada de academia cara.`;
  if (/\?$/.test(t)) return sorteia([`Boa pergunta, ${n}! Vou pensar nisso enquanto ando até a esquina.`, `Olha, ${n}, na vida a gente aprende que o importante é trabalhar e ter paciência.`]);
  return sorteia([`É isso aí, ${n}! Você tem razão.`, `Ô ${n}, gostei do seu jeito! Continua comentando aí.`, `${n}, você é dos meus! Vamos que vamos.`, `Hahaha, ${n}, você é uma figura!`]);
}

// ---------------- voz
let edge = null;
async function vozEdge(texto, tom = null) {
  try {
    if (!edge) { edge = new MsEdgeTTS(); await edge.setMetadata(EDGE_VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3); }
    const safe = texto.replace(/[<>&]/g, ' ');
    const { audioStream } = edge.toStream(safe, tom || { rate: '+4%', pitch: '-6Hz' });
    const chunks = [];
    await new Promise((res, rej) => { audioStream.on('data', c => chunks.push(c)); audioStream.on('close', res); audioStream.on('end', res); audioStream.on('error', rej); setTimeout(() => rej(new Error('timeout')), 30000); });
    const buf = Buffer.concat(chunks); if (buf.length < 500) throw new Error('áudio vazio');
    return buf;
  } catch (e) { console.log('Erro voz Microsoft:', e.message); try { edge?.close(); } catch { } edge = null; return null; }
}
// indicações de emoção para a voz do Fish (só vão para o áudio, não para a tela)
const EMOCOES = ['[worried]', '[anxious]', '[worried]', '[tired]', '[nervous]']; // uma etiqueta só (várias juntas faziam a voz engasgar)
function textoPraVoz(t) { // tira o que costuma fazer a voz engasgar: emoji, kkkk, reticências e pontuação repetida
  return String(t || '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\b(k{3,}|(ha){2,}h?|(rs){2,}|(he){2,})\b/gi, '')
    .replace(/\.{2,}|…/g, ',').replace(/([!?])[!?]+/g, '$1').replace(/,\s*([!?.])/g, '$1').replace(/[~*_#"“”]/g, '')
    .replace(/\s+,/g, ',').replace(/,{2,}/g, ',').replace(/\s{2,}/g, ' ').trim();
}
function comEmocao(texto) {
  return sorteia(EMOCOES) + ' ' + textoPraVoz(texto);
}
async function vozFish(texto, voz, semEmocao = false) {
  if (!FISH_API_KEY || !voz) return null;
  texto = semEmocao ? textoPraVoz(texto) : comEmocao(texto);
  try {
    const r = await fetch('https://api.fish.audio/v1/tts', {
      method: 'POST', signal: AbortSignal.timeout(40000),
      headers: { Authorization: `Bearer ${FISH_API_KEY}`, 'Content-Type': 'application/json', model: FISH_MODEL },
      body: JSON.stringify({ text: texto, reference_id: voz, format: 'mp3', mp3_bitrate: 64, latency: 'balanced', normalize: true }),
    });
    if (!r.ok) throw new Error('Fish ' + r.status + ' ' + (await r.text()).slice(0, 200));
    const buf = Buffer.from(await r.arrayBuffer()); if (buf.length < 500) throw new Error('áudio vazio');
    return buf;
  } catch (e) { console.log('Erro Fish:', e.message); return null; }
}

let geminiOk = null;
// Google (Gemini/Gemma): aceita VÁRIAS chaves separadas por vírgula (cada chave de um projeto diferente tem o seu próprio limite grátis).
// Descobre os modelos liberados e usa na ordem: Gemma 26B (rápido, limite grande) → Flash Lite → Gemma 31B → Flash.
// Modelo/chave que estoura o limite ou fica ocupado descansa um tempo; os outros seguem respondendo.
const CHAVES_GOOGLE = String(GEMINI_API_KEY || '').split(/[\s,;]+/).filter(Boolean);
let modelosGoogle = null; const descansoModelo = new Map(), erroModelo = new Map(), usoModelo = new Map();
async function listaModelosGoogle() {
  if (modelosGoogle) return modelosGoogle;
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=${CHAVES_GOOGLE[0]}`, { signal: AbortSignal.timeout(10000) });
    const j = await r.json();
    const ids = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
    const tam = (id) => +((id.match(/(\d+)b/) || [0, 0])[1]);
    const gemma = ids.filter(id => /^gemma/.test(id) && !/embed|nano|e2b|e4b|(^|-)1b/.test(id)).sort((a, b) => tam(a) - tam(b) || b.localeCompare(a)); // o menor (MoE) primeiro: mais rápido
    const flash = ids.filter(id => /flash|helium/.test(id) && !/image|tts|audio|live|embed|lite/.test(id));
    const lite = ids.filter(id => /flash-lite/.test(id) && !/image|tts|audio|live/.test(id));
    modelosGoogle = [...new Set([process.env.GEMINI_MODEL, gemma[0], ...lite.slice(0, 1), ...gemma.slice(1, 2), ...flash.slice(0, 2)].filter(Boolean))];
    console.log('Modelos do Google em uso (na ordem):', modelosGoogle.join(', '), '| chaves:', CHAVES_GOOGLE.length);
  } catch (e) { console.log('Não consegui listar os modelos do Google:', e.message); modelosGoogle = [...new Set([process.env.GEMINI_MODEL, 'gemini-flash-lite-latest', 'gemini-flash-latest'].filter(Boolean))]; setTimeout(() => { modelosGoogle = null; }, 300e3); }
  return modelosGoogle;
}
async function geminiTexto(pedido, max = 200, persona = PERSONA) {
  const lista = await listaModelosGoogle();
  for (const model of lista) {
    const gemma = /^gemma/.test(model);
    for (let ci = 0; ci < CHAVES_GOOGLE.length; ci++) {
      const chave = CHAVES_GOOGLE[ci], id = ci + '|' + model;
      if ((descansoModelo.get(id) || 0) > Date.now()) continue;
      let pulaModelo = false;
      for (const semPensar of gemma ? [false] : [true, false]) {
        try {
          const cfg = { maxOutputTokens: semPensar || gemma ? max * 2 : max * 2 + 1200, temperature: .95 }; if (semPensar) cfg.thinkingConfig = { thinkingBudget: 0 };
          const body = gemma
            ? { contents: [{ role: 'user', parts: [{ text: `INSTRUÇÕES DO PERSONAGEM (siga sempre):\n${persona}\n\n---\n${pedido}` }] }], generationConfig: cfg } // Gemma não aceita instrução de sistema separada
            : { systemInstruction: { parts: [{ text: persona }] }, contents: [{ role: 'user', parts: [{ text: pedido }] }], generationConfig: cfg };
          const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${chave}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(6000) });
          if (r.status === 400 && semPensar) continue;
          if (r.status === 503 || r.status === 500) { descansoModelo.set(id, Date.now() + 90e3); erroModelo.set(id, r.status + ' ocupado'); pulaModelo = true; break; } // ocupado: vale para todas as chaves
          if (r.status === 429) { const txt = await r.text(); const dia = /per ?day|PerDay|daily/i.test(txt); descansoModelo.set(id, Date.now() + (dia ? 3 * 3600e3 : 60e3)); erroModelo.set(id, '429 ' + (dia ? 'acabou o limite do dia' : 'limite do minuto')); console.log('Limite', dia ? 'do DIA' : 'do minuto', 'no modelo', model, 'chave', ci + 1); break; }
          if (r.status === 404 || r.status === 400 || r.status === 403) { const txt = (await r.text()).slice(0, 200); descansoModelo.set(id, Date.now() + (r.status === 404 ? 24 * 3600e3 : 10 * 60e3)); erroModelo.set(id, r.status + ': ' + txt); console.log('Modelo', model, r.status, txt); break; }
          if (!r.ok) throw new Error(r.status + ' ' + (await r.text()).slice(0, 200));
          const j = await r.json(); const t = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text).join('').trim();
          if (t) { erroModelo.delete(id); usoModelo.set(id, (usoModelo.get(id) || 0) + 1); if (geminiOk !== id) { geminiOk = id; console.log('IA do Google usando', model, 'chave', ci + 1); } return t; }
          erroModelo.set(id, 'resposta vazia'); break;
        } catch (e) { descansoModelo.set(id, Date.now() + 90e3); erroModelo.set(id, 'falhou: ' + e.message); console.log('Erro Google', model, e.message); pulaModelo = true; break; }
      }
      if (pulaModelo) break;
    }
  }
  console.log('IA do Google sem resposta agora: usando frase pronta');
  return '';
}
// pergunta simples pra IA (sem os extras dos comentários)
async function iaTexto(pedido, max = 200, persona = PERSONA) {
  if (!OPENAI_API_KEY && process.env.IA_FALSA) return persona !== PERSONA ? 'Ana, tu tá na minha lista. Não sei ler ela, mas tu tá.' : [...pedido.matchAll(/\d+\) ([^:]+):/g)].map(m => m[1] + ', resposta rápida de teste aqui.').join(' || '); // só pra testar no computador do Claude
  if (!chaveOpenAI()) return GEMINI_API_KEY ? geminiTexto(pedido, max, persona) : '';
  for (const model of [...new Set([OPENAI_MODEL, 'gpt-4o-mini'])]) {
    try {
      const body = { model, messages: [{ role: 'system', content: persona }, { role: 'user', content: pedido }] };
      if (/^gpt-5/.test(model)) body.max_completion_tokens = max * 2; else { body.max_tokens = max; body.temperature = .9; }
      const r = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${chaveOpenAI() || OPENAI_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(12000) });
      if (r.status === 404 || r.status === 400) continue;
      if (r.status === 429 || r.status === 401) { const txt = await r.text(); if (r.status === 401 || semCreditoOpenAI(chaveOpenAI(), txt)) { if (r.status === 401) pausaChaveOpenAI.set(chaveOpenAI(), Date.now() + 3600e3); if (chaveOpenAI()) continue; break; } }
      if (!r.ok) throw new Error('OpenAI ' + r.status);
      const j = await r.json(); const t = j.choices?.[0]?.message?.content?.trim(); if (t) return t;
    } catch (e) { console.log('Erro OpenAI (rajada):', e.message); break; }
  }
  if (GEMINI_API_KEY) return geminiTexto(pedido, max, persona);
  return '';
}

// ---------------- fila de falas
const cacheVoz = new Map(); // áudio das frases prontas, para não chamar o Fish de novo
const GATILHOS = {
  sentar: /cans|descans|senta|pausa|exaust|anda muito|andar tanto|anda tanto|para de andar|parar de andar|n[aã]o para de andar|pernas? (doendo|d[oó]i)/,
  capoeira: /perig|briga|brigar|ladr|assalt|luta|lutar|valent|bandid|treta|porrada/,
  alongar: /academia|exerc[ií]c|alonga|pregui[cç]|dor nas costas|malha[rç]|treino/,
  flutuar: /m[aá]gica|milagre|voar|voa\b|levita|flutua/,
};
const DESC_ACAO = {
  sentar: 'Você vai SENTAR num caixote pra descansar um pouco agora (ex.: "Você tem razão, melhor fazer uma pausa pra recuperar as energias antes do segundo turno.")',
  capoeira: 'Você vai fazer uns movimentos de CAPOEIRA agora (ex.: "Que perigoso nada, eu sei lutar capoeira!")',
  alongar: 'Você vai se ALONGAR agora, esticando os braços',
  flutuar: 'Você vai FLUTUAR no ar agora, como mágica',
  bravo: 'Você está BRAVO e indignado agora',
};
// histórias de presente: baralho (só repete depois de usar todas), às vezes improvisa uma nova
let baralhoHist = [];
function proximaHistoria() {
  if (!baralhoHist.length) { baralhoHist = [...HISTORIAS]; for (let i = baralhoHist.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [baralhoHist[i], baralhoHist[k]] = [baralhoHist[k], baralhoHist[i]]; } }
  return baralhoHist.pop();
}
const CHANCE_HISTORIA = Number(process.env.CHANCE_HISTORIA || 0); // histórias longas desligadas (pra religar: CHANCE_HISTORIA=0.2 no Render)
const INTERVALO_HISTORIA = 75e3; // no mínimo 75 s entre uma história e outra
const ABERTURAS_GRANDE = [
  (n, q) => `Meu Deus do céu, ${n}! ${q}?!`,
  (n, q) => `Para tudo, gente! Olha o que ${n} fez: ${q}!`,
  (n, q) => `Eu vou desmaiar... ${q}, ${n}?!`,
  (n, q) => `Socorro! ${q}, ${n}?! Pera que eu vou sentar...`,
  (n, q) => `${n}?! ${q}?! Alguém segura meu coração!`,
  (n, q) => `Misericórdia, ${n}... ${q}! Nem no meu casamento eu ganhei isso!`,
]
// expressões pra ele não repetir sempre "vou comemorar"
const VERBOS_PRESENTE = ['vou comemorar', 'isso merece', 'pra festejar', 'hoje vou me dar um luxo', 'pra marcar esse dia', 'vou fazer uma extravagância', 'vou celebrar', 'hoje é dia de', 'vou me presentear também', 'isso pede', 'pra não passar em branco', 'vou fazer uma loucura'];
function montaAgradece(it) {
  let f = it.frase;
  if (it.formato === 'chama' && /[:…]$|\.\.\.$/.test(it.abertura)) f = f[0].toLowerCase() + f.slice(1);
  if (it.formato === 'fim') return `${f} ${it.fecho}`;
  return `${it.abertura} ${f}`;
}
// tira da "pilha embaralhada": só repete depois de usar todos
function daPilha(chave, lista) {
  sessao.pilhas = sessao.pilhas || {};
  let p = sessao.pilhas[chave];
  if (!p || !p.length) { p = sessao.pilhas[chave] = lista.map((x, k) => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(x => x[1]); if (sessao.pilhas['ult_' + chave] === p[0] && p.length > 1) p.push(p.shift()); }
  const k = p.shift(); sessao.pilhas['ult_' + chave] = k; return lista[k];
}
// fechamentos com o nome (quando o nome vai no fim)
const FECHA_AGRADECE = [
  (n) => `Valeu, ${n}!`, (n) => `Isso tudo graças a você, ${n}.`, (n) => `Deus te pague, ${n}, porque eu não posso.`,
  (n) => `Obrigado, ${n}, de coração... e de bolso.`, (n) => `Você é dos meus, ${n}!`, (n) => `${n}, a família toda vai saber disso.`,
  (n) => `Tô te devendo essa, ${n}... mas não cobra, tá?`, (n) => `Obrigado por lembrar de mim, ${n}.`, (n) => `${n}, você é patrimônio do bairro!`,
  (n) => `Esse dia vai pro meu caderninho, ${n}.`, (n) => `Valeu pelo reconhecimento, ${n}!`, (n) => `Gente, palmas pro ${n}!`,
  (n) => `Nunca vou esquecer, ${n}. Nem que eu quisesse: eu anoto tudo.`, (n) => `${n}, você salvou meu dia.`, (n) => `Obrigado pela força, ${n}!`,
  (n) => `É por isso que eu gosto de você, ${n}.`, (n) => `${n}, vou contar isso até pros netos.`, (n) => `Muito obrigado, ${n}. Vou até sorrir de graça hoje.`,
];
// ${n} no meio: começa chamando a pessoa e emenda a frase
const CHAMA_AGRADECE = [(n) => `${n}, olha só:`, (n) => `Sabe o que eu vou fazer, ${n}?`, (n) => `${n}, presta atenção:`, (n) => `Ô ${n}, escuta essa:`, (n) => `${n}, você não sabe o bem que fez:`, (n) => `Pois é, ${n}...`, (n) => `${n}, vou te contar:`, (n) => `Agora sim, ${n}!`];
const ABERTURAS_PRESENTE = [
  (n) => `${n}, você não existe!`,
  (n) => `Gente, olha o que ${n} acabou de fazer!`,
  (n) => `${n}, assim você me desmonta...`,
  (n) => `Meu coração, ${n}...`,
  (n) => `Eu não acredito, ${n}!`,
  (n) => `Valeu demais, ${n}!`,
  (n) => `Olha só quem lembrou de mim: ${n}!`,
  (n) => `Muito obrigado por lembrar de mim, ${n}!`,
  (n) => `Valeu pelo reconhecimento, ${n}!`,
  (n) => `Misericórdia, ${n}...`,
  (n) => `Que gesto bonito, ${n}!`,
  (n) => `${n}, Deus te pague... porque eu não posso!`,
  (n) => `Muito obrigado pela força, ${n}!`,
  (n) => `${n}, tô até sem palavras...`,
  (n) => `Ôôô ${n}! Você é dos meus!`,
  (n) => `Gente, ${n} tá rico!`,
  (n) => `${n}, a família toda vai saber disso!`,
  (n) => `Olha a generosidade de ${n}!`,
  (n) => `${n}, você salvou meu dia!`,
  (n) => `Aí sim, ${n}!`,
  (n) => `Ah, ${n}... vou guardar esse momento!`,
  (n) => `Obrigado pelo carinho, ${n}!`,
]
const PINQUI_PRESENTE = [
  'você vai mostrar o presente pro Pinqui Bobi Jei, que na escola defendia você dos valentões; ninguém ousava mexer nas coisas do tio',
  'quando eram crianças, o Pinqui Bobi Jei enfrentou três valentões pra proteger um presente seu, e voltou sem um fio de cabelo fora do lugar',
  'você vai guardar o presente com o mesmo cuidado que o Pinqui Bobi Jei guardava o seu lanche na escola (em troca da metade menor)',
  'o Pinqui Bobi Jei, seu melhor amigo de infância, ia ficar orgulhoso: ninguém mexe no que é do tio',
  'você vai contratar o Pinqui Bobi Jei como segurança do presente, pagando do mesmo jeito de sempre: com a metade menor do lanche',
];
// pedido de salve/oi para outra pessoa: recusa pronta (não lê o nome pedido, que pode ser pegadinha)
const RE_SALVE = /\b(salve|salv[ãa]o|oi|ol[áa]|al[ôo]|abra[çc]o|beij[oã]o?|beijinho)\s+(pr[ao]s?|para|pr[ao]|ao?s?|à)\s+(?!(mim|eu|voc[eê]|vc|tu|tod[oa]s?|todo mundo|galera|geral|chat|live|tio)(?![\wÀ-ú]))\S/i;
const RECUSA_SALVE = [
  (n) => `Hahaha, desculpa, ${n}, mas não posso mandar oi nem salve. Tá cheio de gaiatinho aqui na live querendo trollar o tio, então não posso correr o risco, sabe como é, né?`,
  (n) => `Ah, ${n}, salve eu não mando mais! Já caí em cada nome esquisito aqui que o tio aprendeu a lição.`,
  (n) => `Hahaha, boa tentativa, ${n}! Mas salve pra outra pessoa eu não mando, que esse chat tá cheio de espertinho querendo me fazer falar besteira.`,
  (n) => `${n}, eu até queria, mas desde que um gaiato me fez ler um nome todo torto, salve aqui só pra quem tá comentando. Então: salve pra você!`,
  (n) => `Olha, ${n}, eu sei que você é gente boa, mas tem uns engraçadinhos que juntam os nomes pra fazer o tio passar vergonha. Salve pros outros, não mando não!`,
  (n) => `Hahaha, ${n}, essa eu conheço! Mando salve pra um, o nome junto vira besteira e quem paga o mico é o tio. Prefiro economizar no salve também.`,
  (n) => `${n}, salve é que nem dinheiro: o tio não distribui pra qualquer um... principalmente com esse tanto de gaiatinho na live.`,
  (n) => `Desculpa, ${n}, regra nova do bairro: o tio não manda oi nem salve pra ninguém, que tem muito trollzinho por aqui. Mas pra você, que comentou, um abraço!`,
  (n) => `Hahaha, ${n}, já me pegaram tanto com isso que agora o tio não manda salve nem oi. Gato escaldado tem medo de água fria... e da conta de água também.`,
  (n) => `Ah, ${n}, se eu começar a mandar salve, aparece um gaiato com nome torto e o tio vira piada no bairro. Esse risco eu não corro!`,
];
let baralhoSalve = [];
function recusaSalve(nome) {
  if (!baralhoSalve.length) baralhoSalve = RECUSA_SALVE.map((_, k) => k).sort(() => Math.random() - .5);
  return RECUSA_SALVE[baralhoSalve.pop()](limpaNome(nome));
}
// o tio nunca fala o nome do presente (o TikTok pode restringir): troca por "presentão"
function semNomeDePresente(t, nomePresente) {
  const nomes = ['rosas?', 'capivaras?', 'capybaras?', 'tiny din[oy]s?', 'mini din[oy]s?', 'dinossauros?', 'din[oy]s?', 'finger hearts?', 'roses?', 'leão', 'leões', 'universo', 'galáxia', 'donuts?', 'corgis?'];
  const base = String(nomePresente || '').replace(/\s*x\d+$/i, '').trim();
  if (base.length > 2) nomes.unshift(base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pal = '(' + nomes.join('|') + ')(?![\\wÀ-ú])';
  // artigo feminino antes do nome vira masculino ("uma rosa" -> "um presentão")
  const FEM = { uma: 'um', a: 'o', essa: 'esse', dessa: 'desse', da: 'do', pela: 'pelo', nessa: 'nesse', minha: 'meu', sua: 'seu', as: 'os', essas: 'esses', umas: 'uns', das: 'dos', pelas: 'pelos' };
  t = t.replace(new RegExp('(?<![\\wÀ-ú])(uma|a|essa|dessa|da|pela|nessa|minha|sua|as|essas|umas|das|pelas)\\s+' + pal, 'gi'), (m, art, nm) => { const f = FEM[art.toLowerCase()] || art; return (/^[A-ZÀ-Ú]/.test(art) ? f[0].toUpperCase() + f.slice(1) : f) + ' ' + (/s$/i.test(nm) && !/^(universo|leão)$/i.test(nm) ? 'presentões' : 'presentão'); });
  t = t.replace(new RegExp('(?<![\\wÀ-ú])' + pal, 'gi'), (nm) => /s$/i.test(nm) ? 'presentões' : 'presentão');
  return t.replace(/\s+/g, ' ');
}
// grito do tio quando o patrão joga ele no caminhão (gerado com a voz dele uma vez e guardado)
const GRITOS = ['Aaaaaaahhhh! Ooowww!', 'Aaaaahhhhh! Aiii, ooowww!', 'Uaaaaahhh! Ooooww, minha coluna!'];
const GEMIDOS = ['Aiii... minhas costas... ai, ai, ai...', 'Ooowww... quebrei tudo... ai, minha coluna...', 'Aiai... meu Deus... acho que entortei a farda...']; // depois da queda do touro
const gritoCache = new Map();
// modo jogo: o tio xingando o cachorro e reclamando do tombo (voz guardada; cada frase só é gerada uma vez)
const GRITOS_JOGO = {
  tchauEmp: ['Valeu pela ajuda, parceiro! Aproveita a praia!', 'Obrigado pela força! Vai lá curtir o mar!', 'Valeu demais! Boa praia pra você!'],
  ventoEstranha: ['Ué... que vento é esse?', 'Hum... tá ventando de repente. Estranho...', 'Que ventinho esquisito é esse aí?'],
  ventoForte: ['Ai, ai, ai! Que ventania! Não consigo andar!', 'Segura, Julius! Esse vento tá me empurrando!', 'Meu Deus, que vento! Eu ando e não saio do lugar!'],
  ventoLevou: ['Meus jornais! O vento tá levando meus jornais!', 'Não! Volta aqui, jornal! Era tudo contado!', 'Ai, meu Deus! Lá se vai o meu trabalho todinho!'],
  pausaDanca: ['Ninguém tá olhando... uma dancinha rápida!', 'Pausa pro ritmo! Patrão não tá vendo!', 'Aí, chat, olha esse passinho de graça!', 'Trabalho e dança, tudo pelo mesmo salário!'],
  pausaAlonga: ['Ai, minhas costas... esse emprego ainda me mata.', 'Deixa eu esticar aqui, que a coluna já tá rangendo.', 'Uff... alongamento é de graça, pelo menos isso.'],
  pausaTchau: ['Ô pessoal da live! Tão me vendo trabalhar, né? Ajuda aí!', 'Oi, chat! Tô aqui no batente, ó!', 'Alô, alô, quem chegou agora? Bem-vindo!'],
  pausaComemora: ['Isso! Mais um pacote! Tô voando hoje!', 'Olha a produtividade! Quero aumento!'],
  pausaBravo: ['Dois mil jornais! Quem inventou esse jornal tão pesado?!', 'Esse caminhão não enche nunca! Que absurdo!', 'E o salário que é bom, nada! Só trabalho!'],
  ventoLevou2: ['Pronto... agora vou ter que carregar tudo de novo. Que prejuízo!', 'Lá se foram meus jornais... e o patrão vai descontar de mim!'],
  ventoPoste: ['Socorro! Eu vou sair voando! Segura no poste, Julius!', 'Não solta, Julius, não solta! O vento vai me levar!', 'Ai, meus jornais! Tão voando tudo!'],
  passarosCeu: ['Ué... que nuvem escura é aquela lá no céu?!', 'Minha Nossa Senhora... aquilo ali é passarinho?! É muito passarinho!', 'Eita! O que é aquilo vindo lá de cima?!'],
  passarosBanca: ['Não! Na minha banca não! Saiam daí!', 'Ei, ei! Isso é jornal, não é comida! Larga isso!', 'Socorro! Tão roubando meus jornais!'],
  passaros: ['Sai! Sai daqui, passarada! Xô! Xô!', 'Ai! Que tanto de passarinho é esse?! Sai da minha careca!', 'Xô, xô! Vai bicar o patrão, que ele é mais gordo!'],
  passaros2: ['Para, para! Eu não sou ninho! Sai daqui!', 'Ai, minha careca! Isso aqui não é pista de pouso!'],
  passarosFoge: ['Ei! Volta aqui, seus ladrões! Esses jornais são meus!', 'Devolve meu jornal, passarada sem vergonha!', 'Ladrões! Pássaros ladrões! Volta aqui!'],
  freio: ['Ué! Que freada foi essa?! Quem é que chegou aí?', 'Nossa, que barulho foi esse? Quase me mata do coração!'],
  empilhadeira: ['Que barulho é esse? Quem será que apareceu pra ajudar?', 'Ué... que motor é esse? Quem será que vem aí?'],
  derrubado: ['Ai, minha coluna! Quase me atropelou!', 'Ai! Que vento foi esse?! Passou raspando em mim!', 'Ai, ai... ajuda é bom, mas não precisa me derrubar!'],
  passaro: ['Pássaro ladrão! Devolve meu jornal!', 'Ei! Pássaro ladrão! Isso aí não é comida!', 'Volta aqui, pássaro ladrão! Esse pacote é contado!', 'Pássaro ladrão! Vai roubar do patrão, que ele tem mais!'],
  vento: ['Ô ventania! Meus jornais!', 'Segura, segura! Lá se vai o jornal!', 'Ai, meu Deus, que vento é esse?!', 'Volta aqui, jornal! Vento sem vergonha!'],
  cachorro: ['Sai pra lá, cachorro! Essa calça é a única que eu tenho!', 'Xô! Vai morder o patrão, que ele tem plano de saúde!', 'Cachorro, eu não tenho nem pra mim, imagina pra você!', 'Sai daqui, totó! Essa canela já tá toda remendada!', 'Vai pra casa, cachorro! Eu não tenho dinheiro pra vacina!', 'Para de correr atrás de mim! Gasolina tá cara!'],
  mordida: ['Ai! Mordeu minha canela! Cachorro sem vergonha!', 'Ai, ai! Essa calça era nova! Comprei em mil novecentos e oitenta!', 'Ai! Agora vou ter que pagar vacina! Cachorro miserável!'],
  queda: ['Ai, minha coluna! Remédio tá caro!', 'Ai! Quem botou isso no meio da rua?!', 'Ooow... a farda! Agora vou ter que costurar!', 'Ai, ai... ainda bem que o chão é de graça...', 'Ai! Minha mobilete! Peça não dá em árvore!'],
};
async function gritoAudio(lista = GRITOS) {
  const t = lista[Math.floor(Math.random() * lista.length)], chave = sessao.voz + '|' + t;
  let id = gritoCache.get(chave);
  if (id && audios.has(id)) return '/audio/' + id;
  let b = await vozFish(t, sessao.voz); if (!b) b = await vozEdge(t); if (!b) return null;
  id = randomUUID(); audios.set(id, { buf: b, t: Date.now() + 864e5 }); gritoCache.set(chave, id); return '/audio/' + id;
}
// o que o tio grita brigando com o patrão dentro do caminhão (voz guardada, sai na hora)
const BRIGA = ['Toma essa, patrão! Pra aprender que hoje é meu dia de folga!', 'Isso é pra você aprender a não me obrigar a trabalhar hoje!', 'Toma essa, patrão! Folga é sagrada!', 'Toma! Hoje eu não trabalho nem a pau!', 'Isso é pra aprender a respeitar minha folga, patrão!', 'Toma essa! Eu avisei que hoje é folga!'];
// nomes de quem mandou presente há pouco: as falas guardadas (que vão de exemplo pra IA) ficam sem nome, e se a IA trocar o nome, corrige
const NOMES_REC = [];
function semNomes(t) { let x = t || ''; for (const n of NOMES_REC) if (n.length > 2) x = x.replace(new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), 'Fulano'); return x; }
function nomeCerto(t, nome) {
  if (!t) return t; const certo = limpaNome(nome);
  for (const n of NOMES_REC) if (n.length > 2 && n.toLowerCase() !== certo.toLowerCase()) t = t.replace(new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), certo);
  return t.replace(/\bFulano\b/g, certo);
}
// filtro final (vale pra tudo que ele fala): sem nome de presente do TikTok e sem a palavra "presente"
// "balão"/"bexiga" nunca: se a IA deixar escapar, vira um jeito indireto ("isso aqui")
const RE_BAL = /\b(?:(?:o|a|os|as|um|uma|uns|umas|esse|essa|esses|essas|este|esta|estes|estas|desse|dessa|desses|dessas|nesse|nessa|nesses|nessas|do|da|dos|das|no|na|nos|nas|pelo|pela|pelos|pelas|meu|minha|meus|minhas|seu|sua|seus|suas|tanto|tanta|tantos|tantas|muito|muita|muitos|muitas|vários|várias|quantos|quantas|todos|todas)\s+)?(bal[ãa]o|bal[õo]es|bexigas?|bolas? de g[áa]s)(?![\wÀ-ú])/gi;
function semBalao(t) {
  const casa = (m, r) => m[0] === m[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
  return t.replace(RE_BAL, (m, pal) => casa(m, /^(bal[õo]es|bexigas|bolas)/i.test(pal) ? 'essas coisas aqui' : 'isso aqui'));
}
function semPresente(t) {
  if (!t) return t;
  t = semBalao(t).replace(/humilha[çc][ãa]o/gi, (m) => m[0] === 'H' ? 'Vergonha' : 'vergonha').replace(/humilha[çc][õo]es/gi, 'vergonhas').replace(/humilhante/gi, 'vergonhoso'); // "humilhação" pode dar restrição
  return t
    // rótulos de partes que a IA às vezes escreve ("PARTE 1:", "Parte 02 -")
    .replace(/(^|[\s"'«(])\(?\s*part[e]?\s*0?\d+\s*\)?\s*[:.\-–—)]+\s*/gi, '$1').replace(/^\s+/, '')
    // palavrão nunca (a live pode tomar restrição)
    .replace(/\b(porra|caralho|caralhos|merda|bosta|puta|putas|puto|fod[ae]r?|fodido|cacete|desgraça|desgraçad[oa]|viad[oa]|cuz[aã]o|arrombad[oa]|piroca|buceta|cu)\b/gi, (m) => m[0] === m[0].toUpperCase() ? 'Caramba' : 'caramba')
    .replace(/\b([Pp]el[ao]s?|[Dd][ao]s?|[Nn][ao]s?|[Ee]ss[ae]s?|[Ee]st[ae]s?|[Uu]ma?|[Ss]ua|[Ss]eu|[Tt]ua|[Tt]eu|[Aa]|[Oo])\s+(rosas?|[Rr]oses?|capivaras?|[Cc]apybaras?|trevos?|caracol|caracóis|dinos?)\b/g, (m, art) => { let a = art.toLowerCase(); if (/^(pel|d|n|ess|est)/.test(a)) a = a.replace(/a(s?)$/, (x, p) => (/^(ess|est)/.test(a) ? 'e' : 'o') + p); else if (a === 'uma') a = 'um'; else if (a === 'sua' || a === 'tua') a = a[0] + 'eu'; else if (a === 'a') a = 'o'; if (art[0] === art[0].toUpperCase()) a = a[0].toUpperCase() + a.slice(1); return a + ' carinho'; })
    .replace(/\b(finger heart|heart me|tiny din[oy]|mini dino|capybara|slow[ -]?motion|show motion|shamrock|roses?|galaxy|universe|tiktok gift)\b/gi, 'carinho')
    .replace(/\bpresent[ãa]o\b/gi, (m) => m[0] === 'P' ? 'Baita agrado' : 'baita agrado').replace(/\bpresentões\b/gi, 'agrados')
    .replace(/\bpresentes\b/gi, (m) => m[0] === 'P' ? 'Agrados' : 'agrados').replace(/\bpresente\b/gi, (m) => m[0] === 'P' ? 'Agrado' : 'agrado');
}
async function brigaFala() {
  const t = BRIGA[Math.floor(Math.random() * BRIGA.length)], chave = sessao.voz + '|' + t;
  let id = gritoCache.get(chave);
  if (!(id && audios.has(id))) { let b = await vozFish(t, sessao.voz); if (!b) b = await vozEdge(t); if (!b) return { briga: t, audioBriga: null }; id = randomUUID(); audios.set(id, { buf: b, t: Date.now() + 864e5 }); gritoCache.set(chave, id); }
  return { briga: t, audioBriga: '/audio/' + id };
}
// ---------- presentes com evento no jogo (pelo valor de UMA unidade do presente)
// 1-4 moedas: agradecimento normal | 5-9: garça faz cocô na farda | 10-29: caminhão do patrão | 30+: entra no bairro (anda junto)
// 30+: touro dá uma chifrada no tio (a pessoa vem montada nele)
function eventoDoPresente(moedas) { return moedas >= 30 ? 'touro' : moedas >= 10 ? 'patrao' : moedas >= 5 ? 'garca' : null; }
// cada efeito especial só vem com o SEU presente (pelo nome); qualquer outro presente, de qualquer valor, é agradecimento normal
const eventoPorNome = (nome) => eventoForaJogo(nome); // mapa único em presentes-mapa.js (IMG_EVENTO também vem de lá)
const TURMA_MAX = 10;
function pedidoEvento(n, it) {
  const recentes = (sessao.eventosFalas[it.evento] || []).join(' | ') || 'nenhuma';
  if (it.evento === 'garca') {
    if (!it.garcaLugares) it.garcaLugares = Array.from({ length: Math.max(1, Math.min(3, it.qtd || 1)) }, () => Math.random() < .35 ? 'careca' : 'farda');
    const naCareca = it.garcaLugares.includes('careca'), naFarda = it.garcaLugares.includes('farda'), varias = it.garcaLugares.length > 1;
    const onde = naCareca && naFarda ? 'uma fez cocô bem no alto da sua CARECA e a outra na sua farda (o uniforme de trabalho)' : naCareca ? `fez${varias ? 'ram' : ''} cocô bem no alto da sua CARECA (não na roupa)` : `fez${varias ? 'ram' : ''} cocô bem na sua farda (o seu uniforme de trabalho)`;
    const prejuizo = naCareca && !naFarda ? 'reclamando do prejuízo de ter que gastar xampu pra lavar a careca (xampu caro, água, toalha...) — NÃO fale de farda, roupa ou uniforme' : naCareca ? 'reclamando do prejuízo em dobro: xampu pra lavar a careca e sabão pra lavar a farda' : 'reclamando do prejuízo de ter que limpar a farda (sabão, água, amaciante, lavar à mão, conta de água, tempo de folga perdido...)';
    return `${varias ? `${it.garcaLugares.length} garças acabaram de passar voando, uma atrás da outra, e` : 'Uma garça acabou de passar voando e'} ${onde}, e foi ${n} quem mandou (com um presente). Reaja com RAIVA de verdade, falando direto com ${n} pelo nome E também xingando a garça de um jeito leve e engraçado (ex.: "garça miserável, devia te prender numa gaiola!", "passarinho sem educação"; nada pesado, sem palavrão, sem violência contra o bicho), ${prejuizo}, com um exagero de pão-duro. Uma ou duas frases, até 30 palavras. Não agradeça. Seja original e NÃO repita nem imite estas reclamações recentes: ${recentes}`;
  }
  if (it.evento === 'patrao') return `Responda em TRÊS partes separadas por "||" (exatamente duas barras). PARTE 1 (até 18 palavras): o caminhão de jornal do seu PATRÃO acabou de parar do seu lado pra te levar de volta ao trabalho no seu descanso, e foi ${n} quem chamou o patrão (com um presente): COMECE pelo nome da pessoa e reclame com raiva, falando direto com ela (ex.: "${n}, você inventa de chamar meu patrão?! Sai fora, eu não vou nada! Não posso descansar cinco minutos que já me botam pra trabalhar!"). PARTE 2 (até 10 palavras): o patrão te agarrou pela gola e pela calça e está te carregando pro caminhão: grite com o patrão, se debatendo (ex.: "Me solta! Me solta, patrão! Eu não quero trabalhar hoje!"). PARTE 3 (até 18 palavras): você brigou com o patrão dentro do caminhão, saiu com o olho roxo, subiu no teto do caminhão e pulou de cara no chão pra fugir; ainda dolorido, reclame com ${n} pelo nome, dizendo que hoje é sua folga e pra nunca mais chamar o patrão (ex.: "Tá vendo, ${n}? Olho roxo e cara no chão! Hoje é minha folga, nunca mais chama meu patrão!"). Não agradeça. Seja original e NÃO repita nem imite estas falas recentes: ${recentes}`;
  if (it.evento === 'diva') return `Responda em TRÊS partes separadas por "||" (exatamente duas barras). Contexto: ${n} mandou um presente que te obrigou a vestir um vestido rosa e uma peruca loira e dançar uma música de discoteca no meio da rua. Você está MORTO de vergonha e com raiva de ${n}, mas dança mesmo assim, contrariado. PARTE 1 (até 20 palavras): COMECE pelo nome ${n} e reclame, envergonhado e bravo (ex.: "${n}! Que vergonha! Meus vizinhos tão vendo isso!"). PARTE 2 (até 25 palavras): ainda dançando, continue reclamando com ${n}, do seu jeito pão-duro (ex.: peruca alugada, vestido que nem é seu, que não vai pagar o aluguel da roupa, que nunca mais sai de casa). PARTE 3 (até 25 palavras): a música acabou e você já tirou o vestido e voltou pro seu macacão; ainda envergonhado e bravo, reclame com ${n} pelo nome da vergonha que passou na frente do bairro inteiro e peça pra NUNCA mais fazer isso, do seu jeito pão-duro (ex.: "${n}, nunca mais me faz passar uma vergonha dessas! O bairro inteiro viu! Da próxima vez manda só um bom dia!"). A graça é a vergonha DELE de estar assim; nunca zombe de quem usa vestido ou peruca, nem de mulheres, nem de ninguém. Nada pesado, sem palavrão. Não agradeça e não fale de presente. Seja original e NÃO repita estas falas recentes: ${recentes}`;
  if (it.evento === 'voo') return `Responda em DUAS partes separadas por "||" (exatamente duas barras). Contexto: o chat ficou amarrando bolas de gás coloridas nas suas costas e agora são TANTAS que elas te levantaram do chão e você está voando lá no alto do céu, pendurado, sem controle. Quem amarrou o último balão foi ${n}. PARTE 1 (até 30 palavras): lá no alto, EUFÓRICO e desesperado, esperneando, frases curtas e rápidas cheias de exclamação, reclamando com o CHAT (fale "chat" ou "pessoal") e com ${n} pelo nome, misturando medo de altura com mania pão-duro (táxi pra voltar, dia de trabalho perdido, farda, quem vai pagar o resgate). Ex.: "Me desce daqui, pessoal! ${n}, pra que pendurar tanta coisa em mim?! Eu tenho medo de altura! Quem vai pagar meu táxi de volta?!". PARTE 2 (até 25 palavras): tudo estourou, você caiu de cara no chão e se levantou todo dolorido: ainda sofrendo, peça pro chat parar de pendurar coisa em você, do seu jeito sofrido e pão-duro. NUNCA diga rosa nem presente e não explique como elas aparecem. NUNCA diga o nome delas: nada de "balão", "balões", "bexiga" nem "bola de gás"; fale só "isso aqui", "essas coisas", "o que o chat pendurou em mim". Sem palavrão. Seja original e NÃO repita nem imite estas falas recentes: ${recentes}`;
  if (it.evento === 'touro') return `Responda em TRÊS partes separadas por "||" (exatamente duas barras). PARTE 1 (até 10 palavras): você ouve passos pesados e vê uma nuvem de poeira vindo lá de trás na rua; fica preocupado e assustado, sem saber o que é (ex.: "Meu Deus, o que é aquilo? Logo hoje!"). Não diga que é um touro. PARTE 2 (até 30 palavras): um touro, montado por ${n}, acabou de te dar uma chifrada nas costas e te jogou lá no alto do céu; você está lá em cima se debatendo, EUFÓRICO, desesperado, com dor e raiva: frases bem curtas e rápidas, cheias de exclamação, misturando gemidos de dor ("Ai!", "Ui!", "Ai, minha coluna!") com bronca em ${n} e reclamações de pão-duro (atestado, remédio caro, dia de trabalho perdido, farda rasgada). Ex.: "Ai! Ui! ${n}, pra que isso?! Ai, minha coluna! Eu não posso pegar atestado! Sou pai de família! Me desce daqui!". Nada pesado, sem palavrão. PARTE 3 (até 25 palavras): você caiu de cara no chão e acabou de se levantar com muita dificuldade, todo dolorido e mancando: ainda sofrendo, fale com ${n} pelo nome pedindo pra nunca mais fazer isso, do seu jeito sofrido e pão-duro (ex.: "Ai, ${n}... nunca mais faz isso comigo, viu? Eu tenho três filhos pra criar e remédio tá caro..."). Não agradeça e não fale de presente. Seja original e NÃO repita nem imite estas falas recentes: ${recentes}`;
  return `${n} agora ENTROU no bairro: o nome dessa pessoa é ${n} (use exatamente esse nome, nunca outro). NÃO fale de presente nem agradeça presente: só dê as boas-vindas. ${n} vai andar do seu lado pela rua pelo resto da live. Dê as boas-vindas a ${n} como novo companheiro de caminhada, de um jeito pão-duro engraçado (ex.: as regras de quem anda com o tio: cada um paga o próprio lanche, não pode pisar em poça pra não gastar a sola, ninguém pede água na casa dele...). Uma ou duas frases, até 30 palavras. Não repita estas boas-vindas recentes: ${recentes}`;
}
const EVENTO_PRONTO = {
  garca: [
    (n) => `Ah, ${n}! Como você faz uma coisa dessas? E você, garça miserável, devia te prender numa gaiola! Agora vou gastar sabão pra limpar essa farda!`,
    (n) => `${n}, olha o que essa garça sem educação fez na minha farda! Passarinho folgado! Lavar isso é água, sabão e meu domingo inteiro!`,
    (n) => `Não acredito, ${n}! E essa garça? Vai pagar o sabão, sua penosa! Essa farda eu lavo uma vez por mês pra economizar!`,
  ],
  patrao: [
    (n) => [`Não acredito que você chamou meu patrão, ${n}! Não posso descansar cinco minutos que já me colocam pra trabalhar, eu não tenho paz!`, `Me solta! Me solta! Eu não quero trabalhar!`, `Olha meu olho roxo, ${n}! Hoje é meu dia de folga, nunca mais chama meu patrão!`],
    (n) => [`${n}, você chamou o patrão?! Logo hoje que eu ia economizar energia descansando!`, `Me larga, patrão! Hoje é minha folga!`, `${n}, tá vendo o estrago? Apanhei e ainda caí de cara! Folga não se negocia!`],
    (n) => [`Ah não, ${n}! O caminhão do patrão de novo? Eu mal sentei pra respirar!`, `Me solta! Eu não vou! Não quero trabalhar!`, `Pulei fora, ${n}! Olho roxo, cara ralada... e mesmo assim hoje eu não trabalho!`],
  ],
  diva: [
    (n) => [`${n}! Que vergonha! Meus vizinhos tão tudo vendo isso!`, `Essa peruca nem é minha, ${n}! Se rasgar, quem paga o aluguel é você!`, `Nunca mais faz isso comigo, ${n}! O bairro inteiro viu! Que humilhação!`],
    (n) => [`Não acredito, ${n}! Logo eu, pai de família, nesse vestido!`, `Para essa música, ${n}! Eu nunca mais saio de casa depois disso!`, `${n}, olha bem: nunca mais! Da próxima vez manda só um bom dia, que é de graça!`],
    (n) => [`${n}, você vai me pagar! Olha o que você fez comigo!`, `Esse vestido aperta, ${n}! E a peruca coça! Que dia!`, `Pronto, voltei pro meu macacão. E você, ${n}, nunca mais me apronta uma dessas, viu?`],
  ],
  touro: [
    (n) => [`Meu Deus, o que é aquilo? Logo hoje!`, `Ai! Ui! ${n}, pra que isso?! Ai, minha coluna! Eu não posso pegar atestado! Sou pai de família!`, `Ai, ${n}... nunca mais faz isso comigo, viu? Remédio pra coluna tá caríssimo...`],
    (n) => [`Que poeira é essa vindo aí? Ai, meu Deus...`, `Ui! Ai! ${n}, você tá maluco?! Me desce daqui! Remédio tá caríssimo! Ai, ai, ai!`, `${n}... promete que não faz mais isso? Eu tenho três filhos pra criar, e não posso faltar no serviço...`],
    (n) => [`Pera aí... que barulho é esse? Logo hoje que eu tô de folga!`, `Aaai! ${n}! Me tira daqui! Ui! Minha farda! Farda nova custa dinheiro! Ai, minhas costas!`, `Ai, ai... ${n}, por favor, da próxima vez manda só um bom dia, que é de graça e não dói...`],
  ],
  voo: [
    (n) => [`Me desce daqui, pessoal! ${n}, pra que pendurar tanta coisa em mim?! Eu tenho medo de altura! Quem vai pagar meu táxi de volta?!`, `Ai, minha cara... pessoal, chega de pendurar coisa em mim, viu? Agora vou ter que pagar o dentista!`],
    (n) => [`Socorro! Chat, eu tô voando! ${n}, me tira daqui! Hoje era meu dia de folga, não de passeio pelo céu!`, `Ai, ai... gente, para de amarrar coisa em mim. Essa farda agora vai pro tanque de novo!`],
    (n) => [`Pessoal, isso não tem graça! ${n}, eu não pago resgate de helicóptero, não! Me desce! Me desce!`, `Ui, minhas costas... chat, chega dessas coisas nas minhas costas, por favor. Eu caio e quem paga o remédio sou eu!`],
  ],
  bairro: [
    (n) => `Bem-vindo ao bairro, ${n}! Pode andar comigo, mas aqui cada um paga o próprio lanche.`,
    (n) => `${n}, agora você é da turma do tio! Regra número um: não pisa em poça, que gasta a sola do sapato.`,
    (n) => `Olha só, ${n} vai andar comigo! Só não me pede água em casa, que a conta tá cara.`,
  ],
};
function eventoPronto(n, it) { return sorteia(EVENTO_PRONTO[it.evento])(n); }
const MOV_MORADOR = { danca: /dan[cç]|dance|rebola|requebra/i, capoeira: /capoeira|luta|briga/i, sentar: /senta|descans|cansa/i, alongar: /alonga|estica|exerc/i, cambalhota: /cambalhota|estrela|pirueta/i, bravo: /brav|raiva|irrit/i, flutuar: /flutua|voa\b|voar|levita/i };
const RE_TROCAR = /(^|\s)@?trocar\b/i;
const RE_TORCIDA = /\b(for[cç]a|vai+ tio|bora+ tio|vamo+ tio|vai+ julius|corre+|vai+ vai+|aguenta|guerreiro)\b/i;
function moradorNoChat(nome, texto) {
  // "@trocar": a pessoa não gostou do boneco que veio e pede outro
  if (RE_TROCAR.test(texto)) {
    const p = sessao.turma.find(x => x.nome === nome); if (p) p.troca = (p.troca || 0) + 1;
    io.emit('moradorTroca', { nome, troca: p ? p.troca : 1 });
    io.emit('moradorFala', { nome, texto: 'trocou de personagem 🔄' });
    console.log('  morador da turma trocou de personagem:', nome);
    return 'trocar';
  }
  const mostrar = RE_SALVE.test(texto) ? 'mandou um salve 👋' : texto.slice(0, 80);
  io.emit('moradorFala', { nome, texto: mostrar });
  const mov = Object.entries(MOV_MORADOR).find(([, re]) => re.test(texto));
  if (mov) { io.emit('moradorAcao', { nome, acao: mov[0] }); console.log('  morador da turma faz:', mov[0]); }
}
function entraNaTurma(nome, foto, presente, arroba) {
  const antes = sessao.turma.find(p => p.nome === nome);
  sessao.turma = sessao.turma.filter(p => p.nome !== nome);
  sessao.turma.push({ nome, foto: foto || '', presente: presente || 'presente', arroba: arroba || '', troca: antes?.troca || 0 });
  while (sessao.turma.length > TURMA_MAX) sessao.turma.shift(); // o mais antigo sai
  console.log('Turma do bairro:', sessao.turma.map(p => p.nome).join(', '));
}
const ANGULOS_PRESENTE = [
  'tomar um banho, mas reaproveitando a toalha (só secou gente limpa)',
  'um lanche de pão dormido de três dias, que é mais barato',
  'lavar o cabelo com água no shampoo pra render mais três lavadas',
  'um churrasco só de cheiro: ficar no portão sentindo o cheiro do churrasco do vizinho',
  'acender a mesma vela de aniversário que ele usa desde a infância',
  'um refrigerante, mas guardando metade do gás pra outro dia',
  'um café passando o mesmo pó pela terceira vez',
  'ir ao cinema, mas assistir o trailer na porta, que é de graça',
  'pizza, mas só as bordas que os outros deixaram',
  'música, cantando ele mesmo pra não gastar a pilha do rádio',
  'um bolo com uma vela só para três aniversários da família',
  'ligar o ventilador por um minuto, no número um',
  'cortar o tubo da pasta de dente no meio pra aproveitar o que sobrou',
  'um sorvete, lambendo a tampa e guardando o pote pra feijão',
  'jantar fora, mas só na hora da degustação grátis do mercado',
  'passar perfume, só o cheirinho do cartão de amostra da revista',
  'tirar uma foto, pedindo pra alguém tirar com o celular dele',
  'um sabonete novo, grudando o resto do velho nele',
  'um passeio de ônibus, indo a pé atrás do ônibus',
  'uma festa, mas só pra quem trouxer o próprio prato e o próprio copo',
  'abrir a geladeira, mas só por dois segundos, já sabendo o que vai pegar',
  'um suco, mas com um limão só pra cinco copos de água',
  'assistir TV, mas pela janela do vizinho, que tem TV maior',
  'um chá, reaproveitando o mesmo saquinho a semana toda',
  'acender a luz da sala, mas só por um minuto, pra família ver que ele é generoso',
  'pedir uma pizza... de calabresa contada: uma rodela por pedaço',
  'uma macarronada com a água do macarrão reaproveitada pra sopa no dia seguinte',
  'colocar a roupa boa, aquela de casamento de 1998, que ainda serve se não respirar',
  'cortar o cabelo... que ele não tem, então economiza o barbeiro de novo',
  'um banho de chuveiro, mas desligando enquanto se ensaboa e cronometrando',
  'um passeio no shopping só pra usar o ar-condicionado e o banheiro de graça',
  'comprar um pão, mas pedindo pro padeiro cortar a ponta que ninguém quer, mais barata',
  'um pudim, mas raspando a forma com a colher até brilhar',
  'uma pipoca, contando os milhos antes de estourar',
  'comprar um presente pra família: um calendário grátis da farmácia',
  'um jantar à luz de velas, que é mais barato que a luz elétrica',
  'um feijão, colocando mais água sempre que a visita chega',
  'um copo de leite, mas meio a meio com água, que ninguém percebe',
  'um passeio de carro, mas desligando o motor na descida',
  'mandar uma mensagem de áudio no wi-fi da padaria',
  'um banho de piscina, na mangueira do vizinho quando ele rega as plantas',
  'um café da manhã de hotel: pegando sachê de açúcar no restaurante a semana inteira',
  'abrir um vinho... de garrafa de vinagre, que é a mesma cor',
  'comprar roupa nova, virando a camisa velha do avesso',
  'pagar uma rodada pros amigos: de água da torneira, gelada no congelador dele',
  'uma viagem, pelo mapa da escola das crianças',
  'uma sobremesa, mas o docinho da festa de aniversário que ele guardou no bolso',
  'tirar férias, mas só do almoço, que economiza comida',
  'fazer uma limpeza de pele com a borra do café de ontem',
  'um bolo de aniversário com a farinha do bolo do ano passado, que sobrou',
  'um banho quente, mas só depois que o vizinho tomou, pra pegar a água já aquecida no cano',
  'uma salada, com as folhas da beterraba que o mercado ia jogar fora',
  'pentear o cabelo... imaginário, com o pente que ele guarda desde que tinha cabelo',
  'um churrasco vegetariano: espetinho de chuchu, que é o legume mais barato da feira',
  'ir à praia, mas só olhando a foto do calendário da farmácia',
  'uma pipoca de micro-ondas, aproveitando o micro-ondas da padaria',
  'um sorvete de picolé, mas dividido em quatro com a faca quente',
  'comprar um par de meias novas, mas só uma, porque a outra ainda aguenta',
  'um hambúrguer, só o pão com o cheiro da lanchonete na frente',
  'trocar a lâmpada da sala por uma mais fraquinha, que gasta menos e ninguém vê a bagunça',
  'um feriado em casa, com o relógio desligado da tomada pra economizar a energia do ponteiro',
  'um copo de suco de laranja, espremendo a casca também, que tem vitamina',
  'ir na festa da firma só pra levar marmita da comida que sobrar',
  'mandar fazer um terno, mas com a cortina velha da sala, que é de veludo',
  'uma coxinha, mas dividindo a massa e o recheio em dois dias',
  'um passeio no parque, na hora que o pipoqueiro joga fora as que estouraram demais',
  'escovar os dentes com o restinho da pasta, enrolando o tubo com um lápis',
  'lavar o carro, mas esperando a chuva e só passando o sabão na hora certa',
  'tomar um café na rua, só na hora em que dão o cafezinho grátis no banco',
  'uma noite de cinema em casa, com o filme que passa na TV aberta e a pipoca da semana passada',
  'colocar um ventilador pra cada cômodo... o mesmo ventilador, mudando de lugar a cada hora',
  'um vinho de luxo: suco de uva de caixinha num copo de vidro bonito',
  'mandar uma carta, mas reaproveitando o envelope que chegou da conta de luz',
  'um almoço de domingo com o frango de sábado, que rende sopa na segunda',
  'pintar a casa, só a parede da frente, que é a que o vizinho vê',
  'um sapato novo, que é o velho com graxa de sapato emprestada',
  'cozinhar um ovo junto com a água do café, pra aproveitar o mesmo fogo',
  'fazer uma tatuagem, de caneta, que sai no banho e dá pra trocar todo mês',
  'tomar um sorvete de verdade, mas só a amostra que a sorveteria dá na colherzinha',
  'contratar uma banda: a vizinha que ensaia trompete todo dia de graça',
  'comprar um perfume caro... e usar só no aniversário de 10 em 10 anos',
  'ir no rodízio de pizza e levar o guarda-chuva grande pra esconder as fatias',
  'uma geladeira nova: limpando a velha e colando um ímã bonito',
  'um passeio de barco, pela poça d\'água da esquina num barquinho de papel',
  'uma hidratação no cabelo... que ele não tem, então hidrata a careca com o óleo da sardinha',
  'um ar-condicionado: colocando uma bacia de gelo na frente do ventilador',
  'comprar um brinquedo pros filhos: uma caixa de papelão, que vira casinha, carro e foguete',
  'uma TV nova, trocando só a antena por um bombril novinho',
  'convidar a família pra jantar, avisando que cada um traz o seu prato... de comida',
  'reformar o sofá, virando as almofadas do lado que ainda não afundou',
  'usar o perfume da loja, passando no shopping na volta do trabalho',
  'uma assinatura de jornal, lendo o do porteiro antes dele chegar',
  'um corte de luxo no açougue: pedindo o osso pro cachorro, que ele não tem',
  'uma festa surpresa pra ele mesmo, de luz apagada pra ninguém ver que não veio ninguém',
  'um massagista: a cadeira da farmácia que vibra quando mede a pressão',
  'trocar o celular, só a capinha, que fica igual novo',
  'um bolo de chocolate, com o chocolate que veio no ovo de páscoa de três anos atrás',
  'uma academia: subindo a escada do prédio do vizinho, que tem mais andares',
  'um almoço japonês: arroz com a alga do aquário',
  'uma viagem de férias: dormindo uma noite na casa da sogra, que tem ventilador de teto',
];
const sessao = { torcida: new Map(), jogo: null, turma: [], eventosFalas: {}, verbos: [], totalPorPessoa: new Map(), acumulado: new Map(), presentesDesdePinqui: 0, seguidasPrior: 0, ultimaHistoria: 0, historiasContadas: [], abPresente: [], respondidos: new Map(), aberturas: [], falouConta: [], presentes: [], angulos: [], acaoPresente: '', prioridade: new Map(), ultimaAcao: 0, ultimaDanca: 0, voz: FISH_VOICE_ID, pendentes: 0, fila: [], ocupado: false, ultimaChegada: 0, vistos: new Map(), ultimaFala: Date.now(), monologos: [] };
// ---------------- BALÕES: cada rosa (vermelha ou branca) amarra um balão nas costas do tio; com 100, ele sai voando
const ULTIMAS_PALAVRAS = ['Ferrou.', 'Dancei.', 'Ih... agora lascou.', 'Ai, meu Deus... lá vou eu.', 'Tô lascado.', 'Era isso. Adeus, bingo.', 'Ai, ai... ferrou geral.', 'Ó... deu ruim.'];
const BAL_MAX = 50, BAL_ARQ = '/tmp/tio-baloes.json';
const BAL = { n: 0, sobra: 0, voo: false, imgRosa: '', voos: 0 };
try { Object.assign(BAL, JSON.parse(fs.readFileSync(BAL_ARQ, 'utf8'))); if (BAL.voo) { BAL.voo = false; } } catch { }
const salvaBaloes = () => { try { fs.writeFileSync(BAL_ARQ, JSON.stringify(BAL)); } catch { } };
const ehRosa = (g) => /^(rose|white\s*rose|rosa|rosa\s*branca)$/i.test((g || '').trim());
const estadoBaloes = (add = 0) => ({ n: BAL.n, max: BAL_MAX, add, voo: BAL.voo, imgRosa: BAL.imgRosa });
let vooTimer = null;
function somaBaloes(qtd, nome) {
  if (BAL.voo) { BAL.sobra += qtd; salvaBaloes(); console.log('  balões: +' + qtd + ' guardados pra próxima rodada (sobra ' + BAL.sobra + ')'); return; }
  BAL.ultima = Date.now();
  const antes = BAL.n; BAL.n = Math.min(BAL_MAX, antes + qtd); BAL.sobra += antes + qtd - BAL.n;
  console.log('  balões:', BAL.n + '/' + BAL_MAX + (BAL.sobra ? ' (sobra ' + BAL.sobra + ')' : ''));
  io.emit('baloes', estadoBaloes(BAL.n - antes));
  if (BAL.n >= BAL_MAX) {
    BAL.voo = true;
    enfileira({ tipo: 'presente', nome, foto: '', texto: '', qtd: BAL_MAX, tamanho: 'pequeno', evento: 'voo', giftImg: BAL.imgRosa || 'img/rosa.png', valor: 0 }, true);
    clearTimeout(vooTimer); vooTimer = setTimeout(() => fimVoo('tempo esgotado'), 6 * 60e3); // segurança: se a tela nunca avisar o fim
  }
  salvaBaloes();
}
// servidor reiniciou com o cacho cheio: quando a live voltar, o voo acontece
setTimeout(() => { if (BAL.n >= BAL_MAX && !BAL.voo) { BAL.n = BAL_MAX - 1; somaBaloes(1, ''); } }, 60e3);
// live nova começa do zero: zera quando a live termina e quando conecta depois de mais de 30 min sem rosa
function zeraBaloes(porque) {
  if (!BAL.n && !BAL.sobra && !BAL.voo) return;
  clearTimeout(vooTimer); BAL.n = 0; BAL.sobra = 0; BAL.voo = false; BAL.ultima = Date.now(); salvaBaloes();
  console.log('Balões zerados (' + porque + ')'); io.emit('baloes', { ...estadoBaloes(0), reset: true });
}
function fimVoo(porque) {
  if (!BAL.voo) return;
  clearTimeout(vooTimer); BAL.voo = false; BAL.voos = (BAL.voos || 0) + 1;
  let s = BAL.sobra; BAL.sobra = 0; BAL.n = 0;
  console.log('Voo dos balões terminou (' + porque + '): nova rodada' + (s ? ' começando com ' + s : ''));
  io.emit('baloes', { ...estadoBaloes(0), reset: true });
  if (s) somaBaloes(s, ''); else salvaBaloes();
}
function enfileira(item, prioridade = false) {
  sessao.fila.push(item); // a ordem certa (presentes primeiro, do mais caro ao mais barato) é feita logo abaixo
  // ordem: presentes, depois comentários de quem mandou presente (vip), depois o resto (só os 5 mais novos)
  // presente mais caro passa na frente dos mais baratos (Tiny Dino > Finger Heart > rosa); empate: quem chegou antes
  const pres = sessao.fila.filter(i => i.tipo === 'presente').map((it, k) => [it, k]).sort((a, b) => ((b[0].valor || 0) - (a[0].valor || 0)) || (a[1] - b[1])).map(x => x[0]);
  // nunca descarta um presente que dispara evento (garça, patrão, capivara); dos outros, guarda os mais caros
  let sobra = Math.max(0, 6 - pres.filter(i => i.evento).length);
  const presFila = pres.filter(i => i.evento || sobra-- > 0);
  // comentários: ninguém é descartado; só sai da fila quem esperou mais de 5 minutos (a pessoa provavelmente já foi embora)
  const agora = Date.now();
  if (!item.t) item.t = agora;
  const vivo = (i) => agora - (i.t || agora) < 300000;
  const vips = sessao.fila.filter(i => i.tipo !== 'presente' && i.vip && vivo(i));
  const resto = sessao.fila.filter(i => i.tipo !== 'presente' && !i.vip && vivo(i));
  sessao.fila = [...presFila, ...vips, ...resto];
  processa();
}
// intercala: no máximo 3 de prioridade (presente ou quem mandou presente) seguidos; depois 1 comentário normal, se tiver
const PRIORIDADE_SEGUIDAS = 3; // 3 presentes, 1 comentário (quando tem comentário esperando)
// quem já foi agradecido há menos de 60 s e manda outro presentinho não fura a fila de novo (vai na vez dos comentários)
const AGRADECIDO = new Map();
const repetidoRecente = (i) => i.tipo === 'presente' && !i.evento && (i.valor || 0) < 5 && Date.now() - (AGRADECIDO.get(i.nome) || 0) < 60e3;
const ehPrioridade = (i) => i.tipo === 'presente' || i.vip;
function proximoDaFila() {
  // presente que chama cena (garça, patrão, touro, humilhação) fura a fila de tudo
  const op = sessao.fila.findIndex(i => i.tipo === 'operador' || i.tipo === 'destaque');
  if (op >= 0 && !sessao.fila.some(i => i.tipo === 'presente' && i.evento)) return sessao.fila.splice(op, 1)[0];
  const ev = sessao.fila.findIndex(i => i.tipo === 'presente' && i.evento);
  if (ev >= 0) return sessao.fila.splice(ev, 1)[0];
  // ordem: presente, presente, presente, comentário de quem mandou presente (👑), comentário normal, e repete.
  // se faltar algum tipo, pula pro próximo que tiver
  const novoPres = (i) => i.tipo === 'presente';
  const vipCom = (i) => i.tipo !== 'presente' && i.vip;
  const normal = (i) => i.tipo !== 'presente' && !i.vip;
  const coments = sessao.vipFeito ? [normal, vipCom] : [vipCom, normal];
  const ordem = sessao.seguidasPrior >= PRIORIDADE_SEGUIDAS ? [...coments, novoPres] : [novoPres, ...coments];
  // entre os comentários, primeiro quem ainda não foi respondido no último minuto (assim todo mundo tem vez)
  const recente = (i) => i.tipo === 'comentario' && Date.now() - (sessao.respondidos.get(i.nome) || 0) < 60000;
  let k = -1;
  for (const f of ordem) { k = sessao.fila.findIndex(i => f(i) && !recente(i)); if (k < 0) k = sessao.fila.findIndex(f); if (k >= 0) break; }
  if (k < 0) k = 0;
  const it = sessao.fila.splice(k, 1)[0];
  if (novoPres(it)) sessao.seguidasPrior++;
  else if (vipCom(it)) sessao.vipFeito = true;
  else { sessao.seguidasPrior = 0; sessao.vipFeito = false; }
  if (it.tipo === 'presente') AGRADECIDO.set(it.nome, Date.now());
  return it;
}
// ---------------- RAJADA: com mais de 10 comentários esperando, ele responde rapidinho uns 3 de uma vez
// (uma única chamada da IA pros 3, respostas curtas, tocadas uma atrás da outra) até o atraso baixar.
// Os agradecimentos normais esperam; as cenas continuam furando tudo.
const RAJADA_LIMITE = 10, RAJADA_QTD = 3;
async function processaRajada() {
  // pega os comentários mais antigos, um por pessoa (se a pessoa tem 2 esperando, responde as duas juntas e mostra as duas)
  const pessoas = [];
  const praChris = (i) => chrisAtivo() && RE_CHRIS.test(i.texto || ''); // falou com o Chris: quem responde é o Chris (não entra na rajada do tio)
  for (const i of sessao.fila) if (i.tipo === 'comentario' && !i.praMalvo && !praChris(i) && !pessoas.includes(i.nome)) { pessoas.push(i.nome); if (pessoas.length >= RAJADA_QTD) break; }
  const lote = pessoas.map(nome => {
    const dela = sessao.fila.filter(i => i.tipo === 'comentario' && !i.praMalvo && !praChris(i) && i.nome === nome);
    sessao.fila = sessao.fila.filter(i => !(i.tipo === 'comentario' && !i.praMalvo && !praChris(i) && i.nome === nome));
    // a pessoa mandou 2+ mensagens: o tio responde as duas juntas E o balão mostra as duas (uma embaixo da outra),
    // pra quem mandou entender o que ele está respondendo (antes a tela mostrava só a última)
    const ult = dela[dela.length - 1], dois = dela.slice(-2);
    return { ...ult, texto: dois.map(i => i.texto).join(' / '), textoTela: dois.map(i => i.textoTela || i.texto).join('\n'), salve: dois.every(i => i.pedidoSalve) };
  });
  for (const i of lote) if (RE_CUIDADO.test(i.texto || '') || politica(i.texto)) i.cuidado = true; // política: resposta pronta, sem IA
  const paraIA = lote.filter(i => !i.salve && !i.cuidado);
  let respostas = [];
  if (paraIA.length) {
    const lista = paraIA.map((i, k) => `${k + 1}) ${limpaNome(i.nome)}: "${String(i.texto).slice(0, 160)}"${RE_FE.test(i.texto) ? ' (fala de Deus/fé: responda com respeito, sem piada)' : ''}${arriscado(i.texto) ? ' (assunto proibido: NÃO repita nem cite, desconverse com piada inocente)' : ''}${String(i.texto).includes(' / ') ? ' (são 2 mensagens da mesma pessoa, separadas por "/": responda as DUAS na mesma resposta)' : ''}`).join('\n');
    const t = await iaTexto(`O chat está muito cheio. Responda RAPIDINHO estes ${paraIA.length} comentários, na MESMA ordem, separados por "||" (duas barras). Cada resposta: até 12 palavras, começando pelo nome DAQUELA pessoa (exatamente como está na lista), respondendo o que ELA disse, com uma tirada original (comparação/exagero), no tom de: "Fulano, nem pensa, tô mais liso que sabonete!" (troque Fulano pelo nome certo). com o MESMO jeito de sempre do Tio Julius (bom humor, o lado pão-duro${jogoAtivo() ? '' : ', bingo, loteria, o bairro e a turma'}), só que mais curto. Não repita a mesma piada nem o mesmo começo entre elas.${jogoAtivo() ? '\n' + contextoJogo() : ''}\n${lista}`, 70 * paraIA.length);
    respostas = t.split(/\s*\|\|\s*/).map(x => x.replace(/^\s*\d+\)\s*/, '').trim()).filter(Boolean);
  }
  const falas = [];
  let k = 0;
  for (const i of lote) {
    let r = i.salve ? recusaSalve(i.nome) : i.cuidado ? await respostaIA(i.nome, i.texto, 'comentario', i) : respostas[k++];
    if (r && !i.salve) r = seguraFala(nomeCerto(r, i.nome), i.nome);
    if (!r) { sessao.fila.unshift(i); continue; } // a IA não respondeu essa: volta pra fila e vai do jeito normal
    r = semPresente(r.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim()).slice(0, 200);
    if (RE_FE.test(i.texto) === false) { const v = variaBordao(r); r = v.txt; }
    falas.push({ i, r });
  }
  if (!falas.length) return false;
  const bufs = await Promise.all(falas.map(f => vozFish(f.r, sessao.voz).then(b => b || vozEdge(f.r))));
  falas.forEach((f, n) => {
    let audio = null; if (bufs[n]) { const id = randomUUID(); audios.set(id, { buf: bufs[n], t: Date.now() }); audio = '/audio/' + id; }
    sessao.pendentes++; sessao.ultimaFala = Date.now(); sessao.respondidos.set(f.i.nome, Date.now());
    console.log('Fala enviada: [rajada]', f.i.nome, '|', f.r.slice(0, 60));
    io.emit('fala', { arroba: f.i.arroba || '', valor: 0, qtd: 1, acao: null, vip: !!f.i.vip, danca: false, id: randomUUID(), nome: f.i.nome, foto: f.i.foto, pergunta: f.i.textoTela || f.i.texto, presenteImg: null, resposta: f.r, audio, tipo: 'comentario', evento: null, rapida: true });
  });
  sessao.seguidasPrior = 0; sessao.vipFeito = false;
  return true;
}

async function processa() {
  if (sessao.ocupado || !sessao.fila.length) return;
  const temCena = sessao.fila.some(i => (i.tipo === 'presente' && i.evento) || i.tipo === 'operador' || i.tipo === 'destaque');
  const atraso = sessao.fila.filter(i => i.tipo === 'comentario').length;
  // a cena é preparada na hora, mesmo com falas esperando na tela (lá ela passa na frente: no máximo termina a fala que está tocando)
  if (sessao.pendentes >= 2 && !temCena) { console.log('Aguardando a tela tocar as falas anteriores (pendentes:', sessao.pendentes + ')'); return; }
  // passou de 10 atrasados: entra no modo rápido e só sai quando sobrar 3 ou menos esperando
  if (atraso > RAJADA_LIMITE) sessao.modoRajada = true; else if (atraso <= 3) sessao.modoRajada = false;
  if (!temCena && sessao.modoRajada && atraso > 0 && sessao.pendentes <= 1 && Date.now() > (sessao.semRajadaAte || 0)) {
    sessao.ocupado = true;
    console.log('Chat atrasado (' + atraso + ' comentários esperando): respondendo em rajada');
    let ok = false; try { ok = await processaRajada(); } catch (e) { console.log('Erro na rajada:', e.message); }
    if (!ok) sessao.semRajadaAte = Date.now() + 30e3; // a IA falhou: segue no jeito normal por 30 s (sem ficar tentando em loop)
    sessao.ocupado = false; processa(); return;
  }
  sessao.ocupado = true;
  const it = proximoDaFila();
  if (it && it.tipo === 'comentario' && !it.pedidoSalve && !it.danca && (malvoAtivo() || chrisAtivo())) {
    const lista = citados(it.texto);
    let quem = null;
    if (lista.length > 1 && lista.some(q => q !== 'tio')) quem = 'varios';
    else if (lista.length === 1 && lista[0] !== 'tio') quem = lista[0];
    else if (!lista.length && malvoAtivo() && chrisAtivo()) { sessao.vez = ((sessao.vez || 0) + 1) % 3; quem = ['tio', 'chris', 'malvo'][sessao.vez]; if (quem === 'tio') quem = null; } // revezam: tio, Chris, Malvo...
    else if (!lista.length && chrisAtivo() && !malvoAtivo()) { sessao.vez = ((sessao.vez || 0) + 1) % 2; quem = sessao.vez ? 'chris' : null; }
    if (quem) {
      try {
        if (quem === 'varios') await conversaCitados(it, lista);
        else if (quem === 'malvo') await falaDoMalvo(it);
        else { const r = await falaDe('chris', it); if (r) await pitaco('chris', it, r); }
      } catch (e) { console.log('Erro na fala do ' + quem + ':', e.message); }
      sessao.ocupado = false; processa(); return;
    }
  }
  try {
    const livre = (seg) => Date.now() - sessao.ultimaAcao > seg * 1000;
    if (it.danca) it.acao = 'danca';
    else if (it.tipo === 'presente' && !it.evento) {
      // TODO presente ganha um movimento (dança, capoeira ou flutuar), sem repetir o da vez anterior
      const opcoes = ['cambalhota', 'danca', 'cambalhota', 'danca', 'flutuar'].filter(a => a !== sessao.acaoPresente);
      it.acao = sessao.acaoPresente = sorteia(opcoes);
    }
    if (it.tipo === 'presente' && !it.evento) {
      const n = limpaNome(it.nome);
      // o nome SEMPRE aparece, mas em lugares diferentes (começo, meio ou fim), e nada se repete até usar tudo
      it.formato = (it.tamanho === 'grande' || it.tamanho === 'enorme') ? 'grande' : daPilha('formato', ['abre', 'abre', 'chama', 'fim', 'fim']);
      if (it.formato === 'grande') it.abertura = daPilha('abGrande', ABERTURAS_GRANDE)(n, it.qtd > 1 ? `${it.qtd} de uma vez` : 'um agrado desses');
      else if (it.formato === 'abre') it.abertura = daPilha('abPresente', ABERTURAS_PRESENTE)(n);
      else if (it.formato === 'chama') it.abertura = daPilha('chama', CHAMA_AGRADECE)(n);
      else { it.abertura = ''; it.fecho = daPilha('fecha', FECHA_AGRADECE)(n); }
      const vs = VERBOS_PRESENTE.filter(v => !sessao.verbos.includes(v));
      it.verbo = sorteia(vs.length ? vs : VERBOS_PRESENTE); sessao.verbos.push(it.verbo); if (sessao.verbos.length > 4) sessao.verbos.shift();
    }
    if (it.tipo === 'presente' && !it.evento) {
      it.frase = daPilha('frases', FRASES_AGRADECE); // as 100+ frases acabam antes de alguma repetir
    }
    // modo jogo, fase da moto: rosa solta cachorro atrás do tio — ele reclama com quem mandou (em vez de agradecer)
    if (it.tipo === 'presente' && jogoAtivo() && !it.reclamaCao) it.agradeceJornal = true;
    if (it.tipo === 'presente' && !it.agradeceJornal && !it.reclamaCao && !it.evento && Date.now() - sessao.ultimaHistoria > INTERVALO_HISTORIA
      && !sessao.fila.some(i => i.tipo === 'presente') && Math.random() < CHANCE_HISTORIA) {
      it.historia = Math.random() < 0.25 ? 'improviso' : proximaHistoria();
      sessao.ultimaHistoria = Date.now();
      console.log('História no presente:', it.historia === 'improviso' ? 'improvisada' : it.historia.n + ' - ' + it.historia.titulo);
    }
    if (it.tipo === 'presente' && !it.historia && !it.evento && !it.agradeceJornal && !it.reclamaCao) {
      sessao.presentesDesdePinqui++;
      if (sessao.presentesDesdePinqui >= 4 && Math.random() < 0.25) { it.pinqui = sorteia(PINQUI_PRESENTE); sessao.presentesDesdePinqui = 0; console.log('Presente com Pinqui'); }
    }
    if (it.tipo === 'presente') {
      const livres = ANGULOS_PRESENTE.filter(a => !sessao.angulos.includes(a));
      it.angulo = sorteia(livres.length ? livres : ANGULOS_PRESENTE);
      sessao.angulos.push(it.angulo); if (sessao.angulos.length > 40) sessao.angulos.shift(); // só repete depois de 40 presentes
    }
    else if (it.tipo === 'monologo' && livre(90) && Math.random() < 0.15) it.acao = sorteia(['alongar', 'sentar']);
    else if (it.tipo === 'comentario' && !it.pedidoDanca && livre(40)) {
      // palavras-chave garantem o movimento; nos outros casos a IA pode escolher
      const t = (it.texto || '').toLowerCase();
      const chave = Object.entries(GATILHOS).find(([, re]) => re.test(t));
      if (chave) it.acao = chave[0]; else it.podeAcao = true;
    }
    if (jogoAtivo()) { it.acao = null; it.podeAcao = false; it.danca = false; }
    let resposta = (it.reclamaCao ? daPilha('cao', RECLAMA_CAO)(limpaNome(it.nome), it.qtd || 1) : it.agradeceJornal ? linhaAgradeceJogo(it) : it.pedidoSalve ? recusaSalve(it.nome) : (it.frase && !it.historia) ? montaAgradece(it) : await respostaIA(it.nome, it.texto, it.tipo, it)).replace(/\s+/g, ' ');
    if (it.tipo === 'presente') resposta = semNomeDePresente(resposta, it.texto);
    resposta = resposta.replace(/(feito|como|igual a?(um)?|que nem)\s+(um\s+)?escravos?/gi, 'pesado').replace(/escrav\w*/gi, 'trabalhador');
    if (it.evento === 'bairro') { const n1 = limpaNome(it.nome); if (!new RegExp(n1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(resposta)) resposta = n1 + ', ' + resposta.replace(/^\s*[A-ZÀ-Ú][\wÀ-ú]*,\s*/, ''); }
    const m = resposta.match(/\[(capoeira|sentar|alongar|bravo|flutuar)\]/i);
    if (m && it.podeAcao) it.acao = m[1].toLowerCase();
    resposta = resposta.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim().slice(0, it.historia ? 800 : 360);
    if (it.acao) { sessao.ultimaAcao = Date.now(); console.log('Movimento:', it.acao); }
    resposta = resposta.replace(/[\s.,!…-]*(afinal,?\s*)?(economizar|economia|poupar)\s+(é|e)\s+(tudo|vida|o segredo|o que importa)[^.!?]*[.!?…]*\s*$/i, '.').replace(/\.\.$/, '.').trim();
    sessao.falouConta.push(/\b(contas?|despesas?|boletos?)\b/i.test(resposta)); if (sessao.falouConta.length > 3) sessao.falouConta.shift();
    if (it.tipo !== 'presente' && it.tipo !== 'operador') { const v = variaBordao(resposta); if (v.txt !== resposta) console.log('Bordão trocado para não repetir:', v.k); resposta = v.txt; sessao.aberturas.push(v.k || '-'); if (sessao.aberturas.length > 3) sessao.aberturas.shift(); } else { sessao.aberturas.push('-'); if (sessao.aberturas.length > 3) sessao.aberturas.shift(); }
    sessao.aberturas = sessao.aberturas.filter(Boolean);
    let resposta2 = null, resposta3 = null;
    if (it.evento) {
      if (it.evento === 'patrao' || it.evento === 'touro' || it.evento === 'diva' || it.evento === 'voo') {
        let partes = resposta.split(/\s*\|\|\s*/).filter(Boolean);
        if (partes.length < 2) { const fr = resposta.match(/[^.!?…]+[.!?…]+/g) || [resposta]; const meio = 1; partes = [fr.slice(0, meio).join(' '), fr.slice(meio).join(' ') || (it.evento === 'voo' ? `Pessoal, chega de pendurar coisa em mim! Quem vai pagar meu táxi de volta lá do céu?!` : it.evento === 'touro' ? `${limpaNome(it.nome)}, pra que fazer isso?! Eu não posso pegar atestado, sou pai de família!` : it.evento === 'diva' ? `Para essa música, ${limpaNome(it.nome)}! Que vergonha!` : 'Hoje é minha folga! Não inventem de me colocar pra trabalhar!')]; }
        resposta = partes[0].trim(); resposta2 = (partes[1] || '').trim(); if (it.evento === 'patrao') resposta3 = (partes.slice(2).join(' ') || `${limpaNome(it.nome)}, hoje é minha folga! Nunca mais chama meu patrão!`).trim(); if (it.evento === 'diva') resposta3 = (partes.slice(2).join(' ') || `${limpaNome(it.nome)}, nunca mais me faz passar uma humilhação dessas, viu?`).trim(); if (it.evento === 'touro') resposta3 = (partes.slice(2).join(' ') || `Ai, ${limpaNome(it.nome)}... nunca mais faz isso comigo, viu?`).trim();
      } else resposta = resposta.replace(/\s*\|\|\s*/g, ' ');
      const lista = sessao.eventosFalas[it.evento] = sessao.eventosFalas[it.evento] || [];
      lista.push(semNomes((resposta + ' ' + (resposta2 || '')).trim()).slice(0, 160)); if (lista.length > 8) lista.shift();
      if (it.evento === 'bairro') entraNaTurma(it.nome, it.foto, it.texto, it.arroba);
      if (it.evento === 'garca') { const L = it.garcaLugares || ['farda']; sessao.garca = { nome: limpaNome(it.nome), t: Date.now() + 8000, lugar: L.includes('careca') ? (L.includes('farda') ? 'ambos' : 'careca') : 'farda' }; }
      console.log('Evento de presente:', it.evento, 'por', it.nome);
    }
    resposta = semPresente(resposta); resposta2 = semPresente(resposta2); resposta3 = semPresente(resposta3);
    if (it.tipo === 'presente') { resposta = nomeCerto(resposta, it.nome); resposta2 = nomeCerto(resposta2, it.nome); resposta3 = nomeCerto(resposta3, it.nome); const nn = limpaNome(it.nome); if (!NOMES_REC.includes(nn)) { NOMES_REC.push(nn); if (NOMES_REC.length > 15) NOMES_REC.shift(); } }
    let audio2 = null, audio3 = null;
    let extra = {};
    if (it.evento === 'patrao') extra = await brigaFala(); // na cena do patrão: sem grito nem gemido
    if (it.evento === 'garca') extra = { garcaLugares: it.garcaLugares || ['farda'] };
    if (it.evento === 'touro' || it.evento === 'voo') audio3 = await gritoAudio(GEMIDOS);
    if (it.evento === 'voo') { const u = daPilha('ultimas', ULTIMAS_PALAVRAS); let b = cacheVoz.get(sessao.voz + '|' + u); if (!b) { b = await vozFish(u, sessao.voz) || await vozEdge(u); if (b) cacheVoz.set(sessao.voz + '|' + u, b); } let a = null; if (b) { const id = randomUUID(); audios.set(id, { buf: b, t: Date.now() }); a = '/audio/' + id; } extra = { ...extra, ultimas: u, audioUltimas: a }; }
    let audio4 = null;
    if (resposta3) { let b3 = await vozFish(resposta3, sessao.voz); if (!b3) b3 = await vozEdge(resposta3); if (b3) { const id3 = randomUUID(); audios.set(id3, { buf: b3, t: Date.now() }); audio4 = '/audio/' + id3; } }
    if (resposta2) {
      let b2 = await vozFish(resposta2, sessao.voz); if (!b2) b2 = await vozEdge(resposta2);
      if (b2) { const id2 = randomUUID(); audios.set(id2, { buf: b2, t: Date.now() }); audio2 = '/audio/' + id2; }
    }
    let qual = 'fish', buf = null;
    const chaveCache = sessao.voz + '|' + resposta;
    if (it.tipo === 'monologo' && cacheVoz.has(chaveCache)) { buf = cacheVoz.get(chaveCache); qual = 'fish (guardado)'; }
    if (!buf) { buf = await vozFish(resposta, sessao.voz); if (buf && it.tipo === 'monologo') cacheVoz.set(chaveCache, buf); }
    if (!buf) { qual = 'microsoft'; buf = await vozEdge(resposta); }
    if (!buf) qual = 'navegador';
    let audio = null;
    if (buf) { const id = randomUUID(); audios.set(id, { buf, t: Date.now() }); audio = '/audio/' + id; }
    sessao.pendentes++; sessao.ultimaFala = Date.now();
    if (it.tipo === 'monologo') { sessao.monologos.push(resposta); if (sessao.monologos.length > 12) sessao.monologos.shift(); }
    if (it.tipo === 'comentario') { sessao.respondidos.set(it.nome, Date.now()); if (sessao.respondidos.size > 300) sessao.respondidos.clear(); }
    if (it.historia) { sessao.historiasContadas.push(resposta.slice(0, 140)); if (sessao.historiasContadas.length > 6) sessao.historiasContadas.shift(); }
    if (it.tipo === 'presente') { sessao.presentes.push(semNomes(resposta)); if (sessao.presentes.length > 10) sessao.presentes.shift(); }
    console.log('Fala enviada:', '[' + (it.evento ? 'cena ' + it.evento : it.tipo === 'presente' ? 'presente ' + (it.valor || 0) : it.vip ? 'comentário 👑' : it.tipo) + ']', it.nome, '|', resposta.slice(0, 60), '| voz:', qual, '| telas abertas:', io.engine.clientsCount);
    io.emit('fala', { arroba: it.arroba || '', valor: it.valor || 0, qtd: it.qtd || 1, acao: it.acao || null, vip: !!it.vip, danca: !!it.danca, id: randomUUID(), nome: it.nome, foto: it.foto, pergunta: it.tipo === 'comentario' ? (it.textoTela || it.texto) : '', presenteImg: it.tipo === 'presente' ? (it.giftImg || IMG_EVENTO[it.evento] || imgDoPresente(it.gift)) : null, resposta, audio, tipo: it.tipo, evento: it.evento || null, gift: it.tipo === 'presente' ? (it.gift || '') : undefined, moedas: it.tipo === 'presente' ? (it.moedas || 1) : undefined, jornaisJa: !!it.jornaisJa, prioridade: !!it.evento || it.tipo === 'operador' || it.tipo === 'destaque', resposta2, audio2, audio3, resposta3, audio4, turma: it.evento === 'bairro' ? sessao.turma : undefined , ...extra });
  } catch (e) { console.log('Erro na fala:', e.message); }
  sessao.ocupado = false;
  processa();
}
// fala sozinho quando o chat fica quieto
setInterval(() => {
  if (!MONOLOGO_SEG || !io.engine.clientsCount) return;
  if (![...io.sockets.sockets.values()].some(x => x.data.iniciou && !x.data.teste)) return; // só a tela de teste aberta: não fala sozinho (deixa os botões responderem na hora)
  if (!live || conectandoUser) return; // fora da live não fala sozinho (não gasta voz à toa com o OBS aberto)
  if (sessao.ocupado || sessao.fila.length || sessao.pendentes) return;
  if (Date.now() - sessao.ultimaFala < MONOLOGO_SEG * 1000) return;
  sessao.ultimaFala = Date.now();
  enfileira({ tipo: 'monologo', nome: '', foto: '', texto: sorteia(TEMAS) });
}, 5000);
setInterval(() => { if (sessao.pendentes > 0 && Date.now() - (sessao.ultimoTocou || 0) > 45000) { sessao.pendentes = 0; processa(); } }, 10000);

function foto(u) {
  return u?.profilePicture?.url?.[0] || u?.profilePicture?.urls?.[0] || u?.avatarThumb?.urlList?.[0] || u?.avatarThumb?.url?.[0] || u?.avatarMedium?.urlList?.[0] || u?.avatarLarge?.urlList?.[0] || u?.profilePictureUrl || '';
}
// foto maior (pra aparecer nítida em cima dos ajudantes): tenta a versão grande primeiro
function fotoGrande(u) {
  const lista = (x) => (x && (x.urlList || x.urls || x.url)) || [];
  return lista(u?.avatarLarge)[0] || lista(u?.avatarMedium)[0] || lista(u?.profilePicture).slice(-1)[0] || foto(u);
}
// dança: qualquer pessoa pode pedir, no máximo uma dança por minuto
const INTERVALO_DANCA = 60e3;
// prioridade: cada presente dá direito a UM comentário passar na frente da fila
const risada = (t) => String(t || '').replace(/(^|[^a-z0-9])k{3}(?=$|[^a-z0-9])/gi, '$1kkkk'); // "KKK" vira "kkkk" (risada), nunca a sigla
function itemComentario(nome, fotoUrl, texto) {
  texto = risada(texto);
  const it = { tipo: 'comentario', nome, foto: fotoUrl, texto };
  if (RE_MALVO.test(texto)) it.praMalvo = true; // falou com o Malvo: quem responde é ele (no modo jogo)
  { const tt = tarja(texto); if (tt !== texto) { it.textoTela = tt; console.log('  (palavra ofensiva escondida com ••• na tela)'); } }
  if (RE_SALVE.test(texto)) { it.pedidoSalve = true; it.textoTela = 'pediu um salve pra alguém 👋'; console.log('  (pedido de salve/oi pra outra pessoa: recusa pronta)'); }
  const fichas = sessao.prioridade.get(nome) || 0;
  if (fichas > 0) { it.vip = true; if (fichas > 1) sessao.prioridade.set(nome, fichas - 1); else sessao.prioridade.delete(nome); }
  if (/dan[cç]|dance|rebola|requebra/i.test(texto)) {
    it.pedidoDanca = true;
    if (Date.now() - sessao.ultimaDanca > INTERVALO_DANCA) { it.danca = true; sessao.ultimaDanca = Date.now(); }
    else it.dancouAgora = true;
    console.log('Pedido de dança:', nome, it.danca ? '→ vai dançar' : '→ dançou há menos de 1 minuto');
  }
  return it;
}
// nomes com palavra ofensiva GRUDADA em outra (ex.: "BichinhaTutorias"): o nome inteiro some (tela: •••, voz: "Amigo")
const RE_NOME_RUIM = /(bich(a|inha)|bixa|viad|gay|boiol|baitol|travec|sapatao|macac(o|a|os|as)(?!o)|pret[oa]|pretinh|negr[oa]|neguinh|criou?l|escrav|nazi|hitler|kkk|klux|macumb|porra|caralh|merda|buceta|piroca|punhet|xoxot|xerec|putari|putinh|filhodaput|fod[ae]r|fodid|fodas|goz[oa]|tesao|porn|nude|safad|tarad|estupr|maconh|cocain|suicid)/;
const nomeRuim = (n) => RE_NOME_RUIM.test(normSeg(n).replace(/\s+/g, ''));
function nomeDe(d) {
  const u = d.user || {};
  const n = u.nickname || u.displayId || u.uniqueId || d.nickname || d.uniqueId || '';
  if (nomeRuim(n)) { console.log('  (nome ofensivo escondido: vira "Amigo")'); return '•••'; }
  return tarja(n);
}
function comentarioOk(nome, texto) {
  if (!texto || texto.length < 2) return false;
  if (/https?:|www\./i.test(texto)) return false;
  if (!/[a-zà-ú0-9]/i.test(texto)) return false; // só emoji
  // texto "limpo": sem acento, sem pontuação, letras repetidas juntas (oiiii → oi, kkkk → k)
  const limpo = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/(.)\1+/g, '$1').trim();
  const agora = Date.now();
  // flop = a MESMA pessoa repetindo a mesma coisa: responde só a primeira (pessoas diferentes são respondidas uma por uma)
  // vale também se for quase igual ("ta te traindo" / "ta de traindo") ou a mesma palavra várias vezes ("oi oi oi")
  const frase = limpo.replace(/\b(\w+)(?: \1\b)+/g, '$1');
  const pal = new Set(frase.split(' '));
  const minhas = (sessao.vistos.get(nome) || []).filter(x => agora - x.t < 180000);
  for (const x of minhas) {
    if (x.frase === frase) return false;
    const iguais = [...pal].filter(w => x.pal.has(w)).length;
    if (pal.size >= 3 && iguais / Math.max(pal.size, x.pal.size) >= .75) return false;
  }
  minhas.push({ frase, pal, t: agora });
  sessao.vistos.set(nome, minhas.slice(-20)); if (sessao.vistos.size > 2000) sessao.vistos.clear();
  return true;
}

// ---------------- TikTok
// o TikTok às vezes entrega a mesma mensagem duas vezes (ex.: o mesmo presente): guarda as já vistas por 2 minutos
const vistosTT = new Map();
function repetido(d, tipo) {
  const u = d.user?.userId || d.user?.uniqueId || '';
  const id = d.common?.msgId && String(d.common.msgId) !== '0' ? tipo + ':' + d.common.msgId : null;
  const chave2 = tipo === 'gift' ? 'gift:' + u + ':' + (d.giftId || '') + ':' + (d.groupId || d.logId || '') + ':' + (d.repeatCount || 1) : null;
  const agora = Date.now();
  if ((id && vistosTT.has(id)) || (chave2 && d.groupId && String(d.groupId) !== '0' && vistosTT.has(chave2))) return true;
  if (id) vistosTT.set(id, agora); if (chave2) vistosTT.set(chave2, agora);
  if (vistosTT.size > 2000) for (const [k, t] of vistosTT) if (agora - t > 120e3) vistosTT.delete(k);
  return false;
}
let live = null, liveUser = '', ultimoEvento = Date.now(), reconTimer = null;
// reconecta do zero (a live acabou, caiu ou ficou muda); se a live ainda não abriu, conectar() tenta de novo a cada 30 s
function reconectar(motivo, espera = 15000) {
  if (reconTimer) return;
  const u = liveUser; if (!u) return;
  console.log('Reconectando na live (' + motivo + ') em', espera / 1000, 's');
  io.emit('status', { texto: 'Procurando a live de novo…' });
  reconTimer = setTimeout(() => { reconTimer = null; conexGen++; conectandoUser = ''; try { live?.disconnect(); } catch { } live = null; liveUser = ''; ultimoEvento = Date.now(); conectar(u); }, espera);
}
// vigia: se a live ficou 3 min sem nenhum sinal (nem contagem de espectadores), reconecta
setInterval(() => { if (live && liveUser && !conectandoUser && !reconTimer && io.engine.clientsCount && Date.now() - ultimoEvento > 180e3) reconectar('3 min sem sinal da live', 1000); }, 30000); // nunca no meio de uma tentativa de conexão (antes derrubava a conexão que estava nascendo e o jogo ficava surdo)
// UMA conexão por vez: antes, cada tentativa que falhava criava a sua própria repetição a cada 30 s,
// e elas se multiplicavam; quando a live abria, 2 ou 3 conexões entravam juntas e cada presente chegava repetido
let conexGen = 0, retryTimer = null, conectandoUser = '';
let semInfoSala = false;
async function conectar(usuario) {
  if (!usuario) return;
  // já conectado nessa conta e recebendo eventos? então não precisa reconectar
  if (live && liveUser === usuario && Date.now() - ultimoEvento < 90e3) return;
  if (conectandoUser === usuario) return; // já tem uma tentativa em andamento
  clearTimeout(retryTimer); retryTimer = null;
  const gen = ++conexGen;
  try { live?.disconnect(); } catch { }
  liveUser = usuario; conectandoUser = usuario;
  // confere se a sala está mesmo AO VIVO (evita ficar preso numa live antiga que já terminou)
  const opts = { processInitialData: false, fetchRoomInfoOnConnect: !semInfoSala };
  if (EULER_API_KEY) opts.signApiKey = EULER_API_KEY;
  live = new TikTokLiveConnection(usuario, opts);
  const esta = live; // eventos de uma conexão antiga (que não fechou direito) não contam
  live.on(WebcastEvent.CHAT, (d) => {
    if (live !== esta || repetido(d, 'chat')) return;
    const nome = nomeDe(d);
    const texto = (d.content ?? d.comment ?? '').trim();
    console.log('Comentário:', nome, '→', texto);
    if (jogoAtivo() && RE_TORCIDA.test(texto) && Date.now() - (sessao.torcida.get(nome) || 0) > 10e3) { sessao.torcida.set(nome, Date.now()); io.emit('torcida', { nome: limpaNome(nome) }); console.log('  torcida no jogo'); }
    if (sessao.turma.some(p => p.nome === nome) && moradorNoChat(nome, texto) === 'trocar') return; // só troca o boneco, o tio não responde
    if (RE_TROCAR.test(texto) && texto.trim().length < 12) return; // "@trocar" de quem não está na turma: ignora
    if (!comentarioOk(nome, texto)) { console.log('  (ignorado: repetido, link ou só emoji)'); return; }
    if (sessao.fila.filter(i => i.nome === nome && i.tipo === 'comentario').length >= 2) { console.log('  (ignorado: essa pessoa já tem 2 mensagens esperando na fila)'); return; }
    enfileira(itemComentario(nome, foto(d.user), texto));
  });
  live.on(WebcastEvent.GIFT, (d) => {
    if (live !== esta) return;
    const tipoP = d.giftType ?? d.giftDetails?.giftType ?? d.gift?.type;
    if (tipoP === 1 && !d.repeatEnd) return; // sequência ainda em andamento
    if (repetido(d, 'gift')) { console.log('  (presente repetido pelo TikTok: ignorado)'); return; }
    const nome = nomeDe(d);
    const giftName = d.giftDetails?.giftName || d.gift?.name || d.extendedGiftInfo?.name || 'presente';
    const gImg = d.giftDetails?.giftImage?.url?.[0] || d.giftDetails?.giftImage?.urlList?.[0] || d.giftDetails?.giftImage?.url_list?.[0] || d.gift?.image?.url_list?.[0] || d.gift?.image?.urlList?.[0] || d.giftPictureUrl || '';
    console.log('Presente:', nome, '→', giftName);
    sessao.prioridade.set(nome, Math.min(5, (sessao.prioridade.get(nome) || 0) + 1)); // 1 comentário com prioridade por presente
    const qtd = Math.max(1, Number(d.repeatCount || d.comboCount || 1));
    const moedas = Number(d.gift?.diamondCount || d.giftDetails?.diamondCount || d.extendedGiftInfo?.diamond_count || 0);
    const valor = (moedas || 1) * qtd; // sem o valor, conta 1 moeda por unidade (rosa)
    const tamanho = valor >= 500 ? 'enorme' : valor >= 30 ? 'grande' : valor >= 10 ? 'medio' : 'pequeno';
    const total = (sessao.totalPorPessoa.get(nome) || 0) + valor; sessao.totalPorPessoa.set(nome, total);
    const top = total >= 30 && [...sessao.totalPorPessoa.values()].every(v => v <= total);
    console.log('  quantidade:', qtd, '| moedas cada:', moedas, '| tamanho:', tamanho, top ? '| maior presenteador' : '');
    // evento pelo valor TOTAL (12 rosas de uma vez = 12 moedas = patrão). Presentes soltos da mesma pessoa somam por 20 s
    const evento = jogoAtivo() ? null : eventoPorNome(giftName); // no modo jogo não tem cena: todo presente vira jornal
    if (evento) console.log('  evento no jogo:', evento);
    if (ehRosa(giftName) && !jogoAtivo()) { if (gImg && /^rose$/i.test(giftName.trim())) { BAL.imgRosa = '/foto?u=' + encodeURIComponent(gImg); } somaBaloes(qtd, nome); }
    const jaJogo = jogoAtivo(); // no modo jogo os jornais (ou cachorros) vão pra tela na hora; o agradecimento vem na vez dele
    if (jaJogo) {
      const evJogo = tipoJogo(giftName);
      const item = { evJogo, tipo: 'presente', nome, arroba: d.user?.displayId || d.user?.uniqueId || '', foto: foto(d.user), gift: giftName, moedas: moedas || 1, qtd, valor, giftImg: gImg ? '/foto?u=' + encodeURIComponent(gImg) : '' };
      // cena: guarda o item completo para agradecer no fim da cena, com o id
      // que a tela devolve no 'jogoAgradece' (sem trocar remetente/presente)
      const cenaId = CENAS_JOGO.has(evJogo) ? guardaCenaPendente(item) : null;
      io.emit('jogoPresente', { tipo: 'presente', nome: limpaNome(nome), arroba: item.arroba, foto: fotoGrande(d.user), gift: giftName, giftImg: item.giftImg || IMG_CENA_JOGO[evJogo], moedas: moedas || 1, qtd, valor, evJogo, cenaId });
      agradeceNaHora(item); // ajudante agradece na hora; cena espera o fim (agradeceNaHora segura)
      return;
    }
    enfileira({ tipo: 'presente', nome, arroba: d.user?.displayId || d.user?.uniqueId || '', foto: foto(d.user), texto: giftName + (qtd > 1 ? ' x' + qtd : ''), gift: giftName, moedas: moedas || 1, giftImg: gImg ? '/foto?u=' + encodeURIComponent(gImg) : (IMG_EVENTO[evento] || ''), valor, valioso: valor >= 99, qtd, tamanho: evento ? 'pequeno' : tamanho, top, evento, jornaisJa: jaJogo }, true);
  });
  live.on(WebcastEvent.FOLLOW, (d) => {
    if (live !== esta || repetido(d, 'follow')) return;
    const nome = nomeDe(d); if (!nome) return;
    console.log('Seguiu:', nome);
    io.emit('seguiu', { nome, foto: foto(d.user) });
  });
  live.on(WebcastEvent.MEMBER, (d) => {
    if (live !== esta) return;
    if (Date.now() - sessao.ultimaChegada < 60000 || sessao.fila.length) return;
    const nome = nomeDe(d); if (!nome) return;
    sessao.ultimaChegada = Date.now();
    enfileira({ tipo: 'chegada', nome, foto: foto(d.user), texto: '' });
  });
  const sinal = () => { ultimoEvento = Date.now(); };
  for (const ev of [WebcastEvent.CHAT, WebcastEvent.GIFT, WebcastEvent.MEMBER, WebcastEvent.LIKE, WebcastEvent.ROOM_USER, WebcastEvent.FOLLOW, WebcastEvent.SOCIAL]) if (ev) live.on(ev, sinal);
  live.on(WebcastEvent.STREAM_END, () => { if (live !== esta) return; console.log('A live terminou'); zeraBaloes('a live terminou'); sessao.turma = []; io.emit('turma', []); reconectar('a live terminou', 20000); });
  live.on(ControlEvent.DISCONNECTED, () => { if (live !== esta) return; console.log('Desconectado da live'); reconectar('conexão caiu', 20000); });
  try {
    const st = await Promise.race([live.connect(), new Promise((_, rej) => setTimeout(() => rej(new Error('demorou demais para conectar (40 s)')), 40000))]);
    conectandoUser = '';
    if (gen !== conexGen) { try { esta.disconnect(); } catch { } return; } // apareceu uma conexão mais nova: esta sai
    if (live !== esta) { try { esta.disconnect(); } catch { } live = null; liveUser = ''; console.log('Conexão derrubada no meio: tentando de novo'); retryTimer = setTimeout(() => { retryTimer = null; conectar(usuario); }, 3000); return; }
    if (Date.now() - (BAL.ultima || 0) > 30 * 60e3) zeraBaloes('live nova');
    io.emit('status', { texto: `Conectado na live de @${usuario}`, ok: true });
    ultimoEvento = Date.now();
    console.log('Conectado na live', usuario, st?.roomId);
  } catch (e) {
    conectandoUser = '';
    try { esta.disconnect(); } catch { }
    if (gen !== conexGen) return; // uma tentativa mais nova já assumiu
    console.log('Erro ao conectar:', e.message);
    if (/online|offline/i.test(e.message)) console.log('A live de @' + usuario + ' ainda não está no ar (ou é uma live antiga). Tentando de novo...');
    else if (!semInfoSala && /room ?info|roominfo|fetchRoomInfo/i.test(e.message)) { semInfoSala = true; console.log('Sem informação da sala: conectando sem conferir'); }
    sessao.ultimoErro = new Date().toISOString().slice(11, 19) + ' ' + e.message; io.emit('status', { texto: `Não consegui conectar em @${usuario} (a live está aberta?). Tentando de novo em 30 s…` });
    live = null; const u = usuario; liveUser = '';
    retryTimer = setTimeout(() => { retryTimer = null; conectar(u); }, 30000);
  }
}

// ---------------- navegador do jogo
const TESTE = [
  ['maria_lu', 'Oi tio Julius! De onde o senhor é?'], ['joaozinho77', 'Tio, o senhor tá indo pra onde?'], ['bia_santos', 'Que macacão bonito'],
  ['carlos.ff', 'Dança aí tio!'], ['ana_paula', 'Boa noite tio, tudo bem?'], ['rafa_gamer', 'Tio, qual sua comida favorita?'],
];
let testeTimer = null, testeK = 0;
// só UMA tela fala em voz alta (a do OBS); as outras (ex.: o jogo aberto no Chrome) ficam mudas.
// Antes, com o jogo aberto no OBS e no Chrome, a voz tocava duas vezes e saía com eco na live
let telaVoz = null;
function defineVoz(id) { telaVoz = id; for (const [sid, so] of io.sockets.sockets) so.emit('papel', { voz: sid === telaVoz }); if (id) console.log('Tela com voz:', id, '| telas abertas:', io.engine.clientsCount); }
io.on('connection', (s) => {
  s.on('disconnect', () => {
    if (telaVoz !== s.id) return;
    const outra = [...io.sockets.sockets.values()].find(x => x.id !== s.id && x.data.iniciou && !x.data.teste) || [...io.sockets.sockets.values()].find(x => x.id !== s.id && x.data.iniciou);
    defineVoz(outra ? outra.id : null);
  });
  s.on('iniciar', ({ usuario, voz, teste, testeAuto }) => {
    s.data.iniciou = true; s.data.teste = !!teste;
    const vozAtual = telaVoz && io.sockets.sockets.get(telaVoz);
    if (!teste || !vozAtual || (vozAtual.data.teste && !teste)) defineVoz(s.id); else s.emit('papel', { voz: false });
    s.emit('turma', sessao.turma);
    s.emit('baloes', { ...estadoBaloes(0), inicio: true });
    if (voz) sessao.voz = voz.trim();
    s.emit('status', { texto: `Voz: ${sessao.voz && FISH_API_KEY ? 'Fish Audio' : 'Microsoft (grátis)'} · Respostas: ${OPENAI_API_KEY ? 'OpenAI' : GEMINI_API_KEY ? 'Gemini' : 'frases prontas'}`, ok: true });
    sessao.pendentes = 0;
    if (!teste) { clearInterval(testeTimer); testeTimer = null; sessao.fila = sessao.fila.filter(i => !TESTE.some(([n]) => n === i.nome)); }
    if (teste && live && liveUser && Date.now() - ultimoEvento < 90e3) {
      // a live está rolando: a tela de teste só usa os botões, sem comentários de exemplo (senão eles iam aparecer na live)
      s.emit('status', { texto: 'Modo teste com a live ligada: use os botões (só aparece nesta tela)', ok: true });
    } else if (teste && !testeAuto) {
      // teste comum: só os botões, sem comentários/presentes de exemplo (assim cada botão responde na hora)
      clearInterval(testeTimer); testeTimer = null; sessao.fila = sessao.fila.filter(i => !TESTE.some(([n]) => n === i.nome));
      if (!vozAtual || vozAtual.data.teste) defineVoz(s.id); // sem a live: a tela de teste fala
      s.emit('status', { texto: 'Modo teste (versão 06/12 15h25): clique uma vez na tela e depois nos botões', ok: true });
    } else if (teste) {
      clearInterval(testeTimer);
      const tick = () => { const [n, t] = TESTE[testeK++ % TESTE.length]; enfileira(itemComentario(n, '', t)); if (testeK % 3 === 0) io.emit('seguiu', { nome: n, foto: '' }); if (testeK % 3 === 0) { const ev = [null, 'garca', 'patrao', 'touro'][(testeK / 3) % 4]; const gn = ev === 'garca' ? 'Finger Heart' : ev === 'patrao' ? 'Mini Dino' : ev === 'touro' ? 'Capybara' : 'Rose'; const jj = jogoAtivo(); if (jj) { const evJogo = tipoJogo(gn); const item = { evJogo, tipo: 'presente', nome: n, arroba: n, foto: '', gift: gn, moedas: 1, qtd: 1, valor: 1, giftImg: '' }; const cenaId = CENAS_JOGO.has(evJogo) ? guardaCenaPendente(item) : null; io.emit('jogoPresente', { tipo: 'presente', nome: limpaNome(n), arroba: n, foto: '', gift: gn, giftImg: IMG_CENA_JOGO[evJogo], moedas: 1, qtd: 1, valor: 1, evJogo, cenaId }); agradeceNaHora(item); return; } enfileira({ tipo: 'presente', nome: n, foto: '', texto: gn, gift: gn, moedas: 1, qtd: 1, tamanho: 'pequeno', evento: jj ? null : ev, jornaisJa: jj }, true); } };
      setTimeout(tick, 2000); testeTimer = setInterval(tick, 15000);
    } else if (usuario) conectar(usuario.replace(/^@/, '').trim());
  });
  s.on('log', (t) => console.log('Tela do jogo:', String(t).slice(0, 200)));
  // ---------- modo jogo
  s.on('jogoEstado', (d) => { if (!d) return; const ant = sessao.jogo || {}; sessao.jogo = { noite: !!d.noite, malvo: !!d.malvo, chris: !!d.chris, caiu: ant.caiu, caes: Math.max(0, Number(d.caes) || 0), ajudantes: Math.max(0, Number(d.ajudantes) || 0), fase: d.fase === 'moto' ? 'moto' : 'jornal', nivel: Number(d.nivel) || 1, feitos: Number(d.feitos) || 0, meta: Number(d.meta) || 20, entregas: Number(d.entregas) || 0, metaE: Number(d.metaE) || 15, carregando: !!d.carregando, piloto: !!d.piloto, t: Date.now() }; io.emit('jogoPlacar', sessao.jogo); });
  s.on('jogoPiloto', (d) => io.emit('jogoPlacar', { ...(sessao.jogo || {}), piloto: !!(d && d.on), pilotoAte: (d && d.ate) || 0 }));
  s.on('jogoFesta', async (d) => { // caminhão cheio: o tio comemora e agradece quem mais ajudou (só a tela do jogo)
    try {
      const nomes = (Array.isArray(d && d.nomes) ? d.nomes : []).slice(0, 5).map(n => limpaNome(String(n || '').slice(0, 30))).filter(Boolean);
      const lista = nomes.length > 1 ? nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1] : (nomes[0] || '');
      const opcoes = lista ? [
        `Caminhão cheio! Dois mil jornais! Obrigado, ${lista}! Minhas costas vão dormir sorrindo hoje!`,
        `Encheu o caminhão! ${lista}, muito obrigado! Sem vocês eu ia carregar até o ano que vem!`,
        `Dois mil jornais no caminhão! Valeu, ${lista}! Hoje eu economizei força pra semana inteira!`,
        `Acabou! Caminhão cheinho! Obrigado, ${lista}! O patrão nem vai acreditar, e o salário continua o mesmo!`,
      ] : [
        'Caminhão cheio! Dois mil jornais! Carreguei tudo sozinho... minhas costas que o digam!',
        'Encheu o caminhão! Agora eu mereço um descanso. Daqueles de graça, bem demorado!',
      ];
      const resposta = opcoes[Math.floor(Math.random() * opcoes.length)];
      let buf = null; try { buf = await Promise.race([vozFish(resposta, sessao.voz), new Promise(r => setTimeout(() => r(null), 9000))]); } catch { }
      if (!buf) try { buf = await vozEdge(resposta); } catch { }
      let audio = null; if (buf) { const id = randomUUID(); audios.set(id, { buf, t: Date.now() }); audio = '/audio/' + id; }
      console.log('Fala enviada: [caminhão cheio]', resposta.slice(0, 70));
      s.emit('fala', { id: randomUUID(), tipo: 'monologo', festa: true, nome: '', foto: '', pergunta: '', resposta, audio, acao: null, vip: false, danca: false });
    } catch (e) { console.log('Erro na fala do caminhão cheio:', e.message); }
  });
  s.on('fpsJogo', (d) => { // como o jogo está rodando na tela do OBS (para achar travadas)
    if (!d || typeof d !== 'object') return;
    const n = (v) => Math.round(Number(v) * 10) / 10 || 0;
    console.log(`FPS do jogo${s.data.teste ? ' (teste)' : ''}: ${n(d.fps)} (pior: ${n(d.min)}, teto ${n(d.teto)}) | nitidez ${Math.round(n(d.escala) * 100)}% | ${Math.round(n(d.w))}x${Math.round(n(d.h))} | desenhos ${Math.round(n(d.desenhos))}`);
  });
  s.on('jogoAgradece', (d) => { // fim da cena do presente: agradece (ou reclama de) quem mandou, com nome/@/foto/presente certos
    if (!d || !CENAS_JOGO.has(d.tipo)) return;
    const itens = Array.isArray(d.itens) && d.itens.length ? d.itens : (Array.isArray(d.nomes) ? d.nomes.map(nome => ({ nome })) : []);
    for (const it of itens.slice(0, 8)) {
      const item = tiraCenaPendente(it && it.id, limpaNome(String((it && it.nome) || '')), d.tipo);
      if (item) { agradeceNaHora({ ...item, depoisDoTurbo: true }); continue; }
      // botão do modo teste: a cena rodou só nesta tela, sem pendente no
      // servidor. Agradece/reclama igual, mas a fala volta SÓ para esta
      // tela de teste (mesmo com a live ligada) e com presente canônico.
      if (s.data.teste && it && it.teste && PRESENTE_TESTE_CENA[d.tipo]) {
        const agora = Date.now();
        s.data.testeAgradece = (s.data.testeAgradece || []).filter(t => agora - t < 60e3);
        if (s.data.testeAgradece.length >= 20) continue; // trava anti-spam de voz
        s.data.testeAgradece.push(agora);
        const p = PRESENTE_TESTE_CENA[d.tipo];
        const cenaId = typeof it.id === 'string' && /^teste-[a-z0-9-]{4,40}$/.test(it.id) ? it.id : null;
        agradeceNaHora({ evJogo: d.tipo, depoisDoTurbo: true, tipo: 'presente', nome: 'teste', arroba: 'teste', foto: '', gift: p.gift, giftImg: IMG_CENA_JOGO[d.tipo], moedas: p.moedas, qtd: 1, valor: p.moedas, cenaId }, s);
      }
    }
  });
  s.on('testeMalvo', async (tipo) => { // botões do modo teste: alguém pergunta pro Malvo / o Malvo provoca o tio (só nesta tela)
    if (!s.data.teste || Date.now() - (s.data.testeMalvo || 0) < 4000) return; s.data.testeMalvo = Date.now();
    try {
      if (tipo === 'provoca') await provocacaoMalvo(s);
      else if (tipo === 'chris') { const P = ['Chris, seu pai te paga quanto?', 'Cris, você tem medo do Malvo?', 'Chris, você pegou a corrente do Malvo?', 'Cris, como é sua mãe?']; await falaDe('chris', itemComentario('Ana', '', P[Math.floor(Math.random() * P.length)]), s); }
      else if (tipo === 'juntos') { const it = itemComentario('Ana', '', 'Malvo, o Cris já devolveu sua corrente?'); await conversaCitados(it, citados(it.texto), s); }
      else { const P = ['Malvo, você tem medo do Tio Julius?', 'Malvo, cadê o Cris?', 'Malvo, você é forte mesmo?', 'malvo me empresta 10 reais', 'Malvo, por que você tá trabalhando aí?', 'Malvo, você terminou a escola?'];
        const it = itemComentario('Ana', '', P[Math.floor(Math.random() * P.length)]); await falaDoMalvo(it, s); }
    } catch (e) { console.log('Teste do Malvo falhou:', e.message); }
  });
  s.on('testeRosasJuntas', () => { // botão do modo teste: 3 pessoas mandam ajudante juntas (só nesta tela)
    if (!s.data.teste || Date.now() - (s.data.testeRosas || 0) < 8000) return; s.data.testeRosas = Date.now();
    const itens = ['Ana', 'Bruno', 'Carla'].map(nome => ({ evJogo: 'ajudante', tipo: 'presente', nome, arroba: nome, foto: '', gift: 'Rose', giftImg: IMG_CENA_JOGO.ajudante, moedas: 1, qtd: 1, valor: 1 }));
    for (const it of itens) s.emit('jogoPresente', { tipo: 'presente', nome: it.nome, arroba: it.nome, foto: '', gift: 'Rose', giftImg: IMG_CENA_JOGO.ajudante, moedas: 1, qtd: 1, valor: 1, evJogo: 'ajudante', cenaId: null });
    soltaGrupo(s, itens);
  });
  s.on('jogoGrito', async (tipo, cb) => { cb = typeof cb === 'function' ? cb : () => { };
    const L = GRITOS_JOGO[tipo]; if (!L || Date.now() - (s.data.grito || 0) < 1500) return cb({});
    if (sessao.jogo && (tipo === 'queda' || tipo === 'mordida')) sessao.jogo.caiu = { t: Date.now(), tipo };
    s.data.grito = Date.now(); try { cb({ url: await gritoAudio(L) }); } catch { cb({}); } });
  s.on('controleEntrar', (senha, cb) => { cb = typeof cb === 'function' ? cb : () => { };
    if (!PAINEL_SENHA) return cb({ erro: 'O painel está desligado: falta a senha PAINEL_SENHA na Render.' });
    if (String(senha || '').trim() !== PAINEL_SENHA) return cb({ erro: 'Senha errada.' });
    s.data.controle = true; cb({ ok: true, placar: sessao.jogo }); });
  s.on('jogoCtrl', (d) => {
    if (!s.data.controle || !d) return;
    const ok = {}; if (['w', 'a', 's', 'd', 'shift'].includes(d.k)) { ok.k = d.k; ok.v = d.v ? 1 : 0; } if (d.acao) ok.acao = 1; if ('piloto' in d) ok.piloto = !!d.piloto; if (d.fase === 'moto' || d.fase === 'jornal') ok.fase = d.fase; if (d.zera) ok.zera = 1;
    if (Object.keys(ok).length) { io.emit('jogoCtrl', ok); if (ok.zera) console.log('Controle: placar zerado'); }
  });
  // a tela guarda quantos balões tinha: se o servidor reiniciou e perdeu a conta, recupera dela
  s.on('baloesTela', (d) => { const t = Number(d && d.t) || 0; let n = Math.max(0, Math.min(BAL_MAX - 1, Number(d && d.n) || 0)); if (s.data.teste || BAL.voo || BAL.n || !n || Date.now() - t > 30 * 60e3) return; BAL.n = n; BAL.ultima = t; salvaBaloes(); console.log('Balões recuperados da tela:', n); io.emit('baloes', { ...estadoBaloes(0), inicio: true }); });
  s.on('vooFim', () => { if (telaVoz && s.id !== telaVoz) return; fimVoo('a tela terminou a cena'); });
  // botão de teste: +N balões (só na tela de teste, não mexe na conta da live)
  s.on('testeBaloes', (n) => { if (!s.data.teste) return; s.emit('baloes', { n: Math.max(0, Math.min(BAL_MAX, Number(n) || 0)), max: BAL_MAX, add: 0, teste: true, imgRosa: BAL.imgRosa }); });
  // botões do modo teste: gera a fala (IA + voz) e devolve SÓ para quem clicou (não entra na fila da live)
  // teste rápido do jeito de responder (só o texto da IA, sem voz e sem ir pra tela)
  s.on('testeComentario', async (txt, cb) => {
    if (typeof cb !== 'function' || typeof txt !== 'string' || !txt.trim()) return;
    if (Date.now() - (s.data.ultTesteC || 0) < 1500) return cb({ erro: 'espere' });
    s.data.ultTesteC = Date.now();
    try { const nome = 'Ana'; const it = itemComentario(nome, '', txt.slice(0, 150)); cb({ resposta: semPresente((await respostaIA(nome, it.texto, 'comentario', it)).replace(/\s+/g, ' ').trim()) }); } catch (e) { cb({ erro: e.message }); }
  });
  // teste: enche o chat com N comentários de gente diferente (só na tela de teste e sem live conectada)
  s.on('testeEncheChat', (n) => { if (!s.data.teste || live) return; n = Math.max(1, Math.min(20, Number(n) || 12));
    const T = ['oi tio', 'qual seu time?', 'cadê o Chris?', 'o senhor gosta de bingo?', 'boa noite!', 'quanto custa um pão aí?', 'tio, me empresta 10 reais', 'Deus abençoe o senhor', 'tô com fome', 'cadê a Rochelle?', 'você trabalha onde?', 'tio, dança aí', 'qual seu prato preferido?', 'manda um salve pro meu primo', 'você já ganhou na loteria?'];
    for (let k = 0; k < n; k++) enfileira(itemComentario('Pessoa' + (k + 1), '', T[k % T.length]));
    console.log('Teste: chat cheio com', n, 'comentários'); processa(); });
  // ---------- PAINEL DO DONO DA LIVE (/painel.html): recado na tela, o tio fala o que ele digitar, cenas e movimentos na hora
  s.on('painel', async (d, cb) => {
    cb = typeof cb === 'function' ? cb : () => { };
    if (!PAINEL_SENHA) return cb({ erro: 'O painel está desligado: falta a senha PAINEL_SENHA no Render.' });
    if (!d || String(d.senha || '').trim() !== PAINEL_SENHA) return cb({ erro: 'Senha errada.' });
    const txt = semPresente(String(d.texto || '').replace(/\s+/g, ' ').trim().slice(0, 220));
    const nome = String(d.nome || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (d.acao === 'entrar') return cb({ ok: true });
    if (d.acao === 'recado') { if (!txt) return cb({ erro: 'Escreva o recado.' }); io.emit('recado', { texto: txt }); console.log('Painel: recado na tela |', txt.slice(0, 60)); return cb({ ok: true }); }
    if (d.acao === 'falar') { if (!txt) return cb({ erro: 'Escreva o que o tio vai falar.' }); enfileira({ tipo: 'operador', nome: '', foto: '', texto: txt }, true); console.log('Painel: tio vai falar |', txt.slice(0, 60)); return cb({ ok: true }); }
    if (d.acao === 'destaque') { if (!nome) return cb({ erro: 'Escreva o nome de quem vai ser destacado.' }); enfileira({ tipo: 'destaque', nome, foto: '', texto: '' }, true); console.log('Painel: morador do dia |', nome); return cb({ ok: true }); }
    if (d.acao === 'movimento') { const m = ['danca', 'cambalhota', 'flutuar', 'alongar', 'sentar', 'bravo', 'tchau'].includes(d.mov) ? d.mov : null; if (!m) return cb({ erro: 'Movimento desconhecido.' }); io.emit('movimentoJa', m); console.log('Painel: movimento', m); return cb({ ok: true }); }
    if (d.acao === 'cena') {
      const ev = ['garca', 'patrao', 'touro', 'diva'].includes(d.cena) ? d.cena : null;
      if (!ev) return cb({ erro: 'Cena desconhecida.' });
      if (!nome) return cb({ erro: 'Escreva pra quem é a cena (um nome do chat).' });
      enfileira({ tipo: 'presente', nome, foto: '', texto: '', qtd: 1, tamanho: 'pequeno', evento: ev, giftImg: IMG_EVENTO[ev], valor: 0, painel: true }, true);
      console.log('Painel: cena', ev, 'para', nome); return cb({ ok: true });
    }
    cb({ erro: 'Ação desconhecida.' });
  });
  s.on('testeEvento', async (ev, cb) => {
    if (typeof cb !== 'function' || !['garca', 'patrao', 'bairro', 'touro', 'diva', 'voo'].includes(ev)) return;
    if (Date.now() - (s.data.ultTeste || 0) < 1500) return cb({ erro: 'espere uns segundos' });
    s.data.ultTeste = Date.now();
    try {
      let nome = ev === 'bairro' ? 'morador_' + Math.floor(Math.random() * 900 + 100) : 'teste_' + ev;
      const texto = ev === 'garca' ? 'Finger Heart' : ev === 'patrao' ? 'Mini Dino' : ev === 'diva' ? 'Câmera lenta' : 'Capybara';
      if (ev === 'diva') nome = 'Joao_' + Math.floor(Math.random() * 900 + 100);
      if (ev === 'touro') nome = 'Maria_' + Math.floor(Math.random() * 900 + 100);
      if (ev === 'voo') nome = 'Pedro_' + Math.floor(Math.random() * 900 + 100);
      const it = { tipo: 'presente', nome, foto: '', texto, qtd: 1, tamanho: 'pequeno', evento: ev };
      let resposta = (await respostaIA(nome, texto, 'presente', it)).replace(/\s+/g, ' ').trim(), resposta2 = null, resposta3 = null;
      if (ev === 'patrao' || ev === 'touro' || ev === 'diva' || ev === 'voo') {
        let partes = resposta.split(/\s*\|\|\s*/).filter(Boolean);
        if (partes.length < 2) { const fr = resposta.match(/[^.!?…]+[.!?…]+/g) || [resposta]; const meio = 1; partes = [fr.slice(0, meio).join(' '), fr.slice(meio).join(' ') || (ev === 'voo' ? 'Pessoal, chega de pendurar coisa em mim! Quem vai pagar meu táxi de volta lá do céu?!' : ev === 'touro' ? `${nome}, pra que fazer isso?! Eu não posso pegar atestado, sou pai de família!` : ev === 'diva' ? `Para essa música, ${nome}! Que vergonha!` : 'Hoje é minha folga! Não inventem de me colocar pra trabalhar!')]; }
        resposta = partes[0].trim(); resposta2 = (partes[1] || '').trim(); if (ev === 'patrao') resposta3 = (partes.slice(2).join(' ') || `${nome}, hoje é minha folga! Nunca mais chama meu patrão!`).trim(); if (ev === 'diva') resposta3 = (partes.slice(2).join(' ') || `${nome}, nunca mais me faz passar uma humilhação dessas, viu?`).trim(); if (ev === 'touro') resposta3 = (partes.slice(2).join(' ') || `Ai, ${nome}... nunca mais faz isso comigo, viu?`).trim();
      } else resposta = resposta.replace(/\s*\|\|\s*/g, ' ');
      const voz = async (t) => { if (!t) return null; let b = await vozFish(t, sessao.voz); if (!b) b = await vozEdge(t); if (!b) return null; const id = randomUUID(); audios.set(id, { buf: b, t: Date.now() }); return '/audio/' + id; };
      resposta = semPresente(resposta); resposta2 = semPresente(resposta2); resposta3 = semPresente(resposta3);
      const [audio, audio2, audio4, audio3, extra] = await Promise.all([voz(resposta), voz(resposta2), voz(resposta3), (ev === 'touro' || ev === 'voo') ? gritoAudio(GEMIDOS) : null, ev === 'patrao' ? brigaFala() : { garcaLugares: it.garcaLugares }]);
      if (ev === 'voo') { extra.ultimas = daPilha('ultimas', ULTIMAS_PALAVRAS); extra.audioUltimas = await voz(extra.ultimas); }
      console.log('Teste de evento:', ev, '|', resposta.slice(0, 60));
      cb({ id: randomUUID(), nome, arroba: nome, foto: '', pergunta: '', presenteImg: ev === 'voo' ? (BAL.imgRosa || 'img/rosa.png') : IMG_EVENTO[ev], qtd: ev === 'voo' ? BAL_MAX : 1, resposta, resposta2, resposta3, audio, audio2, audio3, audio4, tipo: 'presente', evento: ev, ...extra });
    } catch (e) { console.log('Teste de evento falhou:', e.stack?.split('\n').slice(0, 3).join(' | ')); cb({ erro: e.message }); }
  });
  s.on('tocou', (id) => {
    if (telaVoz && s.id !== telaVoz) return; // só a tela que fala conta
    if (id && FALAS_PRESENTE.delete(id)) { sessao.ultimoTocou = Date.now(); processa(); return; } // era agradecimento: não mexe na conta do chat
    sessao.pendentes = Math.max(0, sessao.pendentes - 1); sessao.ultimoTocou = Date.now(); processa(); });
});

http.listen(PORT, () => console.log('Tio Julius no ar na porta', PORT));
