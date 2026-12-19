window.PMERJ_DATA = window.PMERJ_DATA || {};
window.PMERJ_DATA.subjects = window.PMERJ_DATA.subjects || [];

window.PMERJ_DATA.subjects.push({
  id: "cpm",
  name: "Direito Penal Militar",
  shortName: "Penal Militar",
  icon: "🎖️",
  color: "#d97706",
  examWeight: "10 questões objetivas (somente Prova Objetiva)",
  discursiva: false,
  modules: [
    {
      id: "cpm-1",
      title: "Aplicação e Especificidades da Lei Penal Militar (Arts. 1º–28 CPM)",
      priority: "alta",
      editalItems: [
        "Aplicação e especificidades da lei penal militar"
      ],
      summary: `
        <h4>1. Diferenças Cruciais entre o CPM (DL 1.001/69) e o Código Penal Comum!</h4>
        <p>A Cesgranrio AMA cobrar exatamente onde o CPM diverge do CP comum:</p>
        <ul>
          <li><strong>Tempo do Crime (Art. 5º CPM):</strong> Teoria da <strong>ATIVIDADE</strong> (igual ao CP).</li>
          <li><strong>Lugar do Crime (Art. 6º CPM — PEGADINHA CLÁSSICA!):</strong> Nos crimes <strong>comissivos</strong> = Teoria da <strong>UBIQUIDADE</strong> (ação ou resultado); nos crimes <strong>OMISSIVOS</strong> = lugar onde <strong>deveria realizar-se a ação omitida</strong>!</li>
          <li><strong>Territorialidade (Art. 7º CPM):</strong> aplica-se a lei penal militar <strong>sem prejuízo de convenções, tratados e regras de direito internacional</strong>, ao crime cometido no todo ou em parte no território nacional, ou <strong>FORA dele</strong> (princípio da extraterritorialidade incondicionada amplíssima para crimes militares!).</li>
          <li><strong>Pena cumprida no estrangeiro (Art. 8º CPM):</strong> atenua a pena imposta no Brasil quando diversas, ou nela é computada quando idênticas (igual ao CP).</li>
          <li><strong>Militar da Reserva ou Reformado (Art. 12 CPM):</strong> equipara-se ao militar da ativa quando empregado na administração militar!</li>
          <li><strong>Defeito de Incorporação (Art. 14 CPM):</strong> não exclui a aplicação da lei penal militar, salvo se alegado ou conhecido <em>antes</em> da prática do crime.</li>
          <li><strong>Contagem de Prazo (Art. 16 CPM):</strong> inclui o dia do começo (igual ao art. 10 do CP).</li>
        </ul>
      `,
      keyPoints: [
        "Art. 6º CPM: Nos crimes OMISSIVOS, o lugar do crime é o lugar onde deveria realizar-se a ação omitida (distinção expressa que não existe no CP!).",
        "Art. 7º CPM: O CPM adota a extraterritorialidade incondicionada para crimes militares cometidos fora do território nacional.",
        "Art. 2º, §2º CPM: A Lei 14.688/2023 atualizou diversos dispositivos do CPM (inclusive adequando à CF/88 e aumentando penas)."
      ],
      cesgranrioTraps: [
        "Art. 4º CPM (Lei excepcional ou temporária): é ultrativa mesmo após decorrido o período de sua duração ou cessadas as circunstâncias que a determinaram.",
        "Súmula 47 STF / Art. 14 CPM: Defeito de incorporação só afasta a lei penal militar se alegado/conhecido ANTES da prática do crime!"
      ],
      jurisprudencia: [
        "STF/STM: O princípio da insignificância no Direito Penal Militar tem aplicação restrita, sendo em regra AFASTADO em crimes de posse/uso de entorpecentes em área militar (art. 290 CPM — STF HC 103.684) por afetar a hierarquia e a disciplina!"
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 6º (Lugar do Crime)",
          text: "Considera-se praticado o fato, no lugar em que se desenvolveu a atividade criminosa, no todo ou em parte, e ainda que sob forma de participação, bem como onde se produziu ou deveria produzir-se o resultado. Nos crimes omissivos, o fato considera-se praticado no lugar em que deveria realizar-se a ação omitida.",
          blanks: ["atividade criminosa", "resultado", "crimes omissivos", "ação omitida"]
        }
      ],
      links: [
        { label: "Código Penal Militar — Arts. 1º a 28 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-2",
      title: "Crime Militar (Art. 9º CPM), Imputabilidade Penal e Concurso de Agentes",
      priority: "alta",
      editalItems: [
        "Crime",
        "Imputabilidade penal",
        "Concurso de agentes"
      ],
      summary: `
        <h4>1. Teoria do Crime no CPM (Arts. 29–47) — DIFERENÇAS FATAIS DO CP!</h4>
        <ul>
          <li><strong>Tentativa (Art. 30, parágrafo único):</strong> diminuição de 1/3 a 2/3, <strong>podendo o juiz, no caso de excepcional gravidade, aplicar a pena do crime consumado!</strong> (NÃO existe isso no CP comum!).</li>
          <li><strong>Arrependimento Posterior:</strong> <strong>NÃO existe previsão</strong> de arrependimento posterior no CPM!</li>
          <li><strong>Estado de Necessidade (Arts. 39 e 43 CPM — Teoria DIFERENCIADORA!):</strong> O CPM adota a teoria diferenciadora (diferente do CP que é unitária!): <strong>Estado de Necessidade Exculpante (art. 39)</strong> — exclui a <em>culpabilidade</em> (sacrifício de bem igual ou superior, quando não razoável exigir sacrifício do próprio direito); <strong>Estado de Necessidade Justificante (art. 43)</strong> — exclui a <em>ilicitude</em> (sacrifício de bem menor para salvar direito próprio/alheio).</li>
          <li><strong>Excludente de Crime Militar pelo Comandante (Art. 42, parágrafo único):</strong> não há crime quando o comandante de navio/aeronave/praça de guerra, na iminência de perigo ou grave calamidade, compele os subalternos por meios violentos a executar serviços urgentes!</li>
          <li><strong>Erro de Direito (Art. 35 CPM):</strong> pode atenuar ou substituir a pena (o CPM ainda usa nomenclatura clássica de erro de fato e erro de direito).</li>
        </ul>
        <h4>2. Imputabilidade (Arts. 48–52) e Concurso de Agentes (Arts. 53–54)</h4>
        <ul>
          <li><strong>Menoridade (Art. 50 CPM):</strong> o menor de <strong>18 anos</strong> é inimputável (o antigo art. 50 que previa imputabilidade entre 16 e 18 anos NÃO foi recepcionado pela CF/88 art. 228 e foi revogado pela Lei 14.688/2023!).</li>
          <li><strong>Concurso de Agentes (Art. 53):</strong> Teoria Monista (com exceção pluralista nos casos de <strong>cabeças</strong>!). <strong>Art. 53, §2º (Agravante dos Cabeças):</strong> pena agravada para quem promove/organiza a cooperação ou dirige a atividade; <strong>Art. 53, §4º:</strong> nos crimes em que há violação de dever militar, <strong>reputam-se cabeças os OFICIAIS</strong> que participam do crime (e, na falta, os inferiores/graduados)!</li>
        </ul>
      `,
      keyPoints: [
        "CPM Art. 30, § único: Na tentativa de excepcional gravidade, o juiz PODE aplicar a pena do crime consumado!",
        "CPM adota Teoria DIFERENCIADORA do Estado de Necessidade: Art. 39 (Exculpante — exclui culpabilidade) e Art. 43 (Justificante — exclui ilicitude)!",
        "CPM Art. 53, §4º: Em crime com violação de dever militar praticado em concurso, os OFICIAIS são considerados CABEÇAS (pena agravada)!",
        "Menores de 18 anos são sempre inimputáveis (CF art. 228 + Lei 14.688/23)."
      ],
      cesgranrioTraps: [
        "NÃO existe Arrependimento Posterior no CPM (ao contrário do art. 16 do CP)!",
        "Obediência hierárquica no CPM (art. 38, 'b' e §2º): isenta o subordinado se a ordem NÃO for manifestamente criminosa; se for, respondem superior e subordinado!"
      ],
      jurisprudencia: [
        "STF/STJ: Com a Lei 14.688/2023, o art. 50 do CPM foi formalmente adequado à CF/88 (inimputabilidade absoluta dos menores de 18 anos)."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 30, Parágrafo único (Tentativa)",
          text: "Pune-se a tentativa com a pena correspondente ao crime, diminuída de um a dois terços, podendo o juiz, no caso de excepcional gravidade, aplicar a pena do crime consumado.",
          blanks: ["um a dois terços", "excepcional gravidade", "crime consumado"]
        }
      ],
      links: [
        { label: "CPM — Arts. 29 a 54 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-3",
      title: "Penas, Aplicação, Sursis, Livramento Condicional, Penas Acessórias, Efeitos e Medidas de Segurança",
      priority: "media",
      editalItems: [
        "Penas, aplicação da pena",
        "Suspensão condicional da pena e livramento condicional",
        "Penas acessórias, efeitos da condenação e medidas de segurança"
      ],
      summary: `
        <h4>1. Penas Principais (Art. 55 CPM — ATENÇÃO: NÃO HÁ MULTA COMO PENA PRINCIPAL!)</h4>
        <p><strong>Rol (art. 55):</strong> Morte (somente em caso de guerra declarada — fuzilamento, art. 56), Reclusão (máx. 30 anos), Detenção (máx. 10 anos), <strong>Prisão</strong> (pena de reclusão/detenção até 2 anos aplicada a militar é convertida em prisão — art. 59!), <strong>Impedimento</strong> (exclusiva do crime de insubmissão — art. 63), <strong>Suspensão do exercício do posto/graduação/cargo</strong> e <strong>Reforma</strong>.</p>
        <h4>2. Sursis (Art. 84), Livramento Condicional (Art. 89) e Penas Acessórias (Art. 98)</h4>
        <ul>
          <li><strong>Sursis (art. 84 — período de prova de 2 a 6 anos!):</strong> pena não superior a 2 anos. <strong>Vedações (art. 88):</strong> não se aplica em tempo de guerra, nem em tempo de paz nos crimes contra a segurança nacional, <strong>aliciação/incitamento, violência contra superior/oficial de dia/sentinela, desrespeito a superior, insubordinação ou deserção</strong>!</li>
          <li><strong>Livramento Condicional (art. 89):</strong> pena igual ou superior a 2 anos; cumprimento de <strong>mais de 1/2 (primário)</strong> ou <strong>mais de 2/3 (reincidente)</strong>! (No CP comum é 1/3 e 1/2!).</li>
          <li><strong>Penas Acessórias (art. 98 — existem no CPM, embora extintas no CP!):</strong> <strong>Perda de posto e patente</strong> (condenação a pena > 2 anos — art. 99), <strong>indignidade para o oficialato</strong> (art. 100), <strong>incompatibilidade com o oficialato</strong> (art. 101), <strong>exclusão das forças armadas/PM</strong> (praça condenada > 2 anos — art. 102), perda de função pública, inabilitação para função pública e suspensão dos direitos políticos.</li>
          <li><strong>Medidas de Segurança (arts. 110–120):</strong> Pessoais (detentivas: manicômio judiciário; não detentivas: cassação de licença para dirigir, exílio local, proibição de frequentar locais) e Patrimoniais (interdição de estabelecimento e confisco).</li>
        </ul>
      `,
      keyPoints: [
        "No CPM NÃO existe pena de multa nem penas restritivas de direitos (mas há prisão, impedimento, suspensão do posto e reforma!).",
        "Sursis no CPM: período de prova de 2 a 6 anos (no CP é 2 a 4!) e VEDADO em crimes de insubordinação, deserção e violência contra superior (art. 88)!",
        "Livramento Condicional no CPM: mais de 1/2 (primário) ou mais de 2/3 (reincidente) — diferente do CP!",
        "Penas Acessórias continuam existindo no CPM (art. 98), incluindo perda de posto/patente (condenação > 2 anos, mediante decisão do Tribunal competente — art. 142, §3º, VI/VII CF)."
      ],
      cesgranrioTraps: [
        "Art. 59 CPM: A pena de reclusão ou detenção até 2 anos aplicada a militar é convertida em pena de PRISÃO (cumprida em recinto militar, sem prejuízo da instrução!).",
        "Limite máximo das penas no CPM (art. 58): mínimo 1 ano e máximo 30 anos para reclusão (e art. 81: unificação máxima de 30 anos — diferente dos 40 anos do CP!)."
      ],
      jurisprudencia: [
        "STF/STM: A pena acessória de perda de posto e patente de Oficial exige processo específico perante o Tribunal (Conselho de Justificação), nos termos do art. 142, §3º, VI e VII da CF/88."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 55 (Penas Principais)",
          text: "As penas principais são: morte; reclusão; detenção; prisão; impedimento; suspensão do exercício do posto, graduação, cargo ou função; reforma.",
          blanks: ["morte", "prisão", "impedimento", "reforma"]
        }
      ],
      links: [
        { label: "CPM — Arts. 55 a 120 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-4",
      title: "Ação Penal Militar e Extinção da Punibilidade (Arts. 121–135 CPM)",
      priority: "media",
      editalItems: [
        "Ação penal",
        "Extinção da punibilidade"
      ],
      summary: `
        <h4>1. Ação Penal Militar (Arts. 121–122 CPM)</h4>
        <p><strong>Regra Absoluta (art. 121):</strong> A ação penal militar é <strong>SEMPRE PÚBLICA</strong> e promovida por denúncia do Ministério Público! (<strong>NÃO existe ação penal privada exclusiva</strong> na Justiça Militar; admite-se apenas a <strong>privada subsidiária da pública</strong> por força do art. 5º, LIX da CF/88 em caso de inércia do MP!). <strong>Exceção condicionada (art. 122):</strong> em alguns crimes contra a segurança externa do país, depende de requisição do Ministro/Comandante.</p>
        <h4>2. Extinção da Punibilidade e Prescrição (Arts. 123–135 CPM)</h4>
        <ul>
          <li><strong>Causas (art. 123):</strong> morte do agente, anistia ou indulto, retroatividade de lei que não mais considera o fato criminoso, prescrição, reabilitação e ressarcimento do dano no <strong>peculato culposo</strong> (art. 303, §4º).</li>
          <li><strong>Prescrição no CPM (Art. 125 — DIFERENÇA DO CP!):</strong> pena < 1 ano prescreve em <strong>2 ANOS</strong> (no CP comum é 3 anos!!); pena 1 a 2 anos = 4 anos; > 2 a 4 = 8 anos; > 4 a 8 = 12 anos; > 8 a 12 = 16 anos; > 12 = 20 anos; pena de morte = 30 anos.</li>
          <li><strong>Prescrição na Insubmissão (art. 131):</strong> começa a correr do dia em que o insubmisso atingir <strong>30 anos de idade</strong>.</li>
          <li><strong>Prescrição na Deserção (art. 132 — MUITO COBRADO!):</strong> embora decorrido o prazo da prescrição, esta <strong>só extingue a punibilidade quando o desertor atingir 45 anos de idade (praça) ou 60 anos de idade (oficial)!</strong></li>
        </ul>
      `,
      keyPoints: [
        "Art. 121 CPM: A ação penal militar é SEMPRE PÚBLICA (só cabe privada subsidiária da pública pela CF art. 5º, LIX).",
        "Art. 125, VII CPM: Pena inferior a 1 ano prescreve em 2 ANOS no CPM (diferente dos 3 anos do CP comum!).",
        "Art. 132 CPM (Deserção): Prescrição só extingue punibilidade aos 45 anos (praça) ou 60 anos (oficial)!"
      ],
      cesgranrioTraps: [
        "Pegadinha clássica da Cesgranrio: aplicar o prazo prescricional de 3 anos do CP para pena < 1 ano no CPM — no CPM continua sendo 2 ANOS (art. 125, VII)!",
        "Na Deserção, não basta completar o prazo prescricional — o desertor precisa atingir 45 anos (praça) ou 60 anos (oficial)!"
      ],
      jurisprudencia: [
        "STF (HC 114.700): É constitucional a regra do art. 132 do CPM sobre a prescrição no crime de deserção (45 anos praça / 60 anos oficial)."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 132 (Prescrição na Deserção)",
          text: "No crime de deserção, embora decorrido o prazo da prescrição, esta só extingue a punibilidade quando o desertor atinge a idade de quarenta e cinco anos, e, se oficial, a de sessenta.",
          blanks: ["quarenta e cinco anos", "oficial", "sessenta"]
        }
      ],
      links: [
        { label: "CPM — Arts. 121 a 135 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-5",
      title: "Crimes Militares em Tempo de Paz: Propriamente e Impropriamente Militares (Art. 9º CPM)",
      priority: "alta",
      editalItems: [
        "Crimes militares em tempo de paz",
        "Crimes propriamente militares",
        "Crimes impropriamente militares"
      ],
      summary: `
        <h4>1. Art. 9º do CPM (Atualizado pela Lei 13.491/2017) — O ARTIGO MAIS IMPORTANTE DO CPM!</h4>
        <p><strong>Crimes Militares por Extensão (Lei 13.491/17 — Art. 9º, II):</strong> Hoje são crimes militares em tempo de paz não apenas os crimes previstos no CPM, mas também <strong>os crimes previstos na legislação penal comum</strong> (ex.: Abuso de Autoridade, Tortura, Tráfico, Estatuto do Desarmamento, Maria da Penha!) quando praticados nas hipóteses das alíneas 'a' a 'e' do inciso II:</p>
        <ul>
          <li><strong>a)</strong> por militar em situação de atividade contra militar na mesma situação;</li>
          <li><strong>b)</strong> por militar em situação de atividade em lugar sujeito à administração militar contra militar da reserva/reformado ou civil;</li>
          <li><strong>c)</strong> por militar <strong>em serviço ou atuando em razão da função</strong>, em comissão ou formatura, ainda que fora do lugar sujeito à administração militar, contra militar da reserva/reformado ou civil;</li>
          <li><strong>d)</strong> por militar durante período de manobras ou exercício contra militar da reserva/reformado ou civil;</li>
          <li><strong>e)</strong> por militar em situação de atividade contra o patrimônio sob administração militar ou a ordem administrativa militar.</li>
        </ul>
        <p><strong>Crime Doloso contra a Vida de Civil (Art. 9º, §1º e §2º + Art. 125, §4º CF):</strong> Se praticado por <strong>Policial Militar (estadual)</strong> → SEMPRE competência do <strong>TRIBUNAL DO JÚRI</strong> (Justiça Comum)! A exceção do §2º (competência da Justiça Militar da União) aplica-se <strong>EXCLUSIVAMENTE a militares das FORÇAS ARMADAS</strong> em operações de GLO, atribuições do Presidente/Ministro da Defesa ou defesa aeroespacial!</p>
        <h4>2. Propriamente Militares vs. Impropriamente Militares</h4>
        <ul>
          <li><strong>Propriamente Militares (Teoria Clássica / Jorge Alberto Romeiro):</strong> só podem ser praticados por militares (ex.: <strong>Deserção</strong> — ausentar-se sem licença por <strong>mais de 8 dias</strong>, art. 187; <strong>Motim</strong> — art. 149; <strong>Revolta</strong> — motim armado, art. 149, § único; <strong>Recusa de Obediência</strong> — art. 163; <strong>Dormir em Serviço</strong> — art. 203; <strong>Abandono de Posto</strong> — art. 195). <em>Consequência constitucional (art. 5º, LXI CF e art. 64, II CP):</em> não geram reincidência em crime comum e admitem prisão em flagrante/ordem de autoridade militar nos termos da lei!</li>
          <li><strong>Impropriamente Militares:</strong> podem ser praticados por militar ou civil (ou possuem correspondência na lei penal comum — ex.: homicídio militar, furto, peculato, desacato a militar, abuso de autoridade praticado em serviço).</li>
          <li><strong>Atenção Justiça Militar Estadual:</strong> <strong>CIVIL NUNCA é julgado pela Justiça Militar Estadual!</strong> (Art. 125, §4º CF — diferente da JMU, que pode julgar civis no art. 9º, III!).</li>
        </ul>
      `,
      keyPoints: [
        "Lei 13.491/2017 (Art. 9º, II CPM): Crime de Abuso de Autoridade ou Tortura praticado por PM EM SERVIÇO passou a ser CRIME MILITAR (julgado pela Justiça Militar Estadual)!",
        "PM estadual que comete crime DOLOSO contra a vida de CIVIL vai ao TRIBUNAL DO JÚRI (art. 125, §4º CF) — o art. 9º, §2º só vale para Forças Armadas!",
        "Deserção (art. 187 CPM): ausentar-se sem licença por MAIS DE 8 DIAS (prazo de graça: 8 dias; consuma-se no 9º dia!).",
        "Motim (art. 149) = desarmados; Revolta (art. 149, § único) = se os agentes estavam ARMADOS!",
        "Justiça Militar ESTADUAL jamais julga CIVIS (art. 125, §4º CF)!"
      ],
      cesgranrioTraps: [
        "Pegadinha nº 1: afirmar que PM estadual em serviço que mata civil dolosamente é julgado pela Justiça Militar — FALSO! Vai ao Tribunal do Júri!",
        "Pegadinha nº 2: afirmar que a Justiça Militar do RJ pode julgar um civil que desacatou um PM — FALSO! Civil só pode ser julgado pela Justiça Militar da UNIÃO (Forças Armadas), nunca pela Estadual!",
        "Prazo da Deserção é MAIS DE 8 DIAS (consuma-se à 0h do 9º dia!)."
      ],
      jurisprudencia: [
        "STJ/STF: Com a Lei 13.491/17, crimes previstos na legislação extravagante (como Abuso de Autoridade e Tortura) praticados por policial militar em serviço são crimes militares por extensão, de competência da Justiça Militar Estadual.",
        "Súmula 75 (STJ): Compete à Justiça Comum Estadual processar e julgar o policial militar por crime de promover ou facilitar a fuga de preso de estabelecimento penal (atenção: verificar se há crime militar por extensão após Lei 13.491/17!)."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 187 (Deserção) e Art. 149 (Motim/Revolta)",
          text: "Ausentar-se o militar, sem licença, da unidade em que serve, ou do lugar em que deve permanecer, por mais de oito dias. Reunirem-se militares ou assemelhados agindo contra a ordem recebida de superior ou recusando obediência: Motim. Se os agentes estavam armados: Revolta.",
          blanks: ["mais de oito dias", "Motim", "armados", "Revolta"]
        }
      ],
      links: [
        { label: "CPM — Art. 9º e Arts. 149 a 204 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-6",
      title: "Crimes Militares contra a Pessoa, contra o Patrimônio e contra a Administração Militar",
      priority: "media",
      editalItems: [
        "Crimes contra a pessoa",
        "Crimes contra o patrimônio",
        "Crimes contra a administração militar"
      ],
      summary: `
        <h4>1. Crimes contra a Pessoa (Arts. 205–239 CPM)</h4>
        <ul>
          <li><strong>Homicídio (art. 205):</strong> simples (6 a 20 anos), qualificado (12 a 30 anos), culposo (art. 206). Lembrete: doloso contra civil por PM = Júri; doloso de PM contra PM da ativa = Justiça Militar!</li>
          <li><strong>Lesão Corporal (art. 209):</strong> <strong>Lesão Levissima (§6º — EXCLUSIVIDADE DO CPM!):</strong> no caso de lesões levíssimas, o juiz pode considerar a infração como <strong>disciplinar</strong>! (Não existe no CP!).</li>
          <li><strong>Crimes Sexuais (arts. 232–237 — atualizados pela Lei 14.688/2023):</strong> Estupro (art. 232), Estupro de Vulnerável (art. 232-A), Importunação Sexual, Pederastia/ato de libidinagem em lugar sujeito à adm militar (art. 235 — STF ADPF 291 declarou inconstitucionais as expressões "pederastia ou outro" e "homossexual ou não", mantendo apenas a vedação a ato libidinoso em local militar!).</li>
        </ul>
        <h4>2. Crimes contra o Patrimônio (Arts. 240–267 CPM)</h4>
        <ul>
          <li><strong>Furto (art. 240):</strong> <strong>Furto de Uso (art. 241 — CRIME NO CPM!):</strong> subtrair coisa alheia para uso momentâneo e restituí-la imediatamente <strong>É CRIME no CPM</strong> (enquanto no CP comum é fato ATÍPICO!). <strong>Furto Atenuado (art. 240, §§1º e 2º):</strong> se primário e coisa de pequeno valor (não excedente a 1/10 do salário mínimo), o juiz pode considerar como <strong>infração disciplinar</strong>!</li>
          <li><strong>Roubo (art. 242), Extorsão (art. 243), Apropriação Indébita (art. 248), Estelionato (art. 251), Receptação (art. 254 — inclusive culposa, art. 255!) e Dano (art. 259 — inclusive dano culposo em material militar, art. 266!).</strong></li>
        </ul>
        <h4>3. Crimes contra a Administração Militar (Arts. 298–354 CPM)</h4>
        <ul>
          <li><strong>Desacato a Superior (art. 298)</strong> e <strong>Desacato a Militar (art. 299)</strong>; <strong>Desobediência (art. 301)</strong>; <strong>Ingresso Clandestino (art. 302)</strong>.</li>
          <li><strong>Peculato (art. 303):</strong> apropriação, desvio, furto (§2º) e culposo (§3º — reparação antes da sentença irrecorrível extingue punibilidade!).</li>
          <li><strong>Concussão (art. 305), Corrupção Passiva (art. 308), Corrupção Ativa (art. 309), Prevaricação (art. 319 — satisfazer interesse ou sentimento pessoal), Inobservância de Lei, Regulamento ou Instrução (art. 324 — crime próprio exclusivo do CPM!).</strong></li>
          <li><strong>Violação de Sigilo Funcional (art. 326)</strong>, <strong>Falsificação de Documento (art. 311)</strong> e <strong>Falsidade Ideológica (art. 312)</strong>.</li>
        </ul>
      `,
      keyPoints: [
        "PEGADINHA DE OURO: Furto de Uso (art. 241 CPM) e Dano Culposo (art. 266 CPM) SÃO CRIMES no CPM (no CP comum são atípicos)!",
        "Lesão Levíssima (art. 209, §6º) e Furto de pequeno valor por primário (art. 240, §2º): o juiz pode considerar a infração como meramente DISCIPLINAR!",
        "STF (ADPF 291): No art. 235 do CPM, foram excluídas as expressões discriminatórias ('pederastia' e 'homossexual ou não'), mantendo-se a tipificação de praticar ato libidinoso em lugar sujeito à administração militar."
      ],
      cesgranrioTraps: [
        "A Cesgranrio testa direto a diferença CP vs. CPM: no CPM, FURTO DE USO (art. 241) é crime! E DANO CULPOSO (art. 266) também é crime!",
        "No CPM existe o crime específico de Desacato a SUPERIOR (art. 298 — pena mais grave) separado de Desacato a MILITAR (art. 299)!"
      ],
      jurisprudencia: [
        "STF (ADPF 291): Não recepcionadas as expressões 'pederastia ou outro' e 'homossexual ou não' do art. 235 do CPM, preservada a proibição de ato libidinoso em ambiente militar."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 241 (Furto de Uso)",
          text: "Se a coisa é subtraída para o fim de uso momentâneo e, a seguir, vem a ser imediatamente restituída ou reposta no lugar onde se achava: Pena - detenção, até seis meses.",
          blanks: ["uso momentâneo", "imediatamente restituída", "até seis meses"]
        }
      ],
      links: [
        { label: "CPM — Arts. 205 a 354 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    },
    {
      id: "cpm-7",
      title: "Crimes Militares em Tempo de Guerra (Art. 10 e Arts. 355–408 CPM)",
      priority: "media",
      editalItems: [
        "Crimes em tempo de guerra"
      ],
      summary: `
        <h4>1. Conceito e Tempo de Guerra (Arts. 10, 15 e 355–408 CPM)</h4>
        <ul>
          <li><strong>Tempo de Guerra (art. 15):</strong> começa com a <strong>declaração ou o reconhecimento do estado de guerra</strong>, ou com o decreto de mobilização se nele estiver compreendido aquele reconhecimento, e termina quando ordenada a <strong>cessação das hostilidades</strong>.</li>
          <li><strong>Art. 10 (Crimes Militares em Tempo de Guerra):</strong> os especialmente previstos para o tempo de guerra (Livro II, arts. 355–408); os crimes militares em tempo de paz; os previstos no CPM embora também definidos na lei penal comum quando praticados em território militarmente ocupado ou em zona de operações; e os definidos na lei penal comum se praticados em zona de operações/território ocupado.</li>
          <li><strong>Aplicação da Pena em Tempo de Guerra (art. 20):</strong> aos crimes praticados em tempo de guerra aplicam-se as penas cominadas para o tempo de paz com <strong>aumento de 1/3</strong> (salvo se o tipo já prevê pena específica de guerra!).</li>
          <li><strong>Pena de Morte (art. 5º, XLVII, 'a' CF + art. 56 CPM):</strong> executada por <strong>fuzilamento</strong>; comunicada ao Presidente da República, só se executa após 7 dias (salvo interesse da ordem e disciplina militares — art. 57). Crimes com previsão de morte em grau máximo: <strong>Traição (art. 355)</strong>, <strong>Covardia Qualificada (art. 364)</strong>, <strong>Espionagem (art. 366)</strong>, <strong>Motim/Revolta em presença do inimigo (art. 368)</strong>, <strong>Deserção em presença do inimigo (art. 392)</strong>, <strong>Homicídio qualificado em presença do inimigo (art. 400)</strong>, <strong>Genocídio (art. 401)</strong>, <strong>Saque (art. 406)</strong>.</li>
        </ul>
      `,
      keyPoints: [
        "Art. 20 CPM: Aos crimes praticados em tempo de guerra (salvo pena própria) aplica-se a pena do tempo de paz com AUMENTO DE 1/3!",
        "Pena de morte (art. 56 CPM): admitida pela CF/88 (art. 5º, XLVII, 'a') SOMENTE em caso de guerra declarada, executada por FUZILAMENTO.",
        "Tempo de guerra (art. 15): da declaração/reconhecimento até a cessação das hostilidades."
      ],
      cesgranrioTraps: [
        "No CPM, em tempo de guerra NÃO cabe Suspensão Condicional da Pena — Sursis (art. 88, I)!",
        "A pena de morte no Brasil é executada por FUZILAMENTO (art. 56 CPM), e não por outro meio."
      ],
      jurisprudencia: [
        "CF/88 art. 5º, XLVII, 'a' c/c art. 84, XIX: A pena de morte em guerra declarada depende de declaração pelo Presidente da República autorizado ou referendado pelo Congresso Nacional."
      ],
      leiSeca: [
        {
          ref: "CPM, Art. 20 e Art. 56",
          text: "Aos crimes praticados em tempo de guerra, salvo disposição especial, aplicam-se as penas cominadas para o tempo de paz, com o aumento de um terço. A pena de morte é executada por fuzilamento.",
          blanks: ["tempo de guerra", "aumento de um terço", "fuzilamento"]
        }
      ],
      links: [
        { label: "CPM — Arts. 10, 15, 20 e 355 a 408 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm" }
      ]
    }
  ]
});
