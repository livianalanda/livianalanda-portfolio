function createLyraResponder(kb) {
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let lastProject = null;
  const titles = {auryx:'Auryx',sgfc:'Sistema de Gestão Financeira para Credores',prime:'Protótipo acadêmico de análise de clientes',portfolio:'Portfólio interativo com Lyra',dashboard:'Dashboard de Performance',pipeline:'Pipeline de Dados'};
  const phases = {
    auryx:'Ideia → site e Instagram → projeto demonstrativo (site e PDF). Essas etapas experimentais foram realizadas. Operação comercial não faz parte da entrega.',
    sgfc:'Conceito e interface demonstrativa → protótipo e documentação → publicação. Essas etapas foram realizadas no escopo experimental. Operação comercial está fora do escopo.',
    prime:'Definir problema → propor solução → protótipo e documentação acadêmica. Essas etapas foram realizadas; implantação em produção está fora do escopo.',
    portfolio:'Site e identidade visual e publicação inicial ✓. Organização do portfólio e evolução da Lyra em andamento. Novos estudos de caso são a próxima etapa.',
    dashboard:'Fases previstas, todas a iniciar: definir indicadores → preparar dados → modelar e visualizar → documentar insights.',
    pipeline:'Fases previstas, todas a iniciar: definir fonte → extração e transformação → validar e carregar → documentar testes.'
  };
  return question => {
    const q = normalize(question);
    if (/^(oi|ola|bom dia|boa tarde|boa noite|hey|hello)[!?.\s]*$/.test(q)) return 'Olá! ✨ Sou a Lyra. Quer explorar projetos, habilidades, estudos, carreira ou contato?';
    if (/obrigad|valeu|agrade[cç]/.test(q)) return 'De nada! Fique à vontade para explorar os projetos ou fazer outra pergunta.';
    const project = /sgfc|credores|credor|sistema de gestao financeira/.test(q) ? 'sgfc' : /auryx/.test(q) ? 'auryx' : /prime conecta|projeto academico|prototipo academico|analise de clientes/.test(q) ? 'prime' : /dashboard/.test(q) ? 'dashboard' : /pipeline|\betl\b/.test(q) ? 'pipeline' : /portfolio interativo|projeto portfolio|codigo do portfolio|projeto lyra/.test(q) ? 'portfolio' : null;
    if (project) {
      lastProject = project;
      return /fase|etapa|progresso|status|situacao|andamento|proxim/.test(q) ? titles[project]+': '+phases[project] : kb.projetos[project];
    }
    if (/fase|etapa|progresso|status/.test(q)) return lastProject && /^(e |qual |quais |como |em |esse|ele|ela)/.test(q) ? titles[lastProject]+': '+phases[lastProject] : kb.fases;
    if (/projet.*(futur|planejad|proxim|nao iniciad)|futur.*projet|\bfuturos\b|\broadmap\b/.test(q)) return 'Projetos futuros (não iniciados):\n• Dashboard de Performance — Power BI e SQL.\n• Pipeline de Dados — Python, SQL e ETL.\nAs fases previstas estão nos respectivos cartões.';
    if (/em andamento|em desenvolvimento|fazendo agora|projet.*atual/.test(q)) return 'Em andamento: Portfólio interativo com Lyra. A identidade visual e a publicação inicial já existem; a vitrine e as interações estão evoluindo.';
    if (/concluid|realizad|ja (fez|construiu|entregou)|finalizad/.test(q)) return 'Entregas concluídas no escopo de aprendizado:\n• Auryx — protótipo experimental colaborativo, incluindo o SGFC, não uma empresa.\n• Protótipo acadêmico de análise de clientes — proposta e documentação com dados fictícios.\nO portfólio continua em evolução.';
    if (/curriculo|\bcv\b|baixar|\bpdf\b|documento/.test(q)) return kb.documentos;
    if (/idioma|ingles|portugues|lingua estrangeira/.test(q)) return kb.idiomas;
    if (/competencia|diferencia|comportamental|qualidade|soft skill/.test(q)) return kb.competencias;
    if (/formacao e curso/.test(q)) return kb.formacao + '\n' + kb.certificacoes;
    if (/certifica|diploma|credencia|curso/.test(q)) return kb.certificacoes;
    if (/formacao|faculdade|graduacao/.test(q)) return kb.formacao;
    if (/estud|aprender/.test(q)) return kb.estudos;
    if (/habilidad|skill|stack|ferramenta|tecnologia|\bsql\b|\bpython\b|excel|power bi|javascript|html|css/.test(q)) return kb.habilidades;
    if (/experienc|empreg|trabalh|atendimento|suporte|\bn1\b|prime internet/.test(q)) return kb.experiencia;
    if (/vaga|contrat|carreira|objetivo|oportunidad|area de dados/.test(q)) return kb.carreira;
    if (/contat|email|e-mail|linkedin|github|falar|recrutador/.test(q)) return kb.contato;
    if (/\blyra\b|assistente|inteligencia artificial|^ia$|^quem (e|eh) voce/.test(q)) return kb.lyra;
    if (/projet/.test(q)) return 'O portfólio tem três categorias:\n• Concluídos: Auryx (protótipo com o SGFC) e protótipo acadêmico de análise de clientes.\n• Em andamento: portfólio com Lyra.\n• Futuros: Dashboard de Performance e Pipeline de Dados.\nPergunte sobre um deles para conhecer detalhes.';
    if (/sobre|quem (e|eh)|livia|nalanda/.test(q)) return kb.sobre;
    return 'Ainda não tenho uma resposta documentada para essa pergunta. Posso falar sobre os projetos, fases, formação, habilidades, experiência, objetivo profissional ou contato da Lívia.';
  };
}

