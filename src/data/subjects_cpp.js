window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "cpp",
  name: "Direito Processual Penal",
  shortName: "Proc. Penal",
  icon: "🏛️",
  color: "#7c3aed",
  examWeight: "15 questões objetivas + 1 questão discursiva (5 pts)",
  discursiva: true,
  modules: [
    {
      id: "cpp-1",
      title: "Princípios, Sistemas Processuais e Aplicação da Lei Processual Penal",
      priority: "media",
      editalItems: [
        "Princípios aplicáveis ao Direito Processual Penal",
        "Sistemas Processuais Penais",
        "Aplicação da lei processual penal no tempo, no espaço e em relação às pessoas",
        "Disposições preliminares do CPP; aplicação e interpretação"
      ],
      summary: `
        <h4>1. Sistema Acusatório (Art. 3º-A do CPP — Pacote Anticrime!)</h4>
        <p>O processo penal brasileiro tem estrutura <strong>ACUSATÓRIA</strong> (separação entre funções de acusar, defender e julgar), sendo vedada a iniciativa do juiz na fase de investigação e a substituição da atuação probatória do órgão de acusação. <strong>Juiz das Garantias (arts. 3º-B a 3º-F — STF ADIs 6298/6299/6300/6305):</strong> julgado <strong>CONSTITUCIONAL</strong> pelo STF (2023), com competência que cessa com o <em>oferecimento</em> da denúncia (e NÃO se aplica ao Tribunal do Júri, violência doméstica, JECRIM e competência originária de tribunais!).</p>
        <h4>2. Princípios Fundamentais</h4>
        <p><strong>Presunção de Inocência / Não Culpabilidade</strong> (art. 5º, LVII CF — STF ADCs 43/44/54: execução da pena só após trânsito em julgado, <em>SALVO condenação pelo Tribunal do Júri, em que o STF no Tema 1068/2024 admitiu execução imediata!</em>), <strong>Devido Processo Legal</strong>, <strong>Contraditório e Ampla Defesa</strong> (autodefesa + defesa técnica; <strong>Súmula 523 STF:</strong> falta de defesa = nulidade absoluta; deficiência = nulidade relativa, exige prejuízo!), <strong><em>Nemo Tenetur se Detegere</em></strong> (direito ao silêncio e não autoincriminação), <strong>Juiz Natural</strong>, <strong>Publicidade</strong> e <strong>Duração Razoável do Processo</strong>.</p>
        <h4>3. Lei Processual no Tempo e no Espaço (Arts. 1º–3º CPP)</h4>
        <ul>
          <li><strong>Tempo (art. 2º — Princípio da Aplicação Imediata / <em>Tempus Regit Actum</em>):</strong> aplica-se <strong>desde logo</strong>, sem prejuízo da validade dos atos realizados sob a vigência da lei anterior (mesmo que mais gravosa, se for norma <em>puramente processual</em>! Se for <strong>norma mista/híbrida</strong> com conteúdo penal, segue a irretroatividade benéfica do art. 5º, XL CF!).</li>
          <li><strong>Espaço (art. 1º — Territorialidade):</strong> aplica-se em todo o território brasileiro, ressalvados tratados/convenções, Justiça Militar, crimes de responsabilidade, etc.</li>
          <li><strong>Interpretação (art. 3º):</strong> admite <strong>interpretação extensiva, aplicação analógica</strong> (mesmo em prejuízo, se norma puramente processual!) e suplemento dos princípios gerais de direito.</li>
        </ul>
      `,
      keyPoints: [
        "Art. 2º CPP: Lei processual penal pura tem aplicação IMEDIATA (tempus regit actum), respeitados os atos já praticados.",
        "Art. 3º CPP: Processo Penal ADMITE interpretação extensiva e analogia!",
        "STF (ADIs do Juiz das Garantias): Juiz das Garantias é CONSTITUCIONAL, mas NÃO se aplica ao Júri, Lei Maria da Penha e JECRIM.",
        "STF Tema 1068 (2024): A soberania dos veredictos do Tribunal do Júri autoriza a execução imediata de condenação imposta pelo Conselho de Sentença!"
      ],
      cesgranrioTraps: [
        "Não confundir Lei Penal (retroage só para beneficiar) com Lei Processual Penal pura (aplica-se de imediato — art. 2º CPP)!",
        "Súmula 523 STF: FALTA de defesa = nulidade absoluta; DEFICIÊNCIA da defesa = nulidade relativa (só anula se houver prova de prejuízo!)."
      ],
      jurisprudencia: [
        "STF (Tema 1068 — 2024): A soberania dos veredictos do Tribunal do Júri autoriza a imediata execução de condenação imposta pelo corpo de jurados.",
        "Súmula 523 (STF): No processo penal, a falta da defesa constitui nulidade absoluta, mas a sua deficiência só o anulará se houver prova de prejuízo para o réu."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 2º e Art. 3º-A",
          text: "A lei processual penal aplicar-se-á desde logo, sem prejuízo da validade dos atos realizados sob a vigência da lei anterior. O processo penal terá estrutura acusatória, vedadas a iniciativa do juiz na fase de investigação e a substituição da atuação probatória do órgão de acusação.",
          blanks: ["desde logo", "estrutura acusatória", "iniciativa do juiz"]
        }
      ],
      links: [
        { label: "CPP — Arts. 1º a 3º-F (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-2",
      title: "Inquérito Policial, Arquivamento e Acordo de Não Persecução Penal (ANPP)",
      priority: "alta",
      editalItems: [
        "Inquérito policial",
        "Arquivamento e desarquivamento do inquérito policial e de peças de informação",
        "Acordo de não persecução penal (ANPP)"
      ],
      summary: `
        <h4>1. Inquérito Policial (Arts. 4º–23 CPP)</h4>
        <p><strong>Características (DE-SO-DI-O-I-I):</strong> <strong>Dispensável</strong> (MP pode denunciar com outras peças de informação), <strong>Escrito</strong>, <strong>Sigiloso</strong> (<strong>Súmula Vinculante 14:</strong> defensor tem amplo acesso aos elementos <em>já documentados</em>, mas NÃO às diligências em andamento!), <strong>Oficioso</strong> (ação pública incondicionada), <strong>Oficial</strong> (órgão oficial), <strong>Inquisitivo</strong> (sem contraditório pleno), <strong>Indisponível</strong> (<strong>art. 17: delegado NUNCA pode arquivar IP!</strong>) e <strong>Discricionário</strong> (delegado decide diligências, mas requisição do juiz/MP é obrigatória).</p>
        <p><strong>Prazos de Conclusão (art. 10 CPP — regra geral):</strong> <strong>10 dias</strong> (indiciado preso — prorrogável 1x por +15 dias pelo Juiz das Garantias, art. 3º-B, §2º!) ou <strong>30 dias</strong> (solto, prorrogável). <em>Exceções:</em> Justiça Federal (15+15 preso / 30 solto); Lei de Drogas (30 preso / 90 solto, duplicáveis); IPM (20 preso / 40+20 solto).</p>
        <p><strong>Arquivamento (Art. 28 CPP — Nova Redação Pacote Anticrime + STF ADI 6298/6305):</strong> O MP promove o arquivamento e submete ao <strong>controle judicial</strong> (o STF deu interpretação conforme mantendo a homologação judicial!), comunicando vítima, investigado e autoridade policial; vítima pode requerer revisão à instância revisora do MP em <strong>30 dias</strong>. <strong>Desarquivamento (art. 18 + Súmula 524 STF):</strong> só com <strong>notícia de novas provas</strong> (salvo se arquivado por atipicidade ou extinção da punibilidade, que faz coisa julgada material!). <strong>Art. 14-A CPP:</strong> Policial investigado por uso da força letal no exercício profissional tem direito a defensor constituído (ou da corporação/Estado) em 48 horas!</p>
        <h4>2. Acordo de Não Persecução Penal — ANPP (Art. 28-A CPP — Pacote Anticrime)</h4>
        <ul>
          <li><strong>Requisitos Cumulativos:</strong> (i) não ser caso de arquivamento; (ii) investigado <strong>confessar formal e circunstancialmente</strong> a infração; (iii) infração cometida <strong>SEM violência ou grave ameaça</strong>; (iv) pena mínima <strong>INFERIOR a 4 anos</strong> (consideradas causas de aumento/diminuição).</li>
          <li><strong>Vedações (§2º):</strong> se couber transação penal (JECRIM), se reincidente ou criminoso habitual, se beneficiado nos últimos 5 anos por ANPP/transação/sursis processual, ou em <strong>crimes de violência doméstica/familiar ou contra a mulher por razões do sexo feminino</strong>!</li>
          <li><strong>Homologação:</strong> pelo juiz em audiência (verifica voluntariedade e legalidade). Cumprido integralmente → <strong>extinção da punibilidade</strong> (não gera reincidência nem maus antecedentes!).</li>
        </ul>
      `,
      keyPoints: [
        "Art. 17 CPP: A autoridade policial NUNCA pode mandar arquivar autos de inquérito!",
        "Súmula Vinculante 14: Defensor tem acesso aos elementos JÁ DOCUMENTADOS no IP (não às diligências ainda em curso, como interceptação ativa!).",
        "Art. 14-A CPP (Pacote Anticrime): PM investigado por uso de força letal em serviço deve ser citado para constituir defensor em 48h (ou a instituição/Estado indica).",
        "ANPP (art. 28-A): confissão formal + crime SEM violência/grave ameaça + pena MÍNIMA INFERIOR a 4 anos (vedado na Lei Maria da Penha!)."
      ],
      cesgranrioTraps: [
        "Súmula 524 STF: Arquivado o IP por falta de base para denúncia, a ação penal NÃO pode ser iniciada sem NOVAS PROVAS!",
        "No ANPP, o requisito de pena é pena MÍNIMA INFERIOR a 4 anos (se a pena mínima for exatamente 4 anos — ex.: roubo ou estupro — NÃO cabe ANPP!)."
      ],
      jurisprudencia: [
        "Súmula Vinculante 14 (STF): É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, já documentados em procedimento investigatório, digam respeito ao exercício do direito de defesa.",
        "STF (HC 185.913 — 2024): O ANPP é aplicável a processos em curso na entrada em vigor do Pacote Anticrime, desde que ainda sem trânsito em julgado."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 28-A, caput (ANPP)",
          text: "Não sendo caso de arquivamento e tendo o investigado confessado formal e circunstancialmente a prática de infração penal sem violência ou grave ameaça e com pena mínima inferior a 4 anos, o Ministério Público poderá propor acordo de não persecução penal.",
          blanks: ["confessado formal e circunstancialmente", "sem violência ou grave ameaça", "pena mínima inferior a 4 anos"]
        }
      ],
      links: [
        { label: "CPP — Arts. 4º a 28-A (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-3",
      title: "Ação Penal: Pública, Privada e Privada Subsidiária da Pública",
      priority: "media",
      editalItems: [
        "Ação penal pública, privada e privada subsidiária da pública",
        "Características e disposições aplicáveis às diferentes espécies"
      ],
      summary: `
        <h4>1. Espécies e Princípios</h4>
        <table>
          <tr><th>Espécie</th><th>Titular / Peça</th><th>Princípios</th><th>Prazos / Particularidades</th></tr>
          <tr><td><strong>Pública Incondicionada</strong></td><td>MP / Denúncia</td><td>Obrigatoriedade, Indisponibilidade, Oficialidade, Divisibilidade (STF/STJ)</td><td>Denúncia: <strong>5 dias</strong> (réu preso) ou <strong>15 dias</strong> (réu solto) — art. 46 CPP.</td></tr>
          <tr><td><strong>Pública Condicionada</strong></td><td>MP / Denúncia</td><td>Mesmos + exige Representação da vítima ou Requisição do Ministro da Justiça</td><td>Representação: <strong>6 meses</strong> (decadencial) do conhecimento da autoria; retratável até o <strong>oferecimento</strong> da denúncia (na LMP: até o <em>recebimento</em>, em audiência especial!).</td></tr>
          <tr><td><strong>Privada Exclusiva</strong></td><td>Querelante / Queixa-Crime</td><td>Oportunidade/Conveniência, Disponibilidade, <strong>Indivisibilidade</strong> (art. 48)</td><td>Prazo decadencial de <strong>6 meses</strong>. Admite renúncia (antes da queixa), perdão (depois, exige aceitação — bilateral!) e perempção (art. 60).</td></tr>
          <tr><td><strong>Privada Subsidiária da Pública</strong></td><td>Ofendido (art. 5º, LIX CF e art. 29 CPP)</td><td>Só cabe em caso de <strong>INÉRCIA</strong> do MP (NÃO cabe se MP pediu arquivamento!)</td><td>MP pode aditar, repudiar, oferecer denúncia substitutiva e retomar a ação em caso de negligência do querelante!</td></tr>
        </table>
      `,
      keyPoints: [
        "Retratação da representação: regra (art. 25 CPP) = até o OFERECIMENTO da denúncia; Lei Maria da Penha (art. 16) = até o RECEBIMENTO da denúncia, perante o juiz em audiência!",
        "Ação Privada Subsidiária da Pública só cabe na INÉRCIA do MP (jamais contra pedido de arquivamento!).",
        "Na Ação Penal Privada vigora a INDIVISIBILIDADE (renúncia ou perdão concedido a um estende-se a todos — arts. 48, 49 e 51 CPP)."
      ],
      cesgranrioTraps: [
        "Perdão do ofendido (ação privada) é ato BILATERAL (não produz efeito se o querelado recusar — art. 51 CPP)! Renúncia é ato UNILATERAL (antes da queixa).",
        "Súmula 714 STF: É concorrente a legitimidade do ofendido (mediante queixa) e do MP (condicionada à representação) para crime contra a honra de servidor público em razão do exercício da função!"
      ],
      jurisprudencia: [
        "Súmula 714 (STF): É concorrente a legitimidade do ofendido, mediante queixa, e do Ministério Público, condicionada à representação do ofendido, para a ação penal por crime contra a honra de servidor público em razão do exercício de suas funções."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 25 e Art. 29",
          text: "A representação será irretratável, depois de oferecida a denúncia. Será admitida ação privada nos crimes de ação pública, se esta não for intentada no prazo legal.",
          blanks: ["irretratável", "oferecida a denúncia", "não for intentada no prazo legal"]
        }
      ],
      links: [
        { label: "CPP — Arts. 24 a 62 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-4",
      title: "Competência, Conexão, Continência, Questões e Processos Incidentes",
      priority: "media",
      editalItems: [
        "Competência; conexão e continência",
        "Questões prejudiciais, exceções, medidas assecuratórias (DL 3.240/41), incidente de falsidade e sanidade mental"
      ],
      summary: `
        <h4>1. Competência Penal (Arts. 69–91 CPP)</h4>
        <ul>
          <li><strong>Regra Territorial (art. 70):</strong> <strong>Teoria do RESULTADO</strong> — lugar em que se <strong>consumou</strong> a infração (ou, na tentativa, onde foi praticado o último ato de execução!). <em>Exceção JECRIM (art. 63, Lei 9.099/95):</em> lugar em que foi praticada a infração (atividade). <em>Exceção Estelionato por transferência bancária/Pix (art. 70, §4º — Lei 14.155/21):</em> local do <strong>domicílio da vítima</strong>!</li>
          <li><strong>Foro por Prerrogativa de Função (STF AP 937 + revisão 2025):</strong> aplica-se aos crimes praticados <strong>no exercício do cargo e em razão das funções</strong> (mantido o foro mesmo após o término do mandato quanto a crimes funcionais cometidos durante o cargo — STF HC 232.627/2025!).</li>
          <li><strong>Conexão (art. 76) e Continência (art. 77):</strong> reúnem processos (<em>vis attractiva</em>): Júri prevalece sobre juiz singular; jurisdição especial prevalece sobre comum; <strong>NUNCA se reúne</strong> Justiça Comum com <strong>Justiça Militar</strong> nem com Justiça da Infância/Juventude (art. 79 — separação obrigatória!). <strong>Súmula 122 STJ:</strong> compete à Justiça Federal julgar crimes conexos de competência federal e estadual!</li>
        </ul>
        <h4>2. Questões e Processos Incidentes (Arts. 92–154 CPP)</h4>
        <ul>
          <li><strong>Questões Prejudiciais:</strong> <strong>Obrigatória (art. 92)</strong> — estado civil das pessoas (ex.: bigamia) — suspende obrigatoriamente o processo criminal e a prescrição! <strong>Facultativa (art. 93)</strong> — questão cível de difícil solução.</li>
          <li><strong>Exceções (art. 95):</strong> suspeição (precede todas!), incompetência, litispendência, ilegitimidade de parte e coisa julgada.</li>
          <li><strong>Medidas Assecuratórias (Cautelares Reais):</strong> <strong>Sequestro</strong> (bens adquiridos com proventos da infração — imóveis ou móveis), <strong>Hipoteca Legal</strong> (imóveis lícitos do réu para indenizar vítima) e <strong>Arresto</strong> (móveis lícitos ou prévio à hipoteca). <strong>DL 3.240/1941:</strong> sequestro especial de quaisquer bens (mesmo lícitos!) em crimes que causam prejuízo à Fazenda Pública!</li>
          <li><strong>Incidente de Falsidade (arts. 145–148)</strong> e <strong>Incidente de Sanidade Mental (arts. 149–154):</strong> exame médico-legal (prazo 45 dias), suspende o processo mas NÃO suspende o inquérito!</li>
        </ul>
      `,
      keyPoints: [
        "Competência territorial no CPP (art. 70) = Teoria do RESULTADO (onde se consumou)! No Estelionato por Pix/transferência (art. 70, §4º) = domicílio da VÍTIMA!",
        "Art. 79, I CPP: NUNCA há reunião de processos entre Justiça Comum e Justiça Militar (separação obrigatória!).",
        "Súmula 122 STJ: Conexão entre crime federal e estadual = tudo vai para a Justiça Federal.",
        "Sequestro do CPP = bens ILÍCITOS (proventos do crime). Hipoteca Legal/Arresto = bens LÍCITOS. DL 3.240/41 (prejuízo à Fazenda) = sequestro atinge até bens LÍCITOS!"
      ],
      cesgranrioTraps: [
        "Não confundir Lugar do Crime no CP (art. 6º — Ubiquidade) com Competência Territorial no CPP (art. 70 — Resultado)!",
        "Súmula 706 STF: É RELATIVA a nulidade decorrente da inobservância da competência penal por prevenção."
      ],
      jurisprudencia: [
        "Súmula 122 (STJ): Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual, não se aplicando a regra do art. 78, II, 'a', do CPP.",
        "Súmula 704 (STF): Não viola as garantias do juiz natural, da ampla defesa e do devido processo legal a atração por continência ou conexão do processo do corréu ao foro por prerrogativa de função de um dos denunciados."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 70, caput e § 4º",
          text: "A competência será, de regra, determinada pelo lugar em que se consumar a infração, ou, no caso de tentativa, pelo lugar em que for praticado o último ato de execução. Nos crimes previstos no art. 171 do Código Penal, quando praticados mediante depósito, emissão de cheques sem suficiente provisão de fundos ou transferência de valores, a competência será definida pelo local do domicílio da vítima.",
          blanks: ["consumar a infração", "último ato de execução", "domicílio da vítima"]
        }
      ],
      links: [
        { label: "CPP — Arts. 69 a 154 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-5",
      title: "Teoria Geral da Prova, Cadeia de Custódia, Meios de Prova e Obtenção",
      priority: "alta",
      editalItems: [
        "Teoria Geral e Admissibilidade da Prova",
        "Meios de prova, meios de obtenção da prova, provas em espécie",
        "Provas inominadas e provas atípicas"
      ],
      summary: `
        <h4>1. Sistemas de Valoração, Ônus e Provas Ilícitas (Arts. 155–157 CPP)</h4>
        <ul>
          <li><strong>Sistema do Livre Convencimento Motivado (art. 155):</strong> juiz não pode fundamentar condenação <em>exclusivamente</em> nos elementos informativos colhidos no inquérito (ressalvadas provas cautelares, não repetíveis e antecipadas!).</li>
          <li><strong>Provas Ilícitas (art. 157):</strong> violam normas constitucionais/legais → devem ser <strong>desentranhadas</strong> do processo. <strong>Ilícitas por Derivação (§1º — Frutos da Árvore Envenenada):</strong> também inadmissíveis, <strong>SALVO</strong> <strong>Fonte Independente</strong> ou <strong>Descoberta Inevitável</strong>! <strong>Art. 157, §5º (Pacote Anticrime):</strong> juiz que conheceu da prova ilícita não pode proferir sentença (<em>STF declarou este §5º INCONSTITUCIONAL na ADI 6298!</em>).</li>
        </ul>
        <h4>2. Cadeia de Custódia (Arts. 158-A a 158-F — Pacote Anticrime — TOP DISCURSIVA PMERJ!)</h4>
        <p>Conjunto de procedimentos para manter e documentar a história cronológica do vestígio (<strong>10 etapas do art. 158-B:</strong> Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte, Recebimento, Processamento, Armazenamento e Descarte). O <strong>policial militar</strong> que chega primeiro ao local é o primeiro responsável pelo <strong>isolamento e preservação</strong> (art. 158-C)! <strong>STJ:</strong> a quebra da cadeia de custódia NÃO gera nulidade automática em regra — impacta a valoração/confiabilidade da prova, salvo se comprometida sua autenticidade.</p>
        <h4>3. Provas em Espécie Mais Cobradas (Foco Policial!)</h4>
        <ul>
          <li><strong>Exame de Corpo de Delito (art. 158):</strong> indispensável nas infrações que deixam vestígios, <strong>não podendo supri-lo a confissão</strong>! (Desaparecidos os vestígios, prova testemunhal supre — art. 167). Realizado por <strong>1 perito oficial</strong> (ou 2 pessoas idôneas com diploma superior na falta — art. 159).</li>
          <li><strong>Interrogatório (arts. 185–196):</strong> último ato da instrução; direito ao silêncio (não pode ser interpretado em prejuízo da defesa!).</li>
          <li><strong>Testemunhas (arts. 202–225):</strong> cônjuge/ascendente/descendente/irmão podem recusar depor (salvo impossibilidade de obter prova de outro modo — art. 206; não prestam compromisso!). <strong>Depoimento de policiais</strong> tem pleno valor probatório quando harmônico com demais provas (STJ).</li>
          <li><strong>Reconhecimento de Pessoas (Art. 226 CPP — REVIRAVOLTA STJ!):</strong> O STJ (HC 598.886 / REsp 1.953.602) decidiu que as formalidades do art. 226 (descrição prévia + alinhamento com semelhantes + auto pormenorizado) são <strong>OBRIGATÓRIAS</strong> (não mera recomendação!), sob pena de <strong>invalidade do reconhecimento</strong> (inclusive fotográfico!).</li>
          <li><strong>Busca Domiciliar (art. 240–245) e Busca Pessoal (art. 244 — STJ RHC 158.580):</strong> Busca pessoal independe de mandado quando há prisão ou <strong>fundada suspeita</strong> — o STJ exige elementos objetivos concretos (<em>"tirocínio policial" ou nervosismo isolado, ou denúncia anônima desacompanhada de diligências prévias, NÃO bastam!</em>).</li>
        </ul>
      `,
      keyPoints: [
        "STF (ADI 6298): Declarou INCONSTITUCIONAL o art. 157, §5º (que impedia o juiz que conheceu a prova ilícita de julgar).",
        "Cadeia de Custódia (arts. 158-A a 158-F): 10 etapas — inicia-se com a preservação do local de crime ou procedimentos policiais/periciais!",
        "STJ (Art. 226 CPP): Inobservância das formalidades no reconhecimento pessoal ou fotográfico torna-o INVÁLIDO como prova de autoria!",
        "STJ (Art. 244 CPP): Busca pessoal/veicular sem mandado exige FUNDADA SUSPEITA baseada em fatos objetivos concretos (não basta intuição subjetiva ou denúncia anônima isolada!)."
      ],
      cesgranrioTraps: [
        "A confissão do acusado JAMAIS supre o exame de corpo de delito nas infrações que deixam vestígios (art. 158 CPP)!",
        "A prova ilícita por derivação É ADMITIDA excepcionalmente quando demonstrada Fonte Independente ou Descoberta Inevitável (art. 157, §§1º e 2º)."
      ],
      jurisprudencia: [
        "STJ (HC 598.886): O procedimento do art. 226 do CPP constitui garantia mínima de validade do reconhecimento pessoal ou fotográfico.",
        "STJ (RHC 158.580): A fundada suspeita para busca pessoal (art. 244 CPP) exige indícios concretos e objetivos, não bastando subjetivismo ou denúncia anônima isolada."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 158 e Art. 244",
          text: "Quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão do acusado. A busca pessoal independerá de mandado, no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito.",
          blanks: ["exame de corpo de delito", "confissão do acusado", "fundada suspeita"]
        }
      ],
      links: [
        { label: "CPP — Arts. 155 a 250 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-6",
      title: "Prisões (Flagrante, Preventiva, Temporária), Cautelares, Audiência de Custódia, Sujeitos e Sentença",
      priority: "alta",
      editalItems: [
        "Sujeitos do processo: Juiz, MP, Acusado, Defensor, Assistentes e Auxiliares",
        "Prisão: flagrante, preventiva e temporária; liberdade; cautelares diversas, fiança, domiciliar e audiência de custódia",
        "Citação, notificação, intimação e sentença"
      ],
      summary: `
        <h4>1. Prisão em Flagrante (Arts. 301–310 CPP) — TEMA CENTRAL CFO PMERJ!</h4>
        <ul>
          <li><strong>Art. 301:</strong> Qualquer do povo <strong>PODE</strong> (flagrante facultativo); autoridades policiais e seus agentes <strong>DEVEM</strong> (flagrante obrigatório/compulsório).</li>
          <li><strong>Espécies (art. 302):</strong> <strong>Próprio</strong> (está cometendo ou acaba de cometer), <strong>Impróprio / Quase-flagrante</strong> (perseguido logo após, em situação que faça presumir ser autor) e <strong>Presumido / Ficto</strong> (encontrado logo depois com instrumentos/armas/objetos). <em>Flagrante Preparado/Provocado = crime impossível (Súmula 145 STF); Flagrante Esperado = lícito; Flagrante Forjado = crime de abuso de autoridade!</em></li>
          <li><strong>Audiência de Custódia (Art. 310 — Pacote Anticrime):</strong> Em até <strong>24 horas</strong> após a prisão, o juiz deve promover audiência com MP e defesa para: I) <strong>relaxar</strong> prisão ilegal; II) <strong>converter</strong> em preventiva (<em>ATENÇÃO STJ/STF: juiz NÃO pode converter de ofício — exige requerimento do MP, querelante, assistente ou representação da autoridade policial!</em>); III) conceder <strong>liberdade provisória</strong>.</li>
        </ul>
        <h4>2. Prisão Preventiva (Arts. 311–316) e Temporária (Lei 7.960/89)</h4>
        <ul>
          <li><strong>Preventiva:</strong> NUNCA pode ser decretada <strong>de ofício</strong> pelo juiz (art. 311 — Pacote Anticrime)! Pressupostos (<em>fumus comissi delicti</em> + <em>periculum libertatis</em>: garantia da ordem pública, ordem econômica, conveniência da instrução ou aplicação da lei penal — com fatos novos/contemporâneos!). Admissibilidade (art. 313): crime doloso com pena máx. > 4 anos, reincidente em doloso, violência doméstica contra mulher/criança/idoso/PCD, dúvida sobre identidade civil. <strong>Revisão obrigatória a cada 90 dias</strong> (art. 316, parágrafo único — não gera soltura automática se atrasar, STF!).</li>
          <li><strong>Temporária (Lei 7.960/89):</strong> SÓ na fase de <strong>inquérito policial</strong>; nunca de ofício (só requerimento MP ou representação delegado); <strong>rol taxativo</strong> de crimes graves; prazo: <strong>5 dias (+5)</strong> ou <strong>30 dias (+30)</strong> em crimes hediondos/equiparados! (STF ADIs 3360/4109: exige todos os requisitos cumulativos + contemporaneidade).</li>
          <li><strong>Fiança (art. 322):</strong> Delegado pode arbitrar fiança apenas em infrações com pena máxima <strong>não superior a 4 anos</strong>!</li>
          <li><strong>Prisão Domiciliar (art. 318/318-A):</strong> > 80 anos, extremamente debilitado, imprescindível aos cuidados de menor de 6 anos/PCD, gestante, mulher com filho até 12 anos (regra do art. 318-A, salvo crime com violência/grave ameaça ou contra o próprio filho!).</li>
        </ul>
        <h4>3. Citação, Intimação e Sentença (Arts. 351–393 CPP)</h4>
        <p><strong>Citação do Militar (art. 358):</strong> por intermédio do <strong>chefe do respectivo serviço</strong>! <strong>Art. 366:</strong> citado por edital que não comparece nem constitui advogado → <strong>suspende o processo e o prazo prescricional</strong> (Súmula 455 STJ: produção antecipada de provas exige urgência concreta!). <strong>Sentença:</strong> <em>Emendatio Libelli</em> (art. 383 — juiz muda só a capitulação jurídica, sem mudar fatos) vs. <em>Mutatio Libelli</em> (art. 384 — surgem fatos novos → MP deve aditar a denúncia; <strong>Súmula 453 STF:</strong> não cabe em 2º grau!).</p>
      `,
      keyPoints: [
        "Art. 311 CPP (Pacote Anticrime): O juiz NUNCA pode decretar prisão preventiva DE OFÍCIO — nem converter flagrante em preventiva de ofício (STJ/STF)!",
        "Prazo da Audiência de Custódia: até 24 horas após a realização da prisão (art. 310 CPP).",
        "Prisão Temporária: SÓ no inquérito! Prazo: 5+5 dias (comuns) ou 30+30 dias (hediondos/equiparados).",
        "Delegado só arbitra fiança em crimes com pena máxima <= 4 anos (art. 322 CPP). E NUNCA arbitra no descumprimento de medida protetiva (art. 24-A LMP)!"
      ],
      cesgranrioTraps: [
        "Relaxamento = prisão ILEGAL. Revogação = prisão legal cujos motivos cessaram. Liberdade Provisória = prisão em flagrante legal que não exige conversão em preventiva.",
        "Revisão da preventiva a cada 90 dias (art. 316, § único): a extrapolação do prazo NÃO acarreta revogação automática da prisão (STF)!"
      ],
      jurisprudencia: [
        "STF (ADIs 3.360 e 4.109): A prisão temporária exige imprescindibilidade para o inquérito + fundadas razões de autoria em crime do rol taxativo + fatos contemporâneos.",
        "Súmula 453 (STF): Não se aplicam à segunda instância o art. 384 e parágrafo único do CPP (mutatio libelli)."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 310, caput (Audiência de Custódia)",
          text: "Após receber o auto de prisão em flagrante, no prazo máximo de até 24 horas após a realização da prisão, o juiz deverá promover audiência de custódia com a presença do acusado, seu advogado constituído ou membro da Defensoria Pública e o membro do Ministério Público.",
          blanks: ["24 horas", "audiência de custódia", "Ministério Público"]
        },
        {
          ref: "CPP, Art. 311 (Preventiva)",
          text: "Em qualquer fase da investigação policial ou do processo penal, caberá a prisão preventiva decretada pelo juiz, a requerimento do Ministério Público, do querelante ou do assistente, ou por representação da autoridade policial.",
          blanks: ["requerimento do Ministério Público", "representação da autoridade policial"]
        }
      ],
      links: [
        { label: "CPP — Arts. 282 a 393 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-7",
      title: "Procedimentos: Comum (Ordinário, Sumário, Sumaríssimo/JECRIM), Maria da Penha, Henry Borel e Funcionários Públicos",
      priority: "media",
      editalItems: [
        "Teoria Geral do Procedimento; Ordinário, Sumário e Sumaríssimo",
        "Procedimento dos Juizados Especiais Criminais (Lei nº 9.099/1995)",
        "Procedimento na Lei Maria da Penha (11.340/06) e Lei Henry Borel (14.344/22)",
        "Processo e julgamento dos crimes de responsabilidade dos funcionários públicos"
      ],
      summary: `
        <h4>1. Procedimento Comum (Art. 394 CPP)</h4>
        <table>
          <tr><th>Rito</th><th>Critério (Pena Máxima)</th><th>Testemunhas</th><th>Prazo Audiência</th></tr>
          <tr><td><strong>Ordinário</strong></td><td>Igual ou superior a <strong>4 anos</strong></td><td>Até 8 por fato</td><td>60 dias</td></tr>
          <tr><td><strong>Sumário</strong></td><td>Inferior a 4 anos (e > 2 anos)</td><td>Até 5 por fato</td><td>30 dias</td></tr>
          <tr><td><strong>Sumaríssimo (JECRIM — Lei 9.099/95)</strong></td><td>Infrações de menor potencial ofensivo: contravenções e crimes com pena máx. <strong><= 2 anos</strong></td><td>Até 3 (doutrina/5 por analogia)</td><td>Rito oral/célere</td></tr>
        </table>
        <p><strong>Absolvição Sumária (art. 397):</strong> excludente manifesta de ilicitude, excludente de culpabilidade (<em>salvo inimputabilidade!</em>), fato evidentemente não constitui crime ou extinta punibilidade.</p>
        <h4>2. JECRIM (Lei nº 9.099/1995)</h4>
        <p>Lavratura de <strong>Termo Circunstanciado de Ocorrência (TCO)</strong> (STF: PM pode lavrar!). Não se impõe prisão em flagrante nem fiança ao autor que assumir compromisso de comparecer ao Juizado (art. 69, parágrafo único). <strong>Institutos Despenalizadores:</strong> Composição Civil dos Danos (extingue punibilidade na ação privada e pública condicionada), <strong>Transação Penal</strong> (art. 76 — não gera reincidência; se descumprida, <strong>SV 35:</strong> não faz coisa julgada material e o MP pode oferecer denúncia!), <strong>Suspensão Condicional do Processo / <em>Sursis</em> Processual</strong> (art. 89 — crimes com pena mínima <strong><= 1 ano</strong>, mesmo fora do JECRIM!). <em>Na Lei 9.099, se o réu não for encontrado para citação pessoal, remete-se ao Juízo Comum (art. 66, parágrafo único — não há citação por edital no JECRIM!).</em></p>
        <h4>3. Procedimentos Especiais do Edital</h4>
        <ul>
          <li><strong>Maria da Penha (11.340/06) e Henry Borel (14.344/22):</strong> vedada Lei 9.099/95; medidas protetivas de urgência decididas em 48h (ou afastamento imediato pelo delegado/policial no art. 12-C, comunicado ao juiz em 24h); escuta especializada e depoimento especial (Lei 13.431/17) para crianças/adolescentes.</li>
          <li><strong>Crimes de Funcionários Públicos (Arts. 513–518 CPP):</strong> aplicável apenas a crimes <strong>funcionais afiançáveis</strong> — prevê <strong>Defesa Preliminar em 15 dias</strong> ANTES do recebimento da denúncia! <strong>Súmula 330 STJ:</strong> é desnecessária a resposta preliminar do art. 514 do CPP na ação penal instruída por inquérito policial!</li>
        </ul>
      `,
      keyPoints: [
        "Decore o divisor do Art. 394 CPP: Ordinário >= 4 anos | Sumário < 4 anos | Sumaríssimo (JECRIM) <= 2 anos.",
        "Súmula Vinculante 35: A homologação da transação penal NÃO faz coisa julgada material; descumprida, o MP pode retomar a persecução penal.",
        "Súmula 330 STJ: A defesa preliminar do art. 514 CPP (crimes de funcionários públicos) é DESNECESSÁRIA quando a ação penal é instruída por inquérito policial!",
        "No JECRIM (Lei 9.099/95) NÃO há citação por edital (remete ao Juízo Comum — art. 66, § único)."
      ],
      cesgranrioTraps: [
        "Na Absolvição Sumária (art. 397, II CPP), NÃO cabe absolvição sumária em caso de INIMPUTABILIDADE (pois o réu precisa de instrução para eventual medida de segurança!).",
        "Na Suspensão Condicional do Processo (art. 89, Lei 9.099/95), o limite é pena MÍNIMA <= 1 ano (não pena máxima!)."
      ],
      jurisprudencia: [
        "Súmula Vinculante 35 (STF): A homologação da transação penal prevista no art. 76 da Lei 9.099/95 não faz coisa julgada material.",
        "Súmula 330 (STJ): É desnecessária a resposta preliminar de que trata o artigo 514 do CPP, na ação penal instruída por inquérito policial."
      ],
      leiSeca: [
        {
          ref: "Lei 9.099/1995, Art. 69, Parágrafo único (TCO)",
          text: "Ao autor do fato que, após a lavratura do termo, for imediatamente encaminhado ao juizado ou assumir o compromisso de a ele comparecer, não se imporá prisão em flagrante, nem se exigirá fiança.",
          blanks: ["compromisso de a ele comparecer", "prisão em flagrante", "fiança"]
        }
      ],
      links: [
        { label: "Lei 9.099/1995 — JECRIM (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm" }
      ]
    },
    {
      id: "cpp-8",
      title: "Recursos Criminais, Habeas Corpus, Mandado de Segurança Criminal e Revisão Criminal",
      priority: "media",
      editalItems: [
        "Teoria Geral dos Recursos e Recursos em espécie",
        "Habeas Corpus e Mandado de Segurança em matéria criminal",
        "Revisão Criminal"
      ],
      summary: `
        <h4>1. Princípios e Recursos em Espécie (Arts. 574–667 CPP)</h4>
        <p><strong>Princípios:</strong> Voluntariedade, Taxatividade, Fungibilidade (art. 579 — salvo má-fé ou erro grosseiro/intempestividade), <strong>Proibição da <em>Reformatio in Pejus</em></strong> (art. 617 — recurso exclusivo da defesa nunca pode piorar a situação do réu, nem de forma indireta!) e Efeito Extensivo (art. 580 — no concurso de agentes, decisão favorável não exclusivamente pessoal aproveita aos corréus).</p>
        <table>
          <tr><th>Recurso</th><th>Cabimento Principal</th><th>Prazo</th></tr>
          <tr><td><strong>RESE (art. 581)</strong></td><td>Rol taxativo: rejeição da denúncia, pronúncia, concessão/negação de HC, extinção de punibilidade</td><td><strong>5 dias</strong> (razões em 2 dias) — tem juízo de retratação!</td></tr>
          <tr><td><strong>Apelação (art. 593)</strong></td><td>Sentenças definitivas de condenação ou absolvição (inclusive Júri — caráter vinculado!)</td><td><strong>5 dias</strong> (razões em 8 dias; no JECRIM: <strong>10 dias</strong> já com razões!)</td></tr>
          <tr><td><strong>Embargos de Declaração</strong></td><td>Ambiguidade, obscuridade, contradição ou omissão</td><td><strong>2 dias</strong> (no JECRIM: <strong>5 dias</strong>!) — interrompe prazo recursal!</td></tr>
          <tr><td><strong>Embargos Infringentes / Nulidade</strong></td><td>Decisão NÃO unânime de 2º grau desfavorável ao réu — <strong>exclusivo da defesa!</strong></td><td><strong>10 dias</strong></td></tr>
          <tr><td><strong>Agravo em Execução (art. 197 LEP)</strong></td><td>Todas as decisões do Juiz da Execução Penal</td><td><strong>5 dias</strong> (Súmula 700 STF) — sem efeito suspensivo!</td></tr>
        </table>
        <h4>2. Ações Autônomas de Impugnação</h4>
        <ul>
          <li><strong>Habeas Corpus (arts. 647–667):</strong> protege liberdade de locomoção contra ilegalidade ou abuso de poder (preventivo = salvo-conduto; liberatório = alvará de soltura). <em>Não cabe HC se já extinta a pena (Súmula 695 STF) ou contra pena exclusivamente de multa (Súmula 693 STF)!</em></li>
          <li><strong>Mandado de Segurança Criminal:</strong> residual — direito líquido e certo não amparado por HC (ex.: restituição de bens apreendidos, acesso do advogado aos autos, efeito suspensivo a recurso sem ele).</li>
          <li><strong>Revisão Criminal (arts. 621–631):</strong> <strong>EXCLUSIVA DA DEFESA</strong> (<em>pro reo</em> — não existe revisão <em>pro societate</em> no Brasil!), cabível <strong>a qualquer tempo</strong> (mesmo após extinção da pena ou morte do condenado!) contra sentença condenatória transitada em julgado (contrariedade à lei/evidência dos autos, prova falsa ou novas provas de inocência).</li>
        </ul>
      `,
      keyPoints: [
        "Decore os prazos clássicos: RESE 5d | Apelação CPP 5d (JECRIM 10d!) | Embargos Declaração CPP 2d (JECRIM 5d!) | Agravo em Execução 5d (Súmula 700 STF).",
        "Embargos Infringentes e Revisão Criminal são EXCLUSIVOS DA DEFESA!",
        "Revisão Criminal NÃO tem prazo — pode ser ajuizada a qualquer tempo, inclusive após o falecimento do réu (por cônjuge/ascendente/descendente/irmão).",
        "Súmula 693 STF: Não cabe Habeas Corpus contra decisão condenatória a pena de multa ou em processo penal em que a pena pecuniária seja a única cominada."
      ],
      cesgranrioTraps: [
        "O MP NÃO pode desistir de recurso que haja interposto (art. 576 CPP — princípio da indisponibilidade)! O réu/defensor pode desistir.",
        "Contra decisão do Juiz da Execução Penal (LEP) cabe AGRAVO EM EXECUÇÃO no prazo de 5 DIAS (Súmula 700 STF), e NÃO RESE!"
      ],
      jurisprudencia: [
        "Súmula 700 (STF): É de cinco dias o prazo para interposição de agravo contra decisão do juiz da execução penal.",
        "Súmula 160 (STF): É nula a decisão do Tribunal que acolhe, contra o réu, nulidade não arguida no recurso da acusação, ressalvados os casos de recurso de ofício."
      ],
      leiSeca: [
        {
          ref: "CPP, Art. 617 (Proibição de Reformatio in Pejus)",
          text: "O tribunal, câmara ou turma atenderá nas suas decisões ao disposto nos arts. 383, 386 e 387, no que for aplicável, não podendo, porém, ser agravada a pena, quando somente o réu houver apelado da sentença.",
          blanks: ["não podendo", "agravada a pena", "somente o réu"]
        }
      ],
      links: [
        { label: "CPP — Arts. 574 a 667 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" }
      ]
    },
    {
      id: "cpp-9",
      title: "Nulidades, Execução Penal (LEP) e Disposições Processuais Especiais (ECA, 9.296, 12.850, 13.964)",
      priority: "alta",
      editalItems: [
        "Nulidades",
        "Execução Penal (LEP)",
        "Disposições processuais no ECA (8.069/90), Interceptação Telefônica (9.296/96), Crime Organizado (12.850/13) e Pacote Anticrime (13.964/19)",
        "Disposições constitucionais e jurisprudência dos Tribunais Superiores"
      ],
      summary: `
        <h4>1. Nulidades (Arts. 563–573 CPP)</h4>
        <p><strong>Princípio do Prejuízo (<em>Pas de nullité sans grief</em> — art. 563):</strong> nenhum ato será declarado nulo se da nulidade não resultar prejuízo para a acusação ou defesa (STF/STJ aplicam inclusive a nulidades absolutas!). <strong>Art. 565:</strong> ninguém pode arguir nulidade a que haja dado causa. <strong>Causalidade (art. 573):</strong> a nulidade de um ato contamina os que dele dependam diretamente.</p>
        <h4>2. Execução Penal — LEP (Lei nº 7.210/1984 — Atualizada Pacote Anticrime e Lei 14.843/24!)</h4>
        <ul>
          <li><strong>Progressão de Regime (Art. 112 LEP — percentuais do Pacote Anticrime):</strong> <strong>16%</strong> (primário, sem violência), <strong>20%</strong> (reincidente, sem violência), <strong>25%</strong> (primário, com violência), <strong>30%</strong> (reincidente, com violência), <strong>40%</strong> (hediondo primário), <strong>50%</strong> (hediondo primário com resultado morte — vedado livramento! / comando de ORCRIM / milícia), <strong>60%</strong> (reincidente em hediondo) e <strong>70%</strong> (reincidente em hediondo com morte — vedado livramento!). <strong>Lei 14.843/2024:</strong> passou a exigir <strong>exame criminológico</strong> para progressão e restringiu saídas temporárias (mantendo apenas estudo/curso)!</li>
          <li><strong>Remição (art. 126):</strong> 1 dia de pena a cada <strong>3 dias de trabalho</strong> OU a cada <strong>12 horas de estudo</strong> (+1/3 se concluir ensino fundamental/médio/superior; leitura também remi — CNJ). <strong>Falta grave (art. 127):</strong> perda de até <strong>1/3</strong> dos dias remidos + interrompe prazo para progressão (<strong>Súmula 534 STJ</strong>), mas NÃO interrompe prazo para livramento condicional (<strong>Súmula 441 STJ</strong>)!</li>
          <li><strong>RDD (Art. 52 — Pacote Anticrime):</strong> até <strong>2 anos</strong> (prorrogável por períodos de 1 ano), cela individual, visitas quinzenais (2 pessoas, 2h, sem contato físico), banho de sol 2h/dia.</li>
        </ul>
        <h4>3. Interceptação Telefônica (Lei nº 9.296/1996) e Disposições Especiais</h4>
        <ul>
          <li><strong>Interceptação Telefônica (Lei 9.296/96):</strong> somente por <strong>ordem judicial</strong>; exige indícios razoáveis de autoria, <strong>impossibilidade de prova por outros meios</strong> (subsidiariedade) e crime punido com <strong>RECLUSÃO</strong> (não cabe em detenção, salvo encontro fortuito/conexão!). Prazo: <strong>15 dias</strong>, renovável por igual período (STF/STJ: sucessivas renovações são válidas se motivadas!). <strong>Captação Ambiental (art. 8º-A — Pacote Anticrime):</strong> crimes com pena máxima > 4 anos, prazo de 15 dias prorrogável; gravação clandestina feita por um dos interlocutores em defesa própria é lícita (art. 8º-A, §4º)!</li>
          <li><strong>ECA (Processual):</strong> apreensão de adolescente em flagrante de ato infracional (art. 171) — encaminhamento imediato à autoridade policial/Vara da Infância; internação provisória máx. 45 dias; prazo máximo de internação = 3 anos (liberação compulsória aos 21 anos).</li>
        </ul>
      `,
      keyPoints: [
        "Interceptação Telefônica (Lei 9.296/96): exige ordem judicial + crime punido com RECLUSÃO + subsidiariedade + prazo de 15 dias (renováveis com fundamentação!).",
        "LEP — Falta Grave: interrompe progressão de regime (Súmula 534 STJ), MAS NÃO interrompe livramento condicional (Súmula 441 STJ) nem comutação/indulto (Súmula 535 STJ)!",
        "LEP — Remição: 3 dias de trabalho = 1 dia de pena | 12 horas de estudo = 1 dia de pena. Falta grave pode revogar ATÉ 1/3 dos dias remidos (art. 127).",
        "RDD (art. 52 LEP): duração de até 2 anos (não mais 360 dias!), prorrogável por períodos de 1 ano."
      ],
      cesgranrioTraps: [
        "NÃO cabe interceptação telefônica para investigar crime punido apenas com DETENÇÃO (art. 2º, III, Lei 9.296/96) — mas a descoberta fortuita (serendipidade) de crime conexo é válida!",
        "No RDD (Pacote Anticrime), a duração máxima subiu de 360 dias para ATÉ 2 ANOS!"
      ],
      jurisprudencia: [
        "Súmula 534 (STJ): A prática de falta grave interrompe a contagem do prazo para a progressão de regime de cumprimento de pena.",
        "Súmula 441 (STJ): A falta grave não interrompe o prazo para obtenção de livramento condicional."
      ],
      leiSeca: [
        {
          ref: "Lei 9.296/1996, Art. 2º (Interceptação)",
          text: "Não será admitida a interceptação de comunicações telefônicas quando ocorrer qualquer das seguintes hipóteses: não houver indícios razoáveis da autoria ou participação em infração penal; a prova puder ser feita por outros meios disponíveis; o fato investigado constituir infração penal punida, no máximo, com pena de detenção.",
          blanks: ["indícios razoáveis", "outros meios disponíveis", "pena de detenção"]
        }
      ],
      links: [
        { label: "Lei 7.210/1984 — LEP (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l7210.htm" },
        { label: "Lei 9.296/1996 — Interceptação Telefônica (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9296.htm" }
      ]
    }
  ]
});
