/* Meu Estúdio — service worker.
   v234: icones PNG transparentes (Android ignorava SVG e usava PNG branco na abertura); cache v234.
   v233: abertura sem quadrado (icone SVG transparente da logo original); cache v233.
   v232: 100 avatares femininos + troca manual de avatar (avt); cache v232.
   v229: foto invalida na nuvem nao trava sync (local valida sobrescreve) + IMG_OK igual as regras + retry transitorio + codigo do erro no aviso; cache v229.
   v228: foto da cliente otimizada (teto leve) + auto-correcao de foto pesada + erro de foto nao gruda; cache v228.
   v227: coroa VIP dourada no circulo da foto (Agenda/Clientes/card); cache v227.
   v226: correcoes verificacao 01/01 (teclado chips Dias, rodape modal mais baixo, refiltrar dia passado ao compartilhar); cache v226.
   v225: brilhos Ano Novo aleatorios atras dos cards; cache v225.
   v224: liga/desliga temas comemorativos + brilhos Ano Novo; cache v224.
   v223: correcoes verificacao 30-31/12 (foto Dias disponiveis cabe ate 62 dias, JPEG, cache amarrado, rodape fixo, saudacao Ano Novo); cache v223.
   v222: foto Dias disponiveis mais composta, dias maiores/mais abaixo e nome completo do dia da semana; cache v222.
   v220: foto Dias disponiveis fundo branco + selo menor no topo; cache v220.
   v219: selo foto+nome+@ no topo da foto Dias disponiveis, rodape so Agende; cache v219.
   v218: logo transparente (sem fundo quadrado) na foto Dias disponiveis; cache v218.
   v217: Dias disponiveis personalizavel (chips + periodo de/ate); cache v217.
   v216: Dias disponiveis no menu do + (foto 1080x1920 so dias com vaga, sem horarios, p/ status WhatsApp); cache v216.
   v215: ajustes verificacao 29/12 (primeiros passos arquivo/passo1, letra barra, novidades sem contradicao, retry offline, selo exemplo); cache v215.
   v214: engrenagem fora do topo, botoes Agenda so icone menores sem nome; cache v214.
   v213: usabilidade novos usuarios (primeiros passos, botoes nos becos, selo exemplo, engrenagem, rotulos Agenda, dicas, alvos toque, backup simples); cache v213.
   v212: ajustes verificacao 28/12 (Voltar na subpagina Cor, campanha maior no site, retry offline com teto, foco teclado/contraste previa); cache v212.
   v211: Cor do app em subpagina (linha nas Configuracoes); cache v211.
   v205: ajustes verificacao 27/12 (olhinho grafico, retry precos, menu + teclado, campanha, abertura leve com revalidacao); cache v205.
   v204: aviso de atualizacao uma vez so (navegacao no-store, sem shell velho do cache HTTP); cache v204.
   v202: ajustes verificacao 26/12 (retry precos teto/backoff, campanha no site, menu + teclado, switch maior); cache v202.
   v201: flores roxas quase invisiveis no topo/hero; cache v201.
   v195: sem opcao Pular apresentacao no onboarding; cache v195.
   v194: abertura/atualizacao mais leves (apresentacao fora do precache, baixa sob demanda e fica em cache); cache v194.
   v190: relatorio exportado roxo/lilas com logo real; cache v190.
   v189: correcoes verificacao 24/12, APP_V alinhado; cache v189.
   v188: abertura branca, flor roxa destacada; cache v188.
   v187: abertura roxa, logo flor sem chapeu; cache v187.
   v186: correcoes da verificacao 23/12; cache v187.
   v185: editar forma de pagamento + remover sinal; cache v185.
   v184: fundo cobre tela inteira + toque para ver menor; cache v184.
   v183: padding do calendario igual em cima/baixo; cache v183.
   v182: barrinha/setinha do calendario removidas (arrasto fica); cache v182.
   v181: aviso de sync no padrao do app (cartao do tema); cache v181.
   v180: sync corrigido (flap validade, erro sticky, secao isolada); cache v180.
   v179: acesso dona/Bruno pelo e-mail (urgente aguardando); cache v179.
   v178: faixa de atrasados sem botoes (clique no nome vai ao
   registro); cache v178.
   v177: correcoes verificacao 22/12 (dominio, visual, sync/logs,
   offline cache antigo); cache v177.
   v176: backup em aba separada nas Configuracoes; cache v176.
   v175: calendario do mes arrastando a tira de dias pra baixo
   (alcina fina, icone do topo saiu); cache v175.
   v174: circulo verde da logo removido (guirlanda), gorro fica; cache v174.
   v173: Horários livres virou ícone de relógio no topo da Agenda
   (mesmo padrão .ib dos demais); cache v173.
   v172: faixa de atrasados reduz/expande pelo título (escolha neste
   aparelho); cache v172.
   v170: faixa de atenção de atendimento atrasado na Agenda (Concluir/
   Falta/Remarcar diretos, nome leva ao agendamento); cache v170.
   v168: correções da verificação geral (domínio, sync/segurança,
   acessibilidade/offline) sem mudar cor/tonalidade; cache meu-estudio-v168.
   v167: reversão ao conteúdo seguro da v162 (antes das mudanças de
   abertura/tema v163–v166); cache meu-estudio-v167.
   v162: correções da verificação de 21/12 (XSS, PIN, logs, arquivamento, ficha, sinal, backup); cache meu-estudio-v162.
   v161: entrada animada de abertura removida por completo.
   v158: correções da verificação pesada (sync sem ping-pong de ordem,
   foto/logo/assinatura por base, backup/acessos protegidos, domínio e
   segurança) — detalhe nas novidades do app; cache meu-estudio-v158.
   Apresentação sai do precache (baixa sob demanda); fontes em cache v2.
   Histórico anterior resumido: v157 pull antes do push/merge por
   conteúdo; v151 backup diário na nuvem; v150 status só no pontinho do
   sino; v149 arrastar troca o dia; v147 aviso WhatsApp editável;
   v146 Ano Novo branco/prata 31/dez–30/jan, Natal 1–30/dez; v145
   segurança/estoque; navegação network-first com timeout e fallback
   offline (v69), checagem de versão ?check= a cada 45 s visível,
   skipWaiting + claim. */