function initLyraChat() {
  const widget = document.getElementById('lyra-widget');
  if (!widget) return;
  const bubble = document.getElementById('lyra-bubble');
  const panel = document.getElementById('lyra-panel');
  const closeBtn = document.getElementById('lyra-close');
  const form = document.getElementById('lyra-form');
  const input = document.getElementById('lyra-input');
  const messages = document.getElementById('lyra-messages');
  const suggestions = document.getElementById('lyra-suggestions');
  const send = form.querySelector('button[type="submit"]');
  const replyLocally = createLyraResponder(globalThis.LYRA_KNOWLEDGE);
  let busy = false;
  let returnFocus = bubble;
  panel.inert = true;

  function openPanel(trigger = bubble) {
    returnFocus = trigger;
    widget.classList.add('is-open');
    bubble.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    panel.inert = false;
    input.focus({preventScroll:true});
  }
  function closePanel() {
    widget.classList.remove('is-open');
    bubble.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    panel.inert = true;
    returnFocus.focus({preventScroll:true});
  }
  bubble.addEventListener('click', () => widget.classList.contains('is-open') ? closePanel() : openPanel());
  closeBtn.addEventListener('click', closePanel);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && widget.classList.contains('is-open')) closePanel();
  });

  function addMessage(text, who) {
    const el = document.createElement('div');
    el.className = 'lyra-msg lyra-msg--' + who;
    // Only make links to the verified public project URLs clickable.
    const approvedLinks = new Set([
      'https://auryxgroup.netlify.app/',
      'https://sistema-de-gestao-financeira-credores.netlify.app/',
      'https://github.com/livianalanda/sistema-de-gestao-financeira-credores',
      'https://livianalanda.github.io/livianalanda-portfolio/#documentos'
    ]);
    const parts = text.split(/(https:\/\/[^\s)]+)/g);
    parts.forEach(part => {
      const url = part.replace(/[.,;]+$/, '');
      if (who === 'bot' && approvedLinks.has(url)) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = url;
        el.append(link, document.createTextNode(part.slice(url.length)));
      } else el.append(document.createTextNode(part));
    });
    messages.append(el);
    messages.scrollTop = messages.scrollHeight;
  }
  function ask(question) {
    if (busy) return;
    const trimmed = question.trim().slice(0,500);
    if (!trimmed) return;
    busy = true;
    send.disabled = true;
    input.value = '';
    addMessage(trimmed, 'user');
    setTimeout(() => {
      try {
        addMessage(replyLocally(trimmed), 'bot');
      } finally {
        busy = false;
        send.disabled = false;
      }
    }, 180);
  }
  suggestions?.querySelectorAll('.lyra-chip').forEach(chip => chip.addEventListener('click', () => ask(chip.textContent)));
  document.querySelectorAll('[data-lyra-question]').forEach(button => button.addEventListener('click', () => {
    openPanel(button);
    ask(button.dataset.lyraQuestion);
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    ask(input.value);
  });
}
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', initLyraChat);
