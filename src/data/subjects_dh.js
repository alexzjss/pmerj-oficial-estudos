window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "dh",
  name: "Direitos Humanos",
  shortName: "Dir. Humanos",
  icon: "🌍",
  color: "#0891b2",
  examWeight: "10 questões objetivas (somente Prova Objetiva)",
  discursiva: false,
  modules: [
    {
      id: "dh-1",
      title: "Legislação e Convenções Internacionais sobre Direitos Humanos",
      priority: "alta",
      editalItems: [
        "Legislação de proteção de direitos humanos",
        "Convenções internacionais sobre direitos humanos"
      ],
      summary: `
        <h4>1. Sistemas de Proteção e Principais Convenções</h4>
        <ul>
          <li><strong>Sistema Global (ONU):</strong> <strong>Declaração Universal dos Direitos Humanos — DUDH (1948)</strong> (resolução da Assembleia Geral, sem força formal de tratado, mas norma de costume internacional/<em>jus cogens</em>); <strong>Pactos de 1966</strong> (PIDCP — Direitos Civis e Políticos; PIDESC — Econômicos, Sociais e Culturais); <strong>Convenção contra a Tortura (1984)</strong>; <strong>CEDAW (1979 — Mulheres)</strong>; <strong>Convenção sobre Direitos da Criança (1989)</strong>; <strong>Convenção sobre Direitos das Pessoas com Deficiência (2006 — status de Emenda Constitucional!)</strong>.</li>
          <li><strong>Sistema Interamericano (OEA):</strong> <strong>Convenção Americana sobre Direitos Humanos — Pacto de São José da Costa Rica (1969 / Decreto 678/1992)</strong>; <strong>Convenção de Belém do Pará (1994)</strong> (prevenção e erradicação da violência contra a mulher); <strong>Convenção Interamericana contra o Racismo (Decreto 10.932/2022 — status de Emenda Constitucional!)</strong>.</li>
          <li><strong>Órgãos do Sistema Interamericano:</strong> <strong>Comissão Interamericana (CIDH)</strong> (sede Washington — recebe petições individuais, emite recomendações e submete casos à Corte) e <strong>Corte Interamericana (Corte IDH)</strong> (sede San José, Costa Rica — órgão jurisdicional cujas sentenças são vinculantes e definitivas; Brasil reconheceu competência contenciosa em 10/12/1998!).</li>
        </ul>
        <h4>2. Hierarquia dos Tratados no Brasil (STF RE 466.343) e Controle de Convencionalidade</h4>
        <ul>
          <li><strong>Rito Art. 5º, §3º CF (2 turnos, 3/5 cada Casa):</strong> equivalente a <strong>Emenda Constitucional</strong> (4 atos internacionais — 3 convenções + 1 protocolo facultativo: Convenção PCD e seu Protocolo Facultativo [Dec. 6.949/09], Tratado de Marraquexe [Dec. 9.522/18] e Convenção Interamericana contra o Racismo [Dec. 10.932/22]).</li>
          <li><strong>Demais Tratados de DH (ex.: Pacto de São José):</strong> status <strong>SUPRALEGAL</strong> (acima das leis ordinárias, abaixo da CF/88).</li>
          <li><strong>Tratados Comuns (não-DH):</strong> status de <strong>Lei Ordinária</strong>.</li>
          <li><strong>Controle de Convencionalidade:</strong> compatibilização das leis internas com tratados internacionais de DH (difuso — todo juiz brasileiro pode fazer; concentrado — Corte IDH).</li>
        </ul>
      `,
      keyPoints: [
        "Decore os atos internacionais com status de Emenda Constitucional no Brasil (art. 5º, §3º CF): Convenção PCD e seu Protocolo Facultativo (Dec. 6.949/09), Tratado de Marraquexe (Dec. 9.522/18) e Convenção Interamericana contra o Racismo (Dec. 10.932/22).",
        "Pacto de São José da Costa Rica (Decreto 678/92) tem status SUPRALEGAL (STF RE 466.343).",
        "Indivíduos NÃO podem acionar diretamente a Corte IDH — devem peticionar primeiro à Comissão Interamericana (CIDH), após esgotamento dos recursos internos (salvo demora injustificada).",
        "Características dos DH: Universalidade, Indivisibilidade, Interdependência, Inalienabilidade, Imprescritibilidade, Historicidade e Vedação ao Retrocesso."
      ],
      cesgranrioTraps: [
        "A Declaração Universal de 1948 (DUDH) NÃO é formalmente um tratado (é resolução da ONU), mas consagra direitos vinculantes como costume internacional!",
        "O Brasil só reconheceu a jurisdição contenciosa da Corte IDH em 10 de dezembro de 1998 (por isso, no Caso Nova Brasília, a Corte julgou as falhas de investigação posteriores a 1998, não os homicídios de 1994/1995 em si!)."
      ],
      jurisprudencia: [
        "STF (RE 466.343): Os tratados internacionais de direitos humanos não aprovados pelo rito do art. 5º, §3º da CF possuem hierarquia supralegal."
      ],
      leiSeca: [
        {
          ref: "Decreto 678/1992 (Pacto de São José), Art. 7º, item 5",
          text: "Toda pessoa detida ou retida deve ser conduzida, sem demora, à presença de um juiz ou outra autoridade autorizada pela lei a exercer funções judiciais.",
          blanks: ["detida ou retida", "sem demora", "juiz"]
        }
      ],
      links: [
        { label: "Decreto 678/1992 — Pacto de São José (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm" }
      ]
    },
    {
      id: "dh-2",
      title: "Desigualdade, População em Situação de Rua, Interseccionalidade e Direitos LGBTQIA+",
      priority: "alta",
      editalItems: [
        "Direitos humanos e desigualdade: dimensões sociais, espaciais e políticas da concentração de renda",
        "População em situação de rua",
        "Interseccionalidade e direitos humanos: raça, gênero, idade, pessoas com deficiência",
        "Direitos da população LGBTQIA+"
      ],
      summary: `
        <h4>1. Desigualdade e Interseccionalidade</h4>
        <ul>
          <li><strong>Dimensões da Desigualdade:</strong> <strong>Social</strong> (acesso desigual a renda, saúde, educação, saneamento), <strong>Espacial/Territorial</strong> (segregação socioespacial, periferias/favelas com presença estatal precária) e <strong>Política</strong> (sub-representação de grupos vulneráveis nos espaços de poder).</li>
          <li><strong>Interseccionalidade (Kimberlé Crenshaw):</strong> ferramenta analítica que demonstra como marcadores sociais (<strong>raça, gênero, classe, idade, deficiência, orientação sexual</strong>) se sobrepõem e se potencializam mutuamente, produzindo vulnerabilidades específicas (ex.: mulher negra com deficiência).</li>
        </ul>
        <h4>2. População em Situação de Rua (Decreto 7.053/2009 + STF ADPF 976!)</h4>
        <p><strong>Política Nacional para a População em Situação de Rua (Decreto 7.053/2009):</strong> grupo populacional heterogêneo que possui em comum pobreza extrema, vínculos familiares interrompidos/fragilizados e inexistência de moradia convencional regular. <strong>STF (ADPF 976 — 2023/2024):</strong> <strong>PROIBIU</strong> a remoção e transporte compulsório de pessoas em situação de rua, o <strong>confisco de pertences e bens pessoais</strong> em ações de zeladoria urbana e a <strong>arquitetura hostil</strong> (Lei Padre Júlio Lancellotti — Lei 14.489/2022)!</p>
        <h4>3. Direitos da População LGBTQIA+ (Jurisprudência STF — CAI MUITO!)</h4>
        <ul>
          <li><strong>União Estável e Casamento Homoafetivo:</strong> STF ADPF 132 / ADI 4277 (2011) + Resolução CNJ 175/2013 (cartórios não podem recusar!).</li>
          <li><strong>Criminalização da Homotransfobia:</strong> STF <strong>ADO 26 e MI 4733 (2019)</strong> — enquadrada na Lei de Racismo (Lei 7.716/89) + <strong>STF 2023 (MI 4733 ED):</strong> ofensas individuais homotransfóbicas configuram <strong>injúria racial</strong> (art. 2º-A, Lei 7.716/89 — imprescritível!).</li>
          <li><strong>Alteração de Nome e Gênero:</strong> STF ADI 4275 (2018) — pessoas trans podem alterar prenome e gênero diretamente em <strong>cartório</strong>, independentemente de cirurgia de transgenitalização ou laudo médico!</li>
          <li><strong>Doação de Sangue:</strong> STF ADI 5543 (2020) — inconstitucional restringir doação de sangue por homens gays/bissexuais.</li>
          <li><strong>Atuação Policial e Prisões (ADPF 527 STF):</strong> transexuais e travestis presas têm direito de optar por cumprimento de pena em estabelecimento feminino ou ala específica!</li>
        </ul>
      `,
      keyPoints: [
        "Interseccionalidade (Kimberlé Crenshaw): sobreposição de opressões (raça + gênero + classe + idade + deficiência) que agravam violações de DH.",
        "STF ADPF 976 (População em Situação de Rua): PROÍBE remoção forçada, recolhimento de pertences pessoais e arquitetura hostil (Lei 14.489/2022)!",
        "STF ADO 26 / MI 4733: Homofobia e transfobia equiparam-se ao crime de racismo (e ofensas individuais à injúria racial — Lei 7.716/89)!",
        "STF ADI 4275: Pessoa trans pode retificar nome e sexo diretamente no cartório, SEM cirurgia e SEM autorização judicial."
      ],
      cesgranrioTraps: [
        "Na atuação policial com população em situação de rua, é ILEGAL recolher pertences pessoais (documentos, cobertores, barracas) ou remover compulsoriamente pessoas (ADPF 976 STF)!",
        "Lei Maria da Penha aplica-se a mulheres TRANS em situação de violência doméstica (STJ REsp 1.977.124)!"
      ],
      jurisprudencia: [
        "STF (ADPF 976): Proibição de recolhimento forçado de bens e remoção compulsória de pessoas em situação de rua, determinando política nacional efetiva.",
        "STF (ADO 26): Enquadramento da homofobia e da transfobia nos tipos penais da Lei 7.716/89."
      ],
      leiSeca: [
        {
          ref: "Decreto 7.053/2009, Art. 1º, Parágrafo único (População em Situação de Rua)",
          text: "Considera-se população em situação de rua o grupo populacional heterogêneo que possui em comum a pobreza extrema, os vínculos familiares interrompidos ou fragilizados e a inexistência de moradia convencional regular.",
          blanks: ["pobreza extrema", "vínculos familiares interrompidos", "moradia convencional regular"]
        }
      ],
      links: [
        { label: "Decreto 7.053/2009 — População em Situação de Rua (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d7053.htm" }
      ]
    },
    {
      id: "dh-3",
      title: "Desigualdade Racial, Racismo Estrutural, Movimento Negro, Políticas Afirmativas e Dados",
      priority: "alta",
      editalItems: [
        "Desigualdade racial; racismo estrutural e histórico; escravidão, pobreza e violência",
        "História do movimento negro e do antirracismo no Brasil",
        "Políticas de promoção da igualdade racial e políticas afirmativas",
        "Dados da desigualdade racial: renda, saúde, educação e violência"
      ],
      summary: `
        <h4>1. Racismo Estrutural, Institucional e Individual (Sílvio Almeida)</h4>
        <ul>
          <li><strong>Individualista:</strong> visto como patologia ética/psicológica de indivíduos isolados (insuficiente para explicar a realidade brasileira).</li>
          <li><strong>Institucional:</strong> instituições públicas e privadas reproduzem privilégios e discriminações em seu funcionamento rotineiro (inclusive na seletividade penal / abordagem policial baseada em perfilamento racial!).</li>
          <li><strong>Estrutural:</strong> o racismo é decorrência da própria estrutura histórica, econômica, política e jurídica da sociedade — resultado de mais de 350 anos de escravidão e da <strong>abolição sem políticas de inclusão</strong> (Lei Áurea 1888 + Lei de Terras 1850), desconstruindo o <strong>"mito da democracia racial"</strong>.</li>
        </ul>
        <h4>2. História do Movimento Negro e Marcos Legais Antirracistas</h4>
        <p>Quilombos (Palmares — Zumbi e Dandara), Revolta dos Malês, Frente Negra Brasileira (1931), Teatro Experimental do Negro (Abdias do Nascimento, 1944), <strong>MNU — Movimento Negro Unificado (1978)</strong>, Marcha Zumbi dos Palmares (1995), Conferência de Durban (2001). <strong>Marcos Legais:</strong> Lei Afonso Arinos (1951 — contravenção), <strong>CF/88 art. 5º, XLII</strong> (racismo = crime inafiançável e imprescritível), Lei Caó (7.716/89), <strong>Lei 10.639/2003</strong> (ensino obrigatório de história e cultura afro-brasileira), <strong>Estatuto da Igualdade Racial (Lei 12.288/2010)</strong>, <strong>Lei de Cotas Universitárias (Lei 12.711/2012, atualizada Lei 14.723/2023)</strong>, <strong>Lei de Cotas em Concursos Públicos (Lei 12.990/14 e nova Lei 15.142/2025 — 30% para pretos, pardos, indígenas e quilombolas!)</strong>, <strong>Convenção Interamericana contra o Racismo (Decreto 10.932/2022 — status de EC!)</strong> e Lei 14.532/2023 (Injúria Racial no art. 2º-A da Lei 7.716/89).</p>
        <h4>3. Políticas Afirmativas e Dados da Desigualdade Racial (IBGE / Atlas da Violência / FBSP)</h4>
        <ul>
          <li><strong>Ações Afirmativas:</strong> medidas temporárias e focais para concretizar a <strong>igualdade material</strong> (art. 5º, caput + art. 3º, III/IV CF). Julgadas <strong>CONSTITUCIONAIS pelo STF</strong> (ADPF 186 — cotas universitárias; ADC 41 — cotas em concursos + validade das bancas de heteroidentificação!).</li>
          <li><strong>Dados Estruturais (IBGE / FBSP / Atlas da Violência):</strong> população negra (pretos + pardos) representa ~55,5% da população brasileira (Censo 2022), mas concentra maior taxa de pobreza, menor rendimento médio (~60% do rendimento de brancos), piores indicadores de saúde materna/saneamento e <strong>~76% a 78% das vítimas de homicídios dolosos e >80% das vítimas de letalidade policial</strong> no Brasil.</li>
        </ul>
      `,
      keyPoints: [
        "STF (ADPF 186 e ADC 41): Cotas raciais em universidades e concursos públicos (e comissões de heteroidentificação) são CONSTITUCIONAIS — concretizam a igualdade material!",
        "Convenção Interamericana contra o Racismo (Decreto 10.932/2022) tem status de EMENDA CONSTITUCIONAL (art. 5º, §3º CF)!",
        "STJ (HC 808.055 / RHC 158.580): É ILEGAL o perfilamento racial (abordagem policial fundada apenas na cor da pele do abordado — viola art. 244 CPP e Convenção contra o Racismo!).",
        "Estatuto da Igualdade Racial (Lei 12.288/2010): instituiu o SINAPIR e políticas de saúde, educação, cultura, quilombolas e trabalho."
      ],
      cesgranrioTraps: [
        "Ações afirmativas NÃO violam o princípio da isonomia — ao contrário, realizam a IGUALDADE MATERIAL (tratar desigualmente os desiguais na medida de sua desigualdade)!",
        "Racismo estrutural NÃO significa que não haja responsabilização individual; significa que o racismo ultrapassa o preconceito individual e está enraizado nas estruturas sociais, econômicas e institucionais."
      ],
      jurisprudencia: [
        "STF (ADPF 186 e ADC 41): Constitucionalidade das políticas de cotas raciais e do critério subsidiário de heteroidentificação.",
        "STJ: A busca pessoal motivada por filtragem/perfilamento racial é nula e gera ilicitude das provas obtidas."
      ],
      leiSeca: [
        {
          ref: "Lei 12.288/2010 (Estatuto da Igualdade Racial), Art. 1º, Parágrafo único, VI",
          text: "Ações afirmativas são os programas e medidas especiais adotados pelo Estado e pela iniciativa privada para a correção das desigualdades raciais e para a promoção da igualdade de oportunidades.",
          blanks: ["correção das desigualdades raciais", "igualdade de oportunidades"]
        }
      ],
      links: [
        { label: "Lei 12.288/2010 — Estatuto da Igualdade Racial (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12288.htm" }
      ]
    },
    {
      id: "dh-4",
      title: "Letalidade Policial, ADPF 635 (STF — Mérito 2025) e Caso Favela Nova Brasília (Corte IDH)",
      priority: "alta",
      editalItems: [
        "Letalidade policial",
        "ADPF 635",
        "Sentença da Corte Interamericana de Direitos Humanos no Caso Nova Brasília"
      ],
      summary: `
        <h4>1. ADPF 635 ("ADPF das Favelas") — Julgamento de Mérito pelo STF (Abril/2025) — Altíssima Incidência no CFO PMERJ</h4>
        <p>Proposta pelo PSB em 2019 (Rel. Min. Edson Fachin; voto <em>per curiam</em> unânime em 03/04/2025). O Plenário do STF julgou <strong>PARCIALMENTE PROCEDENTE</strong> a ADPF 635 para:</p>
        <ul>
          <li><strong>Natureza estrutural do litígio:</strong> reconheceu a omissão parcial do Estado e a violação de direitos fundamentais (e também a grave violação de DH por organizações criminosas que dominam territórios), mas <strong>NÃO reconheceu o Estado de Coisas Inconstitucional (ECI)</strong> diante dos avanços normativos do RJ!</li>
          <li><strong>Homologação parcial do Plano de Redução da Letalidade Policial do RJ</strong>, com determinações adicionais obrigatórias:</li>
          <li><strong>Câmeras Corporais (BWC) e em Viaturas:</strong> obrigatoriedade de uso de câmeras corporais e gravação nas viaturas/helicópteros em operações, com preservação das gravações.</li>
          <li><strong>Transparência e Novos Indicadores:</strong> divulgação de dados desagregados sobre mortes de civis (corporação, batalhão/unidade, em serviço, em operação) e de policiais, incluindo indicadores de uso excessivo da força e confrontos com autoria indeterminada.</li>
          <li><strong>Operações em Escolas/Hospitais e Uso de Helicópteros:</strong> proteção reforçada ao entorno de escolas, creches e unidades de saúde (exigência de proporcionalidade estrita e ambulâncias disponíveis); vedação do uso de helicópteros como plataforma de tiros indiscriminados; <strong>excepcionalidade de buscas domiciliares</strong> (só de dia com mandado ou fundadas razões em flagrante).</li>
          <li><strong>Investigação Independente e Polícia Federal:</strong> atuação do <strong>MP/RJ</strong> no controle externo e instauração de inquérito pela <strong>Polícia Federal</strong> para investigar organizações criminosas com repercussão interestadual/internacional e lavagem de dinheiro no RJ; determinação de plano para <strong>recuperação territorial</strong> de áreas dominadas pelo crime organizado!</li>
        </ul>
        <h4>2. Caso Favela Nova Brasília vs. Brasil — Corte IDH (Sentença de 16/02/2017) — Altíssima Incidência</h4>
        <ul>
          <li><strong>Fatos:</strong> Duas incursões da Polícia Civil do RJ na Favela Nova Brasília (Complexo do Alemão) em <strong>18/10/1994</strong> (13 homens mortos, sendo 4 crianças, + 3 mulheres vítimas de violência sexual/estupro) e <strong>08/05/1995</strong> (13 homens mortos) = <strong>26 mortos e 3 mulheres violentadas</strong>.</li>
          <li><strong>Condenação do Brasil:</strong> Como o Brasil só reconheceu a competência da Corte em 10/12/1998, a Corte condenou o Estado brasileiro pelas falhas posteriores na investigação — violação aos <strong>arts. 8.1 (garantias judiciais — independência, imparcialidade, devida diligência e prazo razoável), 25 (proteção judicial) e 5.1 (integridade pessoal dos familiares)</strong> da Convenção Americana (CADH).</li>
          <li><strong>Determinações Históricas da Corte IDH ao Brasil:</strong> (i) <strong>Abolir a expressão "autos de resistência" / "resistência seguida de morte"</strong> nos registros policiais, substituindo por "lesão corporal ou homicídio decorrente de intervenção policial"; (ii) garantir que investigações de mortes por policiais sejam conduzidas por <strong>órgão INDEPENDENTE</strong> e distinto da corporação envolvida (com participação das vítimas/familiares); (iii) publicar anualmente dados oficiais de letalidade policial; (iv) elaborar no Estado do RJ um <strong>Plano de Redução da Letalidade Policial</strong> (que foi justamente o embrião da ADPF 635!) e oferecer tratamento psicológico e indenização às vítimas/familiares.</li>
        </ul>
      `,
      keyPoints: [
        "ADPF 635 (Mérito STF — Abril/2025): Julgada PARCIALMENTE PROCEDENTE; reconheceu litígio estrutural, mas NÃO declarou Estado de Coisas Inconstitucional (ECI)!",
        "ADPF 635 determinou: câmeras corporais, dados desagregados por batalhão, preservação de local de crime, plano de recuperação territorial e investigação pela PF de ORCRIMs com alcance interestadual!",
        "Caso Favela Nova Brasília (Corte IDH, 2017): condenou o Brasil por violação aos arts. 5.1, 8.1 e 25 da CADH (26 mortos + 3 mulheres estupradas nas incursões de 1994 e 1995).",
        "Nova Brasília determinou o FIM da expressão 'auto de resistência', investigação por órgão INDEPENDENTE da força envolvida e publicação anual de estatísticas de letalidade policial!"
      ],
      cesgranrioTraps: [
        "PEGADINHA FATAL (Mérito 2025 da ADPF 635!): O STF reconheceu a natureza estrutural do litígio, MAS expressamente decidiu NÃO reconhecer o Estado de Coisas Inconstitucional!",
        "No Caso Nova Brasília, a Corte IDH NÃO pôde julgar diretamente os homicídios de 1994 e 1995 por falta de competência temporal (Brasil aderiu em dez/1998) — condenou pelas falhas, impunidade e demora nas investigações após 1998!"
      ],
      jurisprudencia: [
        "STF (ADPF 635 — Mérito, 03/04/2025, Voto Per Curiam): Homologação parcial do plano de redução da letalidade policial do ERJ com medidas complementares de transparência, câmeras, perícia e retomada territorial.",
        "Corte IDH (Caso Favela Nova Brasília vs. Brasil, 16/02/2017): Responsabilidade internacional do Brasil por falhas na investigação de execuções sumárias e violência sexual por agentes policiais."
      ],
      leiSeca: [
        {
          ref: "STF — ADPF 635 (Voto Per Curiam, Dispositivo, 2025)",
          text: "Reconhecer a natureza estrutural do litígio, a parcial omissão do Estado e a violação de direitos humanos por parte das organizações criminosas que se apossam de territórios, sem, porém, a necessidade de se reconhecer o estado de coisas inconstitucional.",
          blanks: ["natureza estrutural", "organizações criminosas", "estado de coisas inconstitucional"]
        }
      ],
      links: [
        { label: "ADPF 635 — Notícia Oficial STF (Mérito 2025)", url: "https://noticias.stf.jus.br/postsnoticias/adpf-das-favelas-stf-homologa-parcialmente-plano-do-estado-do-rio-de-janeiro-para-reduzir-letalidade-policial/" },
        { label: "ADPF 635 — Voto Per Curiam (PDF STF)", url: "https://noticias.stf.jus.br/wp-content/uploads/2025/04/ADPF-635-Favelas-Voto-per-curiam.pdf" },
        { label: "Caso Nova Brasília — Resumo Oficial Corte IDH (PDF)", url: "https://www.corteidh.or.cr/docs/casos/articulos/resumen_333_por.pdf" },
        { label: "Sumário Executivo CNJ — Nova Brasília (PDF)", url: "https://www.cnj.jus.br/wp-content/uploads/2022/02/sumario-executivo-favela-nova-brasilia-v8-2022-02-21.pdf" }
      ]
    },
    {
      id: "dh-5",
      title: "Violência contra a Mulher e Direitos dos Povos Indígenas e Quilombolas",
      priority: "alta",
      editalItems: [
        "Violência contra a mulher: física, sexual, psicológica, patrimonial e moral",
        "Direitos dos indígenas e quilombolas; legislação indígena; diversidade cultural",
        "Terras indígenas, tensões fundiárias, regime jurídico e processo de demarcação"
      ],
      summary: `
        <h4>1. Violência contra a Mulher (Art. 7º, Lei 11.340/2006 + Convenção de Belém do Pará)</h4>
        <ul>
          <li><strong>Física:</strong> ofende integridade ou saúde corporal.</li>
          <li><strong>Psicológica:</strong> dano emocional, diminuição da autoestima, vigilância constante, perseguição, isolamento, humilhação, manipulação (crime autônomo no art. 147-B CP!).</li>
          <li><strong>Sexual:</strong> constranger a presenciar, manter ou participar de relação sexual não desejada, impedir uso de método contraceptivo, forçar matrimônio/gravidez/aborto.</li>
          <li><strong>Patrimonial:</strong> retenção, subtração, destruição parcial/total de objetos, instrumentos de trabalho, documentos pessoais, bens e recursos econômicos.</li>
          <li><strong>Moral:</strong> qualquer conduta que configure <strong>calúnia, difamação ou injúria</strong>!</li>
        </ul>
        <h4>2. Direitos dos Povos Indígenas (Arts. 231–232 CF/88 + Convenção 169 OIT + Estatuto do Índio Lei 6.001/73)</h4>
        <ul>
          <li><strong>Superação do Paradigma Assimilacionista:</strong> A CF/88 rompeu com a ideia de "integrar" o indígena à comunhão nacional e reconheceu sua <strong>organização social, costumes, línguas, crenças e tradições</strong> e os <strong>direitos originários</strong> sobre as terras que tradicionalmente ocupam!</li>
          <li><strong>Regime Jurídico das Terras Indígenas (art. 20, XI e art. 231 CF):</strong> são <strong>bens da UNIÃO</strong>, destinadas à <strong>posse permanente</strong> dos indígenas, cabendo-lhes o <strong>usufruto exclusivo</strong> das riquezas do solo, rios e lagos. São <strong>inalienáveis, indisponíveis e os direitos sobre elas são imprescritíveis</strong>!</li>
          <li><strong>Demarcação (Decreto 1.775/1996):</strong> ato <strong>DECLARATÓRIO</strong> (não constitutivo, pois o direito é originário!) conduzido pela União (FUNAI → Ministro da Justiça → homologação por Decreto do Presidente da República → registro). <strong>STF (Tema 1031 — 2023):</strong> declarou <strong>INCONSTITUCIONAL a tese do Marco Temporal</strong> (posse em 05/10/1988 não define sozinha o direito originário!).</li>
          <li><strong>Legitimidade Processual (art. 232 CF):</strong> Os índios, suas comunidades e organizações são partes legítimas para ingressar em juízo (intervém o MP em todos os atos).</li>
        </ul>
        <h4>3. Direitos dos Quilombolas (Art. 68 ADCT + Decreto 4.887/2003)</h4>
        <p>Aos remanescentes das comunidades dos quilombos que estejam ocupando suas terras é reconhecida a <strong>PROPRIEDADE DEFINITIVA</strong> (diferente das terras indígenas, que pertencem à União com usufruto dos indígenas!), devendo o Estado emitir-lhes os títulos respectivos (INCRA). <strong>STF (ADI 3.239):</strong> julgou <strong>CONSTITUCIONAL o Decreto 4.887/2003</strong> e o critério de <strong>autoatribuição</strong> (Convenção 169 da OIT)!</p>
      `,
      keyPoints: [
        "DIFERENÇA DE OURO: Terras Indígenas = propriedade da UNIÃO + posse permanente e usufruto exclusivo dos indígenas (art. 231 CF). Terras Quilombolas = PROPRIEDADE DEFINITIVA da comunidade quilombola (art. 68 ADCT)!",
        "STF (Tema 1031): Rejeitou a tese do Marco Temporal para demarcação de terras indígenas (o direito é originário e o ato demarcatório é meramente declaratório!).",
        "STF (ADI 3.239): Confirmou a constitucionalidade do critério de AUTOATRIBUIÇÃO para reconhecimento de comunidades quilombolas.",
        "Violência Moral contra a mulher (art. 7º, V LMP) = calúnia, difamação ou injúria."
      ],
      cesgranrioTraps: [
        "Não confundir regime de propriedade: índios têm POSSE PERMANENTE e USUFRUTO EXCLUSIVO (terra é da União); quilombolas recebem TÍTULO DE PROPRIEDADE DEFINITIVA!",
        "Remoção de grupos indígenas de suas terras (art. 231, §5º CF) é VEDADA, salvo ad referendum do Congresso Nacional em catástrofe/epidemia ou no interesse da soberania do País, garantido o retorno imediato!"
      ],
      jurisprudencia: [
        "STF (Tema 1031): A proteção constitucional aos direitos originários sobre as terras que tradicionalmente ocupam independe da existência de marco temporal em 5/10/1988.",
        "STF (ADI 3.239): Constitucionalidade do Decreto 4.887/2003 e do critério da autodefinição quilombola."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 231, § 4º e ADCT, Art. 68",
          text: "As terras de que trata este artigo são inalienáveis e indisponíveis, e os direitos sobre elas, imprescritíveis. Aos remanescentes das comunidades dos quilombos que estejam ocupando suas terras é reconhecida a propriedade definitiva, devendo o Estado emitir-lhes os títulos respectivos.",
          blanks: ["inalienáveis e indisponíveis", "imprescritíveis", "propriedade definitiva"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 231–232 e Art. 68 ADCT (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "dh-6",
      title: "Direitos da Pessoa Idosa (PNI e Estatuto) e da Pessoa com Deficiência (LBI e Convenção)",
      priority: "alta",
      editalItems: [
        "Direitos da pessoa idosa; inclusão social; Política Nacional do Idoso (Lei 8.842/94); Estatuto da Pessoa Idosa (Lei 10.741/03)",
        "Direitos da pessoa com deficiência; inclusão social; movimento PCD; LBI (Lei 13.146/15); Convenção PCD e Protocolo Facultativo"
      ],
      summary: `
        <h4>1. Pessoa Idosa (Lei 8.842/94 — PNI + Lei 10.741/2003 — Estatuto da Pessoa Idosa)</h4>
        <ul>
          <li><strong>Conceito (art. 1º):</strong> pessoa com idade igual ou superior a <strong>60 anos</strong> (<em>Atenção: prioridade especial entre os idosos para maiores de <strong>80 anos</strong> — art. 3º, §2º!</em>).</li>
          <li><strong>Direitos Chave do Estatuto:</strong>
            <ul>
              <li><strong>Transporte coletivo público urbano/semiurbano gratuito (art. 39):</strong> a partir de <strong>65 anos</strong> (entre 60 e 65 fica a critério da legislação local!).</li>
              <li><strong>Transporte interestadual (art. 40):</strong> 2 vagas gratuitas por veículo para idoso com renda <= 2 salários mínimos (e desconto mínimo de 50% para os excedentes).</li>
              <li><strong>BPC/LOAS (art. 34):</strong> 1 salário mínimo mensal a partir de <strong>65 anos</strong> sem meios de prover subsistência.</li>
              <li><strong>Alimentos (art. 12):</strong> obrigação alimentar é <strong>SOLIDÁRIA</strong> (o idoso pode optar entre os prestadores!).</li>
              <li><strong>Estacionamento (art. 41):</strong> reserva de <strong>5%</strong> das vagas nos estacionamentos públicos e privados.</li>
              <li><strong>Habitação (art. 38):</strong> reserva de pelo menos <strong>3%</strong> das unidades em programas habitacionais públicos.</li>
            </ul>
          </li>
        </ul>
        <h4>2. Pessoa com Deficiência (LBI — Lei 13.146/2015 + Decreto 6.949/2009)</h4>
        <ul>
          <li><strong>Evolução Histórica do Movimento PCD:</strong> Modelo de Prescindência (exclusão) → Modelo Médico/Assistencialista (foco na "cura"/incapacidade) → <strong>Modelo Social de Direitos Humanos</strong> (Convenção ONU 2006 + LBI 2015: lema <em>"Nada sobre nós sem nós"</em>; deficiência = impedimento de longo prazo + <strong>barreiras</strong>!).</li>
          <li><strong>Avaliação Biopsicossocial (art. 2º, §1º LBI):</strong> realizada por equipe multiprofissional e interdisciplinar (não é só laudo médico!).</li>
          <li><strong>Capacidade Civil (art. 6º e 84 LBI):</strong> A deficiência <strong>NÃO afeta a plena capacidade civil</strong> da pessoa (inclusive para casar, exercer direitos sexuais/reprodutivos, guarda e adoção!). A <strong>Curatela</strong> é medida <strong>extraordinária</strong>, restrita a atos patrimoniais e negociais (e existe a <strong>Tomada de Decisão Apoiada</strong> — art. 1.783-A CC!).</li>
          <li><strong>6 Tipos de Barreiras (art. 3º, IV):</strong> urbanísticas, arquitetônicas, nos transportes, nas comunicações/informação, <strong>atitudinais</strong> (preconceitos/estigmas) e tecnológicas.</li>
          <li><strong>Vagas de Estacionamento (art. 47 LBI):</strong> <strong>2%</strong> das vagas (garantida no mínimo 1 vaga). <strong>Habitação (art. 32):</strong> reserva mínima de <strong>3%</strong>.</li>
        </ul>
      `,
      keyPoints: [
        "Idoso = 60+ anos | Prioridade especial = 80+ anos | Transporte urbano gratuito e BPC = 65+ anos!",
        "Reservas de vagas em estacionamento: Idoso = 5% (art. 41 Estatuto) | PCD = 2% (art. 47 LBI)!",
        "LBI (Lei 13.146/15): A deficiência NÃO afeta a plena capacidade civil; curatela é extraordinária e só alcança atos patrimoniais e negociais!",
        "Avaliação da deficiência (art. 2º, §1º LBI) é BIOPSICOSSOCIAL (equipe multiprofissional e interdisciplinar)."
      ],
      cesgranrioTraps: [
        "A Cesgranrio troca as idades do Estatuto do Idoso: idoso é 60+, MAS gratuidade no ônibus urbano (art. 39) e BPC (art. 34) são a partir de 65 ANOS!",
        "Na LBI, a curatela NUNCA alcança o direito ao próprio corpo, sexualidade, matrimônio, privacidade, educação, saúde, trabalho e voto (art. 85, §1º)!"
      ],
      jurisprudencia: [
        "STF (ADI 5.357): Escolas privadas não podem cobrar taxa extra para atendimento educacional especializado a alunos com deficiência."
      ],
      leiSeca: [
        {
          ref: "Lei 13.146/2015 (LBI), Art. 85, caput e § 1º",
          text: "A curatela afetará tão somente os atos relacionados aos direitos de natureza patrimonial e negocial. A definição da curatela não alcança o direito ao próprio corpo, à sexualidade, ao matrimônio, à privacidade, à educação, à saúde, ao trabalho e ao voto.",
          blanks: ["patrimonial e negocial", "não alcança", "voto"]
        }
      ],
      links: [
        { label: "Lei 10.741/2003 — Estatuto da Pessoa Idosa (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm" },
        { label: "Lei 13.146/2015 — LBI / Estatuto PCD (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm" }
      ]
    },
    {
      id: "dh-7",
      title: "Fundamentos de Direito Constitucional Positivo Brasileiro em Direitos Humanos",
      priority: "media",
      editalItems: [
        "Fundamentos de Direito Constitucional Positivo Brasileiro referentes à área temática Direitos Humanos"
      ],
      summary: `
        <h4>1. Arquitetura Constitucional dos Direitos Humanos na CF/88</h4>
        <ul>
          <li><strong>Art. 1º, III:</strong> <strong>Dignidade da Pessoa Humana</strong> como fundamento da República (valor-fonte de todo o sistema de DH).</li>
          <li><strong>Art. 3º, III e IV:</strong> erradicar a pobreza/marginalização, reduzir desigualdades e promover o bem de todos sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.</li>
          <li><strong>Art. 4º, II:</strong> <strong>Prevalência dos Direitos Humanos</strong> como princípio regente das relações internacionais do Brasil (além do repúdio ao terrorismo e ao racismo — inciso VIII, e concessão de asilo político — inciso X).</li>
          <li><strong>Art. 5º, §§ 1º a 4º (Bloco de Constitucionalidade!):</strong> §1º (aplicação imediata), §2º (cláusula de abertura — tratados e princípios implícitos), §3º (equivalência à Emenda Constitucional — 2 turnos, 3/5) e <strong>§4º (Submissão do Brasil ao Tribunal Penal Internacional — TPI / Estatuto de Roma!)</strong>.</li>
          <li><strong>Incidente de Deslocamento de Competência — IDC (Art. 109, § 5º, CF/88 — EC 45/2004 — MUITO COBRADO!):</strong> Nas hipóteses de <strong>grave violação de direitos humanos</strong>, o <strong>Procurador-Geral da República (PGR)</strong>, com a finalidade de assegurar o cumprimento de obrigações decorrentes de tratados internacionais de DH dos quais o Brasil seja parte, poderá suscitar, perante o <strong>STJ</strong>, em qualquer fase do inquérito ou processo, incidente de deslocamento de competência para a <strong>Justiça Federal</strong>!</li>
        </ul>
      `,
      keyPoints: [
        "IDC (Art. 109, §5º CF — Federalização de Crimes contra DH): Legitimado = EXCLUSIVAMENTE o PGR | Julgador = STJ | Requisito = grave violação de DH + risco de responsabilização internacional + incapacidade/ineficiência das autoridades locais!",
        "Art. 5º, §4º CF: O Brasil se submete à jurisdição de Tribunal Penal Internacional (TPI — genocídio, crimes contra a humanidade, crimes de guerra e agressão).",
        "Art. 4º, II CF: A 'prevalência dos direitos humanos' é princípio das RELAÇÕES INTERNACIONAIS (não confundir com 'dignidade da pessoa humana', que é fundamento do art. 1º!)."
      ],
      cesgranrioTraps: [
        "No IDC (art. 109, §5º), quem julga o pedido é o STJ (NÃO o STF!) e quem propõe é exclusivamente o PGR (NÃO a vítima nem o MP Estadual)!",
        "Art. 4º, II (Prevalência dos DH) = Princípio das Relações Internacionais; Art. 1º, III (Dignidade da Pessoa Humana) = Fundamento da República."
      ],
      jurisprudencia: [
        "STJ (IDC 2 — Caso Manoel Mattos): Para deferir o IDC, exige-se cumulativamente: grave violação de DH, necessidade de cumprir tratado internacional e incapacidade/omissão comprovada das instâncias estaduais."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 109, § 5º (Incidente de Deslocamento de Competência)",
          text: "Nas hipóteses de grave violação de direitos humanos, o Procurador-Geral da República, com a finalidade de assegurar o cumprimento de obrigações decorrentes de tratados internacionais de direitos humanos dos quais o Brasil seja parte, poderá suscitar, perante o Superior Tribunal de Justiça, em qualquer fase do inquérito ou processo, incidente de deslocamento de competência para a Justiça Federal.",
          blanks: ["Procurador-Geral da República", "Superior Tribunal de Justiça", "Justiça Federal"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 1º a 5º e Art. 109, §5º (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    }
  ]
});
