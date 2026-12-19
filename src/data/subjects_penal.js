window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "penal",
  name: "Direito Penal",
  shortName: "Penal",
  icon: "🔒",
  color: "#dc2626",
  examWeight: "15 questões objetivas + 1 questão discursiva (5 pts) — 3º critério de desempate",
  discursiva: true,
  modules: [
    {
      id: "penal-1",
      title: "Princípios, Fontes, Teoria da Norma e Aplicação da Lei Penal no Tempo e no Espaço",
      priority: "alta",
      editalItems: [
        "Conceito, fontes e princípios do Direito Penal",
        "Teoria da norma penal; interpretação, integração, analogia",
        "Lei penal no tempo e no espaço; irretroatividade; territorialidade e extraterritorialidade",
        "Imunidade e conflito aparente de normas"
      ],
      summary: `
        <h4>1. Princípios Fundamentais</h4>
        <p><strong>Legalidade / Reserva Legal (art. 5º, XXXIX CF e art. 1º CP):</strong> <em>nullum crimen, nulla poena sine praevia lege</em> — exige lei em sentido estrito (lei ordinária/complementar; Medida Provisória NÃO pode criar crime ou pena — art. 62, §1º, I, b, CF). <strong>Anterioridade</strong>, <strong>Taxatividade</strong>, <strong>Intervenção Mínima</strong> (fragmentariedade + subsidiariedade), <strong>Insignificância / Bagatela</strong> (STF — <strong>MARI</strong>: Mínima ofensividade, Ausência de periculosidade social, Reduzidíssimo grau de reprovabilidade, Inexpressividade da lesão — <em>não se aplica a roubo, crimes contra a Adm Pública — Súmula 599 STJ — nem violência doméstica contra mulher — Súmula 589 STJ</em>), <strong>Lesividade</strong>, <strong>Culpabilidade</strong> e <strong>Individualização da Pena</strong>.</p>
        <h4>2. Lei Penal no Tempo (Arts. 2º–4º CP)</h4>
        <ul>
          <li><strong>Tempo do Crime (Art. 4º — Teoria da ATIVIDADE):</strong> momento da ação ou omissão, ainda que outro seja o do resultado. (<strong>LUTA:</strong> <strong>LU</strong>gar = Ubiquidade; <strong>T</strong>empo = <strong>A</strong>tividade!).</li>
          <li><strong>Irretroatividade da <em>lex gravior</em> e Retroatividade da <em>lex mitior</em> (art. 2º):</strong> <em>Abolitio criminis</em> extingue punibilidade e todos os efeitos penais (mantém efeitos civis!). Lei excepcional ou temporária (art. 3º) é <strong>ultrativa</strong> mesmo após cessar sua vigência.</li>
          <li><strong>Crime continuado / permanente (Súmula 711 STF):</strong> aplica-se a lei penal mais grave se sua vigência é anterior à cessação da continuidade ou da permanência!</li>
          <li><strong>Analogia:</strong> vedada <em>in malam partem</em>; permitida <em>in bonam partem</em>.</li>
        </ul>
        <h4>3. Lei Penal no Espaço (Arts. 5º–7º CP) e Conflito Aparente de Normas</h4>
        <ul>
          <li><strong>Territorialidade Temperada (art. 5º):</strong> aplica-se a lei brasileira aos crimes cometidos no território nacional (inclui navios/aeronaves públicos onde quer que estejam e privados em alto-mar/espaço aéreo correspondente). <strong>Lugar do Crime (art. 6º):</strong> Teoria da <strong>UBIQUIDADE</strong> (onde ocorreu a ação/omissão OU onde se produziu/deveria produzir o resultado).</li>
          <li><strong>Extraterritorialidade (art. 7º):</strong> <strong>Incondicionada</strong> (inciso I — vida/liberdade do Presidente, patrimônio/fé pública da União/Estados/Municípios, Adm Pública por quem está a serviço, genocídio por brasileiro/domiciliado) e <strong>Condicionada</strong> (inciso II — exige entrada no território, fato punível lá também, etc.).</li>
          <li><strong>Conflito Aparente de Normas (Princípios):</strong> <strong>Especialidade</strong> (norma especial afasta geral), <strong>Subsidiariedade</strong> ("soldado de reserva"), <strong>Consunção/Absorção</strong> (crime-meio absorvido pelo crime-fim — ex.: Súmula 17 STJ: falso exaurido no estelionato) e <strong>Alternatividade</strong> (tipos mistos alternativos).</li>
        </ul>
      `,
      keyPoints: [
        "Mnemônico LUTA: LUgar do crime = Ubiquidade (art. 6º); Tempo do crime = Atividade (art. 4º).",
        "Súmula 599 STJ: Insignificância é inaplicável aos crimes contra a Administração Pública (salvo exceção do descaminho até R$ 20 mil!). Súmula 589 STJ: inaplicável na Lei Maria da Penha.",
        "Súmula 711 STF: Lei penal mais grave aplica-se ao crime continuado ou permanente se vigente antes de cessar a continuidade/permanência.",
        "Lei temporária e lei excepcional possuem ULTRATIVIDADE (art. 3º CP)."
      ],
      cesgranrioTraps: [
        "Súmula 501 STJ: É CABÍVEL a aplicação retroativa da Lei 11.343/06 desde que integralmente, sendo VEDADA a combinação de leis (lex tertia)!",
        "Prazo penal (art. 10 CP): inclui o dia do começo e exclui o do final (improrrogável, mesmo se cair em domingo/feriado!)."
      ],
      jurisprudencia: [
        "Súmula 711 (STF): A lei penal mais grave aplica-se ao crime continuado ou ao crime permanente, se a sua vigência é anterior à cessação da continuidade ou da permanência.",
        "Súmula 17 (STJ): Quando o falso se exaure no estelionato, sem mais potencialidade lesiva, é por este absorvido."
      ],
      leiSeca: [
        {
          ref: "CP, Arts. 4º e 6º (Tempo e Lugar do Crime)",
          text: "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado. Considera-se praticado o crime no lugar em que ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
          blanks: ["momento da ação ou omissão", "lugar em que ocorreu", "produziu ou deveria produzir-se o resultado"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 1º a 12 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-2",
      title: "Teoria do Crime: Fato Típico, Nexo Causal, Imputação Objetiva, Dolo, Culpa e Preterdolo",
      priority: "alta",
      editalItems: [
        "Teoria do crime: classificação das infrações penais; conceito analítico de crime",
        "Fato típico e seus elementos: bem jurídico, conduta, resultado, relação de causalidade e imputação objetiva",
        "Teoria do tipo: crime doloso, crime culposo e crime preterdoloso"
      ],
      summary: `
        <h4>1. Conceito Analítico de Crime (Teoria Tripartida Finalista — Majoritária)</h4>
        <p><strong>Crime = Fato Típico + Ilícito (Antijurídico) + Culpável.</strong> Diferença entre <strong>Crime (Delito)</strong> (reclusão ou detenção) e <strong>Contravenção Penal</strong> (prisão simples ou multa; não pune tentativa; ação penal sempre pública incondicionada).</p>
        <h4>2. Fato Típico (CO-RE-NE-TI)</h4>
        <ul>
          <li><strong>Conduta:</strong> ação ou omissão humana consciente e voluntária (excluída por coação física irresistível, sonambulismo, ato reflexo). <strong>Omissão Própria</strong> (dever genérico na lei — ex.: omissão de socorro) vs. <strong>Omissão Imprópria / Comissivo por Omissão (art. 13, §2º)</strong> (agente é <strong>garantidor</strong>: obrigação legal, assumiu responsabilidade ou criou risco — ex.: policial militar em serviço que assiste passivamente a homicídio!).</li>
          <li><strong>Resultado:</strong> naturalístico (modificação no mundo exterior — crime material) e jurídico/normativo (lesão ou perigo ao bem jurídico — todo crime tem!).</li>
          <li><strong>Nexo de Causalidade (Art. 13 CP):</strong> Teoria da <strong>Equivalência dos Antecedentes Causais (<em>conditio sine qua non</em>)</strong> — método da eliminação hipotética. <strong>Exceção (Art. 13, §1º):</strong> <strong>Causa superveniente relativamente independente</strong> que <strong>por si só</strong> produziu o resultado exclui a imputação (responde apenas pelos atos já praticados — ex.: vítima baleada morre em incêndio no hospital!).</li>
          <li><strong>Teoria da Imputação Objetiva (Claus Roxin):</strong> para imputar o resultado exige-se criação/incremento de <strong>risco proibido</strong> + concretização desse risco no resultado + alcance do tipo.</li>
        </ul>
        <h4>3. Dolo, Culpa e Crime Preterdoloso (Art. 18 CP)</h4>
        <ul>
          <li><strong>Dolo:</strong> <strong>Direto</strong> (teoria da vontade — quis o resultado) e <strong>Eventual</strong> (teoria do assentimento — assumiu o risco de produzi-lo).</li>
          <li><strong>Culpa:</strong> inobservância do dever objetivo de cuidado por <strong>imprudência</strong> (agir precipitado), <strong>negligência</strong> (omissão de cuidado) ou <strong>imperícia</strong> (falta de técnica profissional). <strong>Culpa Consciente</strong> (prevê o resultado, mas acredita sinceramente que não ocorrerá — diferente do dolo eventual!) vs. <strong>Culpa Inconsciente</strong>. <em>Excepcionalidade do crime culposo (art. 18, parágrafo único):</em> só se pune culpa se prevista expressamente em lei!</li>
          <li><strong>Crime Preterdoloso (Agravação pelo Resultado — art. 19):</strong> <strong>DOLO no antecedente + CULPA no consequente</strong> (ex.: lesão corporal seguida de morte — art. 129, §3º). NÃO admite tentativa!</li>
        </ul>
      `,
      keyPoints: [
        "Art. 13, §1º CP: Somente a causa SUPERVENIENTE relativamente independente que POR SI SÓ produz o resultado rompe o nexo causal!",
        "Culpa Consciente (prevê, mas confia sinceramente que evitará — 'não quero nem aceito') vs. Dolo Eventual (prevê e assume o risco — 'tanto faz').",
        "Crime Preterdoloso = Dolo no antecedente + Culpa no consequente (incompatível com tentativa!).",
        "Policial Militar em serviço é GARANTIDOR legal (art. 13, §2º, 'a', CP) — pode responder por crime comissivo por omissão!"
      ],
      cesgranrioTraps: [
        "No Direito Penal NÃO existe compensação de culpas (se vítima e réu agiram com culpa, o réu ainda responde pelo crime culposo!).",
        "Crimes formais (ex.: extorsão — Súmula 96 STJ) consumam-se com a conduta, sendo o resultado naturalístico mero exaurimento."
      ],
      jurisprudencia: [
        "STF/STJ: Na embriaguez ao volante com morte, o dolo eventual não é presumido automaticamente — exige prova das circunstâncias concretas (ex.: racha, velocidade extrema)."
      ],
      leiSeca: [
        {
          ref: "CP, Art. 13, § 1º (Causa Superveniente)",
          text: "A superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou.",
          blanks: ["relativamente independente", "por si só", "fatos anteriores"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 13 a 19 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-3",
      title: "Iter Criminis, Tentativa, Desistência, Arrependimento, Ilicitude e Culpabilidade",
      priority: "alta",
      editalItems: [
        "Iter criminis; consumação e tentativa",
        "Desistência voluntária, arrependimento eficaz e arrependimento posterior",
        "Crime impossível",
        "Ilicitude e suas causas excludentes",
        "Culpabilidade, elementos e causas excludentes"
      ],
      summary: `
        <h4>1. Iter Criminis (Arts. 14–17 CP)</h4>
        <p><strong>Fases:</strong> Cogitação (impunível) → Preparação (regra impunível, salvo crime autônomo como associação criminosa) → Execução (punível) → Consumação.</p>
        <ul>
          <li><strong>Tentativa (art. 14, II):</strong> iniciada a execução, não se consuma por circunstâncias <strong>alheias à vontade</strong> do agente. Pena reduzida de <strong>1/3 a 2/3</strong> (quanto mais próximo da consumação, menor a redução).</li>
          <li><strong>Ponte de Ouro (art. 15):</strong> <strong>Desistência Voluntária</strong> (interrompe a execução voluntariamente) e <strong>Arrependimento Eficaz</strong> (esgotou os meios, mas age e impede o resultado) — o agente só responde pelos <strong>atos já praticados</strong>! (Exige voluntariedade, não precisa ser espontâneo!).</li>
          <li><strong>Ponte de Prata — Arrependimento Posterior (art. 16):</strong> crime <strong>SEM violência ou grave ameaça</strong> à pessoa, reparado o dano ou restituída a coisa por ato voluntário <strong>até o recebimento da denúncia ou queixa</strong> → pena reduzida de <strong>1/3 a 2/3</strong> (causa obrigatória de diminuição!).</li>
          <li><strong>Crime Impossível (art. 17):</strong> ineficácia absoluta do meio ou impropriedade absoluta do objeto (Teoria Objetiva Temperada). <strong>Súmula 145 STF:</strong> flagrante preparado torna o crime impossível! <strong>Súmula 567 STJ:</strong> sistema de vigilância/câmeras em loja NÃO torna o furto impossível (é relativa)!</li>
        </ul>
        <h4>2. Ilicitude e Excludentes (Arts. 23–25 CP) — ALTÍSSIMA INCIDÊNCIA PMERJ!</h4>
        <p><strong>Causas Legais (art. 23):</strong> <strong>Estado de Necessidade</strong> (perigo atual não provocado voluntariamente, sacrifício de bem jurídico alheio; quem tem dever legal de enfrentar o perigo — como o PM — não pode alegar!), <strong>Legítima Defesa</strong> (art. 25 — <strong>agressão injusta, atual ou iminente</strong>, a direito próprio ou de outrem, usando moderadamente os meios necessários; <strong>Parágrafo único — Pacote Anticrime:</strong> considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes!), <strong>Estrito Cumprimento de Dever Legal</strong> e <strong>Exercício Regular de Direito</strong>. <em>Excesso doloso ou culposo é punível (art. 23, parágrafo único)!</em></p>
        <h4>3. Culpabilidade (Teoria Normativa Pura — Finalista)</h4>
        <p>3 elementos cumulativos: <strong>Imputabilidade</strong> (excluída por doença mental/desenvolvimento incompleto — sistema biopsicológico, art. 26; menoridade de 18 anos — biológico, art. 27; embriaguez completa proveniente de caso fortuito ou força maior — art. 28, §1º; <em>emoção/paixão e embriaguez voluntária NÃO excluem!</em>), <strong>Potencial Consciência da Ilicitude</strong> (excluída pelo Erro de Proibição inevitável — art. 21) e <strong>Exigibilidade de Conduta Diversa</strong> (excluída por <strong>Coação Moral Irresistível</strong> e <strong>Obediência Hierárquica a ordem NÃO manifestamente ilegal</strong> — art. 22).</p>
      `,
      keyPoints: [
        "Art. 25, parágrafo único (Pacote Anticrime): Legítima defesa expressa do agente de segurança pública que repele agressão/risco a vítima mantida refém!",
        "Arrependimento Posterior (art. 16): crime SEM violência/grave ameaça + reparação até o RECEBIMENTO da denúncia/queixa = diminuição de 1/3 a 2/3.",
        "Súmula 567 STJ: Sistema de vigilância ou segurança em estabelecimento comercial NÃO configura crime impossível!",
        "Obediência Hierárquica (art. 22): só isenta de pena o subordinado se a ordem de superior hierárquico NÃO for manifestamente ilegal (se for manifestamente ilegal, respondem ambos!)."
      ],
      cesgranrioTraps: [
        "Embriaguez voluntária ou culposa NÃO exclui a imputabilidade (Teoria da Actio Libera in Causa — art. 28, II CP)! Só a embriaguez COMPLETA por CASO FORTUITO ou FORÇA MAIOR isenta de pena.",
        "Estado de Necessidade exige perigo ATUAL (não iminente na letra do art. 24!); Legítima Defesa abrange agressão injusta ATUAL OU IMINENTE!"
      ],
      jurisprudencia: [
        "Súmula 145 (STF): Não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação.",
        "Súmula 567 (STJ): Sistema de vigilância realizado por monitoramento eletrônico ou por existência de segurança no interior de estabelecimento comercial, por si só, não torna impossível a configuração do crime de furto."
      ],
      leiSeca: [
        {
          ref: "CP, Art. 25, Parágrafo único (Pacote Anticrime)",
          text: "Observados os requisitos previstos no caput deste artigo, considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.",
          blanks: ["agente de segurança pública", "agressão ou risco de agressão", "vítima mantida refém"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 14 a 28 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-4",
      title: "Erro, Concurso de Pessoas, Penas, Dosimetria, Concurso de Crimes, Efeitos e Prescrição",
      priority: "alta",
      editalItems: [
        "Erro de tipo e erro de proibição; erro na execução e resultado diverso do pretendido",
        "Concurso de pessoas",
        "Penas, espécies, medida de segurança e aplicação da pena",
        "Concurso de crimes, efeitos da condenação e reabilitação",
        "Ação penal, causas extintivas da punibilidade e prescrição"
      ],
      summary: `
        <h4>1. Teoria do Erro (Arts. 20, 21, 73 e 74 CP)</h4>
        <ul>
          <li><strong>Erro de Tipo Essencial (art. 20):</strong> recai sobre elemento do tipo penal. <strong>SEMPRE exclui o DOLO</strong>; se evitável (inescusável), permite punição por culpa (se prevista em lei).</li>
          <li><strong>Erro de Proibição (art. 21):</strong> recai sobre a ilicitude do fato. Se inevitável, <strong>isenta de pena</strong> (exclui culpabilidade); se evitável, reduz pena de 1/6 a 1/3.</li>
          <li><strong><em>Aberratio Ictus</em> (Erro na Execução — art. 73):</strong> erra a pontaria e atinge pessoa diversa → considera-se as qualidades da <strong>vítima virtual</strong> (a pretendida!). Se atinge ambas = concurso formal.</li>
          <li><strong><em>Aberratio Criminis</em> (Resultado Diverso — art. 74):</strong> quer destruir coisa, mas por erro atinge pessoa → responde por culpa (se previsto); se ambos = concurso formal.</li>
        </ul>
        <h4>2. Concurso de Pessoas (Arts. 29–31 CP)</h4>
        <p><strong>Teoria Monista/Unitária (regra):</strong> todos que concorrem para o crime incidem nas penas a este cominadas, na medida de sua culpabilidade. <strong>Participação de menor importância:</strong> reduz pena 1/6 a 1/3. <strong>Cooperação dolosamente distinta (art. 29, §2º):</strong> quis participar de crime menos grave → aplica-se pena deste (aumentada até metade se o resultado mais grave era previsível). <strong>Art. 30:</strong> circunstâncias de caráter pessoal NÃO se comunicam, <strong>salvo quando elementares do crime</strong> (ex.: particular que ajuda funcionário público no peculato responde por peculato!).</p>
        <h4>3. Penas, Dosimetria (Art. 68 — Sistema Trifásico de Nélson Hungria) e Concurso de Crimes</h4>
        <ul>
          <li><strong>Dosimetria:</strong> 1ª fase (Pena-base: 8 circunstâncias judiciais do art. 59) → 2ª fase (Atenuantes e Agravantes — <strong>Súmula 231 STJ:</strong> atenuante não pode reduzir abaixo do mínimo legal!) → 3ª fase (Causas de diminuição e aumento — podem ir abaixo do mínimo ou acima do máximo!).</li>
          <li><strong>Limite de cumprimento de pena (Art. 75 — Pacote Anticrime):</strong> <strong>40 anos</strong>! (Atenção: não mais 30 anos! Súmula 715 STF: esse teto não serve para calcular progressão ou livramento).</li>
          <li><strong>Concurso de Crimes:</strong> <strong>Material (art. 69):</strong> 2+ condutas, 2+ crimes = soma as penas (cúmulo material). <strong>Formal Próprio (art. 70):</strong> 1 conduta, 2+ crimes sem desígnios autônomos = exasperação (pena maior + 1/6 a 1/2). <strong>Formal Impróprio:</strong> 1 conduta dolosa com desígnios autônomos = soma as penas! <strong>Crime Continuado (art. 71):</strong> crimes da mesma espécie + condições de tempo/lugar/modo = exasperação (+1/6 a 2/3).</li>
          <li><strong>Efeitos da Condenação (Arts. 91–92):</strong> Art. 91 (automáticos: reparar dano, confisco + confisco alargado art. 91-A). Art. 92 (<strong>NÃO automáticos — exigem motivação na sentença!</strong>): perda de cargo/função/mandato se pena >= 1 ano em crime com abuso de poder/violação de dever ou pena > 4 anos nos demais crimes.</li>
        </ul>
        <h4>4. Extinção da Punibilidade e Prescrição (Arts. 107–119 CP)</h4>
        <p><strong>Tabela de Prescrição (art. 109):</strong> pena > 12 anos = 20 anos; > 8 a 12 = 16 anos; > 4 a 8 = 12 anos; > 2 a 4 = 8 anos; 1 a 2 = 4 anos; < 1 ano = <strong>3 anos</strong>. Reduz pela <strong>metade</strong> se o agente era menor de 21 na data do fato ou maior de 70 na data da sentença (art. 115). <strong>Imprescritíveis na CF/88:</strong> Racismo (inclusive Injúria Racial — STF HC 154.248 / Lei 14.532/23!) e Ação de Grupos Armados contra a Ordem Constitucional.</p>
      `,
      keyPoints: [
        "Art. 75 CP (Pacote Anticrime): O tempo máximo de cumprimento das penas privativas de liberdade é de 40 ANOS!",
        "Art. 30 CP: Elementares pessoais COMUNICAM-SE aos coautores/partícipes (particular responde por peculato se sabia da condição de funcionário público do comparsa).",
        "Súmula 231 STJ: A incidência da circunstância atenuante NÃO pode conduzir à redução da pena abaixo do mínimo legal.",
        "Efeitos do art. 92 (perda do cargo público): NÃO são automáticos — devem ser motivadamente declarados na sentença!"
      ],
      cesgranrioTraps: [
        "Erro de Tipo SEMPRE exclui o dolo (mesmo que evitável!); Erro de Proibição evitável NÃO exclui o dolo nem a culpabilidade — apenas reduz a pena de 1/6 a 1/3!",
        "Prescrição da pena inferior a 1 ano é de 3 ANOS (e não 2 anos — alterado pela Lei 12.234/2010!)."
      ],
      jurisprudencia: [
        "Súmula 231 (STJ): A incidência da circunstância atenuante não pode conduzir à redução da pena abaixo do mínimo legal.",
        "STF (HC 154.248): O crime de injúria racial é espécie do gênero racismo e, portanto, é IMPRESCRITÍVEL!"
      ],
      leiSeca: [
        {
          ref: "CP, Art. 30 (Comunicabilidade)",
          text: "Não se comunicam as circunstâncias e as condições de caráter pessoal, salvo quando elementares do crime.",
          blanks: ["caráter pessoal", "elementares do crime"]
        },
        {
          ref: "CP, Art. 75, caput (Pacote Anticrime)",
          text: "O tempo de cumprimento das penas privativas de liberdade não pode ser superior a 40 anos.",
          blanks: ["40 anos"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 29 a 120 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-5",
      title: "Crimes contra a Pessoa, Patrimônio e Propriedade Imaterial",
      priority: "alta",
      editalItems: [
        "Crimes Contra a Pessoa",
        "Crimes contra o Patrimônio",
        "Crimes Contra a Propriedade Imaterial"
      ],
      summary: `
        <h4>1. Crimes contra a Pessoa (Arts. 121–154-B CP)</h4>
        <ul>
          <li><strong>Homicídio (art. 121):</strong> Privilegiado (relevante valor social/moral ou domínio de violenta emoção logo em seguida a injusta provocação — diminuição 1/6 a 1/3). <strong>Qualificado (§2º — hediondo!):</strong> paga/promessa, motivo torpe/fútil, meio cruel, emboscada, para assegurar outro crime, <strong>contra autoridade ou agente de segurança pública (art. 142/144 CF) no exercício da função ou em decorrência dela, ou contra cônjuge/companheiro/parente até 3º grau — inciso VII (Funcional)!</strong>, emprego de arma de fogo de uso restrito/proibido (VIII), contra menor de 14 anos (IX — Lei Henry Borel!). <strong>ATENÇÃO (Lei 14.994/2024):</strong> O <strong>Feminicídio</strong> passou a ser <strong>crime autônomo no art. 121-A</strong> (pena de 20 a 40 anos, hediondo)!</li>
          <li><strong>Homicídio Híbrido (privilegiado-qualificado):</strong> possível se a qualificadora for <strong>objetiva</strong> (ex.: meio cruel); <strong>NÃO é hediondo</strong> (STJ)!</li>
          <li><strong>Lesão Corporal (art. 129):</strong> Grave (§1º: incapacidade > 30 dias, perigo de vida, debilidade permanente, aceleração de parto) vs. Gravíssima (§2º: incapacidade permanente para o trabalho, enfermidade incurável, perda/inutilização de membro, deformidade permanente, aborto).</li>
          <li><strong>Crimes contra a Honra:</strong> <strong>Calúnia</strong> (imputar fato definido como <em>crime</em> — admite exceção da verdade), <strong>Difamação</strong> (fato ofensivo à reputação — honra objetiva) e <strong>Injúria</strong> (ofensa à dignidade/decoro — honra subjetiva; <em>Injúria Racial agora está na Lei 7.716/89, art. 2º-A!</em>).</li>
        </ul>
        <h4>2. Crimes contra o Patrimônio (Arts. 155–183 CP) e Propriedade Imaterial (Arts. 184–186)</h4>
        <ul>
          <li><strong>Furto (art. 155) e Roubo (art. 157):</strong> Consuma-se com a <strong>inversão da posse</strong> do bem, ainda que por breve espaço de tempo e mesmo havendo perseguição imediata, prescindindo de posse mansa e pacífica (<strong>Teoria da <em>Amotio</em> — Súmula 582 STJ</strong>!). <strong>Roubo majorado (art. 157, §2º e §2º-A):</strong> arma branca (+1/3 a 1/2), arma de fogo de uso permitido (+2/3 — hediondo!), arma de fogo de uso restrito/proibido (pena em DOBRO — hediondo!). <strong>Latrocínio (§3º, II):</strong> competência do <strong>Juiz Singular</strong>, NÃO do Tribunal do Júri (<strong>Súmula 603 STF</strong>); consuma-se com a morte mesmo sem subtração (<strong>Súmula 610 STF</strong>).</li>
          <li><strong>Extorsão (art. 158):</strong> crime formal — consuma-se independentemente da obtenção da vantagem indevida (<strong>Súmula 96 STJ</strong>). <strong>Estelionato (art. 171):</strong> passou a ser de <strong>ação penal pública condicionada à representação</strong> (Pacote Anticrime — §5º), salvo vítima Adm Pública, criança/adolescente, deficiente mental ou maior de 70 anos!</li>
          <li><strong>Escusas Absolutórias (art. 181):</strong> isenta de pena crimes patrimoniais SEM violência/grave ameaça contra cônjuge ou ascendente/descendente (NÃO se aplica se vítima tem 60+ anos — art. 183, III!).</li>
          <li><strong>Propriedade Imaterial (art. 184):</strong> violação de direito autoral (Súmula 574 STJ: venda de CDs/DVDs piratas é típica, inaplicável adequação social).</li>
        </ul>
      `,
      keyPoints: [
        "Lei 14.994/2024: Feminicídio virou crime autônomo no art. 121-A do CP (reclusão de 20 a 40 anos)!",
        "Homicídio Funcional (art. 121, §2º, VII): contra PM/forças de segurança no exercício ou em decorrência da função, ou contra cônjuge/companheiro/parente até 3º grau — HEDIONDO!",
        "Súmula 582 STJ: Furto e Roubo consumam-se com a inversão da posse (amotio), sem necessidade de posse mansa e pacífica!",
        "Súmula 603 STF: Latrocínio é julgado pelo JUIZ SINGULAR (não pelo Júri!). Súmula 610 STF: há latrocínio consumado se a morte se consuma, ainda que não haja subtração."
      ],
      cesgranrioTraps: [
        "Estelionato (art. 171, §5º) agora exige REPRESENTAÇÃO da vítima (salvo exceções: Adm Pública, menor de 18, deficiente mental, idoso 70+).",
        "No Furto qualificado por emprego de explosivo (art. 155, §4º-A) = é CRIME HEDIONDO!"
      ],
      jurisprudencia: [
        "Súmula 582 (STJ): Consuma-se o crime de roubo com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente.",
        "Súmula 603 (STF): A competência para o processo e julgamento de latrocínio é do juiz singular e não do Tribunal do Júri."
      ],
      leiSeca: [
        {
          ref: "CP, Art. 121, § 2º, VII (Homicídio Funcional)",
          text: "Se o homicídio é cometido contra autoridade ou agente descrito nos arts. 142 e 144 da Constituição Federal, integrantes do sistema prisional e da Força Nacional de Segurança Pública, no exercício da função ou em decorrência dela, ou contra seu cônjuge, companheiro ou parente consanguíneo até terceiro grau, em razão dessa condição.",
          blanks: ["arts. 142 e 144", "exercício da função ou em decorrência dela", "terceiro grau"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 121 a 186 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-6",
      title: "Crimes contra a Dignidade Sexual, Incolumidade, Família, Paz Pública e Fé Pública",
      priority: "media",
      editalItems: [
        "Crimes contra a Dignidade Sexual",
        "Crimes contra a Incolumidade Pública",
        "Crimes Contra a Família",
        "Crimes Contra a Paz Pública",
        "Crimes contra a Fé Pública"
      ],
      summary: `
        <h4>1. Dignidade Sexual (Arts. 213–234-B CP)</h4>
        <ul>
          <li><strong>Estupro (art. 213) e Estupro de Vulnerável (art. 217-A):</strong> menor de <strong>14 anos</strong> ou quem não tem discernimento/não pode oferecer resistência. <strong>Súmula 593 STJ:</strong> consentimento da vítima menor de 14 anos, experiência sexual anterior ou namoro são <strong>IRRELEVANTES</strong>!</li>
          <li><strong>Importunação Sexual (art. 215-A):</strong> praticar ato libidinoso sem anuência (sem violência/grave ameaça — ex.: toque em transporte público).</li>
          <li><strong>Ação Penal (art. 225 — Lei 13.718/18):</strong> TODOS os crimes contra a dignidade sexual são de <strong>Ação Penal Pública INCONDICIONADA</strong>!</li>
        </ul>
        <h4>2. Incolumidade, Família, Paz Pública e Fé Pública</h4>
        <ul>
          <li><strong>Incolumidade Pública (arts. 250–285):</strong> Incêndio, explosão, perigo de desastre, epidemia, falsificação/adulteração de medicamentos (art. 273 — hediondo!).</li>
          <li><strong>Família (arts. 235–249):</strong> Bigamia, abandono material, abandono intelectual, subtração de incapazes.</li>
          <li><strong>Paz Pública (arts. 286–288-A):</strong> Incitação ao crime, apologia, <strong>Associação Criminosa (art. 288):</strong> <strong>3 ou mais pessoas</strong> com estabilidade/permanência para cometer crimes (diferente de Organização Criminosa = 4+ pessoas + estrutura ordenada + pena > 4 anos, Lei 12.850/13; e Associação para o Tráfico = 2+ pessoas, art. 35 da Lei 11.343/06!). <strong>Constituição de Milícia Privada (art. 288-A)</strong> — muito relevante no RJ!</li>
          <li><strong>Fé Pública (arts. 289–311-A):</strong> Moeda falsa (STJ Súmula 73: falsificação grosseira = estelionato na Justiça Estadual; boa falsificação = moeda falsa na Justiça Federal!), Falsidade documental (material — art. 297/298 vs. ideológica — art. 299: altera o CONTEÚDO verdadeiro em documento materialmente autêntico!), Uso de documento falso (art. 304), Falsa identidade (art. 307 — <strong>Súmula 522 STJ:</strong> atribuir-se falsa identidade perante autoridade policial é TÍPICO, mesmo para autodefesa!).</li>
        </ul>
      `,
      keyPoints: [
        "Decore o quórum das associações: Associação para o Tráfico = 2+ pessoas | Associação Criminosa (art. 288 CP) = 3+ pessoas | Organização Criminosa (Lei 12.850/13) = 4+ pessoas!",
        "Súmula 593 STJ: Estupro de vulnerável (< 14 anos) prescinde de violência real — consentimento ou namoro são irrelevantes!",
        "Súmula 522 STJ: Atribuir-se falsa identidade perante autoridade policial configura o crime do art. 307 do CP, ainda que em situação de autodefesa!",
        "Todos os crimes contra a dignidade sexual são de ação penal pública INCONDICIONADA (art. 225 CP)."
      ],
      cesgranrioTraps: [
        "Falsidade ideológica (art. 299) = documento fisicamente verdadeiro, mas declaração falsa. Falsificação de documento (art. 297/298) = alteração física/material do documento.",
        "Súmula 73 STJ: Nota falsa grosseira NÃO é moeda falsa (Justiça Federal), mas estelionato (Justiça Estadual)!"
      ],
      jurisprudencia: [
        "Súmula 593 (STJ): O crime de estupro de vulnerável se configura com a conjunção carnal ou prática de ato libidinoso com menor de 14 anos, sendo irrelevante eventual consentimento da vítima.",
        "Súmula 522 (STJ): A conduta de atribuir-se falsa identidade perante autoridade policial é típica, ainda que em situação de alegada autodefesa."
      ],
      leiSeca: [
        {
          ref: "CP, Art. 288 (Associação Criminosa)",
          text: "Associarem-se 3 ou mais pessoas, para o fim específico de cometer crimes: Pena - reclusão, de 1 a 3 anos.",
          blanks: ["3 ou mais pessoas", "cometer crimes"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 213 a 311-A (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-7",
      title: "Crimes contra a Administração Pública, Administração da Justiça e Estado Democrático de Direito",
      priority: "alta",
      editalItems: [
        "Crimes contra a Administração Pública",
        "Crimes contra a Administração da Justiça",
        "Crimes contra o Estado Democrático de Direito"
      ],
      summary: `
        <h4>1. Crimes Praticados por Funcionário Público contra a Administração (Arts. 312–327 CP) — TEMA TOP 1!</h4>
        <p><strong>Conceito Penal de Funcionário Público (art. 327):</strong> amplíssimo — quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública (inclui equiparados em entidades paraestatais e contratadas/conveniadas). <strong>Aumento de 1/3 (§2º):</strong> cargo em comissão ou função de direção/assessoramento.</p>
        <ul>
          <li><strong>Peculato (art. 312):</strong> <strong>Apropriação</strong> (tem a posse e se apropria), <strong>Desvio</strong>, <strong>Furto</strong> (§1º — não tem a posse, mas se vale da facilidade do cargo) e <strong>Culposo</strong> (§2º — único que admite culpa; reparação do dano antes da sentença irrecorrível <strong>extingue a punibilidade</strong>; se depois, reduz a pena pela metade!).</li>
          <li><strong>Concussão (art. 316):</strong> <strong>EXIGIR</strong> vantagem indevida (crime formal — pena de <strong>2 a 12 anos</strong> após o Pacote Anticrime!). <strong>Excesso de Exação (§1º):</strong> exigir tributo/contribuição que sabe indevido.</li>
          <li><strong>Corrupção Passiva (art. 317):</strong> <strong>SOLICITAR</strong>, <strong>RECEBER</strong> ou <strong>ACEITAR PROMESSA</strong> de vantagem indevida (crime formal; pena 2 a 12 anos). <em>Privilegiada (§2º):</em> ceder a pedido/influência de outrem.</li>
          <li><strong>Prevaricação (art. 319):</strong> retardar/deixar de praticar ato de ofício <strong>para satisfazer interesse ou sentimento pessoal</strong> (se for por indulgência de superior que não responsabiliza subordinado = <strong>Condescendência Criminosa</strong>, art. 320!). <em>Prevaricação Imprópria (art. 319-A):</em> diretor de penitenciária/agente que deixa de vedar celular a preso.</li>
        </ul>
        <h4>2. Crimes de Particular contra a Administração e Administração da Justiça (Arts. 328–359)</h4>
        <ul>
          <li><strong>Resistência (art. 329):</strong> opor-se à execução de ato legal mediante <strong>violência ou ameaça</strong>. <strong>Desobediência (art. 330):</strong> descumprir ordem legal sem violência (STJ: desobedecer ordem de parada policial em policiamento ostensivo configura crime!). <strong>Desacato (art. 331):</strong> menosprezar funcionário público no exercício da função (STJ/STF: foi recepcionado pela CF e NÃO viola o Pacto de São José!).</li>
          <li><strong>Corrupção Ativa (art. 333):</strong> <strong>OFERECER ou PROMETER</strong> vantagem indevida (<em>'DAR' sem oferta prévia quando o funcionário exigiu NÃO é corrupção ativa!</em>).</li>
          <li><strong>Administração da Justiça (arts. 338–359):</strong> <strong>Denunciação Caluniosa (art. 339)</strong> (imputar crime/infração a pessoa determinada sabendo-a inocente, dando causa a IP/processo) vs. <strong>Comunicação Falsa de Crime (art. 340)</strong> (sem imputar a ninguém!) vs. <strong>Autoacusação Falsa (art. 341)</strong>. <strong>Falso Testemunho (art. 342):</strong> retratação antes da sentença no processo em que ocorreu extingue a punibilidade! <strong>Favorecimento Pessoal (art. 348)</strong> (auxiliar autor a escapar da ação policial) vs. <strong>Real (art. 349)</strong> (assegurar proveito do crime).</li>
        </ul>
        <h4>3. Crimes contra o Estado Democrático de Direito (Arts. 359-I a 359-T — Lei 14.197/2021)</h4>
        <p>Revogou a antiga Lei de Segurança Nacional e inseriu o Título XII no CP: <strong>Abolição Violenta do Estado Democrático de Direito (art. 359-L)</strong>, <strong>Golpe de Estado (art. 359-M)</strong>, <strong>Interrupção do Processo Eleitoral (art. 359-N)</strong>, <strong>Violência Política (art. 359-P)</strong> e <strong>Sabotagem (art. 359-R)</strong>. <strong>Art. 359-T (Cláusula de Exclusão):</strong> NÃO constitui crime a manifestação crítica aos poderes constitucionais nem a atividade jornalística ou a reivindicação de direitos por meio de passeatas/greves/reuniões pacíficas!</p>
      `,
      keyPoints: [
        "Decore os verbos: Concussão = EXIGIR | Corrupção Passiva = SOLICITAR, RECEBER ou ACEITAR PROMESSA | Corrupção Ativa = OFERECER ou PROMETER!",
        "Peculato Culposo (art. 312, §3º): reparação do dano ANTES da sentença irrecorrível = EXTINGUE A PUNIBILIDADE; se DEPOIS = reduz pena pela metade!",
        "STJ/STF: O crime de Desacato (art. 331) foi recepcionado pela CF/88 e compatível com a CADH (não foi descriminalizado!).",
        "Pacote Anticrime igualou a pena da Concussão (art. 316) à da Corrupção Passiva: 2 a 12 anos de reclusão!"
      ],
      cesgranrioTraps: [
        "Se o policial EXIGE propina (Concussão) e o particular paga por medo, o particular é VÍTIMA e NÃO pratica Corrupção Ativa!",
        "Denunciação Caluniosa (art. 339) imputa fato a pessoa DETERMINADA; Comunicação Falsa (art. 340) inventa crime sem apontar autor."
      ],
      jurisprudencia: [
        "STF (ADPF 496) e STJ (HC 379.269): A criminalização do desacato (art. 331 CP) é constitucional e compatível com o Pacto de São José da Costa Rica."
      ],
      leiSeca: [
        {
          ref: "CP, Art. 312, § 3º (Peculato Culposo)",
          text: "No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.",
          blanks: ["precede à sentença irrecorrível", "extingue a punibilidade", "reduz de metade"]
        }
      ],
      links: [
        { label: "Código Penal — Arts. 312 a 359-T (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" }
      ]
    },
    {
      id: "penal-8",
      title: "Leis Extravagantes — Bloco 1: Hediondos, Tortura, Racismo, Abuso de Autoridade e Pacote Anticrime",
      priority: "alta",
      editalItems: [
        "Crimes Hediondos (Lei nº 8.072/1990)",
        "Crimes de Tortura (Lei nº 9.455/1997 — citada no edital como 1998)",
        "Crimes de Preconceito de Raça ou Cor (Lei nº 7.716/1989)",
        "Lei de Abuso de Autoridade (Lei nº 13.869/2019)",
        "Disposições penais do Pacote Anticrime (Lei nº 13.964/2019)"
      ],
      summary: `
        <h4>1. Crimes Hediondos (Lei nº 8.072/1990)</h4>
        <p><strong>Sistema Legal (Rol Taxativo — art. 1º):</strong> homicídio em atividade típica de grupo de extermínio, homicídio qualificado, <strong>feminicídio (art. 121-A)</strong>, lesão gravíssima/morte contra agentes de segurança pública, roubo circunstanciado por restrição de liberdade / arma de fogo / lesão grave ou morte (latrocínio), extorsão qualificada/mediante sequestro, estupro, estupro de vulnerável, epidemia com morte, falsificação de remédios, favorecimento à prostituição infantil, furto qualificado por explosivo, posse/porte ilegal de arma de fogo de uso <strong>PROIBIDO</strong>, comércio ilegal/tráfico internacional de armas, organização criminosa voltada a crime hediondo, e novos crimes contra crianças/adolescentes (Lei 14.811/24). <strong>Equiparados (3T):</strong> Tortura, Tráfico ilícito de drogas (<em>salvo tráfico privilegiado — não é hediondo!</em>) e Terrorismo. <strong>Regime:</strong> insuscetíveis de anistia, graça, indulto e fiança (mas cabem liberdade provisória sem fiança e progressão de regime conforme art. 112 LEP!). <strong>Prisão temporária:</strong> 30 dias (+30).</p>
        <h4>2. Tortura (Lei nº 9.455/1997 — atenção: o edital grafou 1998!)</h4>
        <p><strong>Crime comum</strong> (não exige qualidade de funcionário público, salvo na tortura-castigo/guarda e na causa de aumento de 1/6 a 1/3 se agente público!). Espécies: <strong>Tortura-prova</strong> (obter informação/confissão), <strong>Tortura-crime</strong> (provocar ação/omissão criminosa), <strong>Tortura-discriminação</strong> (racial/religiosa), <strong>Tortura-castigo</strong> (quem está sob guarda/poder/autoridade) e <strong>Tortura por Omissão (art. 1º, §2º)</strong> (quem tinha o dever de evitar ou apurar — pena de detenção 1 a 4 anos; <em>não equiparada a hediondo segundo STJ!</em>). <strong>Efeito automático da condenação (art. 1º, §5º):</strong> perda do cargo/função e interdição pelo <strong>dobro do prazo</strong> da pena!</p>
        <h4>3. Racismo e Injúria Racial (Lei nº 7.716/1989 — Atualizada pela Lei 14.532/2023)</h4>
        <p>Crimes <strong>inafiançáveis e imprescritíveis</strong> (art. 5º, XLII CF). A <strong>Lei 14.532/2023</strong> transferiu a <strong>Injúria Racial</strong> para o <strong>art. 2º-A da Lei 7.716/89</strong> (pena de reclusão de 2 a 5 anos, ação penal pública incondicionada, imprescritível!). <strong>STF (ADO 26):</strong> homofobia e transfobia enquadram-se na Lei 7.716/89 até lei específica!</p>
        <h4>4. Nova Lei de Abuso de Autoridade (Lei nº 13.869/2019) — FOCO TOTAL CFO PMERJ!</h4>
        <ul>
          <li><strong>Dolo Específico (Art. 1º, §1º — ESSENCIAL!):</strong> exige a finalidade específica de <strong>prejudicar outrem</strong>, <strong>beneficiar a si mesmo ou a terceiro</strong>, ou agir por <strong>mero capricho ou satisfação pessoal</strong>. <strong>Art. 1º, §2º:</strong> divergência na interpretação da lei ou avaliação de fatos/provas <strong>NÃO configura abuso</strong> (vedado crime de hermenêutica!).</li>
          <li><strong>Ação Penal (art. 3º):</strong> Pública <strong>Incondicionada</strong> (cabe privada subsidiária se MP inerte em 6 meses).</li>
          <li><strong>Efeitos da Condenação (art. 4º):</strong> inabilitação para cargo (1 a 5 anos) e perda do cargo — <strong>NÃO são automáticos</strong>, exigem motivação e <strong>reincidência em crime de abuso de autoridade</strong>!</li>
          <li><strong>Crimes Policiais Mais Cobrados:</strong> invadir imóvel à revelia ou cumprir mandado de busca <strong>entre 21h e 5h</strong> (art. 22, §1º, III!); manter presos de sexos diferentes na mesma cela (art. 21); constranger preso a exibir-se à curiosidade pública/imprensa (art. 13); deixar de identificar-se ao preso na captura (art. 16); interrogar à noite fora de flagrante/consentimento (art. 18); submeter preso a algemas sem resistência/risco de fuga (SV 11 + art. 13); inovar artificiosamente local de crime/diligência (art. 23 — "forjar flagrante"!).</li>
        </ul>
      `,
      keyPoints: [
        "Tortura (Lei 9.455/97): perda do cargo é EFEITO AUTOMÁTICO! Abuso de Autoridade (Lei 13.869/19): perda do cargo NÃO é automática e exige REINCIDÊNCIA específica!",
        "Abuso de Autoridade (art. 22, §1º, III): cumprir mandado de busca e apreensão domiciliar após as 21h ou antes das 5h é crime!",
        "Tráfico Privilegiado (art. 33, §4º, Lei 11.343/06) NÃO é equiparado a crime hediondo (STF + Pacote Anticrime, art. 112, §5º LEP)!",
        "Lei 14.532/2023: Injúria Racial está no art. 2º-A da Lei 7.716/89 (reclusão 2 a 5 anos, inafiançável, imprescritível e ação pública incondicionada)."
      ],
      cesgranrioTraps: [
        "Na Lei de Abuso de Autoridade, NÃO existe modalidade culposa — exige-se dolo específico (art. 1º, §1º)!",
        "Posse/porte ilegal de arma de fogo de uso RESTRITO deixou de ser hediondo com o Pacote Anticrime — agora apenas arma de uso PROIBIDO é hediondo (art. 1º, parágrafo único, II, Lei 8.072/90)!"
      ],
      jurisprudencia: [
        "Súmula Vinculante 11 (STF): Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, justificada a excepcionalidade por escrito.",
        "STF (ADO 26): Condutas homofóbicas e transfóbicas amoldam-se aos crimes da Lei 7.716/89."
      ],
      leiSeca: [
        {
          ref: "Lei 13.869/2019 (Abuso de Autoridade), Art. 1º, § 1º",
          text: "As condutas descritas nesta Lei constituem crime de abuso de autoridade quando praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal.",
          blanks: ["finalidade específica", "prejudicar outrem", "mero capricho ou satisfação pessoal"]
        },
        {
          ref: "Lei 13.869/2019, Art. 22, § 1º, III (Busca Domiciliar)",
          text: "Incorre na mesma pena quem cumpre mandado de busca e apreensão domiciliar após as 21h (vinte e uma horas) ou antes das 5h (cinco horas).",
          blanks: ["21h", "5h"]
        }
      ],
      links: [
        { label: "Lei 13.869/2019 — Abuso de Autoridade (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm" },
        { label: "Lei 8.072/1990 — Crimes Hediondos (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8072.htm" }
      ]
    },
    {
      id: "penal-9",
      title: "Leis Extravagantes — Bloco 2: Drogas (11.343), Desarmamento (10.826) e Crime Organizado (12.850)",
      priority: "alta",
      editalItems: [
        "Lei Antidrogas (Lei nº 11.343/2006)",
        "Estatuto do Desarmamento (Lei nº 10.826/2003)",
        "Crime Organizado (Lei nº 12.850/2013)"
      ],
      summary: `
        <h4>1. Lei de Drogas (Lei nº 11.343/2006)</h4>
        <ul>
          <li><strong>Art. 28 (Porte para Consumo Pessoal):</strong> sem pena privativa de liberdade (advertência, prestação de serviços, medida educativa). <strong>STF (RE 635.659 — Tema 506, 2024):</strong> descriminalizou o porte de <strong>maconha</strong> para uso pessoal (ilícito administrativo, não penal), fixando critério quantitativo relativo de <strong>40g ou 6 plantas fêmeas</strong> para presumir usuário (salvo prova de tráfico!).</li>
          <li><strong>Art. 33 (Tráfico):</strong> 18 verbos (tipo misto alternativo), pena 5 a 15 anos. <strong>Tráfico Privilegiado (§4º):</strong> primário + bons antecedentes + não se dedica a atividades criminosas + não integra ORCRIM → reduz pena de <strong>1/6 a 2/3</strong> (NÃO é hediondo!).</li>
          <li><strong>Art. 35 (Associação para o Tráfico):</strong> <strong>2 ou mais pessoas</strong> com estabilidade/permanência (pena 3 a 10 anos; NÃO é hediondo — STJ!).</li>
          <li><strong>Inquérito (art. 51):</strong> preso = <strong>30 dias</strong>; solto = <strong>90 dias</strong> (ambos duplicáveis pelo juiz!).</li>
        </ul>
        <h4>2. Estatuto do Desarmamento (Lei nº 10.826/2003)</h4>
        <ul>
          <li><strong>Art. 12 (Posse irregular de arma de uso permitido):</strong> dentro da residência ou local de trabalho (se titular/responsável) — detenção 1 a 3 anos.</li>
          <li><strong>Art. 14 (Porte ilegal de uso permitido):</strong> fora de casa/trabalho — reclusão 2 a 4 anos.</li>
          <li><strong>Art. 15 (Disparo de arma de fogo):</strong> em lugar habitado/via pública — subsidiário (se não for crime mais grave).</li>
          <li><strong>Art. 16 (Posse ou Porte de uso RESTRITO ou PROIBIDO):</strong> reclusão 3 a 6 anos (se uso <strong>PROIBIDO</strong> = §2º, pena 4 a 12 anos e <strong>HEDIONDO</strong>!). Equiparados (§1º): arma com numeração raspada/suprimida, artefato explosivo. <strong>Aumento de pena pela metade (art. 20):</strong> se praticado por integrante das forças de segurança/PM (ou reincidente específico)!</li>
          <li><strong>Jurisprudência (STJ/STF):</strong> Crimes de porte/posse são de <strong>perigo abstrato</strong> (não exige munição ou perícia se arma apta); mas <strong>arma absolutamente inapta</strong> (comprovado por perícia) = atipicidade (crime impossível).</li>
        </ul>
        <h4>3. Lei de Organizações Criminosas (Lei nº 12.850/2013)</h4>
        <ul>
          <li><strong>Conceito (art. 1º, §1º):</strong> associação de <strong>4 ou mais pessoas</strong>, estruturalmente ordenada, divisão de tarefas, objetivo de vantagem de qualquer natureza mediante infrações penais com pena máxima <strong>superior a 4 anos</strong> (ou caráter transnacional).</li>
          <li><strong>Meios de Obtenção de Prova (art. 3º):</strong> <strong>Colaboração Premiada</strong> (juiz NÃO participa das negociações; sentença condenatória NÃO pode se fundar APENAS na palavra do colaborador — regra de corroboração!), <strong>Captação Ambiental</strong>, <strong>Ação Controlada</strong> (retardar intervenção policial — exige <em>prévia comunicação</em> ao juiz!), <strong>Infiltração de Agentes</strong> (autorização judicial, prazo até 6 meses renovável; inclui infiltração virtual!) e cooperação entre instituições.</li>
        </ul>
      `,
      keyPoints: [
        "STF Tema 506 (2024): Porte de maconha para uso pessoal até 40g (ou 6 plantas fêmeas) é ilícito administrativo (não penal), salvo elementos concretos de tráfico.",
        "Estatuto do Desarmamento: Posse irregular (art. 12) = dentro de casa/trabalho; Porte ilegal (art. 14) = fora! Art. 20 aumenta pena pela METADE se praticado por policial/militar!",
        "ORCRIM (Lei 12.850/13): 4+ pessoas + estrutura ordenada + crimes com pena máxima > 4 anos (ou transnacional).",
        "Ação Controlada na Lei 12.850/13 exige apenas PRÉVIA COMUNICAÇÃO ao juiz; já na Lei de Drogas (art. 53, II) exige PRÉVIA AUTORIZAÇÃO judicial!"
      ],
      cesgranrioTraps: [
        "Cuidado com o prazo do Inquérito na Lei de Drogas: 30 dias (preso) e 90 dias (solto), DUPLICÁVEIS!",
        "No Estatuto do Desarmamento, o STF (ADI 3.112) declarou INCONSTITUCIONAL a vedação abstrata de liberdade provisória e fiança nos arts. 14, 15 e 21!"
      ],
      jurisprudencia: [
        "Súmula 512 (STJ — cancelada!) / STF: O tráfico privilegiado (art. 33, §4º) NÃO tem natureza hedionda.",
        "STF (RE 635.659 / Tema 506): Descriminalização do porte de maconha para consumo pessoal (parâmetro de 40g ou 6 plantas fêmeas)."
      ],
      leiSeca: [
        {
          ref: "Lei 12.850/2013, Art. 1º, § 1º (ORCRIM)",
          text: "Considera-se organização criminosa a associação de 4 ou mais pessoas estruturalmente ordenada e caracterizada pela divisão de tarefas, ainda que informalmente, com objetivo de obter, direta ou indiretamente, vantagem de qualquer natureza, mediante a prática de infrações penais cujas penas máximas sejam superiores a 4 anos, ou que sejam de caráter transnacional.",
          blanks: ["4 ou mais pessoas", "divisão de tarefas", "superiores a 4 anos", "caráter transnacional"]
        }
      ],
      links: [
        { label: "Lei 11.343/2006 — Lei de Drogas (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm" },
        { label: "Lei 10.826/2003 — Desarmamento (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm" },
        { label: "Lei 12.850/2013 — Crime Organizado (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12850.htm" }
      ]
    },
    {
      id: "penal-10",
      title: "Leis Extravagantes — Bloco 3: Maria da Penha, Henry Borel, ECA, Pessoa Idosa e PCD",
      priority: "alta",
      editalItems: [
        "Lei Maria da Penha (Lei nº 11.340/2006)",
        "Lei Henry Borel (Lei nº 14.344/2022)",
        "Crimes no ECA (Lei nº 8.069/1990)",
        "Crimes no Estatuto da Pessoa Idosa (Lei nº 10.741/2003)",
        "Crimes no Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015)"
      ],
      summary: `
        <h4>1. Lei Maria da Penha (Lei nº 11.340/2006) — TEMA CERTEIRO!</h4>
        <ul>
          <li><strong>5 Formas de Violência (art. 7º):</strong> Física, Psicológica, Sexual, Patrimonial e Moral.</li>
          <li><strong>Afastamento do Lar pelo Policial (art. 12-C — MUITO COBRADO!):</strong> Em risco atual/iminente à vida ou integridade da mulher, o agressor será imediatamente afastado do lar: I) pela autoridade judicial; II) pelo <strong>Delegado de Polícia</strong>, se o Município não for sede de comarca; III) pelo <strong>POLICIAL (inclusive PM!)</strong>, se o Município não for sede de comarca E não houver delegado disponível no momento — comunicando o juiz em <strong>24 horas</strong>!</li>
          <li><strong>Crime de Descumprimento de Medida Protetiva (art. 24-A):</strong> reclusão de 2 a 5 anos (atualizado pela Lei 14.994/24); <strong>apenas o JUIZ</strong> pode conceder fiança em caso de flagrante!</li>
          <li><strong>Súmulas STJ essenciais:</strong> <strong>536</strong> (não cabe suspensão condicional do processo nem transação penal!), <strong>542</strong> (lesão corporal contra mulher em violência doméstica = ação penal pública INCONDICIONADA!), <strong>588</strong> (vedada substituição por pena restritiva de cesta básica ou multa isolada), <strong>589</strong> (inaplicável insignificância!), <strong>600</strong> (independe de coabitação!). <strong>STJ:</strong> aplica-se também a mulheres trans!</li>
        </ul>
        <h4>2. Lei Henry Borel (Lei nº 14.344/2022)</h4>
        <p>Cria mecanismos de prevenção e enfrentamento da violência doméstica e familiar contra <strong>criança e adolescente</strong> (espelha a Maria da Penha!): prevê afastamento do lar nos mesmos moldes do art. 12-C (juiz → delegado → policial, comunicando juiz em 24h), crime de descumprimento de medida protetiva (art. 25), <strong>vedação à Lei 9.099/95</strong> (art. 226, §1º ECA) e incluiu o <strong>homicídio contra menor de 14 anos</strong> como qualificadora hedionda (art. 121, §2º, IX CP).</p>
        <h4>3. Crimes no ECA (8.069/90), Pessoa Idosa (10.741/03) e PCD (13.146/15)</h4>
        <ul>
          <li><strong>ECA (arts. 225–244-B):</strong> TODOS os crimes do ECA são de <strong>ação penal pública incondicionada</strong> (art. 227). Destaques: submeter criança/adolescente a vexame ou constrangimento (art. 232), privar de liberdade sem flagrante/ordem judicial (art. 230), <strong>Corrupção de Menores (art. 244-B — Súmula 500 STJ: crime FORMAL, independe de prova da efetiva corrupção do menor!)</strong>, pornografia infantil (arts. 240–241-E).</li>
          <li><strong>Pessoa Idosa (60+ anos — arts. 95–108, Lei 10.741/03):</strong> TODOS os crimes são de <strong>ação penal pública incondicionada</strong> (art. 95). Destaques: discriminar idoso (art. 96), omissão de socorro (art. 97), abandono em hospitais (art. 98), apropriar-se de bens/proventos/cartão de idoso (art. 102/104). <strong>Art. 94 (STF ADI 3.096):</strong> aplica-se o procedimento da Lei 9.099/95 apenas para celeridade, <strong>SEM os institutos despenalizadores</strong>!</li>
          <li><strong>Estatuto PCD (arts. 88–91, Lei 13.146/15):</strong> discriminação em razão de deficiência (art. 88 — reclusão 1 a 3 anos, aumentado se por meio de comunicação social/internet), apropriar-se de bens/pensão de PCD (art. 89), abandonar PCD em hospitais/entidades (art. 90), reter cartão magnético de PCD (art. 91).</li>
        </ul>
      `,
      keyPoints: [
        "Maria da Penha Art. 12-C e Lei Henry Borel: PM pode afastar agressor do lar se não for sede de comarca E não houver delegado disponível, comunicando o juiz em 24h!",
        "Súmula 500 STJ: Corrupção de menores (art. 244-B ECA) é crime FORMAL (basta praticar crime em companhia de menor de 18 anos).",
        "Descumprimento de Medida Protetiva (art. 24-A LMP): na prisão em flagrante, SOMENTE A AUTORIDADE JUDICIAL pode conceder fiança!",
        "TODOS os crimes do ECA e do Estatuto da Pessoa Idosa são de ação penal pública INCONDICIONADA."
      ],
      cesgranrioTraps: [
        "NÃO se aplica a Lei 9.099/95 (transação penal, suspensão condicional do processo, composição civil) aos crimes da Lei Maria da Penha (art. 41) nem aos crimes com violência doméstica contra criança/adolescente (Lei Henry Borel)!",
        "Súmula 600 STJ: Para configurar violência doméstica na Lei Maria da Penha, NÃO se exige coabitação entre autor e vítima."
      ],
      jurisprudencia: [
        "Súmula 542 (STJ): A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada.",
        "Súmula 500 (STJ): A configuração do crime do art. 244-B do ECA independe da prova da efetiva corrupção do menor, por se tratar de delito formal."
      ],
      leiSeca: [
        {
          ref: "Lei 11.340/2006 (Maria da Penha), Art. 24-A, § 2º",
          text: "Na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança.",
          blanks: ["prisão em flagrante", "autoridade judicial", "fiança"]
        }
      ],
      links: [
        { label: "Lei 11.340/2006 — Maria da Penha (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm" },
        { label: "Lei 14.344/2022 — Lei Henry Borel (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14344.htm" }
      ]
    },
    {
      id: "penal-11",
      title: "Leis Extravagantes — Bloco 4: CTB, Ambiental, Lavagem, CDC, Pacto de São José e Jurisprudência",
      priority: "media",
      editalItems: [
        "Crimes de trânsito (Lei nº 9.503/1997)",
        "Crimes contra o meio ambiente (Lei nº 9.605/1998)",
        "Lavagem de dinheiro (Lei nº 9.613/1998)",
        "Crimes contra as relações de consumo (Lei nº 8.078/1990)",
        "Convenção Interamericana de DH (Decreto nº 678/1992)",
        "Disposições constitucionais e entendimentos dos Tribunais Superiores"
      ],
      summary: `
        <h4>1. Crimes de Trânsito (CTB — Lei nº 9.503/1997, Arts. 291–312-B)</h4>
        <ul>
          <li><strong>Art. 302 (Homicídio Culposo na direção) e Art. 303 (Lesão Culposa):</strong> se sob influência de álcool/substância psicoativa = forma qualificada (5 a 8 anos no homicídio; 2 a 5 anos na lesão grave/gravíssima — <strong>não cabe fiança pelo delegado</strong> no art. 302, §3º!). <strong>Art. 312-B:</strong> vedada substituição por restritiva de direitos em homicídio/lesão culposa por embriaguez!</li>
          <li><strong>Art. 306 (Embriaguez ao Volante):</strong> crime de <strong>perigo abstrato</strong> — concentração igual ou superior a <strong>6 dg/L de sangue</strong> ou <strong>0,3 mg/L de ar alveolar</strong>, ou sinais de alteração da capacidade psicomotora (provável por vídeo, testemunha, exame clínico!).</li>
          <li><strong>Art. 305 (Fuga do local do acidente):</strong> STF (Tema 907) declarou <strong>CONSTITUCIONAL</strong> (não viola o direito de não autoincriminação!).</li>
        </ul>
        <h4>2. Crimes Ambientais (Lei nº 9.605/1998)</h4>
        <p><strong>Responsabilidade Penal da Pessoa Jurídica (art. 3º):</strong> STF (RE 548.181) derrubou a teoria da dupla imputação — é possível condenar a <strong>PJ isoladamente</strong> sem condenar pessoa física! <strong>Ação penal:</strong> pública incondicionada (art. 26). <strong>Composição prévia do dano ambiental</strong> é condição para transação penal e extinção da punibilidade na suspensão condicional do processo (arts. 27–28).</p>
        <h4>3. Lavagem de Dinheiro (Lei nº 9.613/1998 — Atualizada pela Lei 12.683/2012)</h4>
        <p><strong>3ª Geração:</strong> <strong>QUALQUER infração penal</strong> (crime ou contravenção!) pode ser antecedente (acabou o rol taxativo!). <strong>Fases (COI):</strong> <strong>C</strong>olocação (placement), <strong>O</strong>cultação/Dissimulação (layering) e <strong>I</strong>ntegração (integration). Autonomia do processo (art. 2º, II): independe do processo/julgamento da infração antecedente, bastando indícios suficientes de sua existência!</p>
        <h4>4. Crimes contra o Consumidor (CDC — Lei 8.078/90, Arts. 61–74) & Pacto de São José (Dec. 678/92)</h4>
        <p><strong>CDC:</strong> omissão de dizeres de nocividade/periculosidade (art. 63), afirmação falsa/enganosa (art. 66), publicidade enganosa/abusiva (art. 67), cobrança vexatória de dívida (art. 71). <strong>Pacto de São José da Costa Rica (CADH):</strong> status <strong>supralegal</strong> (STF); proibição de prisão civil por dívida salvo obrigação alimentar (<strong>SV 25: ilícita a prisão do depositário infiel!</strong>); direito à audiência de custódia sem demora (art. 7.5); presunção de inocência e duplo grau de jurisdição (art. 8.2).</p>
      `,
      keyPoints: [
        "CTB Art. 305 (Fuga do local do acidente): CONSTITUCIONAL segundo o STF (Tema 907)!",
        "Crimes Ambientais (STF RE 548.181): Pessoa Jurídica pode ser condenada penalmente mesmo SEM denúncia/condenação de pessoa física (fim da dupla imputação).",
        "Lavagem de Dinheiro (Lei 9.613/98): 3ª Geração — QUALQUER crime ou contravenção penal pode ser infração antecedente!",
        "Súmula Vinculante 25 (STF — Pacto de São José): É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito."
      ],
      cesgranrioTraps: [
        "Na Embriaguez ao Volante (art. 306 CTB), o bafômetro NÃO é o único meio de prova — vale exame clínico, perícia, vídeo ou prova testemunhal de sinais de alteração psicomotora!",
        "Na Lavagem de Dinheiro, o mero uso/fruição do dinheiro sujo (exaurimento) sem atos de ocultação/dissimulação NÃO configura lavagem (STF)."
      ],
      jurisprudencia: [
        "STF (Tema 907): A regra que prevê o crime do art. 305 do CTB (afastar-se do local do acidente para fugir à responsabilidade) é constitucional.",
        "Súmula Vinculante 25 (STF): É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito."
      ],
      leiSeca: [
        {
          ref: "Lei 9.613/1998 (Lavagem), Art. 1º",
          text: "Ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes, direta ou indiretamente, de infração penal.",
          blanks: ["Ocultar ou dissimular", "infração penal"]
        }
      ],
      links: [
        { label: "Lei 9.503/1997 — CTB (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm" },
        { label: "Lei 9.613/1998 — Lavagem de Dinheiro (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9613.htm" },
        { label: "Decreto 678/1992 — Pacto de São José (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm" }
      ]
    }
  ]
});
