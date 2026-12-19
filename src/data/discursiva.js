window.PMERJ_DATA = window.PMERJ_DATA || {};

window.PMERJ_DATA.discursivaGuide = {
  regrasEdital: [
    "Aplicada no dia seguinte à Objetiva (3 horas de duração total — média de 40 min por questão + 20 min de revisão).",
    "4 questões dissertativas (1 de Administrativo, 1 de Constitucional, 1 de Penal, 1 de Processual Penal), de ATÉ 30 LINHAS cada.",
    "Valor: 5,0 pontos por questão (total = 20,0 pontos). CORTE ELIMINATÓRIO: mínimo de 40% (2,0 pontos) EM CADA QUESTÃO!",
    "Critério de desempate (item 19.3): 1º maior nota em Direito Administrativo na Discursiva."
  ],
  estrutura30Linhas: [
    "Linhas 1–4 (Introdução / Resposta Direta): Responda de imediato ao comando principal, nomeando o instituto jurídico e o fundamento normativo.",
    "Linhas 5–14 (Desenvolvimento Item A): Aborde o 1º subitem com precisão técnica (artigo da CF/lei + conceito + súmula/julgado do STF ou STJ).",
    "Linhas 15–24 (Desenvolvimento Item B / Aplicação ao Caso): Enfrente o 2º subitem e aplique a norma diretamente aos fatos narrados na questão.",
    "Linhas 25–30 (Conclusão / Fechamento Objetivo): Sintetize a solução jurídica final para cada pergunta feita pela banca, sem repetir argumentos."
  ]
};

window.PMERJ_DATA.discursivas = [
  // ==================== DIREITO ADMINISTRATIVO (3 questões) ====================
  {
    id: "disc-adm-1",
    subject: "adm",
    title: "Responsabilidade Civil do Estado em Operação Policial e Dupla Garantia",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Durante uma operação policial militar de rotina em área urbana do Rio de Janeiro, houve intensa troca de tiros entre policiais militares da ativa e integrantes de organização criminosa. Um morador local, sem qualquer envolvimento com o confronto, foi atingido por um projétil de arma de fogo e veio a óbito. Realizada a perícia balística, o laudo concluiu ser inconclusivo quanto à origem do disparo. A família da vítima pretende ajuizar ação de indenização por danos morais e materiais diretamente contra o Tenente da PMERJ que comandava a guarnição.

Com base na Constituição Federal e na jurisprudência do STF, responda fundamentadamente (até 30 linhas):
a) A família da vítima possui legitimidade para ajuizar a ação indenizatória diretamente contra o Oficial da PMERJ?
b) Qual a modalidade de responsabilidade civil aplicável ao Estado do Rio de Janeiro e qual o impacto da perícia balística inconclusiva nesse caso?
c) Em que hipótese o Estado poderá exercer o direito de regresso contra o agente público?`,
    rubric: [
      { item: "Identificou a Tese da Dupla Garantia (STF Tema 940): ilegitimidade passiva do agente público na ação direta da vítima, que deve acionar o Estado (art. 37, §6º CF).", points: 1.5 },
      { item: "Conceituou a responsabilidade civil OBJETIVA do Estado sob a Teoria do Risco Administrativo (art. 37, §6º CF), que dispensa prova de dolo ou culpa.", points: 1.25 },
      { item: "Aplicou o STF Tema 1237 (ARE 1.382.159): em morte durante operação policial com perícia inconclusiva, o Estado responde objetivamente se não comprovar excludente do nexo causal.", points: 1.25 },
      { item: "Explicou o direito de regresso (responsabilidade SUBJETIVA do agente — exige comprovação de dolo ou culpa) e clareza/coesão textual.", points: 1.0 }
    ],
    modelAnswer: `À luz do art. 37, § 6º, da Constituição Federal e da jurisprudência consolidada do Supremo Tribunal Federal, a pretensão indenizatória da família da vítima deve ser direcionada exclusivamente contra o Estado do Rio de Janeiro, respondendo este de forma objetiva.

a) Quanto à legitimidade passiva, a família NÃO pode ajuizar a ação indenizatória diretamente contra o Tenente da PMERJ. O STF, ao julgar o Tema 940 de repercussão geral, consagrou a Tese da Dupla Garantia: o art. 37, § 6º, da CF/88 protege tanto o particular (assegurando-lhe demandar contra a pessoa jurídica estatal solvente) quanto o servidor público (que somente responde perante o ente estatal em via regressiva), sendo o agente parte ilegítima na ação direta.

b) A responsabilidade civil aplicável ao Estado do Rio de Janeiro é OBJETIVA, fundada na Teoria do Risco Administrativo (art. 37, § 6º, CF/88), bastando a comprovação da conduta estatal, do dano e do nexo causal, independentemente de dolo ou culpa. Ademais, conforme tese fixada pelo STF no Tema 1237 (ARE 1.382.159), o Estado é civilmente responsável pela morte de cidadão atingido por projétil de arma de fogo durante operação policial quando a perícia balística inconclusiva não afastar a participação de agentes estatais no evento. Recai sobre o Poder Público o ônus de demonstrar causa excludente do nexo causal (como fato exclusivo de terceiro); não o fazendo, subsiste o dever de indenizar.

c) Por fim, condenado e efetuado o pagamento da indenização, o Estado do Rio de Janeiro somente poderá exercer o direito de regresso contra o Oficial da PMERJ caso comprove que o agente atuou com DOLO ou CULPA (responsabilidade subjetiva do agente público), assegurados o contraditório e a ampla defesa.

