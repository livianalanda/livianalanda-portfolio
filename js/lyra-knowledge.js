/**
 * Base de conhecimento da Lyra sobre o portfólio.
 * Edite este arquivo para manter o conteúdo em sincronia com o que
 * está escrito no index.html (projetos, skills, experiência, contato).
 * Ele é usado tanto no modo demonstração (respostas locais) quanto
 * como referência para o prompt do backend real (veja /api/chat.js).
 */
window.LYRA_KNOWLEDGE = {
  sobre: `Lívia Nalanda é Diretora de Planejamento Tático e cofundadora da Auryx. Ela traduz dados complexos em decisões de negócio, conectando análise, tecnologia e visão estratégica.`,

  habilidades: [
    { nome: 'SQL', desc: 'modelagem de dados, consultas complexas e otimização de performance.' },
    { nome: 'Python', desc: 'automação, análise exploratória e tratamento de dados.' },
    { nome: 'Power BI', desc: 'dashboards executivos, DAX e storytelling com dados.' },
    { nome: 'Excel', desc: 'modelos financeiros, tabelas dinâmicas e automações avançadas.' },
    { nome: 'Planejamento Tático', desc: 'estruturação de metas, indicadores e processos de decisão.' },
    { nome: 'Data Storytelling', desc: 'comunicação de resultados com clareza para stakeholders.' },
  ],

  projetos: [
    { nome: 'Auryx', desc: 'cofundação e Direção de Planejamento Tático em uma empresa focada em transformar estratégia em execução orientada por dados.' },
    { nome: 'Dashboard de Performance', desc: 'painel executivo em Power BI para acompanhamento de indicadores comerciais em tempo real.' },
    { nome: 'Pipeline de Dados', desc: 'automação de ETL em Python e SQL para consolidação de bases comerciais e financeiras.' },
  ],

  experiencia: [
    { periodo: 'Atual', cargo: 'Diretora de Planejamento Tático', empresa: 'Auryx (cofundadora)' },
    { periodo: '2022–2024', cargo: 'Analista de BI Sênior', empresa: 'Nortec Soluções em Dados' },
    { periodo: '2019–2022', cargo: 'Analista de Dados Pleno', empresa: 'Vórtice Consultoria' },
  ],

  certificacoes: [
    'Data Analytics Professional Certificate — Google (2023)',
    'Microsoft Power BI Data Analyst Associate PL-300 — Microsoft (2023)',
    'Planejamento Estratégico e Gestão por Indicadores — FGV Management (2022)',
    'Python for Data Science — DataCamp (2021)',
  ],

  contato: {
    email: 'contato@livianalanda.com',
    linkedin: 'linkedin.com/in/livianalanda',
    site: 'auryx.com',
  },
};
