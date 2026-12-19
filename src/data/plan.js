window.PMERJ_DATA = window.PMERJ_DATA || {};

window.PMERJ_DATA.examInfo = {
  title: "CFO PMERJ — Oficial QOEM",
  edital: "Edital nº 001/2026 (DOERJ 15/12/2026)",
  banca: "Fundação Cesgranrio",
  vagas: "100 vagas (70 ampla, 20 negros/indígenas, 10 hipossuficiência)",
  objetiva: {
    questoes: 80,
    alternativas: 5,
    pontos: 80,
    duracaoMin: 240,
    corteGeral: "Mínimo 48 pontos (60%) e não zerar nenhuma disciplina",
    distribuicao: [
      { id: "adm", nome: "Direito Administrativo", questoes: 15, discursiva: true, desempate: "1º critério" },
      { id: "const", nome: "Direito Constitucional", questoes: 15, discursiva: true, desempate: "2º critério" },
      { id: "penal", nome: "Direito Penal", questoes: 15, discursiva: true, desempate: "3º critério" },
      { id: "cpp", nome: "Direito Processual Penal", questoes: 15, discursiva: true, desempate: "4º critério" },
      { id: "cpm", nome: "Direito Penal Militar", questoes: 10, discursiva: false, desempate: "Só objetiva" },
      { id: "dh", nome: "Direitos Humanos", questoes: 10, discursiva: false, desempate: "Só objetiva" }
    ]
  },
  discursiva: {
    questoes: 4,
    linhasMax: 30,
    pontosPorQuestao: 5,
    pontosTotal: 20,
    duracaoMin: 180,
    corte: "Mínimo de 40% (2,0 pontos) EM CADA UMA das 4 questões — tirar menos de 2,0 em qualquer questão elimina!",
    materias: ["Direito Administrativo", "Direito Constitucional", "Direito Penal", "Direito Processual Penal"]
  },
  perfilCesgranrio: [
    "5 alternativas (A a E) com forte cobrança de letra de lei literal e exceções normativas.",
    "Casos práticos curtos aplicados ao cotidiano policial/administrativo (flagrante, ato administrativo, abuso de autoridade, competência).",
    "Cobrança sistemática de Súmulas Vinculantes, Súmulas do STJ e jurisprudência pacificada (especialmente ADPF 635, Pacote Anticrime e Improbidade).",
    "Na Discursiva (até 30 linhas por questão): objetividade técnica, citação precisa de artigos/princípios/súmulas e resposta a todos os subitens do comando."
  ]
};