Conclui-se, portanto, que a ação deve ser proposta contra o Estado do RJ, sob responsabilidade objetiva (Tema 1237 STF), cabendo regresso contra o militar apenas mediante comprovação de dolo ou culpa.`
  },
  {
    id: "disc-adm-2",
    subject: "adm",
    title: "Estatuto PMERJ (Lei 443/81), Lei 14.751/23 e Perda de Posto e Patente de Oficial",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Um Capitão da Polícia Militar do Estado do Rio de Janeiro, integrante do QOEM, foi condenado em primeira instância criminal a pena de 3 anos de reclusão por crime militar. Antes mesmo do trânsito em julgado e sem instauração de processo perante o Tribunal de Justiça, o Governador do Estado editou decreto determinando diretamente a perda do posto e da patente do oficial, sob o argumento de que o cargo de oficial é conferido por ato do Chefe do Executivo.

Analise juridicamente a situação (até 30 linhas), respondendo:
a) O decreto do Governador é constitucional e compatível com a Lei Estadual nº 443/1981 e a CF/88?
b) Qual o órgão competente e o procedimento adequado para a perda do posto e da patente de Oficial da PMERJ?
c) Diferencie a perda do posto/patente do Oficial da perda da graduação da Praça segundo a jurisprudência do STF.`,
    rubric: [
      { item: "Concluiu pela INCONSTITUCIONALIDADE/ILEGALIDADE do decreto do Governador, citando o art. 142, §3º, VI e VII c/c art. 42, §1º e art. 125, §4º da CF/88 e a Lei 443/81.", points: 1.5 },
      { item: "Indicou que, embora o posto seja conferido pelo Governador (art. 14, §1º, Lei 443/81), o Oficial só perde posto e patente se julgado indigno/incompatível por decisão do TRIBUNAL competente (TJ/RJ no Estado do RJ), após condenação transitada em julgado (> 2 anos) ou Conselho de Justificação.", points: 1.5 },
      { item: "Diferenciou o regime da Praça (Súmula 673 STF: o art. 125, §4º CF não impede a perda da graduação da praça mediante procedimento administrativo disciplinar com ampla defesa).", points: 1.25 },
      { item: "Clareza, precisão terminológica (posto vs. graduação, QOEM, Lei 14.751/23) e coerência expositiva.", points: 0.75 }
    ],
    modelAnswer: `O decreto editado pelo Governador do Estado do Rio de Janeiro é manifestamente inconstitucional e ilegal, por violar as garantias constitucionais do oficialato previstas nos arts. 42, § 1º, 125, § 4º, e 142, § 3º, incisos VI e VII, da Constituição Federal, bem como a Lei Estadual nº 443/1981 e a Lei nº 14.751/2023.

a) Embora o art. 14, § 1º, da Lei nº 443/1981 estabeleça que o posto — grau hierárquico do oficial — é conferido por ato do Governador do Estado, não se aplica o paralelismo das formas para sua retirada. A Constituição Federal assegura aos oficiais a patente em toda a sua plenitude, proibindo que a perda do posto e da patente ocorra por simples ato administrativo do Chefe do Executivo, e tampouco antes do trânsito em julgado da sentença penal condenatória (art. 142, § 3º, VII, CF/88).

b) Nos termos do art. 125, § 4º, e do art. 142, § 3º, VI e VII, da CF/88 (reproduzidos na Constituição do Estado do RJ e na Lei nº 443/1981), o oficial da PMERJ somente perderá o posto e a patente se for julgado indigno do oficialato ou com ele incompatível por decisão do TRIBUNAL competente — no Estado do Rio de Janeiro, o Tribunal de Justiça (TJ/RJ), em razão de inexistir Tribunal de Justiça Militar estadual. Quando houver condenação criminal a pena privativa de liberdade superior a dois anos, exige-se o trânsito em julgado e posterior submissão ao julgamento específico do TJ/RJ (ou via Conselho de Justificação, com contraditório e ampla defesa).

c) Por fim, diferencia-se o regime jurídico das praças: conforme a Súmula 673 do STF, o art. 125, § 4º, da CF/88 não impede a perda da graduação (grau hierárquico da praça, conferido pelo Comandante-Geral) mediante procedimento administrativo disciplinar regular (Conselho de Disciplina), assegurada ampla defesa, o que não se estende aos oficiais.

Diante disso, o decreto governamental deve ser anulado por vício insanável de competência e violação constitucional.`
  },
  {
    id: "disc-adm-3",
    subject: "adm",
    title: "Improbidade Administrativa (Lei 14.230/21) e Independência das Instâncias no PAD",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Um servidor responsável pela fiscalização de contrato administrativo da Secretaria de Estado de Polícia Militar atuou com negligência ao atestar o recebimento de equipamentos sem conferir adequadamente a nota fiscal, causando prejuízo ao erário. O Estado do Rio de Janeiro ajuizou Ação de Improbidade Administrativa com base no art. 10 da Lei nº 8.429/1992, enquanto instaurou também Processo Administrativo Disciplinar (PAD).

Com base na Lei nº 8.429/1992 (atualizada pela Lei nº 14.230/2021) e na jurisprudência do STF/STJ, responda (até 30 linhas):
a) A conduta meramente negligente (culposa) do servidor configura ato de improbidade administrativa do art. 10?
b) O Estado do Rio de Janeiro possui legitimidade ativa para propor Ação de Improbidade Administrativa, ou ela é exclusiva do Ministério Público?
c) A eventual improcedência da ação de improbidade por ausência de dolo impede a punição do servidor no PAD?`,
    rubric: [
      { item: "Esclareceu que NÃO configura improbidade: a Lei 14.230/21 aboliu a modalidade culposa, exigindo DOLO ESPECÍFICO em todos os tipos (arts. 9º, 10 e 11) — STF Tema 1199.", points: 1.75 },
      { item: "Afirmou que o Estado do RJ TEM legitimidade ativa concorrente e disjuntiva com o Ministério Público, conforme decisão do STF nas ADIs 7042 e 7043.", points: 1.5 },
      { item: "Explicou a independência relativa das instâncias: a ausência de dolo na improbidade NÃO impede punição disciplinar no PAD por falta funcional/negligência (Súmula 18 STF / dever de eficiência e zelo).", points: 1.25 },
      { item: "Estruturação objetiva, correção gramatical e fundamentação legal precisa.", points: 0.5 }
    ],
    modelAnswer: `A análise da situação exige a distinção entre o regime atual da Lei de Improbidade Administrativa (Lei nº 8.429/1992, alterada pela Lei nº 14.230/2021) e a esfera administrativo-disciplinar (PAD).

a) A conduta meramente negligente (culposa) do servidor NÃO configura ato de improbidade administrativa. Com a reforma promovida pela Lei nº 14.230/2021 (art. 1º, §§ 1º e 2º, e art. 10), foi integralmente extinta a modalidade culposa de improbidade, inclusive para os atos que causam prejuízo ao erário. Exige-se a comprovação de DOLO ESPECÍFICO — vontade livre e consciente de alcançar o resultado ilícito tipificado na lei —, entendimento reafirmado pelo STF no Tema 1199. O mero erro ou negligência no exercício da função não caracteriza improbidade, sem prejuízo de eventual ação civil de ressarcimento.