const APP_V=235;
const CACHE = 'meu-estudio-v' + APP_V;
const FONT_CACHE = 'meu-estudio-fontes-v2'; /* sobrevive às trocas de versão */
const CORE = ['./index.html', /* v177 (B6): sem './' — o shell fica guardado 1x (index.html); navegar para '/' offline cai no mesmo shell */ './manifest.webmanifest', './icon.svg?v=234', './icon-192.png?v=234', './icon-512.png?v=234', './icon-180.png?v=234', './icon-maskable-512.png?v=234']; /* v194: apresentacao fora do precache (66 KB a menos por atualizacao); ao abrir online ela entra no cache em tempo de execucao e continua offline depois */

const CORE_PATHS = CORE.map(u => new URL(u, self.location.href).pathname);
// v168: teto do cache em tempo de execucao — guarda os mais recentes e apaga
// o excesso, sem nunca apagar o precache (CORE) nem o shell.
async function trimCache(c, max) {
  try {
    const reqs = await c.keys();
    if (reqs.length <= max) return;
    const extras = reqs.filter(r => {
      const p = new URL(r.url).pathname;
      return !CORE_PATHS.includes(p) && !p.endsWith('/index.html') && !p.endsWith('/');
    });
    const excess = reqs.length - max;
    await Promise.all(extras.slice(0, excess).map(r => c.delete(r)));
  } catch (e) {}
}
// v168: offline sem cache nao devolve mais 504 vazio — imagem vira pixel
// transparente (sem icone quebrado) e o resto explica em texto.
function offlineFallback(req) {
  if (req.destination === 'image') {
    const png = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII='), ch => ch.charCodeAt(0));
    return new Response(png, { headers: { 'Content-Type': 'image/png' } });
  }
  return new Response('Sem internet e este arquivo ainda não foi guardado neste aparelho.', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

// v177 (offline): o activate preserva os caches antigos quando o shell novo
// nao foi guardado (precache falhou no meio da atualizacao) — o fallback de
// navegacao/GET precisa PROCURAR neles antes de desistir, senao a preservacao
// nao serve para nada. So caches de versao do app (meu-estudio-v*), do mais
// novo para o mais antigo; o cache atual continua tendo prioridade e, nos
// GETs comuns, o antigo so entra se a rede falhar (nunca mistura versao com
// internet disponivel).
async function matchOldCaches(reqOrUrl) {
  try {
    const ks = (await caches.keys())
      .filter(k => k !== CACHE && k !== FONT_CACHE && k.indexOf('meu-estudio-v') === 0)
      .reverse();
    const path = typeof reqOrUrl === 'string'
      ? new URL(reqOrUrl, self.location.href).pathname
      : new URL(reqOrUrl.url).pathname;
    const isShell = path.endsWith('/') || path.endsWith('/index.html');
    for (const k of ks) {
      const c = await caches.open(k);
      const hit = await c.match(reqOrUrl);
      if (hit) return hit;
      if (isShell) {
        const shell = await c.match('./index.html') || await c.match('./');
        if (shell) return shell;
      }
    }
  } catch (e) {}
  return null;
}

function fetchT(req, ms) {
  const c = new AbortController();
  const tm = setTimeout(() => c.abort(), ms);
  /* v205: navegacao revalida (no-cache) em vez de baixar tudo (no-store):
     sem mudanca o Pages responde 304 e o corpo nao desce de novo; com
     versao nova baixa o shell fresco — sem shell velho do cache HTTP de
     10 min (v204) e sem repetir o aviso. Offline cai no cache do SW. */
  return fetch(req, { signal: c.signal, cache: 'no-cache' }).finally(() => clearTimeout(tm));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // Cada arquivo por si (cache:'reload' fura o cache HTTP de 10 min do
    // GitHub Pages): se um falhar, os outros — principalmente o index.html —
    // continuam guardados. Antes o addAll era atômico: um único 404/erro
    // cancelava a instalação inteira e o app ficava sem cache offline.
    await Promise.allSettled(CORE.map(async u => {
      const r = await fetch(u, { cache: 'reload' });
      if (r && r.ok) await c.put(u, r);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const shell = await c.match('./index.html');
    if (shell) {
      // Só apaga os caches antigos se o shell novo está guardado; sem ele,
      // o cache antigo continua sendo o fallback offline (nunca ficar sem).
      const ks = await caches.keys();
      await Promise.all(ks.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k)));
      const reqs = await c.keys();
      await Promise.all(reqs.filter(r => r.url.includes('index.html?v=') || new URL(r.url).pathname.endsWith('/')).map(r => c.delete(r))); /* v177 (B6): duplicatas do shell fora */
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);

  // Fontes do Google: cache primeiro (abrem igual offline), rede atualiza.
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONT_CACHE);
      const hit = await c.match(e.request);
      const net = fetch(e.request).then(r => {
        if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()).then(() => trimCache(c, 30)).catch(() => {}); /* v168: teto no cache de fontes */
        return r;
      }).catch(() => null);
      return hit || (await net) || offlineFallback(e.request);
    })());
    return;
  }

  if (u.origin !== self.location.origin) return;

  // Verificação de versão (?check=...): só rede, nunca cache.
  if (u.searchParams.has('check')) {
    e.respondWith(fetch(e.request).catch(() => new Response('', { status: 504 })));
    return;
  }

  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      const isPres = u.pathname.endsWith('/apresentacao.html');
      const vParam = parseInt(u.searchParams.get('v') || '0', 10);
      // ?v=N mais novo que este SW = atualização chegando: espera mais a rede.
      // Navegação comum: 2,5 s e abre do cache (rede pendurada não trava).
      const ms = vParam > APP_V ? 6000 : 2500;
      try {
        const r = await fetchT(e.request, ms);
        if (r && r.ok) {
          const c = await caches.open(CACHE);
          /* v177 (B6): so a copia canonica de cada pagina — guardar tambem
             a URL pedida ('/', 'index.html?v=N') triplicava o shell. */
          if (isPres) c.put('./apresentacao.html', r.clone()).catch(() => {});
          else if (u.pathname.endsWith('/') || u.pathname.endsWith('/index.html')) c.put('./index.html', r.clone()).catch(() => {});
          return r;
        }
        throw new Error('http ' + (r && r.status));
      } catch (err) {
        const cAtual = await caches.open(CACHE);
        if (isPres) {
          const pres = await cAtual.match('./apresentacao.html')
            || await matchOldCaches('./apresentacao.html'); /* v177: apresentacao do cache antigo preservado */
          if (pres) return pres;
        }
        const shell = await cAtual.match('./index.html') || await cAtual.match('./')
          || await matchOldCaches('./index.html'); /* v177: shell antigo preservado abre o app offline */
        if (shell) return shell;
        // Sem cache nenhum (nunca abriu online neste aparelho): avisa em vez
        // de mostrar o erro do navegador.
        return new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Meu Estúdio</title><body style="font-family:system-ui,sans-serif;padding:32px 24px;text-align:center;color:#333"><h2>Meu Estúdio</h2><p>Você está sem internet e o app ainda não foi guardado neste aparelho.</p><p>Conecte-se à internet e abra o app uma vez — depois disso ele abre e funciona também sem internet.</p></body></html>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    })());
    return;
  }

  // Demais GETs do mesmo domínio: cache primeiro, rede atualiza em segundo plano.
  e.respondWith((async () => {
    const cAtual = await caches.open(CACHE);
    const hit = await cAtual.match(e.request);
    const net = fetch(e.request).then(r => {
      const ehShell = u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');
      if (r && r.ok && !ehShell) { /* v177 (B6): shell so na copia canonica */
        const c = cAtual.put(e.request, r.clone()).then(() => trimCache(cAtual, 40)).catch(() => {}); /* v168: teto de 40 itens */
        e.waitUntil(c);
      }
      return r;
    }).catch(() => null);
    if (hit) return hit;
    const r = await net;
    if (r) return r;
    /* v177: sem rede e sem o arquivo no cache atual, o cache antigo
       preservado ainda pode ter (ex.: icone/manifest da versao anterior). */
    return (await matchOldCaches(e.request)) || offlineFallback(e.request);
  })());
});