window.PMERJ_DATA.studyPlan = {
  phases: [
    { id: 1, name: "Fase 1 — Base Estruturante", weeks: "Semanas 1 a 4", focus: "Princípios, Teoria Geral, Direitos Fundamentais, Teoria do Crime, Inquérito/Ação Penal, CPM Geral e Fundamentos de DH." },
    { id: 2, name: "Fase 2 — Núcleo Pesado e Leis Específicas", weeks: "Semanas 5 a 8", focus: "Licitações, Estatuto PMERJ + Lei 14.751/23, Controle de Constitucionalidade, CERJ, Parte Especial + 18 Leis Extravagantes, Provas/Prisões, Crimes Militares e ADPF 635/Nova Brasília." },
    { id: 3, name: "Fase 3 — Consolidação, Jurisprudência e Simulados", weeks: "Semanas 9 a 10", focus: "Improbidade, Anticorrupção, LAI/LGPD, Recursos/Nulidades/LEP, Súmulas STF/STJ e simulados cronometrados (Objetiva + Discursiva)." },
    { id: 4, name: "Fase 4 — Reta Final e Lei Seca de Alta Densidade", weeks: "Semanas 11 a 12", focus: "Modo Lacunas na Lei Seca, zeramento do Caderno de Erros, Flashcards críticos e 2 baterias completas no formato sábado (Objetiva) + domingo (Discursiva)." }
  ],
  weeks: [
    {
      week: 1,
      phase: 1,
      title: "Fundamentos do Estado, Princípios e Teoria da Norma",
      goal: "Construir a espinha dorsal principiológica das 6 matérias e estabelecer a rotina de revisão R+1 e R+7.",
      discursivaTarget: "1 questão discursiva de Direito Administrativo (Princípios e Poderes)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-1", "const-1"], focus: "Princípios de Direito Administrativo e Administração Pública + Teoria da Constituição, Interpretação e Eficácia das Normas", review: "Flashcards novos do dia" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-1", "cpp-1"], focus: "Princípios e Aplicação da Lei Penal (tempo/espaço) + Princípios e Sistemas Processuais Penais", review: "R+1: Administrativo e Constitucional" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-1", "dh-1"], focus: "Aplicação e Especificidades da Lei Penal Militar + Legislação e Convenções Internacionais de Direitos Humanos", review: "R+1: Penal e CPP" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-2", "const-2"], focus: "Administração Direta/Indireta, Terceiro Setor (OS, OSCIP, MROSC), PPP e Consórcios + Poder Constituinte e Estado Democrático de Direito", review: "Questões CESGRANRIO (20q)" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-2", "cpp-2"], focus: "Teoria do Crime: Fato Típico, Nexo Causal, Dolo, Culpa e Preterdolo + Inquérito Policial, Arquivamento e ANPP", review: "Lei Seca Interativa (CP e CPP)" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-1", "const-1"], focus: "Mini-simulado semanal (30 questões mistas) + 1ª Discursiva Cronometrada (45 min, até 30 linhas)", review: "Caderno de Erros da Semana 1" },
        { day: "Dom", subjects: ["dh", "cpm"], topics: ["cpm-1", "dh-1"], focus: "Revisão ativa por Flashcards SM-2 + Leitura leve de súmulas e descanso estratégico", review: "Consolidação Semanal" }
      ]
    },
    {
      week: 2,
      phase: 1,
      title: "Poderes, Direitos Fundamentais, Iter Criminis e Ação Penal",
      goal: "Dominar os institutos que mais caem em questões objetivas e discursivas da Cesgranrio.",
      discursivaTarget: "1 questão discursiva de Direito Constitucional (Direitos Fundamentais e Remédios)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-3", "const-4"], focus: "Poderes Administrativos e Ato Administrativo + Direitos e Deveres Individuais, Coletivos e Sociais", review: "R+7: Semana 1 (Adm/Const)" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-3", "cpp-3"], focus: "Iter Criminis, Tentativa, Desistência, Arrependimento, Ilicitude e Culpabilidade + Ação Penal Pública e Privada", review: "R+7: Semana 1 (Penal/CPP)" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-2", "dh-2"], focus: "Crime Militar, Imputabilidade e Concurso de Agentes + Desigualdade, População em Situação de Rua, Interseccionalidade e LGBTQIA+", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-3", "const-5"], focus: "Processo Administrativo + Nacionalidade, Direitos Políticos, Partidos e Remédios Constitucionais (HC, MS, MI, HD, AP, ACP)", review: "Lei Seca: CF/88 art. 5º e Lei 12.016/09" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-4", "cpp-4"], focus: "Erro de Tipo/Proibição, Concurso de Pessoas e Penas + Competência, Conexão, Continência e Questões Incidentes", review: "Questões CESGRANRIO (25q)" },
        { day: "Sáb", subjects: ["const", "adm", "penal", "cpp"], topics: ["const-4", "const-5"], focus: "Mini-simulado (35q) + Discursiva de Constitucional (30 linhas, espelho 5 pts)", review: "Caderno de Erros" },
        { day: "Dom", subjects: ["adm", "penal"], topics: ["adm-3", "penal-3"], focus: "Revisão espaçada de Flashcards + Lei Seca Modo Lacunas", review: "Descanso ativo" }
      ]
    },
    {
      week: 3,
      phase: 1,
      title: "Licitações, Controle de Constitucionalidade, Dosimetria e Provas",
      goal: "Fechar a base de Controle de Constitucionalidade, Dosimetria/Prescrição e Teoria Geral da Prova.",
      discursivaTarget: "1 questão discursiva de Direito Penal (Teoria do Crime / Excludentes / Erro)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-4", "const-3"], focus: "Licitações (Lei 14.133/21) e Contratos Administrativos + Controle de Constitucionalidade (ADI, ADC, ADPF, Súmula Vinculante)", review: "R+7: Poderes e Atos" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-4", "cpp-5"], focus: "Aplicação da Pena, Concurso de Crimes, Efeitos da Condenação e Prescrição + Teoria Geral da Prova, Meios de Prova e Obtenção", review: "R+7: Iter Criminis e Ação Penal" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-3", "dh-3"], focus: "Penas no CPM, Aplicação da Pena, Sursis, Livramento e Penas Acessórias + Desigualdade Racial, Racismo Estrutural, Movimento Negro e Políticas Afirmativas", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-4", "const-3"], focus: "Serviço Público e Concessões (Leis 8.987/95 e 9.074/95) + Exercícios de Controle de Constitucionalidade", review: "Lei Seca: Lei 14.133/21 e CF arts. 102-103" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-5", "cpp-5"], focus: "Crimes contra a Pessoa e contra o Patrimônio + Provas em Espécie e Provas Ilícitas/Atípicas", review: "Questões CESGRANRIO (25q)" },
        { day: "Sáb", subjects: ["penal", "adm", "const", "cpp"], topics: ["penal-3", "penal-4"], focus: "Mini-simulado (40q) + Discursiva de Direito Penal (30 linhas, 45 min)", review: "Caderno de Erros" },
        { day: "Dom", subjects: ["const", "cpp"], topics: ["const-3", "cpp-5"], focus: "Revisão R+14 / Flashcards acumulados", review: "Fechamento da Semana 3" }
      ]
    },
    {
      week: 4,
      phase: 1,
      title: "Agentes Públicos, Organização do Estado, Prisões e Fechamento da Fase 1",
      goal: "Dominar Prisões/Cautelares e Agentes Públicos, realizando o 1º Simulado Diagnóstico completo.",
      discursivaTarget: "1 questão discursiva de Processo Penal (Prisões, Flagrante e Audiência de Custódia)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-5", "const-6"], focus: "Agentes Públicos, Cargo/Emprego/Função, PAD e Previdência + Organização do Estado, Competências e Intervenção", review: "R+7: Licitações e Controle" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-6", "cpp-6"], focus: "Crimes contra Dignidade Sexual, Incolumidade, Paz e Fé Pública + Prisões (Flagrante, Preventiva, Temporária), Cautelares e Audiência de Custódia", review: "R+7: Dosimetria e Provas" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-4", "dh-4"], focus: "Ação Penal Militar e Extinção da Punibilidade + Letalidade Policial, ADPF 635 e Caso Favela Nova Brasília (Corte IDH)", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-6", "const-7"], focus: "Lei Orgânica Nacional das PMs (Lei 14.751/23) e Estatuto PMERJ (Lei 443/81) + Poderes Legislativo, Executivo, Judiciário e MP", review: "Lei Seca: Lei 14.751/23 e Lei 443/81" },
        { day: "Sex", subjects: ["cpp", "penal"], topics: ["cpp-6", "penal-6"], focus: "Sujeitos do Processo, Citação/Intimação e Sentença + Revisão de Crimes contra o Patrimônio", review: "Questões CESGRANRIO (30q)" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-5", "cpp-6"], focus: "1º Simulado Parcial (50 questões cronometradas) + Discursiva de Processo Penal", review: "Diagnóstico de desempenho por disciplina" },
        { day: "Dom", subjects: ["dh", "adm"], topics: ["dh-4", "adm-6"], focus: "Revisão do Caderno de Erros do 1º mês + Reajuste de prioridades", review: "Fim da Fase 1" }
      ]
    },
    {
      week: 5,
      phase: 2,
      title: "Legislação Policial do RJ, Segurança Pública e Crimes contra a Administração",
      goal: "Aprofundar os temas exclusivos da PMERJ (Lei 443/81, Lei 14.751/23, CERJ, art. 144 CF) e Crimes Funcionais.",
      discursivaTarget: "2 discursivas: Direito Administrativo (Estatuto/Lei 14.751) + Constitucional (Segurança Pública)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-6", "const-8"], focus: "Aprofundamento Estatuto PMERJ (Lei 443/81) e Lei 14.751/23 + Defesa do Estado, Segurança Pública (art. 144) e Ordem Social", review: "R+21: Fase 1" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-7", "cpp-7"], focus: "Crimes contra a Administração Pública, Administração da Justiça e Estado Democrático + Procedimentos (Ordinário, Sumário, Sumaríssimo/JECRIM)", review: "R+7: Prisões e Cautelares" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4"], focus: "Crimes Militares em Tempo de Paz: Propriamente e Impropriamente Militares + Revisão Aprofundada ADPF 635 (Mérito 2025) e Nova Brasília", review: "Lei Seca: CPM art. 9º" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-7", "const-9"], focus: "Bens Públicos, Desapropriação e Intervenção na Propriedade + Constituição do Estado do Rio de Janeiro (CERJ) e Convenção PCD", review: "Lei Seca: CERJ arts. 77-92 e 183-188" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-8", "cpp-7"], focus: "Leis Extravagantes Parte 1: Hediondos, Tortura, Racismo, Abuso de Autoridade e Pacote Anticrime + Procedimentos Maria da Penha, Henry Borel e Funcionários Públicos", review: "Questões CESGRANRIO (30q)" },
        { day: "Sáb", subjects: ["adm", "const"], topics: ["adm-6", "const-8"], focus: "Treino Duplo de Discursiva (2 questões em 1h30) + 30 questões de Leis Específicas", review: "Autoavaliação pelo espelho de correção" },
        { day: "Dom", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4"], focus: "Flashcards SM-2 + Lei Seca Modo Lacunas", review: "Consolidação Semanal" }
      ]
    },
    {
      week: 6,
      phase: 2,
      title: "Responsabilidade Civil, Leis Penais Extravagantes (Bloco 2) e Crimes Militares",
      goal: "Vencer o bloco mais denso de Legislação Penal Extravagante e Responsabilidade Civil do Estado.",
      discursivaTarget: "2 discursivas: Direito Penal (Leis Extravagantes/Abuso) + Administrativo (Resp. Civil)",
      days: [
        { day: "Seg", subjects: ["adm", "penal"], topics: ["adm-8", "penal-9"], focus: "Responsabilidade Civil do Estado e Controle da Administração + Leis Extravagantes Parte 2: Drogas (11.343), Desarmamento (10.826) e Crime Organizado (12.850)", review: "R+7: Bens Públicos e CERJ" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-10", "cpp-8"], focus: "Leis Extravagantes Parte 3: Maria da Penha, Henry Borel, ECA, Idoso e PCD + Recursos Criminais, HC, MS Criminal e Revisão Criminal", review: "R+7: Procedimentos" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-6", "dh-5"], focus: "Crimes Militares contra a Pessoa, Patrimônio e Administração Militar + Violência contra a Mulher e Direitos Indígenas/Quilombolas", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "penal"], topics: ["adm-9", "penal-11"], focus: "Improbidade Administrativa (Lei 8.429/92 atualizada) e Lei Anticorrupção (12.846/13) + Leis Extravagantes Parte 4: Trânsito (CTB), Ambiental, Lavagem, CDC e Pacto de São José", review: "Lei Seca: Lei 8.429/92 e Lei 13.869/19" },
        { day: "Sex", subjects: ["cpp", "const"], topics: ["cpp-9", "const-9"], focus: "Nulidades, Execução Penal (LEP) e Disposições Processuais Especiais (ECA, 9.296, 12.850, 13.964) + Revisão CERJ", review: "Questões CESGRANRIO (30q)" },
        { day: "Sáb", subjects: ["penal", "adm", "cpp", "const"], topics: ["adm-8", "penal-8"], focus: "Treino Duplo de Discursiva (Penal + Adm) + 35 questões objetivas", review: "Caderno de Erros" },
        { day: "Dom", subjects: ["penal", "dh"], topics: ["penal-9", "dh-5"], focus: "Revisão de quadros comparativos das 18 Leis Extravagantes", review: "Flashcards SM-2" }
      ]
    },
    {
      week: 7,
      phase: 2,
      title: "LAI, LGPD, LRF, Crimes em Tempo de Guerra e Grupos Vulneráveis",
      goal: "Concluir 100% do conteúdo teórico inédito do edital em todas as 6 disciplinas!",
      discursivaTarget: "2 discursivas: Processo Penal (Nulidades/Interceptação) + Constitucional (Controle/Intervenção)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-10", "const-6"], focus: "Infrações/Sanções, LRF, LAI (12.527/11) e LGPD (13.709/18) + Revisão de Intervenção Federal/Estadual e Competências", review: "R+7: Improbidade e Resp. Civil" },
        { day: "Ter", subjects: ["cpm", "dh"], topics: ["cpm-7", "dh-6"], focus: "Crimes Militares em Tempo de Guerra + Direitos da Pessoa Idosa (PNI/Estatuto) e Pessoa com Deficiência (LBI/Convenção)", review: "R+7: Crimes Militares" },
        { day: "Qua", subjects: ["dh", "const"], topics: ["dh-7", "const-8"], focus: "Fundamentos Constitucionais de Direitos Humanos + Revisão de Ordem Social e MP", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["penal", "cpp"], topics: ["penal-11", "cpp-9"], focus: "Jurisprudência STF/STJ em Direito Penal + Jurisprudência STF/STJ em Processo Penal (Súmulas quentes)", review: "Lei Seca: Interceptação 9.296 e LEP" },
        { day: "Sex", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-10", "cpp-8"], focus: "Bateria de 40 questões CESGRANRIO sobre os tópicos finais do edital", review: "Caderno de Erros" },
        { day: "Sáb", subjects: ["cpp", "const"], topics: ["cpp-9", "const-3"], focus: "Treino Duplo de Discursiva (CPP + Const — 1h30) + Revisão de espelho", review: "Primeiro ciclo completo pelos 53 módulos concluído!" },
        { day: "Dom", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-1", "dh-7"], focus: "Checklist de cobertura de todos os tópicos + Descanso estratégico", review: "Marco: Edital Fechado" }
      ]
    },
    {
      week: 8,
      phase: 2,
      title: "1ª Grande Revisão Integrada + 1º Simulado Completo (Objetiva + Discursiva)",
      goal: "Testar resistência real de fim de semana (Sábado: 80q em 4h | Domingo: 4 discursivas em 3h).",
      discursivaTarget: "Simulado Discursivo Completo: 4 questões (Adm, Const, Penal, CPP) em 3 horas!",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-3", "adm-4", "const-3"], focus: "Revisão ativa: Atos, Licitações, Improbidade e Controle de Constitucionalidade", review: "Lei Seca Modo Lacunas" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-2", "penal-8", "cpp-6"], focus: "Revisão ativa: Teoria do Crime, Leis Extravagantes, Inquérito, Provas e Prisões", review: "Caderno de Erros (revisitar erros antigos)" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4"], focus: "Revisão ativa: CPM (art. 9º e Crimes Militares) + ADPF 635, Nova Brasília e Estatutos", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-6", "const-9"], focus: "Revisão específica RJ: Lei 443/81, Lei 14.751/23 e Constituição do RJ", review: "Questões dirigidas (30q)" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-7", "cpp-8"], focus: "Revisão de Súmulas STF/STJ + Preparação mental para o simulado completo", review: "Leitura leve" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-1", "const-1", "penal-1", "cpp-1", "cpm-1", "dh-1"], focus: "SIMULADO OBJETIVO INTEGRAL #1 (4 horas cronometradas, padrão CESGRANRIO)", review: "Correção e registro no Caderno de Erros" },
        { day: "Dom", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-8", "const-4", "penal-7", "cpp-6"], focus: "SIMULADO DISCURSIVO INTEGRAL #1 (3 horas, 4 questões de 30 linhas — meta >= 3,5/5 em cada!)", review: "Autoavaliação rigorosa pelo espelho" }
      ]
    },
    {
      week: 9,
      phase: 3,
      title: "Ataque Cirúrgico aos Pontos Fracos e Jurisprudência STF/STJ",
      goal: "Elevar o percentual nas disciplinas abaixo de 75% e consolidar jurisprudência recente (2023–2026).",
      discursivaTarget: "2 discursivas focadas nas suas 2 matérias com menor nota no Simulado #1",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-5", "adm-9", "const-5"], focus: "Aprofundamento de Súmulas e Jurisprudência em Administrativo (Improbidade, Licitações, PAD) e Constitucional (Remédios, Controle)", review: "Questões CESGRANRIO (35q)" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-9", "penal-10", "cpp-5"], focus: "Jurisprudência STJ/STF: Insignificância, Tráfico Privilegiado, Busca Domiciliar/Pessoal, Reconhecimento (art. 226 CPP)", review: "Questões CESGRANRIO (35q)" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-2", "cpm-6", "dh-3"], focus: "Jurisprudência STM/STF sobre Crime Militar (Lei 13.491/17) + Dados de Desigualdade Racial e Políticas Afirmativas", review: "Flashcards SM-2" },
        { day: "Qui", subjects: ["adm", "cpp"], topics: ["adm-6", "cpp-2"], focus: "Casos práticos integrados: atuação do Oficial PMERJ (Abuso de Autoridade + Flagrante + Cadeia de Custódia + PAD)", review: "Lei Seca Modo Lacunas" },
        { day: "Sex", subjects: ["const", "penal"], topics: ["const-8", "penal-8"], focus: "Casos práticos: Segurança Pública + Uso Progressivo da Força + Excludentes de Ilicitude", review: "Caderno de Erros" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-9", "penal-8"], focus: "Treino de 2 Discursivas (1h30) + Bateria de 40 questões das matérias mais fracas", review: "Revisão de espelho" },
        { day: "Dom", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4"], focus: "Flashcards atrasados + Revisão de prazos e competências", review: "Descanso" }
      ]
    },
    {
      week: 10,
      phase: 3,
      title: "2º Simulado Integral + Refino Técnico da Discursiva",
      goal: "Atingir >= 75% na Objetiva e >= 70% em cada questão da Discursiva.",
      discursivaTarget: "Simulado Discursivo Integral #2 (4 questões em 3h)",
      days: [
        { day: "Seg", subjects: ["adm"], topics: ["adm-4", "adm-6", "adm-8"], focus: "Maratona Direito Administrativo (1º critério de desempate!): Lei Seca + 40 questões", review: "Flashcards Adm" },
        { day: "Ter", subjects: ["const"], topics: ["const-3", "const-4", "const-9"], focus: "Maratona Direito Constitucional: Controle, Direitos Fundamentais, Segurança Pública e CERJ", review: "Flashcards Const" },
        { day: "Qua", subjects: ["penal"], topics: ["penal-3", "penal-7", "penal-8"], focus: "Maratona Direito Penal: Parte Geral + Crimes contra Adm Pública + Leis Extravagantes", review: "Flashcards Penal" },
        { day: "Qui", subjects: ["cpp"], topics: ["cpp-2", "cpp-5", "cpp-6"], focus: "Maratona Processo Penal: IP, ANPP, Provas, Prisões, Audiência de Custódia e Nulidades", review: "Flashcards CPP" },
        { day: "Sex", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4", "dh-6"], focus: "Maratona CPM + Direitos Humanos (garantir 16+/20 nessas duas!)", review: "Lei Seca Modo Lacunas" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-1", "const-1", "penal-1", "cpp-1", "cpm-1", "dh-1"], focus: "SIMULADO OBJETIVO INTEGRAL #2 (4 horas, meta >= 60/80)", review: "Análise de erros" },
        { day: "Dom", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-4", "const-8", "penal-8", "cpp-5"], focus: "SIMULADO DISCURSIVO INTEGRAL #2 (3 horas, 4 questões de 30 linhas)", review: "Checagem de corte 40% por questão" }
      ]
    },
    {
      week: 11,
      phase: 4,
      title: "Reta Final: Lei Seca de Alta Densidade e Zeramento do Caderno de Erros",
      goal: "Blindar memória de curto prazo contra pegadinhas literais da Cesgranrio.",
      discursivaTarget: "2 discursivas de calibração rápida (35 min cada) focadas em estrutura e fundamentação legal",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-6", "adm-9", "const-3"], focus: "Lei Seca Modo Lacunas: Lei 14.751/23, Lei 443/81, Lei 8.429/92, CF/88 (arts. 5º, 37, 102, 144)", review: "Caderno de Erros — Bloco 1" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-8", "penal-9", "cpp-6"], focus: "Lei Seca Modo Lacunas: CP, CPP (Prisões/Provas/ANPP), Abuso de Autoridade, Maria da Penha, Drogas e Crime Organizado", review: "Caderno de Erros — Bloco 2" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-1", "cpm-5", "dh-4"], focus: "Lei Seca Modo Lacunas: CPM (arts. 9º, 29-33, Crimes Militares) + ADPF 635, Nova Brasília, Estatutos (Idoso, PCD, Igualdade Racial)", review: "Caderno de Erros — Bloco 3" },
        { day: "Qui", subjects: ["adm", "const"], topics: ["adm-4", "adm-10", "const-9"], focus: "Revisão de Prazos, Quóruns e Competências (Licitações, LAI/LGPD, CERJ, Remédios)", review: "Flashcards críticos" },
        { day: "Sex", subjects: ["penal", "cpp"], topics: ["penal-4", "cpp-8"], focus: "Revisão de Prazos Penais e Processuais (Prescrição, Flagrante, Temporária, Recursos)", review: "Flashcards críticos" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-1", "const-1", "penal-1", "cpp-1", "cpm-1", "dh-1"], focus: "SIMULADO FINAL #3 (Objetiva + 2 Discursivas de calibração)", review: "Ajustes finos" },
        { day: "Dom", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-3", "const-4"], focus: "Revisão leve de esqueletos discursivos e descanso", review: "Preservação cognitiva" }
      ]
    },
    {
      week: 12,
      phase: 4,
      title: "Semana da Prova: Revisão de Ouro, Súmulas e Calibração Mental",
      goal: "Chegar no sábado (Objetiva) e domingo (Discursiva) descansado, afiado na letra de lei e com máxima confiança.",
      discursivaTarget: "Revisão de esqueletos de resposta (sem fadiga de escrita na véspera)",
      days: [
        { day: "Seg", subjects: ["adm", "const"], topics: ["adm-6", "adm-3", "const-4"], focus: "Revisão Relâmpago: Direito Administrativo + Direito Constitucional (só pontos de altíssima incidência)", review: "Flashcards vermelhos/difíceis" },
        { day: "Ter", subjects: ["penal", "cpp"], topics: ["penal-2", "penal-8", "cpp-6"], focus: "Revisão Relâmpago: Direito Penal + Processo Penal (excludentes, leis extravagantes, prisões, provas)", review: "Flashcards vermelhos/difíceis" },
        { day: "Qua", subjects: ["cpm", "dh"], topics: ["cpm-5", "dh-4"], focus: "Revisão Relâmpago: CPM + Direitos Humanos (art. 9º CPM, ADPF 635, Nova Brasília, LBI)", review: "Lei Seca Modo Lacunas" },
        { day: "Qui", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-8", "const-8", "penal-7", "cpp-2"], focus: "Revisão final dos 12 modelos de Discursiva e checklist de redação jurídica (30 linhas)", review: "Zero conteúdo novo!" },
        { day: "Sex", subjects: ["adm", "const"], topics: ["adm-1", "const-1"], focus: "Véspera: leitura leve de 1h30 (súmulas e artigos-chave), separar documento/caneta preta transparente e dormir cedo", review: "Descanso total à tarde/noite" },
        { day: "Sáb", subjects: ["adm", "const", "penal", "cpp", "cpm", "dh"], topics: ["adm-1"], focus: "DIA 1 — PROVA OBJETIVA (80 questões, 4 horas). Gestão de tempo: 2,5 min/questão + 30 min para cartão.", review: "À noite: não conferir gabarito extraoficial! Revisar 30 min de estrutura discursiva e dormir." },
        { day: "Dom", subjects: ["adm", "const", "penal", "cpp"], topics: ["adm-1"], focus: "DIA 2 — PROVA DISCURSIVA (4 questões, 30 linhas, 3 horas). 40 min por questão + 20 min de revisão. Garantir >= 40% em TODAS!", review: "Missão cumprida, futuro Oficial PMERJ!" }
      ]
    }
  ]
};