b) Quanto à legitimidade ativa, o Estado do Rio de Janeiro POSSUI legitimidade para propor Ação de Improbidade Administrativa. Embora a redação literal da Lei nº 14.230/2021 tenha tentado atribuir legitimidade exclusiva ao Ministério Público, o STF, no julgamento das ADIs 7042 e 7043, declarou a inconstitucionalidade parcial dessa restrição, restabelecendo a legitimidade ativa CONCORRENTE e DISJUNTIVA entre o Ministério Público e a pessoa jurídica interessada (ente público lesado).

c) Por fim, a improcedência da ação de improbidade por ausência de dolo NÃO impede a responsabilização do servidor no Processo Administrativo Disciplinar. Vigora o princípio da independência entre as instâncias civil, penal e administrativa; apenas a absolvição criminal por inexistência do fato ou negativa de autoria vincula a Administração. Assim, comprovada a negligência na fiscalização do contrato, o servidor pode ser sancionado disciplinarmente no PAD por violação aos deveres funcionais de zelo e eficiência (falta residual — Súmula 18 do STF).`
  },

  // ==================== DIREITO CONSTITUCIONAL (3 questões) ====================
  {
    id: "disc-const-1",
    subject: "const",
    title: "Inviolabilidade de Domicílio em Crime Permanente e Atuação da PMERJ",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Durante patrulhamento noturno (23h30), uma guarnição da PMERJ recebe uma denúncia anônima via rádio indicando que um morador estaria guardando entorpecentes em sua residência. Sem realizar qualquer campana ou diligência prévia para confirmar a informação, e sem mandado judicial, os policiais arrombam a porta do imóvel e, no interior, encontram 500 gramas de cocaína, efetuando a prisão em flagrante.

À luz do art. 5º, inciso XI, da Constituição Federal e da jurisprudência do STF (Tema 280) e do STJ, responda (até 30 linhas):
a) Quais são as exceções constitucionais à inviolabilidade do domicílio?
b) A entrada forçada no caso narrado foi constitucionalmente lícita por se tratar de crime permanente (tráfico de drogas na modalidade 'guardar')?
c) Qual a consequência processual-constitucional para a prova obtida?`,
    rubric: [
      { item: "Listou corretamente todas as 4 exceções do art. 5º, XI, CF/88: flagrante delito, desastre, prestar socorro (a qualquer hora) e determinação judicial (somente durante o DIA).", points: 1.25 },
      { item: "Concluiu pela ILICITUDE da entrada forçada, aplicando o STF Tema 280: mesmo em crime permanente, exige-se FUNDADAS RAZÕES PRÉVIAS (indícios objetivos), não bastando denúncia anônima isolada.", points: 1.75 },
      { item: "Explicou que o achado fortuito/posterior da droga NÃO convalida a violação domiciliar anterior.", points: 1.0 },
      { item: "Indicou a inadmissibilidade das provas ilícitas e ilícitas por derivação (art. 5º, LVI, CF/88 e art. 157, CPP — teoria dos frutos da árvore envenenada), relaxamento do flagrante.", points: 1.0 }
    ],
    modelAnswer: `A entrada forçada da guarnição no domicílio do morador, nas circunstâncias narradas, é INCONSTITUCIONAL e torna ilícita a prova obtida, nos termos do art. 5º, incisos XI e LVI, da Constituição Federal e da jurisprudência do STF e do STJ.

a) O art. 5º, inciso XI, da CF/88 consagra a casa como asilo inviolável do indivíduo, proibindo o ingresso sem consentimento do morador, salvo em quatro hipóteses taxativas: (i) flagrante delito, (ii) desastre, (iii) para prestar socorro — situações que autorizam o ingresso a qualquer hora do dia ou da noite — e (iv) por determinação judicial, hipótese restrita exclusivamente ao período diurno (entre 5h e 21h, conforme parâmetro legal da Lei nº 13.869/2019).

b) Embora o tráfico de drogas na modalidade "guardar" seja crime permanente (prolongando-se o estado de flagrância no tempo), a entrada forçada no caso narrado foi ILÍCITA. No julgamento do Tema 280 de repercussão geral (RE 603.616), o STF estabeleceu que o ingresso forçado em domicílio sem mandado judicial somente é lícito quando amparado em FUNDADAS RAZÕES prévias, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito. A jurisprudência pacífica do STJ afirma que a denúncia anônima isolada, desacompanhada de investigações preliminares ou elementos objetivos concretos (como campana ou visualização externa de atividade criminosa), não configura justa causa. Ademais, o encontro posterior do entorpecente não convalida a ilegalidade da invasão prévia.

c) Como consequência, incide o art. 5º, inciso LVI, da CF/88 (e art. 157 do CPP), sendo inadmissíveis no processo as provas obtidas por meio ilícito, bem como as dela derivadas (Teoria dos Frutos da Árvore Envenenada), devendo a apreensão ser desentranhada e a prisão em flagrante relaxada pela autoridade judicial.`
  },
  {
    id: "disc-const-2",
    subject: "const",
    title: "Controle de Constitucionalidade de Lei Estadual no STF e no TJ/RJ (ADPF e ADI)",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `A Assembleia Legislativa do Estado do Rio de Janeiro (ALERJ) aprovou uma lei estadual criando uma nova "Polícia Administrativa Estadual de Trânsito" armada, com atribuição de investigação criminal, fora das carreiras previstas no art. 144 da Constituição Federal. Uma Confederação Sindical de âmbito nacional de servidores da segurança pública pretende impugnar a norma perante o STF.

Responda fundamentadamente (até 30 linhas):
a) A lei estadual é materialmente constitucional diante do art. 144 e do art. 22 da CF/88?
b) Qual a ação cabível no controle concentrado perante o STF e qual requisito especial a Confederação Sindical deverá demonstrar?
c) Caso o STF julgue a ação procedente, qual a regra geral dos efeitos temporais e qual o quórum para modulação de efeitos?`,
    rubric: [
      { item: "Concluiu pela INCONSTITUCIONALIDADE material e formal: o rol de órgãos policiais do art. 144 da CF/88 é TAXATIVO (STF), vedada criação de nova polícia estadual; além disso, Direito Processual Penal/Trânsito é competência privativa da União (art. 22, I e XI).", points: 1.75 },
      { item: "Indicou o cabimento de Ação Direta de Inconstitucionalidade — ADI (art. 102, I, 'a', CF/88 — lei estadual pós-1988) e o requisito de PERTINÊNCIA TEMÁTICA exigido da Confederação Sindical (legitimado especial — art. 103, IX).", points: 1.5 },
      { item: "Explicou os efeitos da decisão: erga omnes, vinculante (Judiciário e Adm Pública, não vincula Legislativo) e regra EX TUNC; modulação de efeitos por 2/3 (8 Ministros) por segurança jurídica ou excepcional interesse social (art. 27, Lei 9.868/99).", points: 1.25 },
      { item: "Coerência, fluência e técnica constitucional.", points: 0.5 }
    ],
    modelAnswer: `A lei estadual aprovada pela ALERJ padece de inconstitucionalidade formal e material perante a Constituição Federal de 1988, sendo impugnável via Ação Direta de Inconstitucionalidade (ADI) no Supremo Tribunal Federal.

a) A norma é INCONSTITUCIONAL. Em primeiro lugar, segundo jurisprudência consolidada do STF, o rol dos órgãos encarregados da segurança pública constante do art. 144 da CF/88 (PF, PRF, PFF, Polícias Civis, Polícias Militares, Corpos de Bombeiros Militares e Polícias Penais) é TAXATIVO, sendo vedado aos Estados-membros instituir novas forças policiais não previstas no texto constitucional. Em segundo lugar, há vício de inconstitucionalidade formal orgânica, pois compete privativamente à União legislar sobre Direito Processual Penal e Trânsito e Transporte (art. 22, incisos I e XI, CF/88), além de a função de polícia judiciária estadual competir exclusivamente à Polícia Civil (ressalvados crimes militares — art. 144, § 4º).

b) Tratando-se de lei estadual editada após 1988 que viola diretamente a Constituição Federal, a ação cabível no controle concentrado perante o STF é a Ação Direta de Inconstitucionalidade (ADI), com fundamento no art. 102, I, "a", da CF/88. A Confederação Sindical de âmbito nacional possui legitimidade ativa nos termos do art. 103, IX, da CF/88; contudo, por integrar o rol dos legitimados ESPECIAIS, deverá demonstrar a PERTINÊNCIA TEMÁTICA — isto é, o vínculo objetivo entre os interesses institucionais da categoria representada e o conteúdo da norma impugnada.

c) Julgada procedente a ADI, a decisão produz, como regra geral, efeitos erga omnes, vinculantes (em relação aos demais órgãos do Judiciário e à Administração Pública, não vinculando o Poder Legislativo em sua função legiferante) e retroativos (ex tunc). Todavia, tendo em vista razões de segurança jurídica ou de excepcional interesse social, o STF poderá modular os efeitos temporais (ex nunc ou pro futuro) por maioria qualificada de DOIS TERÇOS (2/3) de seus membros (8 Ministros), conforme o art. 27 da Lei nº 9.868/1999.`
  },
  {
    id: "disc-const-3",
    subject: "const",
    title: "Remédios Constitucionais, Punição Disciplinar Militar e Súmula Vinculante",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Um 2º Sargento da PMERJ sofreu punição disciplinar de prisão administrativa aplicada por autoridade manifestamente incompetente e sem que lhe fosse oportunizado o contraditório e a ampla defesa. O advogado do militar impetrou Habeas Corpus perante o juízo competente, mas o Ministério Público opinou pelo não conhecimento do writ, invocando a proibição literal do art. 142, § 2º, da Constituição Federal.

Com base na CF/88 e na jurisprudência do STF, responda (até 30 linhas):
a) Assiste razão ao Ministério Público ao sustentar o descabimento absoluto do Habeas Corpus no caso narrado?
b) Qual o alcance da restrição do art. 142, § 2º, da CF/88 segundo o STF?
c) Caso o militar desejasse apenas obter certidão com informações pessoais constantes de sua ficha funcional na PMERJ após recusa expressa da corporação, qual seria o remédio constitucional adequado?`,
    rubric: [
      { item: "Respondeu que NÃO assiste razão ao MP: o HC É CABÍVEL no caso concreto porque discute ilegalidade formal (incompetência e ausência de contraditório/ampla defesa).", points: 1.5 },
      { item: "Explicou o alcance do art. 142, §2º CF segundo o STF: veda o exame do MÉRITO administrativo da punição disciplinar militar (conveniência/oportunidade), mas NÃO impede o controle judicial via HC dos pressupostos de LEGALIDADE (competência, previsão legal, devido processo, hierarquia).", points: 1.75 },
      { item: "Identificou o HABEAS DATA (art. 5º, LXXII, CF/88 e Lei 9.507/97) para acesso a informações pessoais em banco de dados público após prévia recusa administrativa (Súmula 2 STJ) — ou destacou a distinção com MS/direito de certidão.", points: 1.25 },
      { item: "Precisão técnica, clareza e estruturação.", points: 0.5 }
    ],
    modelAnswer: `Não assiste razão ao Ministério Público. O Habeas Corpus impetrado em favor do 2º Sargento da PMERJ deve ser conhecido e concedido, pois a discussão recai sobre a ilegalidade formal do ato punitivo, e não sobre o seu mérito administrativo.

