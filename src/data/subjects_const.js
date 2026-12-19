window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "const",
  name: "Direito Constitucional",
  shortName: "Constitucional",
  icon: "📜",
  color: "#059669",
  examWeight: "15 questões objetivas + 1 questão discursiva (5 pts) — 2º critério de desempate",
  discursiva: true,
  modules: [
    {
      id: "const-1",
      title: "Teoria da Constituição, Interpretação e Eficácia das Normas Constitucionais",
      priority: "media",
      editalItems: [
        "Natureza, conceito e objeto",
        "Constituição: conceito, teorias e elementos",
        "Interpretação do texto constitucional: teorias e métodos",
        "Normas constitucionais: natureza, eficácia e aplicabilidade"
      ],
      summary: `
        <h4>1. Conceitos de Constituição (Três Clássicos)</h4>
        <ul>
          <li><strong>Sociológico (Ferdinand Lassalle):</strong> soma dos fatores reais de poder; se não refletir a realidade, é mera "folha de papel".</li>
          <li><strong>Político (Carl Schmitt):</strong> decisão política fundamental do titular do poder constituinte. Distingue Constituição (normas estruturantes) de Leis Constitucionais (demais dispositivos formais).</li>
          <li><strong>Jurídico (Hans Kelsen):</strong> norma jurídica pura no topo do ordenamento (sentido lógico-jurídico = norma hipotética fundamental; sentido jurídico-positivo = norma posta suprema).</li>
          <li><strong>Força Normativa (Konrad Hesse):</strong> contrapõe Lassalle — a Constituição possui força própria capaz de conformar a realidade social ("vontade de Constituição").</li>
        </ul>
        <p><strong>Classificação da CF/88:</strong> Promulgada (democrática), Escrita (codificada), Dogmática, Rígida (processo de emenda mais solene), Analítica (prolixa), Formal, Dirigente e Normativa.</p>
        <h4>2. Elementos da Constituição (José Afonso da Silva)</h4>
        <p><strong>Orgânicos</strong> (estrutura do Estado/Poderes), <strong>Limitativos</strong> (direitos e garantias individuais — limitam o Estado), <strong>Socioideológicos</strong> (ordem econômica e social), <strong>De Estabilização Constitucional</strong> (intervenção, estado de defesa/sítio, ADI, emendas) e <strong>Formais de Aplicabilidade</strong> (preâmbulo, ADCT, art. 5º, §1º).</p>
        <h4>3. Princípios da Interpretação Constitucional</h4>
        <p><strong>Unidade da Constituição</strong> (inexiste hierarquia entre normas constitucionais originárias), <strong>Efeito Integrador</strong>, <strong>Máxima Efetividade</strong>, <strong>Concordância Prática / Harmonização</strong> (ponderação sem sacrificar totalmente um direito), <strong>Conformidade Funcional / Justeza</strong> (respeito à separação de poderes), <strong>Força Normativa</strong> e <strong>Interpretação Conforme a Constituição</strong>.</p>
        <h4>4. Eficácia e Aplicabilidade das Normas (José Afonso da Silva)</h4>
        <ul>
          <li><strong>Eficácia Plena:</strong> aplicabilidade direta, imediata e integral — não admite restrição infraconstitucional (ex.: remédios constitucionais, vedação à tortura).</li>
          <li><strong>Eficácia Contida (ou Redutível/Restringível):</strong> aplicabilidade direta e imediata, mas <strong>pode ser restringida</strong> por lei posterior (ex.: art. 5º, XIII — livre exercício de profissão, atendidas qualificações legais).</li>
          <li><strong>Eficácia Limitada:</strong> aplicabilidade indireta, mediata e reduzida — depende de lei regulamentadora para produzir todos os efeitos (mas já tem eficácia mínima: revoga normas contrárias e impede retrocesso!). Divide-se em <strong>Institutivo/Organizativo</strong> e <strong>Programático</strong> (metas estatais).</li>
        </ul>
      `,
      keyPoints: [
        "Decore: Plena = imediata e integral | Contida = imediata, mas restringível por lei | Limitada = mediata, depende de regulamentação (mas já possui eficácia negativa/interpretativa).",
        "O Preâmbulo da CF/88 NÃO tem força normativa nem serve de parâmetro para controle de constitucionalidade (STF ADI 2.076).",
        "Não existe inconstitucionalidade de norma constitucional originária (Princípio da Unidade — Otto Bachof rejeitado pelo STF)."
      ],
      cesgranrioTraps: [
        "Norma de eficácia CONTIDA produz efeitos IMEDIATAMENTE desde a promulgação — o erro clássico da Cesgranrio é dizer que ela depende de lei para produzir efeitos!",
        "Art. 5º, XIII (liberdade profissional) é o exemplo favorito de norma de eficácia CONTIDA; art. 37, VII (direito de greve do servidor) é exemplo clássico de eficácia LIMITADA."
      ],
      jurisprudencia: [
        "STF (ADI 2.076): O Preâmbulo não constitui norma central de reprodução obrigatória nas Constituições Estaduais."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 5º, § 1º",
          text: "As normas definidoras dos direitos e garantias fundamentais têm aplicação imediata.",
          blanks: ["direitos e garantias fundamentais", "aplicação imediata"]
        }
      ],
      links: [
        { label: "CF/88 — Texto Compilado (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-2",
      title: "Poder Constituinte, Emendas Constitucionais e Estado Democrático de Direito",
      priority: "alta",
      editalItems: [
        "Poder Constituinte: fundamentos; reforma e revisão constitucionais; limitações; emendas à Constituição",
        "Estado Democrático de Direito: conceito; fundamentos constitucionais; princípio da República"
      ],
      summary: `
        <h4>1. Poder Constituinte</h4>
        <ul>
          <li><strong>Originário:</strong> cria nova Constituição. Características (corrente positivista): <strong>Inicial, Ilimitado (juridicamente), Incondicionado, Autônomo e Permanente</strong>.</li>
          <li><strong>Derivado Reformador (Art. 60, CF/88):</strong> modifica a CF mediante Emendas Constitucionais (EC). É secundário, limitado e condicionado.</li>
          <li><strong>Derivado Decorrente:</strong> poder dos Estados-membros de elaborarem e reformarem suas próprias Constituições Estaduais (art. 25, CF/88 + art. 11, ADCT), respeitando os princípios sensíveis, extensíveis e estabelecidos.</li>
          <li><strong>Derivado Revisor (Art. 3º, ADCT):</strong> ocorreu uma única vez em 1993/94 (maioria absoluta em sessão unicameral) — eficácia exaurida!</li>
          <li><strong>Mutação Constitucional (Poder Constituinte Difuso):</strong> alteração informal do sentido/interpretação da norma sem mudar seu texto literal.</li>
        </ul>
        <h4>2. Emendas à Constituição (Art. 60, CF/88)</h4>
        <ul>
          <li><strong>Legitimados (Iniciativa):</strong> 1/3 da Câmara OU 1/3 do Senado; Presidente da República; mais da metade das Assembleias Legislativas (cada qual por maioria relativa). <em>NÃO existe iniciativa popular expressa para PEC!</em></li>
          <li><strong>Quórum:</strong> 2 turnos em cada Casa, <strong>3/5 dos votos</strong> dos respectivos membros. Promulgação pelas Mesas da Câmara e do Senado (SEM sanção ou veto presidencial!).</li>
          <li><strong>Limitações Circunstanciais (art. 60, §1º):</strong> vedada emenda na vigência de <strong>intervenção federal, estado de defesa ou estado de sítio</strong>.</li>
          <li><strong>Limitações Materiais / Cláusulas Pétreas (art. 60, §4º — FO-VO-SE-DI):</strong> <strong>Fo</strong>rma federativa de Estado; <strong>Vo</strong>to direto, secreto, universal e periódico; <strong>Se</strong>paração dos Poderes; <strong>Di</strong>reitos e garantias individuais.</li>
          <li><strong>Irrepetibilidade absoluta (art. 60, §5º):</strong> PEC rejeitada ou havida por prejudicada não pode ser objeto de nova proposta na <strong>mesma sessão legislativa</strong>.</li>
        </ul>
        <h4>3. Estado Democrático de Direito e Princípios Fundamentais (Arts. 1º–4º, CF/88)</h4>
        <p><strong>Fundamentos (SO-CI-DI-VA-PLU — art. 1º):</strong> Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político. <strong>Princípio Republicano:</strong> eletividade, temporariedade dos mandatos e responsabilidade/prestação de contas dos governantes. <strong>Objetivos (CON-GA-ER-PRO — art. 3º):</strong> Construir sociedade livre/justa/solidária, Garantir desenvolvimento nacional, Erradicar pobreza/marginalização e reduzir desigualdades, Promover o bem de todos sem preconceitos.</p>
      `,
      keyPoints: [
        "PEC: 2 turnos em cada Casa, 3/5 dos membros, promulgada pelas Mesas da CD e SF (sem sanção nem veto do Presidente!).",
        "Cláusulas Pétreas (FO-VO-SE-DI): o voto OBRIGATÓRIO NÃO é cláusula pétrea (só direto, secreto, universal e periódico!).",
        "Recepção vs. Desconstitucionalização: nova CF recepciona leis anteriores compatíveis materialmente; no Brasil, NÃO vigora a desconstitucionalização nem a repristinação automática."
      ],
      cesgranrioTraps: [
        "NÃO cabe iniciativa popular para Proposta de Emenda à Constituição (PEC) na CF/88!",
        "A forma republicana e o sistema presidencialista NÃO estão listados literalmente no art. 60, §4º como cláusulas pétreas expressas (embora a doutrina discuta limitações implícitas)."
      ],
      jurisprudencia: [
        "STF: As cláusulas pétreas não proíbem qualquer alteração nos temas protegidos, mas apenas propostas TENDENTES A ABOLIR o núcleo essencial."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 60, § 4º",
          text: "Não será objeto de deliberação a proposta de emenda tendente a abolir: a forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos Poderes; os direitos e garantias individuais.",
          blanks: ["forma federativa de Estado", "voto direto, secreto, universal e periódico", "separação dos Poderes", "direitos e garantias individuais"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 1º a 4º e Art. 60 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-3",
      title: "Controle de Constitucionalidade (ADI, ADC, ADPF) e Súmula Vinculante",
      priority: "alta",
      editalItems: [
        "Controle de constitucionalidade: conceito e sistemas existentes",
        "Sistema brasileiro de controle de constitucionalidade",
        "ADI, ADC e ADPF",
        "Súmula vinculante (Lei nº 11.417/2006)"
      ],
      summary: `
        <h4>1. Sistemas e Modalidades no Brasil</h4>
        <p>O Brasil adota sistema <strong>jurisdicional misto</strong> (difuso + concentrado), predominantemente repressivo (mas com controle preventivo: CCJ no Legislativo, veto jurídico do Presidente e Mandado de Segurança de parlamentar contra tramitação irregular de PEC/lei — só parlamentar tem legitimidade!).</p>
        <ul>
          <li><strong>Controle Difuso (Concreto/Incidental):</strong> qualquer juiz ou tribunal; efeitos em regra <em>inter partes</em> e <em>ex tunc</em>. Nos tribunais, exige <strong>Cláusula de Reserva de Plenário (art. 97 CF + SV 10)</strong>: maioria absoluta do Pleno ou Órgão Especial.</li>
          <li><strong>Controle Concentrado (Abstrato/Principal — STF):</strong> efeitos <em>erga omnes</em>, vinculantes (para o Judiciário e Adm. Pública, <strong>NÃO vincula o Legislativo</strong> em sua função legiferante nem o próprio STF!) e em regra <em>ex tunc</em> (cabe <strong>modulação temporal por 2/3 dos Ministros</strong> por segurança jurídica ou excepcional interesse social — art. 27, Lei 9.868/99).</li>
        </ul>
        <h4>2. Comparativo das Ações (Art. 103 CF — Mesmos 9 Legitimados!)</h4>
        <table>
          <tr><th>Ação</th><th>Objeto</th><th>Particularidades</th></tr>
          <tr><td><strong>ADI</strong></td><td>Lei ou ato normativo <strong>federal ou estadual</strong> pós-1988</td><td>Não cabe contra lei municipal nem norma pré-1988. AGU defende o ato (art. 103, §3º).</td></tr>
          <tr><td><strong>ADC</strong></td><td>Lei ou ato normativo <strong>FEDERAL</strong></td><td>Exige demonstração de <strong>controvérsia judicial relevante</strong>. Não há atuação do AGU.</td></tr>
          <tr><td><strong>ADPF</strong></td><td>Ato do Poder Público (inclusive <strong>lei municipal</strong> e <strong>norma pré-1988</strong>)</td><td>Caráter <strong>subsidiário</strong> (quando não houver outro meio eficaz — Lei 9.882/99). Ex.: ADPF 635!</td></tr>
          <tr><td><strong>ADO</strong></td><td>Omissão inconstitucional de norma regulamentadora</td><td>Dá ciência ao Poder competente; se órgão administrativo, prazo de 30 dias.</td></tr>
        </table>
        <p><strong>Legitimados (art. 103 CF):</strong> <strong>Universais</strong> (sem pertinência temática): Presidente, Mesas do SF e da CD, PGR, Conselho Federal da OAB e Partido Político com representação no CN. <strong>Especiais</strong> (exigem <strong>pertinência temática</strong>): Governador de Estado/DF, Mesa da Assembleia Legislativa/CLDF, Confederação Sindical ou Entidade de Classe de âmbito nacional.</p>
        <h4>3. Súmula Vinculante (Art. 103-A CF e Lei 11.417/2006)</h4>
        <p>Aprovada, revisada ou cancelada pelo STF de ofício ou por provocação, mediante decisão de <strong>2/3 dos membros (8 Ministros)</strong>, após reiteradas decisões sobre matéria constitucional. Contra descumprimento por ato administrativo ou decisão judicial cabe <strong>Reclamação ao STF</strong> (contra ato administrativo, exige esgotamento prévio das vias administrativas — art. 7º, §1º, Lei 11.417/06).</p>
      `,
      keyPoints: [
        "Decore os 3 legitimados ESPECIAIS (exigem pertinência temática): Governador, Mesa de Assembleia Legislativa e Confederação Sindical/Entidade de classe nacional.",
        "Lei MUNICIPAL e norma PRÉ-1988 NÃO podem ser objeto de ADI no STF — cabem em ADPF (ou controle difuso / ADI estadual perante o TJ se parâmetro for a CERJ).",
        "Efeito vinculante da ADI/ADC/ADPF/SV alcança Judiciário e Administração Pública, mas NÃO impede o Legislativo de editar nova lei de teor idêntico (superação legislativa).",
        "Quórum de 2/3 (8 Ministros no STF): Modulação de efeitos na ADI/ADC/ADPF E aprovação/revisão/cancelamento de Súmula Vinculante."
      ],
      cesgranrioTraps: [
        "Súmula Vinculante 10: Viola a cláusula de reserva de plenário a decisão de órgão fracionário que, embora não declare expressamente a inconstitucionalidade, afasta a incidência da lei no todo ou em parte.",
        "Reclamação por descumprimento de Súmula Vinculante contra ATO ADMINISTRATIVO só é admitida após o esgotamento das vias administrativas!"
      ],
      jurisprudencia: [
        "Súmula Vinculante 10 (STF): Cláusula de reserva de plenário (art. 97 CF) aplica-se ao afastamento implícito de lei por órgão fracionário.",
        "STF: Governador e Partido Político com 1 parlamentar no CN têm legitimidade; se o partido perder representação após o ajuizamento, a ação prossegue."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 103-A, caput",
          text: "O Supremo Tribunal Federal poderá, de ofício ou por provocação, mediante decisão de dois terços dos seus membros, após reiteradas decisões sobre matéria constitucional, aprovar súmula que, a partir de sua publicação na imprensa oficial, terá efeito vinculante em relação aos demais órgãos do Poder Judiciário e à administração pública direta e indireta.",
          blanks: ["dois terços", "reiteradas decisões", "efeito vinculante", "administração pública"]
        }
      ],
      links: [
        { label: "Lei 9.868/1999 — ADI e ADC (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9868.htm" },
        { label: "Lei 11.417/2006 — Súmula Vinculante (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11417.htm" }
      ]
    },
    {
      id: "const-4",
      title: "Direitos e Deveres Individuais, Coletivos, Sociais e Direito Ambiental",
      priority: "alta",
      editalItems: [
        "Direitos e deveres individuais e coletivos; formação histórica; natureza, eficácia e classificação",
        "Direitos Sociais; direitos dos trabalhadores (individuais e coletivos)",
        "Direito ambiental (art. 225 CF)"
      ],
      summary: `
        <h4>1. Gerações/Dimensões e Características dos Direitos Fundamentais</h4>
        <ul>
          <li><strong>1ª Dimensão (Liberdade):</strong> direitos civis e políticos (prestações negativas do Estado).</li>
          <li><strong>2ª Dimensão (Igualdade):</strong> direitos sociais, econômicos e culturais (prestações positivas).</li>
          <li><strong>3ª Dimensão (Fraternidade/Solidariedade):</strong> direitos difusos/coletivos (meio ambiente, paz, consumidor).</li>
        </ul>
        <p><strong>Características:</strong> Historicidade, Universalidade, <strong>Relatividade</strong> (não há direito absoluto!), Irrenunciabilidade, Inalienabilidade, Imprescritibilidade e <strong>Eficácia Horizontal</strong> (aplicam-se também às relações entre particulares — STF RE 201.819).</p>
        <h4>2. Pontos Mais Cobrados do Art. 5º da CF/88 (Foco Policial/Cesgranrio)</h4>
        <ul>
          <li><strong>Inviolabilidade de domicílio (XI):</strong> só se entra sem consentimento em caso de <strong>flagrante delito, desastre, para prestar socorro</strong> (qualquer hora) ou, <strong>durante o dia, por determinação judicial</strong>. (STF Tema 280: entrada em domicílio sem mandado em crime permanente exige fundadas razões prévias justificadas a posteriori!).</li>
          <li><strong>Sigilo de comunicações (XII):</strong> interceptação telefônica só por ordem judicial, nas hipóteses legais, para <strong>investigação criminal ou instrução processual penal</strong> (cláusula de reserva de jurisdição!).</li>
          <li><strong>Direito de reunião (XVI):</strong> pacífica, sem armas, em locais abertos ao público, <strong>independe de autorização</strong>, bastando prévio aviso à autoridade (STF Tema 855: aviso prévio pode ser suprido por divulgação pública/redes sociais!).</li>
          <li><strong>Associações (XVII–XXI):</strong> dissolução compulsória exige <strong>trânsito em julgado</strong>; suspensão de atividades exige <strong>decisão judicial</strong> (não precisa transitar em julgado).</li>
          <li><strong>Tratados de Direitos Humanos (art. 5º, §3º):</strong> aprovados em 2 turnos, cada Casa, por 3/5 = equivalem a <strong>Emenda Constitucional</strong> (ex.: Convenção PCD, Tratado de Marraquexe, Convenção Interamericana contra o Racismo). Demais tratados de DH (ex.: Pacto de São José) têm status <strong>Supralegal</strong> (STF RE 466.343).</li>
          <li><strong>Extradição (LI e LII):</strong> Brasileiro <strong>nato NUNCA</strong> é extraditado; <strong>naturalizado</strong> só por crime comum praticado ANTES da naturalização ou tráfico ilícito de drogas a qualquer tempo. Estrangeiro não é extraditado por crime político ou de opinião.</li>
        </ul>
        <h4>3. Direitos Sociais (Arts. 6º–11) e Meio Ambiente (Art. 225)</h4>
        <p>Art. 6º: educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados (+ renda básica familiar, parágrafo único). <strong>Militares (art. 142, §3º, IV):</strong> são <strong>proibidas a sindicalização e a greve</strong>! (STF ARE 654.432: vedada greve de TODOS os policiais civis e servidores da segurança pública!). <strong>Art. 225:</strong> meio ambiente ecologicamente equilibrado = bem de uso comum do povo; tríplice responsabilidade ambiental (penal, administrativa e civil, inclusive para Pessoas Jurídicas — art. 225, §3º).</p>
      `,
      keyPoints: [
        "Dissolução de associação = exige TRÂNSITO EM JULGADO. Suspensão de atividades = basta DECISÃO JUDICIAL.",
        "Tratado de DH com rito do art. 5º, §3º (2 turnos, 3/5) = Emenda Constitucional. Sem esse rito (ex.: Pacto de São José) = Supralegal (acima das leis, abaixo da CF).",
        "Greve e sindicalização são PROIBIDAS para militares (CF art. 142, §3º, IV) e greve é vedada para todos os policiais (STF).",
        "Art. 5º, LXXIX (EC 115/2022): proteção de dados pessoais é direito fundamental expresso."
      ],
      cesgranrioTraps: [
        "Mandado judicial de busca domiciliar só pode ser cumprido DURANTE O DIA (Lei de Abuso de Autoridade define: entre 5h e 21h!). À noite, só flagrante, desastre ou socorro.",
        "Brasileiro naturalizado pode ser extraditado por TRÁFICO DE DROGAS mesmo se praticado APÓS a naturalização!",
        "Sigilo bancário/fiscal pode ser quebrado por CPI federal/estadual; já interceptação telefônica, busca domiciliar e prisão (salvo flagrante) são de RESERVA DE JURISDIÇÃO (só juiz!)."
      ],
      jurisprudencia: [
        "STF Tema 280: A entrada forçada em domicílio sem mandado judicial só é lícita quando amparada em fundadas razões, devidamente justificadas a posteriori.",
        "STF Tema 855: A exigência constitucional de aviso prévio para reunião (art. 5º, XVI) é satisfeita com a veiculação de informação que permita ao poder público zelar pela segurança."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 5º, XI",
          text: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.",
          blanks: ["flagrante delito", "desastre", "prestar socorro", "durante o dia", "determinação judicial"]
        },
        {
          ref: "CF/88, Art. 5º, § 3º",
          text: "Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.",
          blanks: ["direitos humanos", "dois turnos", "três quintos", "emendas constitucionais"]
        }
      ],
      links: [
        { label: "CF/88 — Art. 5º ao 11 e Art. 225 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-5",
      title: "Nacionalidade, Direitos Políticos, Partidos e Ações/Remédios Constitucionais",
      priority: "alta",
      editalItems: [
        "Nacionalidade, cidadania, direitos políticos e partidos políticos",
        "Plebiscito e referendo; direitos políticos negativos (perda, suspensão, reaquisição e inelegibilidades)",
        "Ações constitucionais: MS (12.016/09), MI (13.300/16), AP (4.717/65), HD (9.507/97), HC, LAI (12.527/11) e ACP"
      ],
      summary: `
        <h4>1. Nacionalidade (Art. 12 — ATUALIZADO pela EC 131/2023!)</h4>
        <p><strong>Brasileiros Natos:</strong> nascidos no Brasil (<em>jus soli</em>), salvo filhos de pais estrangeiros a serviço de seu país; nascidos no exterior de pai/mãe brasileiro a serviço do Brasil; ou nascidos no exterior de pai/mãe brasileiro registrados em repartição brasileira OU que venham residir no Brasil e optem após a maioridade. <strong>Cargos privativos de nato (MP3.COM):</strong> Presidente/Vice, Presidentes da CD e SF, Ministro do STF, Carreira Diplomática, <strong>Oficial das Forças Armadas</strong> (NÃO inclui Oficial da PM!) e Ministro de Estado da Defesa.</p>
        <p><strong>Perda da nacionalidade (EC 131/2023):</strong> (i) cancelamento da naturalização por sentença judicial em virtude de <strong>fraude</strong> ou atentado contra a ordem constitucional e o Estado Democrático; (ii) pedido expresso do brasileiro perante autoridade competente, ressalvada situação de apatridia. <em>Acabou a perda automática por aquisição voluntária de outra nacionalidade!</em></p>
        <h4>2. Direitos Políticos (Arts. 14–16) e Militares</h4>
        <ul>
          <li><strong>Plebiscito</strong> = consulta PRÉVIA ao ato legislativo/administrativo; <strong>Referendo</strong> = consulta POSTERIOR para ratificar/rejeitar.</li>
          <li><strong>Alistabilidade do Militar (art. 14, §2º e §8º):</strong> <strong>Conscritos</strong> (serviço militar obrigatório) são inalistáveis e inelegíveis. <strong>Militar alistável é elegível:</strong> se contar <strong>menos de 10 anos de serviço</strong>, deverá <strong>afastar-se</strong> da atividade; se contar <strong>mais de 10 anos</strong>, será <strong>agregado</strong> pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade!</li>
          <li><strong>Art. 15 (vedada cassação!):</strong> só perda/suspensão por: cancelamento da naturalização, incapacidade civil absoluta, condenação criminal transitada em julgado (enquanto durarem efeitos), recusa de cumprir obrigação a todos imposta (art. 5º, VIII) e improbidade administrativa.</li>
        </ul>
        <h4>3. Remédios Constitucionais (Tabela de Ouro para a Cesgranrio)</h4>
        <table>
          <tr><th>Remédio</th><th>Objeto / Proteção</th><th>Legitimidade / Regra-Chave</th></tr>
          <tr><td><strong>Habeas Corpus (HC)</strong></td><td>Liberdade de locomoção (preventivo ou repressivo)</td><td>Qualquer pessoa (inclusive estrangeiro/PJ a favor de PF); gratuito; sem advogado. <em>Não cabe contra punição disciplinar militar quanto ao mérito (art. 142, §2º), mas cabe quanto à legalidade!</em></td></tr>
          <tr><td><strong>Mandado de Segurança (MS — Lei 12.016/09)</strong></td><td>Direito líquido e certo não amparado por HC ou HD (prova pré-constituída)</td><td>Prazo decadencial de <strong>120 dias</strong> da ciência. MS Coletivo: partido com representação no CN, sindicato, entidade de classe ou associação constituída há pelo menos <strong>1 ano</strong>.</td></tr>
          <tr><td><strong>Mandado de Injunção (MI — Lei 13.300/16)</strong></td><td>Falta de norma regulamentadora que inviabilize direitos/liberdades constitucionais</td><td>Adota teoria <strong>concretista intermediária</strong> (fixa prazo; se não editada, estabelece condições para exercício).</td></tr>
          <tr><td><strong>Habeas Data (HD — Lei 9.507/97)</strong></td><td>Conhecer ou retificar dados pessoais em bancos públicos ou de caráter público</td><td>Personalíssimo; gratuito; <strong>EXIGE prévia negativa na via administrativa</strong> (Súmula 2 STJ).</td></tr>
          <tr><td><strong>Ação Popular (AP — Lei 4.717/65)</strong></td><td>Anular ato lesivo ao patrimônio público, moralidade, meio ambiente ou patrimônio histórico</td><td>Exclusiva do <strong>CIDADÃO</strong> (eleitor com título); isento de custas, salvo comprovada má-fé.</td></tr>
          <tr><td><strong>Ação Civil Pública (ACP — Lei 7.347/85)</strong></td><td>Danos morais/patrimoniais a direitos difusos, coletivos e individuais homogêneos</td><td>MP, Defensoria, entes federativos, autarquias/estatais e associações (1 ano + pertinência).</td></tr>
        </table>
      `,
      keyPoints: [
        "EC 131/2023 (NOVIDADE!): Não há mais perda automática da nacionalidade brasileira por adquirir outra nacionalidade!",
        "Militar candidato (art. 14, §8º): menos de 10 anos = afasta-se definitivamente; mais de 10 anos = agregado, e se eleito vai para inatividade na diplomação.",
        "Art. 142, §2º CF: Não cabe HC em relação a punições disciplinares militares — mas o STF admite HC para controlar a LEGALIDADE (competência, devido processo, previsão legal), não o mérito!",
        "HD exige prévio requerimento/recusa administrativa (Súmula 2 STJ). MS tem prazo decadencial de 120 dias."
      ],
      cesgranrioTraps: [
        "Oficial da POLÍCIA MILITAR NÃO precisa ser brasileiro nato (o art. 12, §3º, VI exige nato só para Oficial das FORÇAS ARMADAS — Exército, Marinha e Aeronáutica!).",
        "Pessoa Jurídica NÃO pode propor Ação Popular (Súmula 365 STF), mas PODE impetrar Mandado de Segurança e Habeas Data (quanto aos seus dados)!",
        "Na CF/88 é VEDADA a cassação de direitos políticos — só existem perda e suspensão."
      ],
      jurisprudencia: [
        "Súmula 2 (STJ): Não cabe o habeas data (CF, art. 5º, LXXII, letra 'a') se não houve recusa de informações por parte da autoridade administrativa.",
        "Súmula 629 (STF): A impetração de mandado de segurança coletivo por entidade de classe em favor dos associados independe da autorização destes."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 14, § 8º (Militar Elegível)",
          text: "O militar alistável é elegível, atendidas as seguintes condições: se contar menos de dez anos de serviço, deverá afastar-se da atividade; se contar mais de dez anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.",
          blanks: ["menos de dez anos", "afastar-se", "mais de dez anos", "agregado", "diplomação"]
        }
      ],
      links: [
        { label: "Lei 12.016/2009 — Mandado de Segurança (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12016.htm" },
        { label: "Lei 13.300/2016 — Mandado de Injunção (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13300.htm" }
      ]
    },
    {
      id: "const-6",
      title: "Organização do Estado, Divisão de Competências e Intervenção",
      priority: "alta",
      editalItems: [
        "Organização político-administrativa",
        "Divisão de competências: União, Estados, DF e Municípios",
        "Intervenção nos Estados e Municípios",
        "Administração Pública: disposições gerais e servidores públicos"
      ],
      summary: `
        <h4>1. Repartição de Competências (Princípio da Predominância do Interesse)</h4>
        <ul>
          <li><strong>Competência Administrativa Exclusiva da União (art. 21):</strong> indelegável (defesa nacional, emitir moeda, relações internacionais).</li>
          <li><strong>Competência Administrativa Comum (art. 23):</strong> todos os entes (União, Estados, DF, Municípios) — saúde, meio ambiente, combate à pobreza.</li>
          <li><strong>Competência Legislativa Privativa da União (art. 22):</strong> delegável aos Estados por Lei Complementar para questões específicas! Ex.: Direito Penal, Processual, Civil, Trânsito, <strong>Normas gerais de organização, efetivos, garantias e convocação das PMs e CBMs (inciso XXI — base da Lei 14.751/23!)</strong>.</li>
          <li><strong>Competência Legislativa Concorrente (art. 24 — União, Estados e DF; Municípios NÃO constam do caput, mas suplementam no art. 30, II):</strong> União edita normas gerais; Estados exercem competência suplementar (ou plena, na ausência de lei federal; superveniência de lei federal apenas <strong>SUSPENDE</strong> a eficácia da lei estadual no que lhe for contrário — NÃO revoga!).</li>
          <li><strong>Estados (art. 25, §1º):</strong> competência <strong>remanescente/residual</strong>. <strong>Municípios (art. 30):</strong> interesse local + suplementar legislação federal/estadual.</li>
        </ul>
        <h4>2. Intervenção Federal (Arts. 34–36) e Estadual (Art. 35)</h4>
        <p>Regra: autonomia dos entes federativos. Exceção: <strong>Intervenção</strong> (ato político privativo do Chefe do Executivo — Presidente na Federal, Governador na Estadual). <strong>Não cabe Intervenção Federal direta em Município de Estado-membro</strong> (só em Município de Território Federal!). O Decreto Interventivo é submetido ao Congresso Nacional (ou Assembleia) em <strong>24 horas</strong> (salvo quando baseado em provimento de ADI Interventiva ou desobediência à ordem judicial, se bastar a suspensão do ato — art. 36, §3º).</p>
        <ul>
          <li><strong>Espontânea (Presidente age de ofício):</strong> integridade nacional, invasão estrangeira/de outra unidade, grave comprometimento da ordem pública (ex.: Intervenção Federal na Segurança Pública do RJ em 2018!), finanças estaduais.</li>
          <li><strong>Provocada por solicitação:</strong> coação ao Legislativo ou Executivo local.</li>
          <li><strong>Provocada por requisição do STF:</strong> coação ao Judiciário ou descumprimento de ordem judicial (STF, STJ ou TSE).</li>
          <li><strong>Provocada por provimento de representação do PGR (ADI Interventiva no STF):</strong> violação aos <strong>Princípios Constitucionais Sensíveis (art. 34, VII)</strong> ou recusa à execução de lei federal.</li>
        </ul>
      `,
      keyPoints: [
        "Art. 22, XXI CF: Compete PRIVATIVAMENTE à União legislar sobre normas gerais de organização, efetivos, garantias e convocação das Polícias Militares (daí a Lei 14.751/23).",
        "Na competência concorrente (art. 24), lei federal superveniente SUSPENDE a eficácia da lei estadual contrária (não a revoga!).",
        "Na vigência de Intervenção Federal, a Constituição Federal NÃO PODE ser emendada (art. 60, §1º).",
        "A União NÃO intervém em Município localizado em Estado-membro (só o Estado intervém em seus Municípios — art. 35)."
      ],
      cesgranrioTraps: [
        "Art. 24 (competência legislativa concorrente): NÃO inclui os Municípios expressamente no caput!",
        "Decreto de intervenção é apreciado pelo Congresso Nacional em 24 HORAS (se em recesso, convocação extraordinária no mesmo prazo)."
      ],
      jurisprudencia: [
        "STF: É inconstitucional lei estadual que disponha sobre Direito Penal, Processual Penal ou Trânsito sem delegação por Lei Complementar federal."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 22, XXI",
          text: "Compete privativamente à União legislar sobre normas gerais de organização, efetivos, material bélico, garantias, convocação, mobilização, inatividades e pensões das polícias militares e dos corpos de bombeiros militares.",
          blanks: ["privativamente à União", "normas gerais", "polícias militares"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 18 a 36 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-7",
      title: "Poderes Legislativo, Executivo, Judiciário e Ministério Público",
      priority: "media",
      editalItems: [
        "Poder Legislativo: fundamento, competências e garantias de independência",
        "Poder Executivo: forma e sistema de governo; chefia de Estado e de Governo; Presidente e Ministros",
        "Poder Judiciário: disposições gerais; STF, STJ, TRFs, Tribunais Estaduais; garantias da magistratura",
        "Funções essenciais à Justiça: Ministério Público"
      ],
      summary: `
        <h4>1. Poder Legislativo (Arts. 44–58)</h4>
        <p>Bicameral no plano federal (Câmara = representantes do povo, sistema proporcional, 4 anos; Senado = representantes dos Estados/DF, 3 por ente, sistema majoritário, 8 anos). <strong>Imunidades Parlamentares (art. 53):</strong> <strong>Material</strong> (inviolabilidade civil e penal por opiniões, palavras e votos no exercício do mandato) e <strong>Formal</strong> (só preso em flagrante de <strong>crime inafiançável</strong> — autos remetidos à Casa em 24h; processo por crime após a diplomação pode ser sustado pela maioria dos membros da Casa). <strong>CPI (art. 58, §3º):</strong> requerimento de 1/3, fato determinado, prazo certo; tem poderes de investigação próprios de autoridades judiciais (quebra sigilo bancário/fiscal/dados telefônicos), mas <strong>NÃO</strong> pode decretar prisão (salvo flagrante), busca domiciliar ou interceptação telefônica!</p>
        <h4>2. Poder Executivo (Arts. 76–91)</h4>
        <p>Sistema presidencialista: Presidente acumula <strong>Chefia de Estado</strong> (relações internacionais) e <strong>Chefia de Governo</strong> (política interna/administração). <strong>Responsabilização do Presidente (art. 86):</strong> autorização de 2/3 da Câmara dos Deputados; julgamento por <strong>crime comum no STF</strong> e por <strong>crime de responsabilidade no Senado</strong> (presidido pelo Presidente do STF, condenação por 2/3). Imunidade prisional (art. 86, §3º): não cabe prisão cautelar nem flagrante; imunidade temporária a atos estranhos ao mandato (§4º — não se estende a Governadores!).</p>
        <h4>3. Poder Judiciário (Arts. 92–126) e Justiça Militar Estadual!</h4>
        <p><strong>Garantias da Magistratura (art. 95):</strong> Vitaliciedade (2 anos em 1º grau; imediata nos tribunais), Inamovibilidade e Irredutibilidade de subsídio. <strong>CNJ (art. 103-B):</strong> 15 membros, controle administrativo/financeiro (não tem função jurisdicional!). <strong>Justiça Militar Estadual (art. 125, §§ 3º–5º — ESSENCIAL PMERJ!):</strong> compete processar e julgar os militares dos Estados nos crimes militares e as ações judiciais contra atos disciplinares militares, <strong>ressalvada a competência do Tribunal do Júri quando a vítima for civil</strong> (crime doloso contra a vida de civil!). No RJ não há TJM (efetivo < ou opção estadual), logo o 2º grau é o <strong>TJ/RJ</strong>. <strong>Juiz de Direito do juízo militar</strong> julga singularmente crimes militares contra civis e ações contra atos disciplinares; o <strong>Conselho de Justiça</strong> (presidido pelo Juiz de Direito + 4 oficiais) julga os demais crimes militares!</p>
        <h4>4. Ministério Público (Arts. 127–130)</h4>
        <p>Instituição permanente, essencial à função jurisdicional. <strong>Princípios Institucionais (UNI-IN-IN):</strong> Unidade, Indivisibilidade e Independência Funcional. <strong>Funções (art. 129):</strong> privativamente ação penal pública, inquérito civil e ACP, <strong>controle externo da atividade policial</strong> (inciso VII — muito cobrado na PMERJ!).</p>
      `,
      keyPoints: [
        "Art. 125, §4º CF: Crime doloso contra a vida de CIVIL praticado por PM = competência do TRIBUNAL DO JÚRI (Justiça Comum)! (Atenção: não confundir com Forças Armadas no art. 9º, §2º do CPM!).",
        "Art. 125, §5º CF: Juiz de Direito do juízo militar julga SINGULARMENTE crimes militares contra civis e ações contra atos disciplinares militares; Conselho de Justiça julga os demais crimes militares.",
        "Art. 129, VII CF: Compete ao Ministério Público exercer o controle externo da atividade policial.",
        "CPI NÃO pode decretar interceptação telefônica, busca e apreensão domiciliar ou prisão preventiva (cláusula de reserva de jurisdição)."
      ],
      cesgranrioTraps: [
        "No caso de PM estadual que mata civil dolosamente em serviço: vai ao TRIBUNAL DO JÚRI! A ampliação da Lei 13.491/17 (art. 9º, §2º do CPM) vale apenas para militares das FORÇAS ARMADAS!",
        "Imunidade do Presidente da República contra prisão cautelar e processos estranhos ao mandato (art. 86, §§3º e 4º) NÃO se aplica por simetria a Governadores de Estado (STF)."
      ],
      jurisprudencia: [
        "STF (ADI 5.540): Governador de Estado pode ser processado penalmente no STJ sem necessidade de autorização prévia da Assembleia Legislativa."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 125, § 4º",
          text: "Compete à Justiça Militar estadual processar e julgar os militares dos Estados, nos crimes militares definidos em lei e as ações judiciais contra atos disciplinares militares, ressalvada a competência do júri quando a vítima for civil, cabendo ao tribunal competente decidir sobre a perda do posto e da patente dos oficiais e da graduação das praças.",
          blanks: ["militares dos Estados", "atos disciplinares militares", "competência do júri", "vítima for civil"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 44 a 130 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-8",
      title: "Defesa do Estado, Segurança Pública (Art. 144) e Ordem Social",
      priority: "alta",
      editalItems: [
        "Defesa do Estado e das instituições democráticas",
        "Segurança Pública: organização da segurança pública",
        "Ordem social: seguridade, educação, cultura, ciência/tecnologia, comunicação, meio ambiente, família, criança, adolescente, jovem e idoso"
      ],
      summary: `
        <h4>1. Estado de Defesa (Art. 136) vs. Estado de Sítio (Art. 137)</h4>
        <ul>
          <li><strong>Estado de Defesa:</strong> Presidente decreta diretamente (ouvidos Conselhos da República e Defesa Nacional) e submete ao CN em 24h (CN decide em 10 dias por maioria absoluta). Locais restritos e determinados; prazo máx. <strong>30 dias</strong> (prorrogável 1x por igual período).</li>
          <li><strong>Estado de Sítio:</strong> Presidente solicita <strong>autorização PRÉVIA</strong> ao Congresso Nacional (maioria absoluta). Hipóteses: comoção grave de repercussão nacional/ineficácia do estado de defesa (máx. 30 dias, prorrogáveis por até 30 dias de cada vez) OU declaração de estado de guerra/agressão armada estrangeira (pelo tempo da guerra).</li>
        </ul>
        <h4>2. Segurança Pública (Art. 144, CF/88) — TEMA CENTRAL PARA CFO PMERJ!</h4>
        <p>Dever do Estado, direito e responsabilidade de todos. <strong>Rol Taxativo de Órgãos Policiais (STF):</strong></p>
        <ul>
          <li><strong>Polícia Federal (§1º):</strong> apura infrações penais contra ordem política/social ou bens/serviços da União, tráfico interestadual/internacional, polícia marítima/aeroportuária/fronteiras e <strong>com exclusividade</strong> a polícia judiciária da União.</li>
          <li><strong>PRF (§2º) e PFF (§3º):</strong> patrulhamento ostensivo das rodovias e ferrovias federais.</li>
          <li><strong>Polícias Civis (§4º):</strong> dirigidas por delegados de carreira; polícia judiciária e apuração de infrações penais, <strong>exceto as militares</strong> (e ressalvada competência da União).</li>
          <li><strong>Polícias Militares (§5º):</strong> <strong>polícia ostensiva e preservação da ordem pública</strong>. Corpos de Bombeiros Militares: defesa civil e atribuições legais.</li>
          <li><strong>Polícias Penais (§5º-A — EC 104/2019):</strong> federal, estaduais e distrital — segurança dos estabelecimentos penais.</li>
          <li><strong>Subordinação (§6º):</strong> PMs e CBMs (forças auxiliares e reserva do Exército) subordinam-se, juntamente com as Polícias Civis e Polícias Penais estaduais, aos <strong>Governadores dos Estados, do DF e dos Territórios</strong>.</li>
          <li><strong>Guardas Municipais (§8º):</strong> proteção de bens, serviços e instalações municipais (STF ADPF 995: integram o SUSP e exercem poder de polícia de trânsito/segurança urbana nos limites legais, mas NÃO substituem a polícia judiciária).</li>
        </ul>
        <h4>3. Ordem Social (Arts. 193–232)</h4>
        <p>Base: primado do trabalho; objetivo: bem-estar e justiça sociais. <strong>Seguridade Social (art. 194):</strong> tripé <strong>Saúde</strong> (direito de todos, independe de contribuição), <strong>Previdência</strong> (caráter contributivo) e <strong>Assistência Social</strong> (a quem dela necessitar, independe de contribuição). <strong>Art. 227:</strong> proteção integral e prioridade absoluta à criança, adolescente e jovem (inimputabilidade penal dos menores de 18 anos — art. 228). <strong>Art. 230:</strong> amparo ao idoso (gratuidade nos transportes coletivos urbanos aos maiores de 65 anos). <strong>Arts. 231–232:</strong> direitos originários dos povos indígenas sobre as terras tradicionalmente ocupadas.</p>
      `,
      keyPoints: [
        "Estado de Defesa = Presidente decreta e submete ao CN em 24h (máx. 30+30 dias). Estado de Sítio = exige autorização PRÉVIA do CN.",
        "Art. 144, §5º: Às Polícias Militares cabem a polícia ostensiva e a preservação da ordem pública.",
        "EC 104/2019 incluiu as Polícias Penais no rol do art. 144 (inciso VI e §5º-A).",
        "STF (ADI 3.469 / ADPF 995): Estados NÃO podem criar outros órgãos policiais além do rol taxativo do art. 144; Guardas Municipais integram o SUSP."
      ],
      cesgranrioTraps: [
        "Na Polícia Civil (art. 144, §4º), ela NÃO apura infrações penais MILITARES (competência de polícia judiciária militar da PM!).",
        "Na Seguridade Social: Saúde e Assistência NÃO exigem contribuição; só a Previdência exige contribuição!"
      ],
      jurisprudencia: [
        "STF (ADI 5.637 / ADI 3.807): A Polícia Militar pode lavrar Termo Circunstanciado de Ocorrência (TCO) em infrações de menor potencial ofensivo — não é ato privativo de delegado de polícia!",
        "STF (ADPF 995): Guardas Municipais integram o Sistema Único de Segurança Pública (SUSP)."
      ],
      leiSeca: [
        {
          ref: "CF/88, Art. 144, §§ 5º e 6º",
          text: "Às polícias militares cabem a polícia ostensiva e a preservação da ordem pública. As polícias militares e os corpos de bombeiros militares, forças auxiliares e reserva do Exército subordinam-se, juntamente com as polícias civis e as polícias penais estaduais e distrital, aos Governadores dos Estados, do Distrito Federal e dos Territórios.",
          blanks: ["polícia ostensiva", "preservação da ordem pública", "Governadores"]
        }
      ],
      links: [
        { label: "CF/88 — Arts. 136 a 144 e 193 a 232 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm" }
      ]
    },
    {
      id: "const-9",
      title: "Constituição do Estado do Rio de Janeiro (CERJ) e Convenção sobre Direitos das PCDs",
      priority: "alta",
      editalItems: [
        "A Constituição do Estado do Rio de Janeiro",
        "Convenção Internacional sobre os Direitos das Pessoas com Deficiência"
      ],
      summary: `
        <h4>1. Constituição do Estado do Rio de Janeiro (CERJ — Promulgada em 05/10/1989)</h4>
        <p>Pontos específicos da CERJ mais cobrados em concursos do Rio de Janeiro (especialmente PMERJ):</p>
        <ul>
          <li><strong>Princípios e Direitos Fundamentais (arts. 1º–63):</strong> reproduz a CF/88 e traz proteções estaduais expressas contra discriminação por orientação sexual, raça, idade e deficiência (art. 9º); prioridade absoluta à criança, adolescente e idoso (art. 45).</li>
          <li><strong>Administração Pública e Servidores Militares (arts. 77–92):</strong> Art. 77 reproduz princípios (LIMPE + razoabilidade, motivação e interesse público!). <strong>Seção IV — Dos Servidores Militares Estaduais (arts. 91–92):</strong> integrantes da PMERJ e CBMERJ são servidores militares estaduais; patentes com prerrogativas/direitos/deveres assegurados; perda do posto/patente de oficial apenas por decisão do Tribunal de Justiça (TJ/RJ); vedada sindicalização e greve.</li>
          <li><strong>Organização dos Poderes no RJ:</strong> <strong>ALERJ</strong> (70 Deputados Estaduais, mandato 4 anos); <strong>Governador</strong> (julgado por crime comum no STJ; crime de responsabilidade em Tribunal Especial misto — 5 deputados + 5 desembargadores, presidido pelo Presidente do TJ/RJ); <strong>TJ/RJ</strong> (controle concentrado estadual via Representação de Inconstitucionalidade — art. 162 CERJ).</li>
          <li><strong>Segurança Pública na CERJ (arts. 183–191 — FOCO MÁXIMO!):</strong> A Segurança Pública é dever do Estado, direito e responsabilidade de todos, exercida pela Polícia Civil, <strong>Polícia Militar</strong>, Corpo de Bombeiros Militar e Polícia Penal. A <strong>PMERJ</strong> (art. 186/188) tem atribuição de polícia ostensiva e preservação da ordem pública, comandada por oficial da ativa do último posto (Coronel QOEM).</li>
        </ul>
        <h4>2. Convenção Internacional sobre os Direitos das Pessoas com Deficiência (Decreto 6.949/2009)</h4>
        <ul>
          <li><strong>Status Constitucional:</strong> 1º tratado internacional aprovado no Brasil pelo rito do art. 5º, §3º, CF/88 (Decreto Legislativo 186/2008 + Decreto 6.949/2009) → tem <strong>status de Emenda Constitucional</strong> (junto com seu Protocolo Facultativo!).</li>
          <li><strong>Modelo Social de Deficiência (Art. 1º):</strong> Pessoas com deficiência são aquelas que têm impedimentos de longo prazo de natureza física, mental, intelectual ou sensorial, os quais, <strong>em interação com diversas barreiras</strong>, podem obstruir sua participação plena e efetiva na sociedade em igualdade de condições.</li>
          <li><strong>Princípios (Art. 3º):</strong> respeito pela dignidade inerente e autonomia individual, não-discriminação, plena e efetiva participação e inclusão, acessibilidade, igualdade de oportunidades, <strong>desenho universal</strong> e <strong>adaptação razoável</strong>.</li>
          <li><strong>Protocolo Facultativo:</strong> permite que indivíduos ou grupos apresentem comunicações/denúncias ao Comitê sobre os Direitos das Pessoas com Deficiência da ONU após esgotamento dos recursos internos.</li>
        </ul>
      `,
      keyPoints: [
        "CERJ Art. 77: acrescenta expressamente razoabilidade, interesse público e motivação aos princípios da Administração Pública estadual!",
        "CERJ Art. 162: Controle abstrato estadual (Representação de Inconstitucionalidade) é julgado pelo Órgão Especial do TJ/RJ, tendo a CERJ como parâmetro.",
        "Convenção sobre Direitos das PCDs (Decreto 6.949/2009) + Protocolo Facultativo = EQUIVALEM A EMENDA CONSTITUCIONAL (art. 5º, §3º CF)!",
        "Modelo Social da Deficiência: a deficiência resulta da interação do impedimento de longo prazo COM AS BARREIRAS sociais/ambientais."
      ],
      cesgranrioTraps: [
        "Na Convenção PCD, a recusa de 'adaptação razoável' constitui forma de DISCRIMINAÇÃO por motivo de deficiência (art. 2º)!",
        "Não confundir 'Desenho Universal' (concepção de produtos/ambientes para todos sem adaptação posterior) com 'Adaptação Razoável' (modificações e ajustes necessários e adequados para caso específico, sem ônus desproporcional)."
      ],
      jurisprudencia: [
        "STF (ADI 5.357): É constitucional a obrigatoriedade de escolas privadas promoverem a inserção de pessoas com deficiência no ensino regular sem cobrança de valores adicionais (com base na Convenção PCD)."
      ],
      leiSeca: [
        {
          ref: "Decreto 6.949/2009 (Convenção PCD), Art. 1º",
          text: "Pessoas com deficiência são aquelas que têm impedimentos de longo prazo de natureza física, mental, intelectual ou sensorial, os quais, em interação com diversas barreiras, podem obstruir sua participação plena e efetiva na sociedade em igualidades de condições com as demais pessoas.",
          blanks: ["longo prazo", "física, mental, intelectual ou sensorial", "barreiras", "igualidades de condições"]
        }
      ],
      links: [
        { label: "Constituição do Estado do RJ — Portal ALERJ", url: "http://alerjln1.alerj.rj.gov.br/constest.nsf/PageConsEst" },
        { label: "CERJ Consolidada 2025 (PDF)", url: "https://assemperj.org.br/wp-content/uploads/2026/04/CERJ-atualizada-2025.pdf" },
        { label: "Decreto 6.949/2009 — Convenção PCD (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6949.htm" }
      ]
    }
  ]
});
