window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "adm",
  name: "Direito Administrativo",
  shortName: "Administrativo",
  icon: "⚖️",
  color: "#2563eb",
  examWeight: "15 questões objetivas + 1 questão discursiva (5 pts) — 1º critério de desempate",
  discursiva: true,
  modules: [
    {
      id: "adm-1",
      title: "Princípios e Administração Pública: Conceito, Estrutura, Poderes e Deveres",
      priority: "alta",
      editalItems: [
        "Princípios de Direito Administrativo",
        "Administração Pública: conceito, estrutura, poderes e deveres do administrador público"
      ],
      summary: `
        <h4>1. Regime Jurídico-Administrativo (Bipolo de Celso Antônio Bandeira de Mello)</h4>
        <p>Sustenta-se em dois supraprincípios: <strong>Supremacia do Interesse Público sobre o Privado</strong> (prerrogativas estatais) e <strong>Indisponibilidade do Interesse Público</strong> (sujeições e limites: o administrador é mero gestor da coisa pública, não proprietário).</p>
        <h4>2. Princípios Expressos (Art. 37, caput, CF/88 — LIMPE)</h4>
        <ul>
          <li><strong>Legalidade:</strong> enquanto o particular pode fazer tudo que a lei não proíbe, a Administração só faz o que a lei autoriza ou determina (legalidade estrita + juridicidade).</li>
          <li><strong>Impessoalidade:</strong> veda favoritismos e perseguições; fundamenta o concurso público, a vedação à promoção pessoal em publicidade oficial (art. 37, §1º) e a teoria do órgão (imputação volitiva).</li>
          <li><strong>Moralidade:</strong> probidade, boa-fé objetiva e lealdade institucional. Independe de ilegalidade formal. Base da Súmula Vinculante 13 (nepotismo).</li>
          <li><strong>Publicidade:</strong> transparência como regra e eficácia externa dos atos. Exceções constitucionais: intimidade/vida privada e segurança da sociedade/Estado.</li>
          <li><strong>Eficiência (EC 19/1998):</strong> economicidade, celeridade, qualidade dos serviços e avaliação periódica de desempenho.</li>
        </ul>
        <h4>3. Princípios Implícitos Mais Cobrados pela Cesgranrio</h4>
        <p><strong>Autotutela</strong> (Súmulas 346 e 473 STF: anular atos ilegais e revogar atos inconvenientes/inoportunos), <strong>Razoabilidade e Proporcionalidade</strong> (adequação, necessidade e proporcionalidade em sentido estrito), <strong>Segurança Jurídica e Proteção à Confiança</strong> (prazo decadencial de 5 anos para anular atos favoráveis — art. 54 da Lei 9.784/99), <strong>Continuidade do Serviço Público</strong>, <strong>Motivação</strong> e <strong>Especialidade</strong>.</p>
        <h4>4. Conceito de Administração Pública e Deveres do Administrador</h4>
        <p><strong>Sentido Subjetivo/Formal/Orgânico:</strong> pessoas jurídicas, órgãos e agentes que exercem função administrativa. <strong>Sentido Objetivo/Material/Funcional:</strong> a própria atividade administrativa (serviço público, poder de polícia, fomento e intervenção). <strong>Deveres (Hely Lopes Meirelles):</strong> poder-dever de agir (irrenunciável), dever de eficiência, dever de probidade e dever de prestar contas (art. 70, parágrafo único, CF/88).</p>
      `,
      keyPoints: [
        "Supremacia = prerrogativas (verticalidade); Indisponibilidade = sujeições/limites (o gestor não dispõe do patrimônio público).",
        "Nepotismo (SV 13): veda nomeação de cônjuge, companheiro ou parente até 3º grau em cargo em comissão/confiança; cargos políticos (ex.: Secretário de Estado) em regra não são alcançados, salvo fraude ou falta de qualificação técnica (STF).",
        "Autotutela: anulação (vício de legalidade, ex tunc, pode ser feita pela Adm ou Judiciário) vs. revogação (mérito, ex nunc, exclusiva da Administração).",
        "Dever de prestar contas alcança qualquer pessoa física ou jurídica, pública ou privada, que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos."
      ],
      cesgranrioTraps: [
        "A Cesgranrio troca 'anulação' por 'revogação': Judiciário NUNCA revoga ato administrativo de outro Poder por mérito; apenas anula por ilegalidade.",
        "Eficiência foi incluída pela EC 19/1998 (Reforma Administrativa), não constava do texto originário de 1988.",
        "Publicidade NÃO é requisito de validade do ato administrativo, mas sim de eficácia externa."
      ],
      jurisprudencia: [
        "Súmula Vinculante 13 (STF): Vedação ao nepotismo até o 3º grau (inclui nepotismo cruzado).",
        "Súmula 473 (STF): A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, ou revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 37, caput",
          text: "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência.",
          blanks: ["legalidade", "impessoalidade", "moralidade", "publicidade", "eficiência"]
        },
        {
          ref: "CF/88, Art. 37, § 1º",
          text: "A publicidade dos atos, programas, obras, serviços e campanhas dos órgãos públicos deverá ter caráter educativo, informativo ou de orientação social, dela não podendo constar nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores públicos.",
          blanks: ["educativo", "informativo", "orientação social", "promoção pessoal"]
        }
      ],
      links: [
        { label: "CF/88 — Art. 37 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" },
        { label: "Súmulas Vinculantes do STF", url: "https://portal.stf.jus.br/textos/verTexto.asp?servico=jurisprudenciaSumula" }
      ]
    },
    {
      id: "adm-2",
      title: "Administração Direta e Indireta, Terceiro Setor, Reforma do Estado, PPP e Consórcios",
      priority: "alta",
      editalItems: [
        "Administração Direta e Indireta",
        "Entidades do Terceiro Setor",
        "A reforma do Estado: disciplina e efeitos. Terceirização",
        "OS (Lei 9.637/1998), OSCIP (Lei 9.790/1999) e MROSC (Lei 13.019/2014)",
        "Parcerias Público-Privadas (Lei 11.079/2004)",
        "Consórcio Público (Lei 11.107/2005)"
      ],
      summary: `
        <h4>1. Desconcentração vs. Descentralização</h4>
        <ul>
          <li><strong>Desconcentração:</strong> distribuição interna de competências na mesma pessoa jurídica, criando <strong>órgãos públicos</strong> (sem personalidade jurídica; há hierarquia/subordinação). Ex.: SEPM/PMERJ no Estado do RJ.</li>
          <li><strong>Descentralização:</strong> transferência de atribuições a outra pessoa jurídica (há vinculação/tutela/controle finalístico, sem hierarquia). Pode ser por outorga (lei, cria entidade da Indireta) ou por delegação (contrato/ato, ex.: concessionária).</li>
        </ul>
        <h4>2. Administração Indireta (Art. 37, XIX, CF/88)</h4>
        <table>
          <tr><th>Entidade</th><th>Criação</th><th>Personalidade</th><th>Regime de Bens/Pessoal</th></tr>
          <tr><td><strong>Autarquia</strong></td><td>Criada diretamente por lei específica</td><td>Direito Público</td><td>Bens públicos, precatórios, imunidade tributária recíproca</td></tr>
          <tr><td><strong>Fundação Pública</strong></td><td>Dir. Público: lei cria; Dir. Privado: lei autoriza + registro</td><td>Público ou Privado</td><td>LC define áreas de atuação</td></tr>
          <tr><td><strong>Empresa Pública (EP)</strong></td><td>Lei autoriza + registro</td><td>Direito Privado</td><td>100% capital público; qualquer forma societária; Justiça Federal (se federal)</td></tr>
          <tr><td><strong>Sociedade de Economia Mista (SEM)</strong></td><td>Lei autoriza + registro</td><td>Direito Privado</td><td>Capital misto (maioria votante pública); SEMPRE S/A; Justiça Estadual</td></tr>
        </table>
        <h4>3. Reforma do Estado (EC 19/98), Terceirização e Terceiro Setor</h4>
        <p>A Reforma Gerencial (1995/EC 19/98) substituiu o modelo burocrático pelo <strong>gerencial</strong> (foco em resultados, contratos de gestão, agências reguladoras e publicização). <strong>Terceirização:</strong> o STF (Tema 725 / ADPF 324) admitiu terceirização de atividades-meio e atividades-fim na iniciativa privada; na Administração Pública, não gera vínculo estatutário/empregatício direto e a responsabilidade subsidiária exige prova de culpa <em>in vigilando</em> (Tema 246 e Tema 1118 STF).</p>
        <ul>
          <li><strong>OS (Lei 9.637/98):</strong> qualificação discricionária; vínculo por <strong>Contrato de Gestão</strong>; pode receber bens públicos, recursos e servidores cedidos; dispensa licitação para atividades contempladas no contrato (art. 75, XV, Lei 14.133/21).</li>
          <li><strong>OSCIP (Lei 9.790/99):</strong> qualificação vinculada (MJSP); vínculo por <strong>Termo de Parceria</strong>; não pode cumular qualificação de OS.</li>
          <li><strong>MROSC (Lei 13.019/14):</strong> parcerias com OSCs mediante <strong>Termo de Fomento</strong> (proposta da OSC), <strong>Termo de Colaboração</strong> (proposta da Adm) ou <strong>Acordo de Cooperação</strong> (sem transferência de recursos financeiros). Regra: chamamento público.</li>
        </ul>
        <h4>4. PPP (Lei 11.079/2004) e Consórcios Públicos (Lei 11.107/2005)</h4>
        <p><strong>PPP:</strong> concessão especial em duas modalidades — <strong>Patrocinada</strong> (tarifa do usuário + contraprestação pública) e <strong>Administrativa</strong> (Administração é usuária direta ou indireta; sem tarifa). Prazo: <strong>5 a 35 anos</strong>; valor mínimo do contrato: <strong>R$ 10 milhões</strong> (alterado pela Lei 13.529/17); vedada PPP que tenha por objeto único fornecimento de mão de obra, equipamentos ou execução de obra pública; exige constituição de <strong>SPE</strong> (Sociedade de Propósito Específico).</p>
        <p><strong>Consórcios Públicos (Lei 11.107/05):</strong> união de entes federativos por protocolo de intenções ratificado por lei, formando <strong>Associação Pública</strong> (autarquia interfederativa de direito público — integra a Adm. Indireta de todos os entes consorciados) ou pessoa jurídica de direito privado. Instrumentos: <strong>Contrato de Rateio</strong> (repasses financeiros, anual) e <strong>Contrato de Programa</strong> (prestação de serviços públicos).</p>
      `,
      keyPoints: [
        "Decore: OS = Contrato de Gestão; OSCIP = Termo de Parceria; MROSC = Termo de Fomento (OSC propõe) / Termo de Colaboração (Adm propõe) / Acordo de Cooperação (sem dinheiro).",
        "PPP: mínimo R$ 10 milhões, prazo de 5 a 35 anos, exige SPE e compartilhamento de riscos.",
        "Consórcio Público de direito público = Associação Pública (autarquia multifederativa). União só participa de consórcio com Município se o respectivo Estado também integrar!",
        "Órgãos públicos NÃO têm personalidade jurídica, mas alguns (independentes/autônomos) possuem personalidade judiciária para defender prerrogativas institucionais."
      ],
      cesgranrioTraps: [
        "Pegadinha clássica: afirmar que Empresas Públicas e SEMs são 'criadas' por lei — na verdade a lei AUTORIZA sua instituição; só Autarquias (e fundações autárquicas) são CRIADAS diretamente por lei.",
        "OS e OSCIP NÃO integram a Administração Indireta! São entes privados do Terceiro Setor (paraestatais).",
        "Na PPP, a contraprestação da Administração Pública é obrigatoriamente precedida da disponibilização do serviço objeto do contrato."
      ],
      jurisprudencia: [
        "STF (ADI 1.923): É constitucional o modelo de Organizações Sociais (Lei 9.637/98), mas a qualificação e a celebração do contrato de gestão devem observar critérios objetivos e impessoais.",
        "STF (Tema 1118 / Tema 246): A Administração não responde automaticamente pelo inadimplemento trabalhista de empresa terceirizada; exige-se comprovação de falha sistemática na fiscalização."
      ],
      leiSeca: [
        {
          ref: "Lei 11.079/2004, Art. 2º, § 4º (PPP)",
          text: "É vedada a celebração de contrato de parceria público-privada cujo valor do contrato seja inferior a R$ 10.000.000,00, cujo período de prestação do serviço seja inferior a 5 anos, ou que tenha como objeto único o fornecimento de mão-de-obra, o fornecimento e instalação de equipamentos ou a execução de obra pública.",
          blanks: ["R$ 10.000.000,00", "5 anos", "objeto único"]
        },
        {
          ref: "Lei 11.107/2005, Art. 1º, § 2º (Consórcios)",
          text: "A União somente participará de consórcios públicos em que também façam parte todos os Estados em cujos territórios estejam situados os Municípios consorciados.",
          blanks: ["União", "todos os Estados", "Municípios consorciados"]
        }
      ],
      links: [
        { label: "Lei 11.079/2004 — PPP (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11079.htm" },
        { label: "Lei 13.019/2014 — MROSC (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm" }
      ]
    },
    {
      id: "adm-3",
      title: "Poderes Administrativos, Ato Administrativo e Processo Administrativo",
      priority: "alta",
      editalItems: [
        "Poderes administrativos",
        "Ato administrativo",
        "Processo Administrativo"
      ],
      summary: `
        <h4>1. Poderes Administrativos (Poder-Dever Instrumental)</h4>
        <ul>
          <li><strong>Vinculado vs. Discricionário:</strong> no vinculado a lei não deixa margem (ex.: aposentadoria compulsória); no discricionário há margem de conveniência e oportunidade (mérito) nos limites da lei.</li>
          <li><strong>Hierárquico:</strong> relação interna entre órgãos/agentes da mesma PJ — dar ordens, fiscalizar, rever, <strong>delegar</strong> e <strong>avocar</strong> (arts. 11–15, Lei 9.784/99). <em>Não se delega (CE-NO-RA):</em> Competência exclusiva, atos Normativos e decisão de Recursos Administrativos.</li>
          <li><strong>Disciplinar:</strong> apurar infrações e aplicar sanções a servidores e particulares com <strong>vínculo específico</strong> com a Administração (ex.: contratados, alunos de escola pública).</li>
          <li><strong>Regulamentar/Normativo:</strong> chefe do Executivo edita decretos regulamentares (para fiel execução da lei) e <strong>decretos autônomos</strong> (art. 84, VI, CF/88: organização administrativa sem aumento de despesa nem criação/extinção de órgãos; extinção de funções ou cargos públicos <em>quando vagos</em>).</li>
          <li><strong>Poder de Polícia (Art. 78, CTN):</strong> restringir/condicionar direitos e liberdades individuais em prol do interesse coletivo. Atributos (<strong>DAC</strong>): <strong>Discricionariedade</strong> (regra, mas licença é vinculada), <strong>Autoexecutoriedade</strong> (não existe na cobrança de multas!) e <strong>Coercibilidade</strong>. <strong>Ciclo de Polícia (STF Tema 532):</strong> Ordem, Consentimento, Fiscalização e Sanção — delegáveis a PJ de direito privado integrante da Adm. Indireta (capital majoritariamente público, prestação exclusiva de serviço público em regime não concorrencial), exceto Ordem de Polícia (legislação).</li>
          <li><strong>Abuso de Poder:</strong> gênero com 2 espécies — <strong>Excesso de Poder</strong> (vício de competência) e <strong>Desvio de Poder/Finalidade</strong> (vício de finalidade).</li>
        </ul>
        <h4>2. Ato Administrativo</h4>
        <p><strong>Elementos/Requisitos (CO-FI-FO-MO-OB):</strong> <strong>Competência</strong> (sempre vinculada), <strong>Finalidade</strong> (sempre vinculada), <strong>Forma</strong> (regra vinculada), <strong>Motivo</strong> (pressuposto de fato e de direito — vincula pela <strong>Teoria dos Motivos Determinantes</strong>!) e <strong>Objeto</strong> (conteúdo/efeito jurídico).</p>
        <p><strong>Atributos (PATI):</strong> <strong>Presunção de legitimidade/veracidade</strong> (relativa/juris tantum — inverte o ônus da prova), <strong>Autoexecutoriedade</strong> (exigibilidade + executoriedade; presente só quando previsto em lei ou urgência), <strong>Tipicidade</strong> (só atos unilaterais) e <strong>Imperatividade</strong> (poder extroverso; ausente em atos negociais e enunciativos).</p>
        <p><strong>Extinção:</strong> <strong>Anulação</strong> (ilegalidade, <em>ex tunc</em>, Adm ou Judiciário), <strong>Revogação</strong> (mérito, <em>ex nunc</em>, só Adm; vedada em atos vinculados, consumados, integrados em procedimento, meros atos enunciativos e que geraram direito adquirido), <strong>Cassação</strong> (particular descumpriu requisitos), <strong>Caducidade</strong> (lei nova incompatível) e <strong>Contraposição</strong> (ato posterior com efeitos opostos). <strong>Convalidação:</strong> vício sanável de competência (não exclusiva) ou forma (não essencial) — <em>ex tunc</em>.</p>
        <h4>3. Processo Administrativo (Lei 9.784/99 — padrão nacional)</h4>
        <p>Princípios: oficialidade, informalismo moderado, verdade material, gratuidade, contraditório/ampla defesa (<strong>SV 5:</strong> falta de defesa técnica por advogado no PAD não ofende a CF; <strong>SV 21:</strong> inconstitucional exigir depósito prévio para recurso administrativo). Prazos-chave: <strong>5 anos</strong> para anular atos favoráveis (salvo má-fé — art. 54), <strong>10 dias</strong> para recurso (3 instâncias máximas), <strong>30 dias</strong> para decidir (prorrogáveis por igual período). Impedimento (objetivo) vs. Suspeição (subjetivo: amizade íntima/inimizade notória).</p>
      `,
      keyPoints: [
        "CE-NO-RA (indelegáveis): Competência exclusiva, Edição de atos normativos e Decisão de recursos administrativos.",
        "Teoria dos Motivos Determinantes: mesmo quando o ato é discricionário e não exigia motivação (ex.: exoneração ad nutum), se o administrador motivou, fica vinculado à veracidade dos motivos alegados.",
        "Licença (vinculada, direito subjetivo) vs. Autorização (discricionária, precária, interesse predominante do particular).",
        "STF Tema 532: Empresas públicas/SEMs prestadoras exclusivas de serviço público próprio de Estado em regime não concorrencial podem exercer poder de polícia (inclusive aplicar multas), salvo a fase de ordem legislativa."
      ],
      cesgranrioTraps: [
        "Multa de trânsito/polícia tem EXIGIBILIDADE, mas NÃO tem EXECUTORIEDADE (não se cobra à força sem ação judicial de execução fiscal).",
        "Desvio de finalidade = agente competente buscando fim diverso do legal. Excesso de poder = agente extrapola sua competência.",
        "Revogação produz efeitos EX NUNC (prospectivos) e jamais incide sobre atos vinculados ou já consumados."
      ],
      jurisprudencia: [
        "Súmula Vinculante 5 (STF): A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.",
        "Súmula Vinculante 21 (STF): É inconstitucional a exigência de depósito ou arrolamento prévios de dinheiro ou bens para admissibilidade de recurso administrativo.",
        "STF Tema 532: Constitucionalidade da delegação do poder de polícia (consentimento, fiscalização e sanção) a estatais não concorrenciais."
      ],
      leiSeca: [
        {
          ref: "Lei 9.784/1999, Art. 54",
          text: "O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.",
          blanks: ["anular", "efeitos favoráveis", "cinco anos", "má-fé"]
        },
        {
          ref: "Lei 9.784/1999, Art. 13",
          text: "Não podem ser objeto de delegação: a edição de atos de caráter normativo, a decisão de recursos administrativos e as matérias de competência exclusiva do órgão ou autoridade.",
          blanks: ["caráter normativo", "recursos administrativos", "competência exclusiva"]
        }
      ],
      links: [
        { label: "Lei 9.784/1999 — Processo Administrativo (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm" }
      ]
    },
    {
      id: "adm-4",
      title: "Licitações (Lei 14.133/2021), Contratos Administrativos, Serviço Público e Concessões",
      priority: "alta",
      editalItems: [
        "Licitação: conceito, natureza jurídica, princípios, finalidades, tipos, modalidades, procedimento, dispensa e inexigibilidade",
        "Contratos administrativos",
        "Serviço Público",
        "Concessão de obras e serviços públicos: Lei 8.987/1995 e Lei 9.074/1995"
      ],
      summary: `
        <h4>1. Nova Lei de Licitações (Lei nº 14.133/2021)</h4>
        <p><strong>Objetivos (art. 11):</strong> assegurar proposta mais vantajosa (inclusive ciclo de vida), tratamento isonômico/justa competição, evitar sobrepreço/superfaturamento e incentivar inovação e desenvolvimento nacional sustentável.</p>
        <p><strong>5 Modalidades (art. 28 — acabaram Tomada de Preços e Convite!):</strong> <strong>Pregão</strong> (obrigatório para bens e serviços comuns — menor preço ou maior desconto), <strong>Concorrência</strong> (bens/serviços especiais e obras/serviços de engenharia), <strong>Concurso</strong> (trabalho técnico, científico ou artístico — prêmio/remuneração), <strong>Leilão</strong> (alienação de bens imóveis ou móveis inservíveis — maior lance) e <strong>Diálogo Competitivo</strong> (inovação tecnológica/soluções complexas).</p>
        <p><strong>Critérios de Julgamento (art. 33):</strong> menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance (leilão) e maior retorno econômico (contrato de eficiência).</p>
        <p><strong>Fases (art. 17 — regra com inversão de fases!):</strong> 1) Preparatória → 2) Divulgação do edital → 3) Apresentação de propostas e lances → 4) Julgamento → 5) <strong>Habilitação</strong> → 6) Recursal (fase única!) → 7) Homologação.</p>
        <p><strong>Contratação Direta:</strong></p>
        <ul>
          <li><strong>Inexigibilidade (art. 74 — rol exemplificativo, inviabilidade de competição):</strong> fornecedor exclusivo (vedada preferência de marca), artista consagrado, serviços técnicos especializados de natureza predominantemente intelectual com notória especialização (vedado para publicidade!), credenciamento, aquisição/locação de imóvel único.</li>
          <li><strong>Dispensa (art. 75 — rol taxativo, competição viável):</strong> baixo valor (atualizado anualmente por decreto), emergência/calamidade (prazo máx. 1 ano, vedada prorrogação e recontratação), licitação deserta/fracassada (há menos de 1 ano), segurança nacional, contratação de entidade pública criada para esse fim.</li>
        </ul>
        <h4>2. Contratos Administrativos e Cláusulas Exorbitantes (Art. 104, Lei 14.133/21)</h4>
        <p>Alteração unilateral (qualitativa ou quantitativa — acréscimo/supressão até <strong>25%</strong> em obras/serviços/compras e até <strong>50%</strong> para acréscimo em reforma de edifício/equipamento), extinção unilateral, fiscalização, aplicação de sanções e ocupação provisória. <strong>Equilíbrio econômico-financeiro:</strong> reajuste (índice), repactuação (mão de obra) e revisão/reequilíbrio (álea extraordinária: Fato do Príncipe, Fato da Administração, Teoria da Imprevisão e Interferências Imprevistas). <strong>Duração:</strong> serviços/fornecimentos contínuos até 5 anos (prorrogável até 10 anos).</p>
        <h4>3. Serviço Público e Concessões (Leis 8.987/95 e 9.074/95)</h4>
        <p>Princípios do serviço adequado (art. 6º, §1º, Lei 8.987/95): regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas. <strong>Interrupção (art. 6º, §3º):</strong> emergência ou após aviso prévio por razões de ordem técnica ou <strong>inadimplemento do usuário</strong> (vedado iniciar corte em sexta-feira, sábado, domingo, feriado ou véspera de feriado — Lei 14.015/20).</p>
        <p><strong>Concessão (contrato bilateral, PJ ou consórcio, licitação na modalidade Concorrência ou Diálogo Competitivo) vs. Permissão (contrato de adesão, precário, revogável unilateralmente, PF ou PJ).</strong> <strong>Extinção da concessão:</strong> advento do termo, <strong>encampação</strong> (interesse público + lei autorizativa específica + indenização prévia), <strong>caducidade</strong> (inexecução da concessionária + processo administrativo + decreto), rescisão (culpa do poder concedente, só por via judicial!), anulação e falência/extinção.</p>
      `,
      keyPoints: [
        "Na Lei 14.133/21: 5 modalidades (Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo). Tomada de Preços e Convite foram EXTINTAS!",
        "Inexigibilidade (art. 74) = inviabilidade de competição (rol exemplificativo). Dispensa (art. 75) = competição possível, mas lei faculta dispensar (rol taxativo).",
        "Encampação = interesse público (exige lei + indenização prévia). Caducidade = culpa da concessionária (decreto após processo com ampla defesa).",
        "Reversão de bens: bens vinculados à prestação do serviço revertem ao poder concedente ao final da concessão."
      ],
      cesgranrioTraps: [
        "A Cesgranrio ainda testa se o candidato confunde a Lei 8.666 (revogada!) com a Lei 14.133/21: hoje a regra é julgar propostas ANTES da habilitação, e o credenciamento é hipótese expressa de INEXIGIBILIDADE.",
        "Na concessão, se o Poder Concedente descumprir o contrato, a concessionária NÃO pode interromper unilateralmente o serviço — deve ajuizar ação de rescisão e manter o serviço até decisão judicial transitada em julgado.",
        "Alteração unilateral quantitativa: até 25% (regra) ou 50% (só ACRÉSCIMO em reforma; supressão continua até 25%)."
      ],
      jurisprudencia: [
        "STJ: É legítimo o corte de energia elétrica/água por inadimplemento atual após aviso prévio, mas é ilícito o corte por débito antigo (pretérito) consolidado.",
        "STF: A responsabilidade civil das concessionárias de serviço público é objetiva tanto em relação a usuários quanto a terceiros não usuários (art. 37, §6º, CF/88)."
      ],
      leiSeca: [
        {
          ref: "Lei 14.133/2021, Art. 28",
          text: "São modalidades de licitação: pregão, concorrência, concurso, leilão e diálogo competitivo.",
          blanks: ["pregão", "concorrência", "concurso", "leilão", "diálogo competitivo"]
        },
        {
          ref: "Lei 8.987/1995, Art. 37 (Encampação)",
          text: "Considera-se encampação a retomada do serviço pelo poder concedente durante o prazo da concessão, por motivo de interesse público, mediante lei autorizativa específica e após prévio pagamento da indenização.",
          blanks: ["interesse público", "lei autorizativa específica", "prévio pagamento"]
        }
      ],
      links: [
        { label: "Lei 14.133/2021 — Licitações (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm" },
        { label: "Lei 8.987/1995 — Concessões (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm" }
      ]
    },
    {
      id: "adm-5",
      title: "Agentes Públicos, Cargo/Emprego/Função, Concurso, Responsabilidades, PAD e Previdência",
      priority: "alta",
      editalItems: [
        "Agentes públicos; servidores públicos: conceito, regime jurídico, categorias, direitos e deveres",
        "Cargo, emprego e função: normas constitucionais, provimento, vacância",
        "Concurso público",
        "Responsabilidades dos agentes públicos: civil, administrativa e penal",
        "Processo administrativo disciplinar",
        "Regime previdenciário do servidor público"
      ],
      summary: `
        <h4>1. Classificação dos Agentes Públicos</h4>
        <p><strong>Agentes Políticos</strong> (chefes do Executivo, parlamentares, ministros/secretários; para parte da doutrina, magistrados e MP), <strong>Servidores Públicos</strong> (estatutários em cargos públicos), <strong>Empregados Públicos</strong> (celetistas em empregos públicos), <strong>Temporários</strong> (art. 37, IX, CF/88 — necessidade temporária de excepcional interesse público), <strong>Militares</strong> (arts. 42 e 142, CF/88) e <strong>Particulares em colaboração com o Poder Público</strong> (mesários, jurados, concessionários, notários).</p>
        <h4>2. Normas Constitucionais, Concurso, Acumulação e Estabilidade</h4>
        <ul>
          <li><strong>Concurso Público (art. 37, II–IV):</strong> validade de até 2 anos, prorrogável 1 vez por igual período. Aprovado dentro do número de vagas tem <strong>direito subjetivo à nomeação</strong> (STF Tema 161).</li>
          <li><strong>Acumulação Remunerada (art. 37, XVI):</strong> vedada, salvo com compatibilidade de horários: 2 cargos de professor; 1 de professor + 1 técnico/científico; 2 cargos/empregos privativos de profissionais de saúde. <strong>Atenção Militares (EC 101/2019 — art. 42, §3º):</strong> aplica-se aos militares dos Estados a acumulação do art. 37, XVI, com prevalência da atividade militar!</li>
          <li><strong>Estabilidade (art. 41, CF/88):</strong> 3 anos de efetivo exercício + avaliação especial de desempenho. Perda do cargo estável: sentença judicial transitada em julgado, PAD com ampla defesa, avaliação periódica de desempenho (LC) ou excesso de despesa com pessoal (art. 169, §4º).</li>
          <li><strong>Provimento e Vacância:</strong> Originário (nomeação); Derivado (promoção, readaptação, reversão — volta do aposentado, aproveitamento — volta do em disponibilidade, reintegração — volta do demitido por decisão adm/judicial, recondução — retorno do estável ao cargo anterior por inabilitação em estágio ou reintegração do anterior ocupante).</li>
        </ul>
        <h4>3. Responsabilidades (Civil, Administrativa e Penal) e PAD</h4>
        <p>As três esferas são <strong>independentes e cumuláveis</strong>. Exceção de comunicabilidade: <strong>absolvição penal por inexistência do fato ou negativa de autoria</strong> vincula as esferas civil e administrativa! (Absolvição por falta de provas ou atipicidade NÃO afasta o PAD — <strong>Súmula 18 STF</strong>: falta residual). <strong>PAD:</strong> fases de instauração, inquérito administrativo (instrução, defesa e relatório) e julgamento. Admite prova emprestada (inclusive interceptação telefônica autorizada em juízo criminal — Súmula 591 STJ) e instauração por denúncia anônima desde que precedida de investigação preliminar (Súmula 611 STJ).</p>
        <h4>4. Regime Previdenciário (RPPS — EC 103/2019)</h4>
        <p>Caráter contributivo e solidário (art. 40, CF/88). Aposentadoria: por incapacidade permanente, compulsória (<strong>75 anos</strong> — LC 152/2015) e voluntária (União: 62M / 65H; Estados definem idade em sua Constituição/lei). Militares estaduais seguem Sistema de Proteção Social dos Militares (Lei 13.954/2019 e art. 42, §1º, CF/88).</p>
      `,
      keyPoints: [
        "EC 101/2019: Militares estaduais (PMERJ) PODEM acumular cargo de professor ou profissional de saúde (art. 37, XVI), observada compatibilidade de horários e prevalência da atividade militar!",
        "Absolvição criminal só repercute no PAD/cível se reconhecer INEXISTÊNCIA DO FATO ou NEGATIVA DE AUTORIA.",
        "Súmula 611 STJ: Denúncia anônima pode originar PAD, desde que motivada e com apuração preliminar.",
        "Reintegração = retorno do servidor demitido ilegalmente; Recondução = retorno do estável ao cargo anterior; Reversão = retorno do aposentado."
      ],
      cesgranrioTraps: [
        "Prazo de validade do concurso é de ATÉ 2 anos (pode ser 1 ano, prorrogável por +1 ano — sempre por IGUAL período!).",
        "Súmula 18 STF: Mesmo absolvido no processo penal por falta de provas, o servidor pode ser punido no PAD pela 'falta residual'.",
        "A EC 103/2019 vedou a incorporação de vantagens de caráter temporário ou vinculadas ao exercício de função de confiança/cargo em comissão à remuneração do cargo efetivo (art. 39, §9º)."
      ],
      jurisprudencia: [
        "Súmula 591 (STJ): É permitida a prova emprestada no processo administrativo disciplinar, desde que devidamente autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa.",
        "Súmula 650 (STJ): A autoridade administrativa não dispõe de discricionariedade para aplicar ao servidor pena diversa de demissão quando caracterizadas as hipóteses previstas no art. 132 da Lei 8.112/90."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 42, § 3º (EC 101/2019)",
          text: "Aplica-se aos militares dos Estados, do Distrito Federal e dos Territórios o disposto no art. 37, inciso XVI, com prevalência da atividade militar.",
          blanks: ["militares dos Estados", "art. 37, inciso XVI", "prevalência da atividade militar"]
        },
        {
          ref: "CF/88, Art. 41, § 1º",
          text: "O servidor público estável só perderá o cargo: em virtude de sentença judicial transitada em julgado; mediante processo administrativo em que lhe seja assegurada ampla defesa; mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
          blanks: ["sentença judicial transitada em julgado", "processo administrativo", "avaliação periódica de desempenho"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 37 a 42 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "adm-6",
      title: "Lei Orgânica Nacional das PMs (Lei 14.751/2023) e Estatuto da PMERJ (Lei 443/1981)",
      priority: "alta",
      editalItems: [
        "Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares (Lei nº 14.751/2023)",
        "Lei nº 443/1981 — Estatuto da Polícia Militar do Estado do Rio de Janeiro"
      ],
      summary: `
        <h4>1. Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023) — TEMA QUENTÍSSIMO!</h4>
        <p>Editada com fundamento no art. 22, XXI, CF/88, revogou dispositivos do DL 667/1969 e padronizou normas gerais nacionais:</p>
        <ul>
          <li><strong>Natureza (art. 2º):</strong> instituições militares permanentes, exclusivas e típicas de Estado, essenciais à Justiça Militar, forças auxiliares e reserva do Exército, integrantes do <strong>SUSP</strong>, organizadas com base na <strong>hierarquia e disciplina</strong>, comandadas por <strong>oficial da ativa do último posto, integrante do QOEM</strong>.</li>
          <li><strong>Competências da PM (art. 5º):</strong> polícia ostensiva e preservação da ordem pública, polícia judiciária militar (IPM), termo circunstanciado de ocorrência (TCO) nos termos da lei, policiamento de trânsito, ambiental, guarda externa de presídios, proteção de direitos fundamentais.</li>
          <li><strong>Quadros (art. 12):</strong> Quadro de Oficiais de Estado-Maior (<strong>QOEM</strong> — exige bacharelado em Direito para PM em concurso de ingresso conforme lei estadual/art. 14), Quadro de Oficiais Especialistas (QOE), Quadro de Oficiais de Saúde (QOS) e Quadro de Praças (QP).</li>
          <li><strong>Garantias e Prerrogativas (arts. 18–20):</strong> porte de arma de fogo em todo território nacional (ativa e inativa, observada legislação), prisão especial em quartel da própria instituição, assistência jurídica gratuita em atos de serviço, defesa de direitos fundamentais.</li>
        </ul>
        <h4>2. Estatuto dos Policiais Militares do ERJ (Lei Estadual nº 443/1981)</h4>
        <ul>
          <li><strong>Situações do PM (art. 3º):</strong> <strong>Na ativa</strong> (de carreira, temporários voluntários — Lei 9.535/21, reserva remunerada convocados, alunos de órgãos de formação — ex.: Cadete do CFO!) e <strong>Na inatividade</strong> (reserva remunerada e reformados).</li>
          <li><strong>Hierarquia e Disciplina (arts. 12–17):</strong> hierarquia é a ordenação da autoridade em níveis diferentes (<strong>Posto</strong> = grau hierárquico do Oficial, conferido por ato do Governador; <strong>Graduação</strong> = grau hierárquico da Praça, conferido pelo Comandante-Geral). Disciplina é a rigorosa observância e acatamento integral das leis, regulamentos, normas e disposições.</li>
          <li><strong>Círculos Hierárquicos (art. 14):</strong> Oficiais Superiores (Coronel, Tenente-Coronel, Major), Oficiais Intermediários (Capitão), Oficiais Subalternos (1º Tenente, 2º Tenente); Praças Especiais (Aspirante-a-Oficial e Aluno-Oficial PM — frequentam o círculo de oficiais subalternos); Subtenentes e Sargentos; Cabos e Soldados.</li>
          <li><strong>Agregação (art. 77):</strong> situação na qual o PM da ativa deixa de ocupar vaga na escala hierárquica de seu Quadro, nela permanecendo sem número (ex.: afastamento temporário por licença > 1 ano, exercício de cargo civil temporário não eletivo, candidato a cargo eletivo se contar +10 anos de serviço, aguardando transferência para reserva).</li>
          <li><strong>Exclusão do Serviço Ativo (art. 91):</strong> transferência para reserva remunerada, reforma, demissão (só Oficial!), perda do posto e patente (Oficial — só por decisão do Tribunal competente, art. 142, §3º, VI/VII CF), licenciamento (Praça), anulação de incorporação, desincorporação, exclusão a bem da disciplina (Praça), deserção, falecimento e extravio.</li>
        </ul>
      `,
      keyPoints: [
        "Na Lei 14.751/23: Comandante-Geral da PM deve ser Oficial da ativa do último posto (Coronel), integrante do QOEM.",
        "No Estatuto PMERJ (Lei 443/81): POSTO é do Oficial (ato do Governador); GRADUAÇÃO é da Praça (ato do Comandante-Geral).",
        "Aspirante-a-Oficial e Aluno-Oficial PM (CFO) são PRAÇAS ESPECIAIS, embora frequentem excepcionalmente o círculo de Oficiais Subalternos.",
        "Agregação = PM na ativa sem número (não ocupa vaga no quadro). Reversão (art. 83) = retorno do agregado ao respectivo Quadro quando cessa o motivo.",
        "Demissão e perda do posto/patente aplicam-se a OFICIAIS; Licenciamento e exclusão a bem da disciplina aplicam-se a PRAÇAS."
      ],
      cesgranrioTraps: [
        "Pegadinha fatal: confundir 'Reversão' da Lei 8.112 (volta do aposentado) com 'Reversão' do Estatuto PMERJ (art. 83: ato pelo qual o PM AGREGADO retorna ao respectivo Quadro tão logo cesse o motivo da agregação!).",
        "Oficial da PMERJ SÓ perde o posto e a patente se for julgado indigno do oficialato ou com ele incompatível por decisão de Tribunal Militar ou Tribunal de Justiça (no RJ, TJ/RJ em Conselho de Justificação) — jamais por simples ato administrativo do Governador!",
        "PM da ativa que se afasta para cargo civil temporário não eletivo por mais de 2 anos (contínuos ou não) é transferido ex officio para a reserva remunerada (CF art. 142, §3º, III + Lei 443/81)."
      ],
      jurisprudencia: [
        "STF (Súmula 673): O art. 125, § 4º, da Constituição não impede a perda da graduação de militar mediante procedimento administrativo (para PRAÇAS; para OFICIAIS exige-se decisão judicial do Tribunal!)."
      ],
      leiSeca: [
        {
          ref: "Lei 14.751/2023, Art. 2º",
          text: "As polícias militares e os corpos de bombeiros militares dos Estados, do Distrito Federal e dos Territórios são instituições militares permanentes, exclusivas e típicas de Estado, essenciais à Justiça Militar, na condição de forças auxiliares e reserva do Exército, organizadas com base na hierarquia e na disciplina militares e comandadas por oficial da ativa do último posto, integrante do Quadro de Oficiais de Estado-Maior (QOEM).",
          blanks: ["permanentes", "forças auxiliares e reserva do Exército", "hierarquia", "disciplina", "QOEM"]
        },
        {
          ref: "Lei Estadual RJ 443/1981, Art. 14, §§ 1º e 2º",
          text: "Posto é o grau hierárquico do oficial, conferido por ato do Governador do Estado. Graduação é o grau hierárquico da praça, conferido pelo Comandante-Geral da Polícia Militar.",
          blanks: ["Posto", "Governador do Estado", "Graduação", "Comandante-Geral"]
        }
      ],
      links: [
        { label: "Lei 14.751/2023 — Lei Orgânica Nacional das PMs", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14751.htm" },
        { label: "Lei 443/1981 — Estatuto PMERJ (ALERJ)", url: "https://alerjln1.alerj.rj.gov.br/contlei.nsf/c8aa0900025feef6032564ec0060dfff/b491b877b18a3c79032565a6005def48?OpenDocument=" }
      ]
    },
    {
      id: "adm-7",
      title: "Bens Públicos, Desapropriação, Limitações Administrativas e Função Social",
      priority: "media",
      editalItems: [
        "Bens públicos: regime jurídico, classificação, formas de utilização, concessão, permissão e autorização de uso",
        "Desafetação e alienação",
        "Desapropriação: conceito, necessidade pública, utilidade pública e interesse social, indenização e desapropriação indireta",
        "Limitações administrativas e função social da propriedade"
      ],
      summary: `
        <h4>1. Bens Públicos (Arts. 98–103, CC)</h4>
        <p><strong>Classificação:</strong> <strong>Uso Comum do Povo</strong> (ruas, praças, praias), <strong>Uso Especial</strong> (quartéis da PMERJ, viaturas, escolas — afetados a serviço público) e <strong>Dominicais</strong> (patrimônio disponível, sem afetação).</p>
        <p><strong>Regime Jurídico:</strong> <strong>Inalienabilidade relativa</strong> (uso comum e uso especial só podem ser alienados após <strong>desafetação</strong>; dominicais podem ser alienados preenchidos requisitos da Lei 14.133/21: interesse público, avaliação prévia, licitação — em regra leilão — e autorização legislativa para imóveis), <strong>Impenhorabilidade</strong> (execução via precatório), <strong>Imprescritibilidade</strong> (não sofrem usucapião — art. 183, §3º e 191, parágrafo único, CF/88; Súmula 340 STF) e <strong>Não onerabilidade</strong>.</p>
        <p><strong>Uso privativo por particulares:</strong> <strong>Autorização de uso</strong> (ato unilateral, discricionário, precário, interesse predominante do particular — ex.: fechar rua para festa), <strong>Permissão de uso</strong> (ato unilateral, discricionário, precário, interesse público + particular — ex.: banca de jornal) e <strong>Concessão de uso</strong> (contrato bilateral, prazo determinado, maior estabilidade — ex.: restaurante em aeroporto).</p>
        <h4>2. Intervenção na Propriedade e Desapropriação</h4>
        <ul>
          <li><strong>Limitação Administrativa:</strong> imposição <strong>geral</strong>, gratuita e unilateral (lei/ato normativo) que condiciona o uso da propriedade à <strong>função social</strong> (ex.: gabarito de altura de prédios). Regra: sem indenização.</li>
          <li><strong>Desapropriação Comum (art. 5º, XXIV, CF/88 — DL 3.365/41 e Lei 4.132/62):</strong> por <strong>necessidade pública</strong>, <strong>utilidade pública</strong> ou <strong>interesse social</strong>, mediante <strong>justa e prévia indenização em dinheiro</strong>.</li>
          <li><strong>Desapropriações Especiais (exceções ao dinheiro):</strong> Urbana sancionatória (art. 182, §4º — títulos da dívida pública, 10 anos), Reforma Agrária (art. 184 — TDA, 20 anos; benfeitorias úteis e necessárias em dinheiro!) e <strong>Confiscatória/Expropriatória</strong> (art. 243 — culturas ilegais de plantas psicotrópicas ou exploração de trabalho escravo: <strong>SEM qualquer indenização</strong>, recai sobre a <strong>totalidade do imóvel</strong> — STF RE 543.974!).</li>
          <li><strong>Desapropriação Indireta (Apossamento Administrativo):</strong> Estado ocupa bem particular sem o devido processo legal e incorpora ao patrimônio público; não cabe reintegração de posse, resolvendo-se em perdas e danos (ação real — prazo prescricional de <strong>10 anos</strong> segundo STJ, Tema 1019!).</li>
        </ul>
      `,
      keyPoints: [
        "Bens de uso comum e uso especial são afetados; bens dominicais são desafetados e disponíveis (mas continuam imprescritíveis e impenhoráveis!).",
        "Desapropriação confiscatória (art. 243 CF): trabalho escravo ou drogas — SEM indenização e atinge TODO o imóvel (não apenas a área plantada).",
        "Desapropriação indireta: prazo prescricional de 10 anos (STJ Tema 1019), salvo se o poder público não realizar obras/serviços de caráter produtivo (15 anos).",
        "Tredestinação ilícita (desvio de finalidade) gera direito de retrocessão ao ex-proprietário; tredestinação lícita (mantém interesse público diverso) é válida."
      ],
      cesgranrioTraps: [
        "Bens dominicais PODEM ser alienados, mas NUNCA podem ser usucapidos nem penhorados!",
        "Competência para declarar utilidade pública/interesse social: União, Estados, DF e Municípios (e concessionárias só se autorizadas em lei/contrato para executar, não para declarar — salvo exceções legais específicas). Já a desapropriação para reforma agrária (TDA) é privativa da UNIÃO!",
        "Limitação administrativa é GERAL e gratuita; Servidão administrativa recai sobre bem DETERMINADO (direito real de gozo)."
      ],
      jurisprudencia: [
        "STF (RE 543.974): A expropriação do art. 243 da CF/88 alcança a totalidade da propriedade, e não apenas a área efetivamente cultivada com plantas psicotrópicas.",
        "STJ (Tema 1019): O prazo prescricional aplicável à desapropriação indireta é de 10 anos (art. 1.238, parágrafo único, CC)."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 5º, XXIV",
          text: "A lei estabelecerá o procedimento para desapropriação por necessidade ou utilidade pública, ou por interesse social, mediante justa e prévia indenização em dinheiro, ressalvados os casos previstos nesta Constituição.",
          blanks: ["necessidade", "utilidade pública", "interesse social", "justa e prévia indenização em dinheiro"]
        }
      ],
      links: [
        { label: "Decreto-Lei 3.365/1941 — Desapropriação (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3365.htm" }
      ]
    },
    {
      id: "adm-8",
      title: "Responsabilidade Civil do Estado e Controle da Administração",
      priority: "alta",
      editalItems: [
        "Responsabilidade civil do Estado",
        "Controle da Administração"
      ],
      summary: `
        <h4>1. Responsabilidade Civil do Estado (Art. 37, § 6º, CF/88) — ALTA CHANCE NA DISCURSIVA!</h4>
        <p><strong>Teoria do Risco Administrativo (Regra — Responsabilidade Objetiva):</strong> Pessoas jurídicas de direito público e de direito privado prestadoras de serviço público respondem objetivamente (independe de dolo ou culpa) pelos danos que seus agentes, <strong>nessa qualidade</strong>, causarem a terceiros, assegurado o <strong>direito de regresso</strong> contra o responsável nos casos de <strong>dolo ou culpa</strong> (responsabilidade subjetiva do agente).</p>
        <ul>
          <li><strong>Excludentes do nexo causal:</strong> culpa exclusiva da vítima, fato exclusivo de terceiro e caso fortuito/força maior. (Culpa concorrente apenas atenua/reduz a indenização!).</li>
          <li><strong>Teoria do Risco Integral (não admite excludentes):</strong> danos nucleares (art. 21, XXIII, d, CF), atentados terroristas em aeronaves brasileiras e danos ambientais (STJ).</li>
          <li><strong>Omissão Estatal:</strong> regra geral (Celso Antônio/STJ) = responsabilidade <strong>subjetiva</strong> (<em>faute du service</em> / culpa anônima); <strong>EXCEÇÃO (STF):</strong> omissão específica / dever de custódia (morte de detento em presídio — Tema 592; morte de aluno em escola pública) gera responsabilidade <strong>OBJETIVA</strong>!</li>
          <li><strong>Tese da Dupla Garantia (STF Tema 940):</strong> A ação indenizatória deve ser ajuizada contra o Estado ou a PJ prestadora de serviço público, sendo <strong>parte ilegítima o agente público</strong> autor do ato (que responde só em regresso!).</li>
          <li><strong>Operação Policial e Bala Perdida (STF Tema 1237 / ARE 1.382.159):</strong> O Estado responde objetivamente pela morte de vítima atingida por disparo de arma de fogo durante operação policial quando perícia inconclusiva não afastar a participação estatal (o ônus de provar que o projétil não partiu de agente público é do Estado!).</li>
        </ul>
        <h4>2. Controle da Administração Pública</h4>
        <ul>
          <li><strong>Controle Interno/Administrativo:</strong> exercido pela própria Administração (autotutela, recursos hierárquicos, controladorias). Analisa legalidade E mérito.</li>
          <li><strong>Controle Legislativo/Externo:</strong> Congresso Nacional / ALERJ com auxílio dos Tribunais de Contas (TCU / TCE-RJ — art. 71 CF). Inclui controle político (CPIs, sustação de atos normativos exorbitantes do Executivo — art. 49, V) e financeiro-orçamentário. <strong>STF (Tema 835):</strong> Contas de Prefeito (governo e gestão) são julgadas pela Câmara Municipal, com parecer prévio do TC.</li>
          <li><strong>Controle Judicial:</strong> sistema de jurisdição una (art. 5º, XXXV, CF). Controla <strong>legalidade e juridicidade</strong> (inclusive proporcionalidade/razoabilidade e desvio de finalidade), mas <strong>não substitui o mérito administrativo</strong>.</li>
        </ul>
      `,
      keyPoints: [
        "Tema 940 STF (Dupla Garantia): A vítima NÃO pode processar diretamente o policial militar em ação de responsabilidade civil do art. 37, §6º — deve acionar o Estado do RJ, que tem ação regressiva se houver dolo/culpa.",
        "Tema 1237 STF (Operação Policial / RJ!): Em confronto armado com participação policial, se a perícia for inconclusiva sobre a origem do disparo, o Estado responde OBJETIVAMENTE!",
        "Morte de preso sob custódia (Tema 592 STF): responsabilidade objetiva por omissão específica, salvo prova de que o Estado não tinha como evitar o suicídio/evento.",
        "Prescrição contra a Fazenda Pública: 5 anos (Decreto 20.910/1932 — STJ Tema 553)."
      ],
      cesgranrioTraps: [
        "Estatais exploradoras de atividade econômica (ex.: Banco do Brasil, Petrobras) NÃO seguem a responsabilidade objetiva do art. 37, §6º — seguem o Direito Privado (CC/CDC).",
        "O Tribunal de Contas NÃO integra o Poder Judiciário; é órgão auxiliar independente do Poder Legislativo e suas decisões de imputação de débito/multa têm eficácia de título executivo extrajudicial (art. 71, §3º)."
      ],
      jurisprudencia: [
        "STF Tema 940: A teor do art. 37, § 6º, da CF, a ação por danos causados por agente público deve ser ajuizada contra o Estado, não contra o agente diretamente.",
        "STF Tema 1237: O Estado é civilmente responsável pela morte de cidadão atingido por projétil de arma de fogo durante operação policial, se a perícia inconclusiva não afastar o nexo causal.",
        "Súmula Vinculante 3 (STF): Nos processos perante o TCU asseguram-se o contraditório e a ampla defesa quando da decisão puder resultar anulação ou revogação de ato administrativo que beneficie o interessado, excetuada a apreciação da legalidade do ato de concessão inicial de aposentadoria, reforma e pensão."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 37, § 6º",
          text: "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.",
          blanks: ["direito público", "prestadoras de serviços públicos", "nessa qualidade", "direito de regresso", "dolo ou culpa"]
        }
      ],
      links: [
        { label: "CF/88 — Art. 37, §6º e Arts. 70–75 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "adm-9",
      title: "Improbidade Administrativa (Lei 8.429/92 atualizada) e Lei Anticorrupção (Lei 12.846/13)",
      priority: "alta",
      editalItems: [
        "Improbidade Administrativa",
        "Lei Anticorrupção: Lei Federal nº 12.846/2013"
      ],
      summary: `
        <h4>1. Improbidade Administrativa (Lei 8.429/92 com redação da Lei 14.230/2021)</h4>
        <ul>
          <li><strong>Elemento Subjetivo (MUDANÇA RADICAL!):</strong> <strong>EXIGE-SE DOLO ESPECÍFICO</strong> (vontade livre e consciente de alcançar o resultado ilícito tipificado) em <strong>TODAS</strong> as modalidades! <strong>NÃO existe mais improbidade culposa!</strong> (STF Tema 1199: a revogação da modalidade culposa aplica-se a processos em curso sem trânsito em julgado!).</li>
          <li><strong>3 Modalidades:</strong> Art. 9º (<strong>Enriquecimento Ilícito</strong> — rol exemplificativo; suspensão de direitos políticos até 14 anos; multa até valor do acréscimo), Art. 10 (<strong>Prejuízo ao Erário</strong> — rol exemplificativo; suspensão até 12 anos; multa até valor do dano) e Art. 11 (<strong>Violação aos Princípios da Administração</strong> — <strong>ROL TAXATIVO</strong>! Sem perda da função nem suspensão de direitos políticos; multa até 24x a remuneração e proibição de contratar até 4 anos).</li>
          <li><strong>Legitimidade Ativa (STF ADI 7042/7043):</strong> Concorrente e disjuntiva entre <strong>Ministério Público</strong> e a <strong>Pessoa Jurídica interessada</strong> (o STF derrubou a exclusividade do MP!).</li>
          <li><strong>Prescrição (art. 23):</strong> <strong>8 anos</strong> contados da ocorrência do fato (ou do dia em que cessou a permanência), com <strong>prescrição intercorrente de 4 anos</strong> (metade do prazo) após causas interruptivas. <em>Ressarcimento ao erário por ato doloso de improbidade é IMPRESCRITÍVEL (STF Tema 897)!</em></li>
          <li><strong>ANPC:</strong> Admite-se Acordo de Não Persecução Civil (art. 17-B).</li>
        </ul>
        <h4>2. Lei Anticorrupção (Lei nº 12.846/2013)</h4>
        <p>Responsabilização <strong>OBJETIVA</strong>, nas esferas <strong>administrativa e civil</strong>, de <strong>Pessoas Jurídicas</strong> pela prática de atos lesivos contra a administração pública, nacional ou estrangeira.</p>
        <ul>
          <li><strong>Sanções Administrativas (art. 6º):</strong> multa de <strong>0,1% a 20% do faturamento bruto</strong> do último exercício anterior ao da instauração do PAR (nunca inferior à vantagem auferida; se impossível calcular, R$ 6 mil a R$ 60 milhões) + publicação extraordinária da decisão condenatória.</li>
          <li><strong>Sanções Judiciais (art. 19):</strong> perdimento de bens, suspensão/interdição parcial de atividades, dissolução compulsória da PJ e proibição de receber incentivos/subsídios/empréstimos públicos (1 a 5 anos).</li>
          <li><strong>Acordo de Leniência (art. 16):</strong> exige que a PJ seja a <strong>primeira</strong> a se manifestar, cesse envolvimento, admita participação e coopere. Reduz a multa em até <strong>2/3</strong> e isenta de publicação extraordinária e proibição de receber incentivos, mas <strong>NÃO exime da obrigação de reparar integralmente o dano</strong>!</li>
          <li><strong>Prescrição:</strong> <strong>5 anos</strong> da ciência da infração. Programa de integridade (<em>compliance</em>) atua como atenuante na dosimetria da multa.</li>
        </ul>
      `,
      keyPoints: [
        "Improbidade = responsabilidade SUBJETIVA (exige DOLO específico; não existe mais culpa!). Lei Anticorrupção = responsabilidade OBJETIVA de Pessoas Jurídicas.",
        "Art. 11 da LIA (princípios): ROL TAXATIVO e NÃO prevê perda da função pública nem suspensão dos direitos políticos!",
        "STF ADI 7042: Tanto o MP quanto a Pessoa Jurídica lesada têm legitimidade ativa para propor Ação de Improbidade.",
        "Acordo de Leniência (Lei 12.846/13): reduz multa em até 2/3, mas JAMAIS dispensa a reparação integral do dano."
      ],
      cesgranrioTraps: [
        "Pegadinha nº 1 da Cesgranrio: afirmar que ato de improbidade que causa prejuízo ao erário (art. 10) admite modalidade culposa — FALSO após a Lei 14.230/21!",
        "Pegadinha nº 2: dizer que só o Ministério Público pode propor ação de improbidade — FALSO! O STF (ADIs 7042 e 7043) restabeleceu a legitimidade concorrente do ente público lesado.",
        "A Lei Anticorrupção NÃO prevê sanções penais — apenas administrativas e civis."
      ],
      jurisprudencia: [
        "STF Tema 897: São imprescritíveis as ações de ressarcimento ao erário fundadas na prática de ato doloso tipificado na Lei de Improbidade Administrativa.",
        "STF Tema 1199: É necessária a comprovação de responsabilidade subjetiva (dolo) para a tipificação dos atos de improbidade administrativa; a Lei 14.230/21 é irretroativa quanto a decisões já transitadas em julgado."
      ],
      leiSeca: [
        {
          ref: "Lei 8.429/1992, Art. 1º, § 1º",
          text: "Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei, ressalvados tipos previstos em leis especiais.",
          blanks: ["condutas dolosas", "arts. 9º, 10 e 11"]
        },
        {
          ref: "Lei 12.846/2013, Art. 2º",
          text: "As pessoas jurídicas serão responsabilizadas objetivamente, nos âmbitos administrativo e civil, pelos atos lesivos previstos nesta Lei praticados em seu interesse ou benefício, exclusivo ou não.",
          blanks: ["objetivamente", "administrativo e civil", "interesse ou benefício"]
        }
      ],
      links: [
        { label: "Lei 8.429/1992 — Improbidade (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8429.htm" },
        { label: "Lei 12.846/2013 — Anticorrupção (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm" }
      ]
    },
    {
      id: "adm-10",
      title: "Infrações e Sanções Administrativas, LRF, LAI (12.527/11) e LGPD (13.709/18)",
      priority: "media",
      editalItems: [
        "Infrações e sanções administrativas: conceito, finalidades, sujeitos, princípios e classificação",
        "As infrações administrativas na Lei de Responsabilidade Fiscal",
        "Direito de acesso à informação: Lei nº 12.527/2011",
        "Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018)"
      ],
      summary: `
        <h4>1. Infrações e Sanções Administrativas & LRF (Lei 10.028/2000 + LC 101/2000)</h4>
        <p><strong>Direito Administrativo Sancionador:</strong> rege-se pelos princípios da legalidade/tipicidade, anterioridade, culpabilidade/pessoalidade, contraditório/ampla defesa, proporcionalidade e <em>non bis in idem</em>. <strong>Infrações na LRF (Lei 10.028/2000, art. 5º):</strong> deixar de divulgar ou enviar ao Legislativo/TC o Relatório de Gestão Fiscal; propor LDO sem anexo de metas fiscais; deixar de expedir ato de limitação de empenho; deixar de ordenar/promover redução de despesa total com pessoal acima do limite. Sanção: <strong>multa de 30% dos vencimentos anuais</strong> do agente, aplicada pelo Tribunal de Contas.</p>
        <h4>2. Lei de Acesso à Informação — LAI (Lei nº 12.527/2011)</h4>
        <ul>
          <li><strong>Regra:</strong> publicidade é o preceito geral e o sigilo é a exceção. O requerente <strong>NÃO precisa apresentar motivação</strong> (art. 10, §3º).</li>
          <li><strong>Prazos de Resposta (art. 11):</strong> acesso imediato; não sendo possível, até <strong>20 dias</strong>, prorrogáveis por mais <strong>10 dias</strong> mediante justificativa expressa. Recurso em caso de negativa: <strong>10 dias</strong>.</li>
          <li><strong>Classificação de Sigilo (art. 24 — prazos máximos):</strong> <strong>Ultrassecreta: 25 anos</strong> (renovável 1x por igual período em segurança da sociedade/Estado); <strong>Secreta: 15 anos</strong>; <strong>Reservada: 5 anos</strong>.</li>
          <li><strong>Informações Pessoais (art. 31):</strong> acesso restrito por prazo máximo de <strong>100 anos</strong> a contar da data de produção (independentemente de classificação de sigilo).</li>
          <li><strong>Vedação absoluta de sigilo (art. 21):</strong> NÃO pode ser negado acesso à informação necessária à tutela judicial ou administrativa de direitos fundamentais, nem sobre <strong>violações de direitos humanos</strong> praticadas por agentes públicos!</li>
        </ul>
        <h4>3. LGPD (Lei nº 13.709/2018)</h4>
        <ul>
          <li><strong>Exceção crucial para a PMERJ (Art. 4º, III):</strong> A LGPD <strong>NÃO se aplica</strong> ao tratamento de dados pessoais realizado para fins exclusivos de <strong>segurança pública</strong>, defesa nacional, segurança do Estado ou atividades de investigação e repressão de infrações penais (que serão regidos por legislação específica, observados o devido processo legal e os princípios gerais de proteção).</li>
          <li><strong>Conceitos-chave:</strong> Dado pessoal (identifica/identificável), <strong>Dado pessoal sensível</strong> (origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico), Dado anonimizado (não é dado pessoal, salvo reversão).</li>
          <li><strong>Agentes de Tratamento:</strong> <strong>Controlador</strong> (toma decisões), <strong>Operador</strong> (trata em nome do controlador) e <strong>Encarregado/DPO</strong> (canal de comunicação com titulares e ANPD). Autoridade fiscalizadora: <strong>ANPD</strong> (autarquia de natureza especial).</li>
        </ul>
      `,
      keyPoints: [
        "LAI — Prazos de Sigilo: Ultrassecreta 25 anos | Secreta 15 anos | Reservada 5 anos | Pessoais 100 anos.",
        "LAI — Pedido de informação: prazo de 20 dias (+10 prorrogáveis) e VEDADA exigência de motivação!",
        "LGPD Art. 4º, III: NÃO se aplica a tratamento para fins exclusivos de segurança pública e investigação criminal (pegadinha clássica em prova policial!).",
        "Infração administrativa à LRF (Lei 10.028/2000, art. 5º): multa de 30% dos vencimentos anuais, julgada pelo Tribunal de Contas."
      ],
      cesgranrioTraps: [
        "Na LAI, informações sobre violações de direitos humanos por agentes públicos JAMAIS podem ser classificadas como sigilosas!",
        "Na LGPD, o Poder Público dispensa consentimento do titular quando trata dados para execução de políticas públicas previstas em lei ou regulamento (art. 7º, III), mas continua obrigado à transparência e finalidade."
      ],
      jurisprudencia: [
        "STF (ADI 6.387 / EC 115/2022): A proteção de dados pessoais, inclusive nos meios digitais, é direito fundamental autônomo (art. 5º, LXXIX, CF/88)."
      ],
      leiSeca: [
        {
          ref: "Lei 12.527/2011 (LAI), Art. 24, § 1º",
          text: "Os prazos máximos de restrição de acesso à informação vigoram a partir da data de sua produção e são os seguintes: ultrassecreta: 25 anos; secreta: 15 anos; reservada: 5 anos.",
          blanks: ["25 anos", "15 anos", "5 anos"]
        },
        {
          ref: "Lei 13.709/2018 (LGPD), Art. 4º, III",
          text: "Esta Lei não se aplica ao tratamento de dados pessoais realizado para fins exclusivos de segurança pública, defesa nacional, segurança do Estado, ou atividades de investigação e repressão de infrações penais.",
          blanks: ["não se aplica", "segurança pública", "investigação e repressão de infrações penais"]
        }
      ],
      links: [
        { label: "Lei 12.527/2011 — LAI (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm" },
        { label: "Lei 13.709/2018 — LGPD (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" }
      ]
    }
  ]
});