a) e b) O art. 142, § 2º, da Constituição Federal dispõe que "não caberá habeas corpus em relação a punições disciplinares militares". Contudo, a jurisprudência pacífica do Supremo Tribunal Federal interpreta sistematicamente esse dispositivo em harmonia com o princípio da inafastabilidade da jurisdição (art. 5º, XXXV, CF/88). Assim, a vedação constitucional alcança EXCLUSIVAMENTE o exame do MÉRITO administrativo da sanção disciplinar (isto é, a justiça, conveniência ou oportunidade da punição), NÃO impedindo a impetração de Habeas Corpus para controlar os pressupostos de LEGALIDADE da medida restritiva de liberdade — tais como a hierarquia, o poder disciplinar, o ato ligado à função, a previsão legal da pena, a competência da autoridade punidora e a observância do devido processo legal, contraditório e ampla defesa (art. 5º, LV, CF/88). No caso em tela, havendo incompetência manifesta e cerceamento de defesa, o writ é plenamente cabível.

c) Caso a pretensão do militar fosse exclusivamente acessar informações relativas à sua própria pessoa constantes de registros ou bancos de dados da corporação, o remédio constitucional adequado seria o HABEAS DATA (art. 5º, LXXII, "a", CF/88 e Lei nº 9.507/1997), ação personalíssima e gratuita que exige, como condição de admissibilidade, a comprovação de prévia recusa ou omissão da autoridade administrativa (Súmula 2 do STJ), requisito atendido na hipótese narrada.`
  },

  // ==================== DIREITO PENAL (3 questões) ====================
  {
    id: "disc-penal-1",
    subject: "penal",
    title: "Legítima Defesa Qualificada com Refém, Excesso Punível e Abuso de Autoridade",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Durante ocorrência em agência bancária no Rio de Janeiro, um assaltante armado mantém uma cliente como refém, apontando-lhe um revólver para a cabeça. Um Oficial da PMERJ, posicionado taticamente, efetua um único disparo que neutraliza o agressor, fazendo-o cair desarmado e rendido no chão, sem qualquer capacidade de reação. Ato contínuo, tomado por raiva, o policial aproxima-se do assaltante já rendido e desfere mais três disparos letais à queima-roupa.

Analise juridicamente a conduta do Oficial à luz do Código Penal (até 30 linhas):
a) Como se qualifica juridicamente o primeiro disparo efetuado para proteger a refém?
b) Como se qualifica juridicamente a conduta subsequente (os três disparos contra o agressor já rendido)?
c) A emoção ou a paixão (raiva) do policial exclui a sua imputabilidade penal?`,
    rubric: [
      { item: "Enquadrou o 1º disparo em LEGÍTIMA DEFESA DE TERCEIRO, citando expressamente o art. 25, caput e parágrafo único do CP (Pacote Anticrime — agente de segurança pública repelindo risco a vítima mantida refém).", points: 1.75 },
      { item: "Identificou o EXCESSO DOLOSO (ou intensivo/extensivo) na legítima defesa (art. 23, parágrafo único, CP): cessada a agressão injusta, os três disparos posteriores configuram crime de homicídio doloso (podendo ser qualificado por recurso que impossibilitou a defesa).", points: 1.75 },
      { item: "Esclareceu que a emoção e a paixão NÃO excluem a imputabilidade penal (art. 28, I, CP), podendo eventualmente incidir apenas como atenuante genérica (art. 65, III, 'c') ou privilégio (art. 121, §1º) se preenchidos requisitos estritos.", points: 1.0 },
      { item: "Coesão, clareza e precisão técnica.", points: 0.5 }
    ],
    modelAnswer: `A análise jurídico-penal da conduta do Oficial da PMERJ impõe a cisão em dois momentos distintos: o primeiro disparo encontra-se amparado por excludente de ilicitude, enquanto os disparos subsequentes configuram excesso doloso punível.

a) O primeiro disparo está acobertado pela excludente de ilicitude da LEGÍTIMA DEFESA DE TERCEIRO, prevista no art. 23, II, e no art. 25, caput e parágrafo único, do Código Penal. A Lei nº 13.964/2019 (Pacote Anticrime) incluiu expressamente o parágrafo único no art. 25 do CP, estabelecendo que, observados os requisitos do caput (agressão injusta atual ou iminente e uso moderado dos meios necessários), considera-se em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes. Logo, a neutralização inicial foi plenamente lícita.

b) Por outro lado, os três disparos efetuados posteriormente, quando o assaltante já se encontrava caído, desarmado e completamente rendido, caracterizam EXCESSO DOLOSO (excesso extensivo) na legítima defesa, nos termos do art. 23, parágrafo único, do CP ("O agente, em qualquer das hipóteses deste artigo, responderá pelo excesso doloso ou culposo"). Cessada a agressão injusta, desaparece o amparo da justificante; ao prosseguir deliberadamente com disparos letais à queima-roupa, o oficial pratica o crime de homicídio doloso consumado (art. 121 do CP), sujeito inclusive à qualificadora de recurso que impossibilitou a defesa da vítima (§ 2º, IV), de competência do Tribunal do Júri (art. 125, § 4º, CF/88).

c) Por fim, a raiva sentida pelo agente NÃO exclui sua imputabilidade penal. Conforme dispõe literalmente o art. 28, inciso I, do Código Penal, "não excluem a imputabilidade penal a emoção ou a paixão", podendo tal estado anímico repercutir, no máximo, na dosimetria da pena (atenuante do art. 65, III, "c") caso presentes os requisitos legais.`
  },
  {
    id: "disc-penal-2",
    subject: "penal",
    title: "Peculato-Furto, Concurso de Pessoas com Particular e Insignificância",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Um servidor público estadual, lotado no almoxarifado de um órgão público (sem deter a posse direta dos bens), aproveita-se da facilidade proporcionada pela sua condição funcional e do acesso irrestrito às chaves do depósito para, em conluio com seu cunhado (particular que conhece plenamente sua condição de servidor), subtrair materiais de escritório avaliados em R$ 180,00.

Com base no Código Penal e na jurisprudência do STJ, responda (até 30 linhas):
a) Qual o crime praticado pelo servidor público?
b) O cunhado (particular) responderá pelo mesmo crime ou por furto comum? Fundamente com o dispositivo legal aplicável.
c) É aplicável o princípio da insignificância ao caso em razão do baixo valor dos bens (R$ 180,00)?`,
    rubric: [
      { item: "Tipificou corretamente como PECULATO-FURTO / peculato impróprio (art. 312, §1º, CP), explicando a diferença para peculato-apropriação (não detinha a posse, mas valeu-se da facilidade do cargo).", points: 1.5 },
      { item: "Aplicou o art. 30 do CP (comunicabilidade das elementares pessoais): a condição de funcionário público é elementar do tipo penal de peculato e, sendo conhecida pelo particular, COMUNICA-SE a ele, que responde igualmente por peculato-furto!", points: 1.75 },
      { item: "Afastou o princípio da insignificância com base na SÚMULA 599 DO STJ ('O princípio da insignificância é inaplicável aos crimes contra a Administração Pública'), destacando que o bem jurídico tutelado é a moralidade e probidade administrativa.", points: 1.25 },
      { item: "Organização lógica, clareza e rigor técnico.", points: 0.5 }
    ],
    modelAnswer: `A conduta praticada em concurso pelo servidor público e por seu cunhado configura crime contra a Administração Pública, atraindo a incidência das regras do concurso de pessoas e da jurisprudência sumulada do STJ.

