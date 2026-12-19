/* Meu Estúdio — service worker.
   v138: Clima de Natal automatico estendido a pedido do Bruno: de 1 de dezembro a 30 de janeiro (era 1 a 26 de dezembro); ntOn cobre dezembro inteiro + janeiro ate dia 30, selo vira Boas festas apos 25/12 e em janeiro, textos de Configuracoes/toast atualizados, Ligado/Desligado intactos por aparelho. Backup v137 antes (md5 0 divergencias). Cache meu-estudio-v138 (APP_V do sw corrigido de 136 p/ 138).
   v137: gorro de Natal da logo trocado pelo enviado pelo Bruno (imagem recortada do fundo preto, webp leve embutido, encaixado como vestido na logo, pompom lateral, logo intacta; so com Clima de Natal ligado). Backup v136 antes (md5 0 divergencias). Cache meu-estudio-v137.
   v136: reversao da v135 a pedido do Bruno (neve leve/montinhos lenta no aparelho): montinhos que pousavam/derretiam nos topos da Agenda removidos por completo (CSS .ntspot, ntSpot(), chamadas no calendario/cartao/cards e pausa de scroll); volta o comportamento v134 — Clima de Natal anterior (luzinhas, neve antiga, selo de contagem, enfeites na logo intacta, sem Noel/treno/boneco), ponto redondo v134 com horario visivel e menu Glass menor. Backup v135 antes (md5 0 divergencias). Cache meu-estudio-v137.
   v135: neve leve na Agenda (montinhos pequenos nos topos do calendario/tira de dias, cartao do dia/total e cards de agendamento; floco pousa, cresce, fica ~1,5s, derrete, alterna ponto; CSS transform/opacity, teto 14, pausa oculta/modal/scroll, reduzido estatico, so com Clima de Natal ligado; previa aprovada, backup v134 antes). Cache meu-estudio-v135.
   v134: marcador da Agenda gota (v131) -> ponto redondo 11px na cor do status (.ponto), trilho afastado (.tc::before left -13) e respiro .tl gap 18 — horario/duracao inteiros visiveis, previa aprovada. Backup v133 antes. Cache meu-estudio-v134.
   v133: comissao so sobre o servico recebido (acrescimo/gorjeta fora da base, historico recalculado na exibicao); estoque devolvido ao virar Falta/Cancelado (consDev, a.cons trava duplicacao; voltar a Concluido desconta de novo; apagar devolve 1 vez). Botoes Falta/Cancelar no concluido e Concluir na falta/cancelado. Backup v132 antes. Cache meu-estudio-v133.
   v132: pacote de desempenho (backup v131 antes), sem mudanca visual nem de funcoes: busca nos Logs do sistema com contexto/mapas por codigo montados 1 vez por busca (audCtx, fora do filtro; antes find+allAp por log, ~280ms com volume grande); Agenda: linhas do banner de conflitos fora da tela nao desenham ate chegar perto (.cnfbn .li content-visibility, padrao v119 — banner com centenas de linhas travava a abertura), confPairs com chave/horarios calculados 1 vez por agendamento e data/nome do banner formatados 1 vez por valor; selinho de codigo com escape E() no title/texto (pkShort). Decisoes pendentes intactas (comissao sobre acrescimo, estoque em Falta/Cancelado). Cache meu-estudio-v132.
   v131: gota de esmalte no trilho da Agenda (marcador fora do card, .acw/.gota; bolinha antiga .ac::before removida; content-visibility da v119 mantido; backup v130 antes). Cache meu-estudio-v131.
   v130: selinho de codigo da cliente fora da listagem/card de Clientes (backup v129 antes); mantido so nos detalhes Editar/Anamnese/Ficha tecnica/Historico. Busca por codigo em Clientes e nos Logs do sistema intacta. Cache meu-estudio-v130.
   v129: codigo da cliente no card/detalhe + busca por codigo (backup v128 antes). Selinho PK curto discreto (.pkc 9px opacidade .45, ultimos 4 digitos, titulo com o codigo completo) na linha do telefone do card da cliente (linha existente nowrap: altura do card igual a v128) e nos detalhes Editar/Anamnese/Ficha tecnica (Historico ja tinha da v128). Busca de Clientes aceita codigo curto (ultimos 4) e completo, com ou sem 'cod. ...', alem de nome/servico/telefone (pkMatch/pkQ, sufixo do codigo, minimo 4). Logs do sistema ganham campo de busca discreto: nome/texto ou codigo da cliente, do agendamento, do pagamento ou do proprio log; log novo guarda ref (codigo do registro) e cref (codigo da cliente) na origem (audAdd/audMap/audDiff) e o mergeAud preserva os dois no sync, entao acha mesmo depois de apagar o registro; log antigo sem ref resolve pelo registro atual + nome/data no rotulo. Filtros Tudo/Clientes/Agendamentos/Pagamentos intactos e combinam com a busca. Cache meu-estudio-v129.
   v128: Logs do sistema sem eco + primary keys (backup v127 antes). Causa do eco: chk() grava marcadores automaticos de aviso (np/nl/nf/nb) dentro do agendamento/cliente ao abrir o app e a auditoria por diferenca (audHash) contava isso como "editou" do dono do aparelho; audHash agora ignora marcadores automaticos/historico/foto/assinatura/pk (pkStrip, mesma lista do CONFL_MARK), applySection refaz a foto da auditoria depois do R(), applySig idem e firstSync aplica localmente o resultado da fusao — receber sincronizacao/abrir nunca cria log local, so acao manual registra com autor certo. Primary keys em tudo que sincroniza: log/cliente/agendamento (espera incluida)/pagamento/despesa/produto/movimentacao/equipe/campanha/bloqueio/notificacao/horario especial nascem com codigo unico na origem (pkNew/pkEnsure no buildSections: id uid + campo pkid sincronizado — pk ja era quantidade do pacote em produto), merge deduplica pelo codigo (mergeAud por audPk autor original preservado, mergeNt por pkid, mergeArr nao descarta sem-id nem id duplicado distinto), servico deduplica pelo nome (codigo dele no mapa da nuvem), foto/assinatura pelo codigo da cliente, nucleo/logo unicos. Registro antigo sem id ganha codigo estavel derivado do conteudo (pkDerive, igual em todos os aparelhos) e duplicado distinto ganha codigo proprio sem perder ninguem (pkFixLists no SAN em todas as colecoes, agenda+arquivo juntos; eco exato une historico/foto; ids diferentes nunca fundem as cegas, nv intacto). Selo visual quase invisivel (.pkc 9px opacidade .45, ultimos 4 digitos) so em detalhe do agendamento/historico da cliente/log, sem mudar layout; cards intocados. Cache meu-estudio-v128.
   v127: Logs do sistema (pedido do Bruno: "a parte de quem alterou tá meio confusa, ajusta o nome tbm pra logs do sistema e deixa ele mais entendível nos registros"; backup v126 antes). Renomeia "Quem alterou" p/ "Logs do sistema" em toda a interface (Configurações › Segurança, título da tela, novidades inclusive históricas). Registros em linguagem simples: audDiff classifica a ação de verdade comparando situação/data/hora no snapshot (concluiu/cancelou/marcou falta/confirmou/iniciou/remarcou c/ horário antigo no rótulo; pagamento novo = recebeu; excluiu→apagou, alterou→editou) e audFrase traduz também os registros antigos na exibição (alterou+situação no rótulo vira concluiu/cancelou/etc., excluiu→apagou, criou+pagamento→recebeu/sinal), sem IDs nem jargão. Tela agrupada por dia (Hoje/Ontem/dia da semana + data), ícone e cor por tipo de ação, horário visível; filtros Tudo/Clientes/Agendamentos/Pagamentos mantidos. Últimos 200, sincronização (mergeAud) e dados antigos intactos; rótulo até 120 chars. Cache meu-estudio-v127.
   v126: correções baixas da verificação diária de 17/12 (backup v125 antes): (1) cancelar a escolha de contatos (AbortError em impAg) volta p/ importar em silêncio, sem abrir impHelp; erro de verdade segue abrindo a ajuda. (2) aviso de conflito ainda mais raro: snO entra em CONFL_MARK e conflArr compara excluir×editar e mudança real sem marcadores automáticos/histórico (conflStrip) — excluir × só lembrete np/nl/nf ou cobrança de sinal não apita no sino; conflito real (mesmo campo, excluir×editar de verdade) segue avisando só no sino silencioso (v125). (3) remarcar finalizado (rmoGo fin) não herda snO do original (remarcar aberto mantém, é o mesmo agendamento). (4) exa com estorno: confirmação cita recebido/estorno/líquido (total: se anulam, nada sai; parcial: líquido sai já descontado o estorno) em vez de "R$ 0,00 recebido sai". (5) dia passado inteiro coerente c/ a v123: registrar esquecido é caminho oficial — tpOk libera livre de qualquer dia passado (cfl segue barrando ocupado/bloqueio/expediente), qsRm passa a ip p/ d<=hoje igual qsNap; salvar pede confirmação de passado e pode concluir; relatório p/ clientes segue só futuro. Decisões pendentes intactas: comissão sobre acréscimo, estoque em Falta/Cancelado. Cache meu-estudio-v126.
   v125: (1) importar contatos da agenda sempre visível (pedido do Bruno, aprovado "Sim"): imp() mostra "Escolher da agenda do celular" sempre, também no app instalado (antes só com 'contacts' in navigator && 'ContactsManager' in window, e sumia no instalado sobrando .vcf/.csv); impAg() tenta navigator.contacts.select(['name','tel'],{multiple:true}) e, se indisponível/bloqueado/erro, impHelp() orienta na hora (abrir https://brunolimaofc.github.io/meu-estudio/ no Chrome do Android, ou exportar .vcf do iCloud/Google Contatos e importar o arquivo), sem erro seco; cancelar a escolha mantém a tela; addC existente intacto (telefones já cadastrados ignorados, agendamentos não tocados). (2) aviso de conflito de sincronização raro e discreto (Bruno: "muita mensagem de conflito" + "aparece na tela trabalhando"): causa era critério por seção (qualquer pendência local, inclusive marcador automático np/nl/nf/nb do chk() e edição no debounce, + qualquer mudança remota na seção = toast + banner, mesmo com fusão 3 vias limpa). conflReal() só reconhece conflito real (mesmo item + mesmo campo vs. último sync com valores diferentes, ou exclusão x edição; marcadores/histórico/lista simples/quantidade de estoque/eco fora); uso em sequência e itens/campos diferentes = silêncio. Aviso só no sino silencioso (notify quiet, sem toast/banner, sem cobrir tela nem roubar toque), agrupado 1 entrada/seção (chave estável sin<seção>) e máx. 1/5 min/seção; flushDiscard (perda real) também vai pro sino silencioso (toast só se o aviso sin estiver desligado), registro S.confl intacto. Cache meu-estudio-v125.
   v124: apagar atendimento em qualquer status, inclusive Concluído (pedido do Bruno: "Opção de apagar mesmo se tiver finalizado") — ação discreta vermelha "Apagar" no card expandido (ACT2, todos os status; abertos mantêm Cancelar ao lado na mesma linha, classes h1/h2) e nos Detalhes (det, botão no fim; Cancelado/Falta mantêm o botão no mesmo lugar, renomeado de Excluir p/ Apagar). exa() confirma mostrando cliente/data/hora/status/valor, sinal/acréscimo/total recebido e falta a receber; apaga junto os pagamentos ligados (S.pg ap=id, sem dinheiro órfão — Financeiro FN, relatórios e comissão CM/cbase derivam de ap+pg) e devolve ao estoque o que a conclusão descontou (a.cons + a.pd, movimento 'ent' em S.sm; sem cons nada volta, produto removido é pulado). Cancelar a confirmação não muda nada; apagar limpa AX/CX, R() salva/sincroniza (merge 3 vias propaga a exclusão) e poda avisos do sino. Cache meu-estudio-v124.
   v123: horários livres de hoje já passados aparecem/selecionáveis no agendamento (pedido do Bruno: registrar atendimento da manhã esquecido) — pílulas qsNap/qsRm incluem os livres de mais cedo de hoje (slots ip), grade manual tpOk libera hoje passado mantendo conflito/bloqueio/expediente via cfl (dia passado inteiro como antes); abrir o seletor não pré-seleciona a manhã (tpNorm só na abertura/fresh, prefere próximo livre futuro, sem livre futuro cai no de mais cedo; escolha manual de hora passada não é desfeita); teto de pílulas 48->96 p/ manhã não empurrar futuros; remarcar p/ hoje mais cedo pede confirmação 'Horário já passou' igual ao formulário (rmo/rmoGo, mesmo horário sem aviso) em vez de bloquear; registrar já feito: aviso de passado ganha 'Sim, já foi atendido — salvar como concluído' (formulário novo/editar aberto e remarcar/criar de finalizado; lista de espera e série fora), concluindo via st() (estoque/histórico/notify e abre receber se faltar saldo; Pendente remarcar+concluir valida conflito, fin ig=0); card atrasado Agendado/Confirmado ganha Concluir direto. Relatório de horários livres p/ clientes segue só futuro (rhFree intacto), timeline/FW intactos. Cache meu-estudio-v123.
   v122: correções da verificação diária de 16/12 (backup v121 antes): (1) aviso de conflito recalibrado — só com pendência local (DIRTY) + remoto mudou desde LASTSYNC, sem janela de 90s (sequencial não apita, offline longo avisa; toggle sin silencia toast+sino; firstSync avisa ao reabrir com pendência); (2) hdSync: agmin sincronizado à parte do hdmin (tira fixa ao voltar rolado de outra tela) + trava 400ms zerada na troca de tela; (3) fila sinal prazo 14 dias, atCount sem dupla contagem, parcial cobra só restante com Pix da profissional (copia-e-cola do restante), rótulo Gestão cita sinal; (4) prévia imagem lazy/async, token anti-reabertura ao fechar gerando, rhLock trava links Fechar/Voltar e unlock só destrava o que travou, share parcial baixa só restantes, atalho rhOpen abre dia tocado; (5) anivDia único 29/02->28/02 (cartão/sino/nativo), sem botão WhatsApp sem telefone, waAniv fora da janela; (6) selos alergia/falta/conflito 1x no DOM (stchip após .det, aberto só avisos); (7) neve pausa de verdade atrás de modal/bloqueio (ntSnowSync) e retoma; (8) pixKeyNorm celular 11 dígitos DDD+9 e 10 dígitos viram +55; (9) merge cfg.tx por campo deb/cred; (10) fila lista de espera antiga na Atenção (remarcar/avisar/cancelar, entra no contador, sem aviso de atrasado). Extras baixas: Procedimentos mais feitos na Gestão, sv idle 500ms. Decisões do Bruno NÃO mexidas: comissão sobre acréscimo, estoque ao virar falta/cancelado, relógio adiantado no quem-alterou. Cache meu-estudio-v122.
   v121: 3 melhorias aprovadas pelo Bruno — (1) aniversariantes da semana no Início (hoje + 6 dias, só com data de nascimento cadastrada c.bd e cliente ativa; 29/02 cai em 28/02 em ano não bissexto; seção some se ninguém; botão Parabenizar no WhatsApp via waOpen); (2) fila "Sinal pendente" na Atenção (futuros Agendado/Confirmado sem cortesia, saldo>0 e SNV<=0; Cobrar sinal no WhatsApp com Pix se cadastrado, marca a.snO e continua na fila; Registrar sinal reaproveita pay(id,'sinal'); entra no atCount e no resumo Filas do Início); (3) aviso de conflito de sincronização: remoto novo (atualizadoEm>SEC_TS e conteúdo != LASTSYNC) + pendência local na mesma seção (DIRTY_TS carimbado no scanDirty/push) ou envio recente da mesma seção, janela de 90 s — toast + sino (novo tipo 'sin', ligável em Configurações › Notificações), máx. 1/seção/60 s, 'sistema' fora p/ não gerar loop; merge atual intacto, nada apagado. Detecção no listener, no revisaSec e na transação do push (aviso só após o sucesso). Cache meu-estudio-v121.
   v120: título sem travar ao voltar ao topo (Bruno percebeu travamento ao expandir). Causa medida headless com toque real/CPU 4x: expandir cresce o título ~51px (Natal) e o scroll anchoring do Chrome empurrava o scrollTop de volta (+13..20px/quadro contra o dedo), cruzando o limiar 40 de compactar — 3 trocas de classe na volta (expande/recompacta/expande) em vez de 1. Correção sem mudar visual final/limiares 40/16: main{overflow-anchor:none}, título/subtop/tira de dias em camada GPU (translateZ(0)/will-change), transição 0,28s ease -> 0,32s cubic-bezier(.4,0,.2,1) nos dois sentidos e trava anti-oscilação de 400ms no hdSync (escapes y>90 p/ compactar e y=0 p/ expandir). Tira fixa v116, título todas as telas v117, card v118 e desempenho v119 intactos. Cache meu-estudio-v120.
   v119: otimização de desempenho sem perder nenhuma característica (visual e funções idênticos): índices por renderização (paid/bal/cn/LD/confPairs/FN/FR/CM/apOf/futuroDe/byDay calculados 1 vez por tela em vez de varrer clientes/agendamentos/pagamentos por card/valor; descartados ao fim do R(), fora dele cálculo direto como sempre), money/E/nz/csort com formatador/mapa/cache únicos, rolagem agrupada por quadro (rAF) e título compacto só quando muda, neve de Natal a ~30 quadros/s com contexto guardado (mesma velocidade/visual), listas longas com content-visibility, fotos de clientes lazy/async, gravação local em momento ocioso (svFlush no fechar/toast), SDK do Firebase baixando em paralelo executando na ordem, tema/cor não reaplicados iguais e timer de atrasados parado com app escondido e cópia automática/arquivamento em momento ocioso após abrir. Cache meu-estudio-v119.
   v118: card expandido otimizado (prévia aprovada pelo Bruno): cabeçalho único (avatar + nome + horário/duração; valor + selo de status à direita), linha procedimento + profissional (1º nome) + 1ª VISITA, faixa de pagamento largura total no concluído calculada dos pagamentos (verde "✓ Pago total" / âmbar "⚠ Falta R$ X" com sinal/recebido; cortesia com faixa própria; outros status mantêm selos Resta/Sinal sem duplicar) e ações em grade de 2 colunas todas visíveis (Receber restante largo em cima quando falta; Comprovante+Remarcar, Duplicar+Detalhes; Cancelar/Excluir discreto). Card fechado, título compacto v117 e tira fixa v116 intactos. Cache meu-estudio-v118.
   v117: título compacta ao rolar em TODAS as telas (Bruno: "Nas demais telas compacta o menu título tbm"). Classe .hdmin pela rolagem do main (hdSync, histerese 40/16, sincronizada na renderização com a rolagem restaurada) generaliza a compactação da v116: Início/Clientes/Gestão (e Agenda) — faixa roxa .top sticky compacta igual (nome do estúdio 9px, título 20px, "Feliz Natal" some, logo/sino 32px, padding-bottom 8px; Natal padding-top 34px p/ as luzinhas); voltar ao topo restaura. Agenda mantém a v116 exata (.agmin só nela, tira de dias fixa logo abaixo do título). Sub-telas sem faixa roxa (Financeiro, Relatórios, Estoque, Equipe e comissões, Campanhas, Atenção, Configurações): bloco "‹ Voltar para Gestão + título" vira .subtop sticky com fundo sólido/blur, compactando ao rolar (voltar 13px, título 20px; no Natal as luzinhas voltam no topo do bloco compactado). Serviços e preços (janela): título .svtop fixo ao rolar a lista. Menu Glass menor + canto e sidebar tablet/PC intactos. Cache meu-estudio-v117.
   v116: Agenda com calendário de dias FIXO junto ao título compactado (Bruno aprovou após esclarecer com a foto da tira: "isso aqui não pode sumir"; o contrário da v114 rejeitada). Só na Agenda (#app[data-tab="ag"], classe .agmin pela rolagem do main via agSync, histerese 40/16, sincronizada na renderização com a rolagem restaurada): .top compacta (título 20px, nome do estúdio 9px, "Feliz Natal" some, logo/sino 32px, padding-bottom 8px; com Natal padding-top 34px p/ as luzinhas) e segue sticky; a tira semanal #cal.calw vira sticky encostada logo abaixo (top = --agth; --agth = altura compactada medida: 67px, Natal 79px, deitado 53/57px), com o cartão transparente sobre faixa de fundo sólido/blur de ponta a ponta (::before) p/ os atendimentos rolarem por baixo sem vazar pelas laterais nem entre título e tira. Trocar dia/semana pelas setas funciona rolado (rolagem restaurada mantém .agmin); voltar ao topo restaura título grande e layout normal. Calendário mensal #cal.calm (alto, nomes das clientes) continua rolando; vista Semana só compacta o título; outras telas, menu Glass v113 e sidebar tablet/PC intactos. Cache meu-estudio-v116.
   v115: reversão da v114 a pedido do Bruno ("Retorne não era o que eu queria") — restaurado exatamente o comportamento da v113 na Agenda (cabeçalho fixo no topo ao rolar); nada mais muda. Cache meu-estudio-v115.
   v113: menu Glass MENOR a pedido do Bruno ("A versão do Glass pode voltar deixa menor tbm no estilo do atual, e o botão + no canto") — a Liquid Glass da v112 no tamanho compacto do menu pequeno das v108–v111: pílula de vidro de 56px (era 70px) com ícones (20px) + nomes (10px, sem cortar em 390/360px) e bola de vidro que desliza/deforma ao arrastar (padding de 6px mantido p/ a geometria do JS); botão + no canto direito, separado da pílula (vão de 10px), em círculo de vidro de 56px proporcional (toque = novo agendamento, segurar = lista de espera/bloqueio); barra em cima acompanha 56px e deitado 52px/+52px. Natal: luzinhas na barra menor e + bola vermelha com tampinha proporcional; sem Noel/trenó, sem boneco de neve. Mantidos safe-area iPhone --nbb (v92), rodapé acima do menu (respiro 66px+--nbb), semana domingo, ordem salva e sidebar tablet/PC intacta. Cache meu-estudio-v113.
   v112: menu Glass (Liquid Glass) de volta a pedido do Bruno ("Volta o menu Glass do app do meu estúdio") — removida a camada CSS do menu pequeno escuro das v108–v111 (pílula 56px só ícones, + integrado/no centro) e restaurada a barra da v107: pílula flutuante de vidro 70px com ícones+nomes, bola de vidro que desliza/deforma ao arrastar (lgDown sem a trava da v108 na barra de baixo) e botão + separado em círculo de vidro de 70px ao lado (menu do segurar de volta alinhado à direita, como na v107; classe lgnN fora; ordem padrão de volta Início/Clientes/Agenda/Gestão, ordem salva respeitada). Natal: luzinhas na barra e + bola vermelha (CSS base). Mantidos semana domingo (v110), sem Noel/trenó (v111), safe-area iPhone --nbb (v92), rodapé acima da barra e sidebar tablet/PC intacta. Cache meu-estudio-v112.
   v111: Noel/trenó passando removido a pedido do Bruno ("Tira o normal passando Noel" + "Tira o treno tbm") — sai a surpresinha do topo por completo (elemento .ntshow.treno, sprite WebP do trenó da v93 embutido, animações ntFly/ntFlyR 14,5s/ntGallop/ntBob e timers ntShow*); era o único Noel que passava (sem Noel "normal" separado e sem boneco de neve desde a v89). Resto do Clima de Natal intacto: luzinhas, neve, selo de contagem, guirlanda/gorrinho na logo, menu com luzinhas/bola vermelha no centro. Cache meu-estudio-v111.
   v110: semana começando no domingo (pedido do Bruno: "Primeiro dia na semana é domingo"): tira semanal da Agenda (AGE) e vista Semana (AGV) passam de segunda para domingo (Dom→Sáb); Relatório de horários livres: "Esta semana" até sábado e "Próxima semana" de domingo a sábado (rhRange). Calendário mensal (MG), folhinha/seletor de data (dpr), gráfico Dias mais movimentados e pills do expediente já eram Dom primeiro (wd=['Dom',...]) e ficam iguais; expediente/dias de funcionamento, seleção de dia, setas ±7 e dados intactos. Cache meu-estudio-v110.
   v109: bolinha (+) no CENTRO do menu pequeno do celular (pedido do Bruno logo após a v108, prévia plus-centro-natal): Agenda e Início à esquerda, + no meio, Clientes e Gestão à direita, na ordem salva do usuário (vão central de 52px; com ícone oculto, lgn2/lgn3 rebalanceiam os lados e o + segue no centro exato). Toque no + = novo agendamento/cliente, segurar = lista de espera/bloqueio (menu do segurar centralizado no + e limitado à tela); no Clima de Natal, + como bola vermelha com tampinha dourada no centro e luzinhas na borda superior. Resto da v108 mantido: pílula escura de 56px só com ícones, ativo em cápsula lilás, iPhone encostado embaixo (safe-area v92), rodapé de versão acima do menu, aria-labels; barra em cima e sidebar de tablet/PC intactas. Cache meu-estudio-v109.
   v108: menu pequeno estilo Instagram no celular (prévia aprovada pelo Bruno): pílula escura flutuante de 56px só com ícones (Agenda, Início, Clientes, Gestão na ordem padrão nova; ordem já salva respeitada), ativo em cápsula lilás, + integrado no final direito em destaque roxo; sai a Liquid Glass de baixo (nomes, bola de vidro ao arrastar e + separado de 70px). Toque troca de tela, segurar o + abre lista de espera/bloqueio como antes, iPhone encostado embaixo (safe-area v92), rodapé de versão acima do menu, aria-label nos ícones. Barra em cima e sidebar de tablet/PC intactas. Clima de Natal no menu novo: luzinhas na borda superior e + como bola vermelha com tampinha dourada. Cache meu-estudio-v108.
   v107: renomeia "Serviços mais vendidos" para "Procedimentos mais feitos" (Relatórios, PDF e texto explicativo) e "Serviços mais agendados hoje" para "Procedimentos mais agendados hoje" (Início); cadastro de Serviços intacto; cache meu-estudio-v107.
   v106: card expandido da Agenda compacto (prévia aprovada pelo Bruno): card aberto com padding menor, avatar 44→36px, serviço/status juntos e selos Resta+Sinal na mesma linha; ações em grade de 3 colunas TODAS visíveis (1ª linha Iniciar/Confirmar/Concluir + Receber restante largo; Editar·Remarcar·Avisar e Duplicar·Detalhes·Falta em 3 colunas; rótulos longos de reenviar/Comprovante largos p/ não cortar); Cancelar (e Excluir em Falta/Cancelado) como link vermelho discreto no canto inferior direito. Card fechado e demais telas intactos; mesmas 9 ações/estados (cortesia, sinal, falta, cancelado, concluído, em andamento, avisado/reenviar, receber com acréscimo); cache meu-estudio-v106.
   v105: horários livres com um cabeçalho só (‹ Voltar · Horários livres · Fechar), botões principais Copiar texto e WhatsApp (foto) e secundários como links Compartilhar texto · Ver / baixar imagem (4 capacidades mantidas, mesmo rhCopy/rhWa/rhShare/rhImg); Financeiro sem os cartões que repetiam Recebido/A receber já mostrados no CAIXA DO MÊS (nenhum número perdido, ações sobem); cache meu-estudio-v105.
   v104: correções da verificação de 15/12 — relatório de horários preserva datas do Personalizado e filtra por profissional; foto em páginas curtas (~4.500px, uma a uma), botões fixos na prévia, trava de toque duplo e fallback honesto no WhatsApp/iPhone (cancelar não vira "baixada"); atalho Horários livres na Semana e aviso em dia passado; backup sem chaves de verdade (Pix dos profissionais fora), exportação cancelada não conta; bloqueio/espera, acréscimo no mês do atendimento, campanha em série/remarcar, 09:02 preservado, Natal na virada/neve pausada em modal, teclado na Gestão e no seletor de data; cache meu-estudio-v104.
   v103: botão WhatsApp do Relatório de horários livres envia a FOTO (mesmo PNG do Exportar imagem) pelo compartilhamento nativo com arquivo (navigator.share + canShare; escolher WhatsApp e conversa — wa.me só aceita texto); sem suporte, baixa a imagem para anexar. Imagem gerada nunca armazenada: só em memória, descartada ao enviar/baixar/fechar a prévia (object URL revogado; sai o data URL/canvas retido da v102); nada em localStorage/IndexedDB/Firestore/cache. Copiar/Compartilhar texto/Exportar imagem intactos; cache meu-estudio-v103.
   v102: exportar horários livres como imagem — botão "Exportar imagem" no Relatório de horários gerado gera PNG via canvas (1080px, offline, cor/logo/nome do estúdio, só dias com horário livre como no texto; período longo pagina, nunca corta), prévia em modal (om2) com Compartilhar (navigator.share com arquivo) ou Baixar (download); Copiar/WhatsApp/Compartilhar texto intactos. Ícone anterior de volta a pedido do Bruno: icon-180/192/512.png restaurados da v100 (upload web, push-files não sobe PNG), icon-maskable-512.png lilás fora do manifest e do precache, manifest e theme-color de volta ao estado da v100; cache meu-estudio-v102.
   v101: ícone novo do app (flor de lótus em 3D da foto aprovada pelo Bruno, recolorida em tons de lilás a pedido dele (sem verde)) — icon-180/192/512.png novos + icon-maskable-512.png (zona segura) no manifest; cache meu-estudio-v101 precacheia os ícones novos; nada mais muda.
   v100: atalho "Horários livres" da Agenda abre o Relatório de horários já no dia selecionado na Agenda (rhOpen(S.day): hoje = "Hoje", amanhã = "Amanhã", outro dia = Personalizado de um dia só, início = fim = dia escolhido); Gestão › Relatórios continua abrindo em "Hoje" (rhOpen sem argumento); trocar período/intervalo no relatório segue livre; cache meu-estudio-v100.
   v99: deslizar o seletor de data para o lado troca o mês (Gestão/Relatórios, relatório de horários, Financeiro, Campanhas, agendamento e todo campo de data — mesmo seletor); grade de meses troca o ano, grade de anos troca a página; Agenda já deslizava (mês/semana) e segue igual; atalho "Horários livres" abaixo do calendário da Agenda abre o mesmo Relatório de horários da Gestão (rhOpen, fechar volta à Agenda); limiar >50px horizontal, curto volta, vertical rola, toque escolhe o dia, setas intactas; cache meu-estudio-v99.
   v98: Gestão opção C — menu com Atenção e Financeiro grandes (2 colunas) e Serviços/Relatórios/Estoque compactos numa linha de 3, sem buraco; contadores, navegação e resto da Gestão intactos; cache meu-estudio-v98.
   v97: volta à v95 a pedido do Bruno — sai o anel/selinho no sino da v96 e volta o pontinho de sincronização ao lado do sino, como antes (sem a linha de estado no painel do sino); conteúdo idêntico ao da v95 fora número de versão/cache/novidades; cache meu-estudio-v97.
   v95: correções da verificação de 14/12 — restaurar cópia sem fotos mantém fotos/logo/assinaturas (inclusive da nuvem); encaixe da lista de espera não confirma horário passado; cópia automática não finge sucesso sem espaço, tem teto de espaço com aviso e é refeita após sincronizar; validade de acesso corta na hora com o app aberto; "quem alterou" leve e agrupado; cache meu-estudio-v95.
   v94: agendamento sem duplicidade — um só campo Horário (seletor único com horários livres + grade Hora/Minuto); saíram os botõezinhos inline e o link Outro horário, no formulário e no remarcar; cache meu-estudio-v94.
   v93: Papai Noel do trenó novo (imagem do Bruno, fundo transparente, sprite WebP embutido no index com galope das renas) e travessia bem mais lenta (14,5 s); cache meu-estudio-v93.
   v92: barra inferior no iPhone encostada embaixo (bottom = max(14px, safe-area - 14px): 20px no iPhone, 14px no Android como antes); respiro do conteúdo e toast acompanham; cache meu-estudio-v92.
   v91: limpeza das Configurações — sai o lembrete de verificação em duas etapas do Google e os textos longos de explicação (só texto/card; nenhuma função muda); cache meu-estudio-v91.
   v90: pacote de segurança — backup automático local com lembrete, quem alterou (auditoria), verificar backup, validade de acesso e lembrete de verificação em duas etapas; cache meu-estudio-v90.
   v89: boneco de neve removido; Noel do trenó redesenhado de perfil, menor (44% da largura) e mais caprichado; cache meu-estudio-v89.
   v88: gorrinho do logo corrigido com balanço leve; Noel do trenó e boneco de neve redesenhados bem mais detalhados; primeira surpresinha 8–15 s após abrir (trenó primeiro), depois 45–90 s alternando; cache meu-estudio-v88.
   v87: surpresinhas de Natal no topo de vez em quando (trenó do Papai Noel / boneco de neve acenando, alternando a cada 45–90 s visível, só com o Clima de Natal ativo; cache meu-estudio-v87).
   v86: Clima de Natal — enfeites (luzinhas, neve, guirlanda) com automático de 1 a 26 de dezembro, por aparelho. Navegação só grava o shell se o
   caminho for a raiz ou index.html (outra página não polui o cache offline). A identificação da versão nova
   com o app aberto é na página: checagem leve ?check= (só rede, abaixo) a
   cada 45 s visível e na hora ao voltar/reconectar; o SW novo assume sem
   esperar navegação (skipWaiting + claim) e avisa a página.
   v69 (correção offline): o app ABRE sem internet. Antes a navegação era
   network-first SEM timeout: com Wi-Fi conectado mas sem internet (ou sinal
   fraco) o fetch ficava pendurado e o app "nem abria" — tela em branco
   esperando a rede, mesmo com o shell em cache. Agora a navegação espera a
   rede no máximo 2,5 s (6 s num ?v=N novo, para a atualização chegar) e cai
   para o shell em cache; a instalação do cache não é mais atômica (um ícone
   que falhe não derruba o cache inteiro); respostas de erro nunca entram no
   cache; as fontes do Google são guardadas em cache próprio para abrir igual
   offline. A página de apresentação continua com fallback próprio. */