a) O servidor público praticou o crime de PECULATO-FURTO (ou peculato impróprio), tipificado no art. 312, § 1º, do Código Penal. Diferentemente do peculato-apropriação (caput), em que o agente já detém a posse prévia do bem em razão do cargo, no peculato-furto o funcionário público não possui a posse do bem, mas subtrai-o — ou concorre para que seja subtraído — valendo-se da facilidade que lhe proporciona a qualidade de funcionário (como o acesso privilegiado às chaves do depósito).

b) O cunhado (particular) responderá PELO MESMO CRIME DE PECULATO-FURTO (art. 312, § 1º, c/c arts. 29 e 30, todos do CP), e não por furto comum. Embora o peculato seja crime próprio, o art. 30 do Código Penal estabelece que "não se comunicam as circunstâncias e as condições de caráter pessoal, salvo quando elementares do crime". Sendo a qualidade de funcionário público elementar do tipo penal do art. 312, e estando comprovado que tal condição ingressou na esfera de conhecimento (dolo) do particular, ela se comunica integralmente ao coautor/partícipe, por força da Teoria Monista do concurso de pessoas (art. 29, CP).

c) Por fim, NÃO é aplicável o princípio da insignificância ao caso, ainda que o valor econômico dos bens seja reduzido (R$ 180,00). Segundo o enunciado da Súmula 599 do STJ, "o princípio da insignificância é inaplicável aos crimes contra a Administração Pública", uma vez que a norma penal protege não apenas o patrimônio estatal, mas primordialmente a moralidade, a probidade e a fé pública administrativa.`
  },
  {
    id: "disc-penal-3",
    subject: "penal",
    title: "Lei de Abuso de Autoridade vs. Tortura: Dolo Específico e Perda do Cargo",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Durante abordagem policial noturna, dois agentes públicos detêm um suspeito em flagrante e o conduzem à delegacia. Com o objetivo específico de obter a confissão sobre o paradeiro de armas de fogo, os agentes submetem o preso a intenso sofrimento físico mediante agressões. Além disso, em momento posterior, para se vingarem de um jornalista que filmou a cena, um dos agentes cumpre mandado de busca domiciliar na casa do profissional às 22h30 por mero capricho pessoal.

Analise juridicamente ambas as condutas (até 30 linhas):
a) Qual a tipificação penal das agressões para obtenção de confissão e quais os efeitos automáticos da condenação sobre o cargo público?
b) Qual a tipificação do cumprimento do mandado de busca às 22h30 e qual elemento subjetivo especial é exigido pela lei?
c) Diferencie o requisito para perda do cargo público na Lei de Tortura e na Lei de Abuso de Autoridade.`,
    rubric: [
      { item: "Tipificou as agressões como TORTURA-PROVA (art. 1º, I, 'a', Lei 9.455/97), com causa de aumento de 1/6 a 1/3 por ser agente público (art. 1º, §4º, I).", points: 1.5 },
      { item: "Tipificou a busca às 22h30 como ABUSO DE AUTORIDADE (art. 22, §1º, III, Lei 13.869/19 — após 21h ou antes das 5h), destacando a exigência de DOLO ESPECÍFICO do art. 1º, §1º (prejudicar outrem, beneficiar a si/terceiro ou mero capricho/satisfação pessoal).", points: 1.5 },
      { item: "Diferenciou os efeitos sobre o cargo: na Tortura (art. 1º, §5º), perda do cargo e interdição pelo dobro da pena são EFEITOS AUTOMÁTICOS; no Abuso de Autoridade (art. 4º, parágrafo único), perda do cargo NÃO é automática, exige motivação e REINCIDÊNCIA em crime de abuso de autoridade!", points: 1.5 },
      { item: "Clareza, fluência e coesão.", points: 0.5 }
    ],
    modelAnswer: `As condutas narradas configuram crimes autônomos previstos na legislação penal extravagante — Tortura (Lei nº 9.455/1997) e Abuso de Autoridade (Lei nº 13.869/2019) —, com regimes distintos quanto ao elemento subjetivo e aos efeitos sobre o cargo público.

a) Submeter alguém sob guarda ou autoridade a intenso sofrimento físico com o fim de obter confissão configura o crime de TORTURA-PROVA, previsto no art. 1º, inciso I, alínea "a", da Lei nº 9.455/1997, incidindo ainda a causa de aumento de pena de 1/6 a 1/3 por ter sido praticado por agente público (art. 1º, § 4º, I). Trata-se de crime equiparado a hediondo (art. 5º, XLIII, CF/88). Nos termos do art. 1º, § 5º, da referida lei, a condenação acarretará, como EFEITO AUTOMÁTICO (prescindindo de fundamentação específica), a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.

b) Cumprir mandado de busca e apreensão domiciliar às 22h30 amolda-se ao crime de ABUSO DE AUTORIDADE previsto no art. 22, § 1º, inciso III, da Lei nº 13.869/2019, que criminaliza o cumprimento de mandado domiciliar após as 21h ou antes das 5h. Para a tipificação de qualquer delito dessa lei, é indispensável o DOLO ESPECÍFICO previsto no art. 1º, § 1º: a finalidade específica de prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou agir por mero capricho ou satisfação pessoal — requisito expressamente preenchido no caso narrado (vingança/capricho).

c) Por fim, enquanto na Lei de Tortura a perda do cargo é efeito automático da primeira condenação (art. 1º, § 5º), na Lei de Abuso de Autoridade (art. 4º, inciso III e parágrafo único) a perda do cargo NÃO é automática: depende de declaração motivada na sentença e exige, cumulativamente, a REINCIDÊNCIA em crime de abuso de autoridade.`
  },

  // ==================== DIREITO PROCESSUAL PENAL (3 questões) ====================
  {
    id: "disc-cpp-1",
    subject: "cpp",
    title: "Audiência de Custódia, Vedação à Preventiva de Ofício e ANPP",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Marcos, primário e de bons antecedentes, é preso em flagrante pelo crime de furto simples (art. 155, caput, CP — pena de 1 a 4 anos de reclusão). Apresentado ao juiz na audiência de custódia em 18 horas, o Ministério Público requereu a concessão de liberdade provisória sem fiança, manifestando interesse em propor oportunamente Acordo de Não Persecução Penal (ANPP). Contudo, o juiz, discordando do MP, converteu DE OFÍCIO a prisão em flagrante em prisão preventiva para garantia da ordem pública.

Responda fundamentadamente à luz do CPP (Pacote Anticrime) e da jurisprudência (até 30 linhas):
a) A decisão judicial que converteu de ofício o flagrante em prisão preventiva é válida?
b) O delito praticado por Marcos preenche, em tese, os requisitos legais para o Acordo de Não Persecução Penal (ANPP)? Quais são esses requisitos?
c) Qual o prazo legal da audiência de custódia e qual a consequência jurídica do cumprimento integral do ANPP?`,
    rubric: [
      { item: "Concluiu pela ILEGALIDADE da conversão de ofício: arts. 3º-A, 282, §2º e 311 do CPP (Pacote Anticrime) e jurisprudência pacífica do STF/STJ vedam a decretação ou conversão de prisão preventiva de ofício pelo juiz (sistema acusatório).", points: 1.75 },
      { item: "Confirmou o cabimento do ANPP e listou todos os requisitos do art. 28-A do CPP: não ser caso de arquivamento, confissão formal e circunstanciada, crime SEM violência/grave ameaça e pena MÍNIMA INFERIOR a 4 anos (furto simples = mínima de 1 ano).", points: 1.75 },
      { item: "Indicou o prazo de até 24 HORAS após a prisão para a audiência de custódia (art. 310, CPP) e a EXTINÇÃO DA PUNIBILIDADE (sem gerar reincidência ou maus antecedentes) pelo cumprimento integral do ANPP (art. 28-A, §13).", points: 1.0 },
      { item: "Clareza, fluência e técnica processual.", points: 0.5 }
    ],
    modelAnswer: `A decisão judicial que converteu de ofício a prisão em flagrante de Marcos em prisão preventiva é ILEGAL, violando frontalmente o sistema acusatório consolidado pelo Pacote Anticrime (Lei nº 13.964/2019).

a) Conforme o art. 3º-A, o art. 282, § 2º, e o art. 311 do Código de Processo Penal, o processo penal brasileiro tem estrutura acusatória, sendo VEDADA a decretação de prisão preventiva de ofício pelo magistrado, que depende de requerimento do Ministério Público, do querelante ou do assistente, ou de representação da autoridade policial. A jurisprudência consolidada do STF e do STJ estendeu essa proibição à conversão do flagrante em preventiva na audiência de custódia (art. 310, II, CPP). No caso, tendo o MP requerido a liberdade provisória e inexistindo representação policial, a conversão ex officio é nula.

b) Sim, o delito de furto simples (art. 155, caput, CP — pena mínima de 1 ano) preenche, em tese, os requisitos do Acordo de Não Persecução Penal (ANPP), disciplinado no art. 28-A do CPP. Para sua celebração exigem-se cumulativamente: (i) não ser caso de arquivamento; (ii) confissão formal e circunstanciada da prática da infração penal pelo investigado; (iii) crime cometido SEM violência ou grave ameaça à pessoa; e (iv) pena mínima cominada INFERIOR a 4 anos (consideradas causas de aumento e diminuição), além da ausência de vedações do § 2º (como reincidência, habitualidade criminosa ou violência doméstica).

c) Por fim, a audiência de custódia deve ser realizada no prazo máximo de até 24 HORAS após a realização da prisão (art. 310, caput, CPP) — prazo observado no caso (18h). Homologado e cumprido integralmente o ANPP, o juízo competente decretará a EXTINÇÃO DA PUNIBILIDADE (art. 28-A, § 13, CPP), não constando da certidão de antecedentes criminais, exceto para fins de verificação de novo benefício em 5 anos.`
  },
  {
    id: "disc-cpp-2",
    subject: "cpp",
    title: "Cadeia de Custódia, Busca Pessoal (Art. 244) e Reconhecimento (Art. 226 CPP)",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Após um roubo de celular em via pública, uma equipe policial abordou um pedestre a 500 metros do local unicamente porque ele "evitou olhar para a viatura", realizando busca pessoal sem mandado e não encontrando o aparelho. Conduzido à delegacia, o abordado foi mostrado isoladamente à vítima através de uma única fotografia no celular do policial, sem descrição prévia e sem alinhamento com outras pessoas semelhantes, ocasião em que a vítima afirmou reconhecê-lo.

À luz do Código de Processo Penal e da jurisprudência atual do STJ, responda (até 30 linhas):
a) A busca pessoal realizada preencheu o requisito da "fundada suspeita" do art. 244 do CPP?
b) O reconhecimento fotográfico realizado na delegacia possui validade probatória para fundamentar uma condenação?
c) Qual o papel da Cadeia de Custódia (arts. 158-A a 158-F do CPP) na atuação inicial da Polícia Militar em locais de crime?`,
    rubric: [
      { item: "Analisou a busca pessoal (art. 244 CPP) e aplicou a jurisprudência do STJ (RHC 158.580): 'fundada suspeita' exige elementos objetivos e concretos, não bastando subjetivismo ('tirocínio', desvio de olhar ou perfilamento racial) — logo, a abordagem foi ilícita.", points: 1.75 },
      { item: "Afastou a validade do reconhecimento fotográfico citando o art. 226 do CPP e a jurisprudência do STJ (HC 598.886): as formalidades (descrição prévia + alinhamento com semelhantes + auto pormenorizado) são OBRIGATÓRIAS, sob pena de invalidade!", points: 1.75 },
      { item: "Explicou o conceito de Cadeia de Custódia (arts. 158-A a 158-F CPP — história cronológica do vestígio em 10 etapas) e o dever do PM que primeiro chega ao local de promover o isolamento e preservação (art. 158-A, §1º e art. 158-C).", points: 1.0 },
      { item: "Fluência, organização e precisão jurídica.", points: 0.5 }
    ],
    modelAnswer: `Tanto a busca pessoal quanto o reconhecimento fotográfico narrados violam garantias probatórias essenciais do Código de Processo Penal, conforme a jurisprudência consolidada do Superior Tribunal de Justiça.

a) A busca pessoal realizada NÃO preencheu o requisito legal da "fundada suspeita" previsto no art. 244 do CPP. Conquanto a revista pessoal independa de mandado judicial em caso de prisão ou fundada suspeita de posse de arma proibida ou corpo de delito, o STJ (RHC 158.580) firmou o entendimento de que a fundada suspeita exige indícios objetivos, concretos e verificáveis de prática ilícita. Impressões subjetivas, "tirocínio policial", mero desvio de olhar ou nervosismo isolado — bem como filtragem/perfilamento racial — não autorizam a busca pessoal, tornando-a ilícita.

b) O reconhecimento fotográfico realizado na delegacia é INVÁLIDO e não pode fundamentar uma condenação. Em guinada jurisprudencial consolidada (HC 598.886 e julgados posteriores), o STJ decidiu que a observância do procedimento descrito no art. 226 do CPP — consistente na prévia descrição do autor pela vítima, no alinhamento do suspeito ao lado de outras pessoas que com ele guardem semelhança e na lavratura de auto pormenorizado — constitui garantia mínima OBRIGATÓRIA, aplicável tanto ao reconhecimento presencial quanto ao fotográfico. A exibição de fotografia única ("show-up") induz falsas memórias e invalida a prova, salvo se corroborada por outras provas independentes e robustas.

c) Por fim, a Cadeia de Custódia (arts. 158-A a 158-F do CPP, incluídos pelo Pacote Anticrime) é o conjunto de procedimentos destinados a manter e documentar a história cronológica do vestígio em 10 etapas, garantindo sua autenticidade e integridade. Seu início dá-se justamente com a preservação do local de crime ou procedimentos policiais iniciais (art. 158-A, § 1º), cabendo ao policial militar que primeiro chega à ocorrência o isolamento e a proteção dos vestígios contra alterações até a chegada da perícia oficial (art. 158-C).`
  },
  {
    id: "disc-cpp-3",
    subject: "cpp",
    title: "Interceptação Telefônica (Lei 9.296/96), Provas Ilícitas e Súmula Vinculante 14",
    maxLines: 30,
    maxPoints: 5.0,
    prompt: `Durante inquérito policial que investiga organização criminosa armada (crime punido com reclusão), o juiz autorizou interceptação telefônica pelo prazo inicial de 15 dias, posteriormente renovada por duas vezes mediante decisões fundamentadas. Enquanto a interceptação ainda estava em curso (sigilosa), o advogado de um dos investigados requereu acesso imediato à gravação em tempo real das linhas grampeadas, invocando a Súmula Vinculante 14 do STF. Em paralelo, uma escuta clandestina ilegal feita por policial sem ordem judicial revelou o endereço de um galpão onde se encontravam armas — endereço que, todavia, já havia sido descoberto de forma totalmente autônoma por meio de campana policial regular iniciada semanas antes.

Responda fundamentadamente (até 30 linhas):
a) São válidas as renovações sucessivas da interceptação telefônica além dos 15 dias iniciais?
b) O advogado tem direito de acesso à interceptação telefônica que ainda está em andamento com base na Súmula Vinculante 14?
c) As armas apreendidas no galpão devem ser consideradas provas ilícitas por derivação ou podem ser aproveitadas no processo?`,
    rubric: [
      { item: "Confirmou a VALIDADE das renovações sucessivas da interceptação telefônica (art. 5º, Lei 9.296/96 + STF/STJ), desde que demonstrada a indispensabilidade da medida em decisões motivadas.", points: 1.5 },
      { item: "Negou o acesso à diligência em andamento, aplicando corretamente a SÚMULA VINCULANTE 14 DO STF: o defensor tem amplo acesso apenas aos elementos JÁ DOCUMENTADOS nos autos, NÃO às diligências sigilosas em curso (sob pena de frustrá-las).", points: 1.75 },
      { item: "Concluiu pelo APROVEITAMENTO das armas apreendidas aplicando a exceção da FONTE INDEPENDENTE (art. 157, §§ 1º e 2º, CPP), que limita a teoria dos frutos da árvore envenenada quando os fatos são obtidos por trâmite típico e autônomo.", points: 1.25 },
      { item: "Clareza, precisão legal e coesão.", points: 0.5 }
    ],
    modelAnswer: `As três questões propostas envolvem limites constitucionais e legais dos meios de obtenção de prova no processo penal brasileiro, solucionados à luz da Lei nº 9.296/1996, do art. 157 do CPP e da jurisprudência do STF.

a) Sim, as renovações sucessivas da interceptação telefônica são VÁLIDAS. Embora o art. 5º da Lei nº 9.296/1996 estabeleça o prazo inicial de 15 dias, renovável por igual tempo uma vez comprovada a indispensabilidade do meio de prova, o STF e o STJ firmaram entendimento pacífico de que são legítimas sucessivas prorrogações além de 30 dias, desde que cada decisão judicial seja devidamente fundamentada na persistência dos pressupostos legais e na complexidade da investigação — especialmente em crimes graves punidos com reclusão, como organização criminosa.

b) O advogado NÃO tem direito de acesso à interceptação telefônica enquanto a diligência ainda estiver em andamento. A Súmula Vinculante 14 do STF assegura ao defensor acesso amplo exclusivamente aos elementos de prova que, JÁ DOCUMENTADOS em procedimento investigatório, digam respeito ao exercício do direito de defesa. Diligências em curso que dependem do sigilo para sua eficácia (como interceptações ativas ou mandados pendentes de cumprimento) ficam resguardadas do acesso defensivo até sua conclusão e juntada aos autos.

c) As armas apreendidas no galpão PODEM ser aproveitadas como prova válida no processo. Embora a escuta policial sem ordem judicial seja prova ilícita (art. 5º, XII e LVI, CF/88) e, em regra, contamine as provas derivadas (Teoria dos Frutos da Árvore Envenenada — art. 157, § 1º, CPP), o próprio art. 157, §§ 1º e 2º, do CPP prevê a exceção da FONTE INDEPENDENTE: não havendo nexo de causalidade entre a ilicitude e a prova derivada — pois o endereço já havia sido obtido autonomamente por campana regular anterior —, a apreensão das armas é plenamente admissível.`
  }
];