const APP_V = 138;
const CACHE = 'meu-estudio-v' + APP_V;
const FONT_CACHE = 'meu-estudio-fontes-v1'; /* sobrevive às trocas de versão */
const CORE = ['./', './index.html', './apresentacao.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];

function fetchT(req, ms) {
  const c = new AbortController();
  const tm = setTimeout(() => c.abort(), ms);
  return fetch(req, { signal: c.signal }).finally(() => clearTimeout(tm));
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
      await Promise.all(reqs.filter(r => r.url.includes('index.html?v=')).map(r => c.delete(r)));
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
        if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()).catch(() => {});
        return r;
      }).catch(() => null);
      return hit || (await net) || new Response('', { status: 504 });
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
          c.put(e.request, r.clone()).catch(() => {});
          const isShell = u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');
          if (isShell) c.put('./index.html', r.clone()).catch(() => {});
          return r;
        }
        throw new Error('http ' + (r && r.status));
      } catch (err) {
        if (isPres) {
          const pres = await caches.match('./apresentacao.html');
          if (pres) return pres;
        }
        const shell = await caches.match('./index.html') || await caches.match('./');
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
    const hit = await caches.match(e.request);
    const net = fetch(e.request).then(r => {
      if (r && r.ok) {
        const c = caches.open(CACHE).then(cc => cc.put(e.request, r.clone())).catch(() => {});
        e.waitUntil(c);
      }
      return r;
    }).catch(() => null);
    return hit || (await net) || new Response('', { status: 504 });
  })());
});
