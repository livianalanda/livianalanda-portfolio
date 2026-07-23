function initLyraChat() {
  const widget = document.getElementById('lyra-widget');
  const bubble = document.getElementById('lyra-bubble');
  const panel = document.getElementById('lyra-panel');
  const closeBtn = document.getElementById('lyra-close');
  const form = document.getElementById('lyra-form');
  const input = document.getElementById('lyra-input');
  const messages = document.getElementById('lyra-messages');
  const suggestions = document.getElementById('lyra-suggestions');
  const modeTag = document.getElementById('lyra-mode-tag');
  if (!widget) return;

  const CHAT_ENDPOINT = '/api/chat';
  let backendChecked = false;
  let backendIsLive = false;
  const history = [];

  // ---------- open / close ----------
  function openPanel() {
    widget.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    setTimeout(() => input.focus(), 250);
  }
  function closePanel() {
    widget.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
  }

  bubble.addEventListener('click', () => {
    widget.classList.contains('is-open') ? closePanel() : openPanel();
  });
  closeBtn.addEventListener('click', closePanel);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && widget.classList.contains('is-open')) closePanel();
  });

  // ---------- rendering ----------
  function addMessage(text, who) {
    const el = document.createElement('div');
    el.className = `lyra-msg lyra-msg--${who}`;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }

  function addTyping() {
    const el = document.createElement('div');
    el.className = 'lyra-msg lyra-msg--bot lyra-msg--typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }

  suggestions?.querySelectorAll('.lyra-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.textContent;
      form.requestSubmit();
    });
  });

  // ---------- local demo-mode answers ----------
  function localReply(question) {
    const q = question.toLowerCase();
    const kb = window.LYRA_KNOWLEDGE || {};

    if (/projet/.test(q)) {
      const list = (kb.projetos || []).map((p) => `• ${p.nome} — ${p.desc}`).join('\n');
      return `Alguns projetos da Lívia:\n${list}`;
    }
    if (/habilidad|skill|ferramenta|stack/.test(q)) {
      const list = (kb.habilidades || []).map((h) => `• ${h.nome}`).join('\n');
      return `Principais habilidades:\n${list}`;
    }
    if (/experiênc|experienc|trajetória|carreira|trabalh/.test(q)) {
      const list = (kb.experiencia || []).map((e) => `• ${e.periodo}: ${e.cargo} — ${e.empresa}`).join('\n');
      return `Trajetória profissional:\n${list}`;
    }
    if (/certif/.test(q)) {
      return `Certificações:\n${(kb.certificacoes || []).map((c) => `• ${c}`).join('\n')}`;
    }
    if (/contat|email|e-mail|linkedin|falar/.test(q)) {
      return `Você pode falar com a Lívia por e-mail (${kb.contato?.email}) ou pelo LinkedIn (${kb.contato?.linkedin}).`;
    }
    if (/sobre|quem é|quem e/.test(q)) {
      return kb.sobre || '';
    }
    return `Ainda estou no modo demonstração e só respondo com base no conteúdo do portfólio. Pergunte sobre projetos, habilidades, experiência, certificações ou contato — ou explore os botões acima!`;
  }

  // ---------- optional live backend ----------
  async function backendReply(question) {
    const res = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question, history }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error('backend unavailable');
    const data = await res.json();
    return data.reply;
  }

  async function getReply(question) {
    if (!backendChecked || backendIsLive) {
      try {
        const reply = await backendReply(question);
        backendIsLive = true;
        backendChecked = true;
        if (modeTag) {
          modeTag.textContent = 'conectado';
          modeTag.classList.add('is-live');
        }
        return reply;
      } catch (err) {
        backendIsLive = false;
        backendChecked = true;
      }
    }
    return localReply(question);
  }

  // ---------- submit handling ----------
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    suggestions?.remove();

    addMessage(question, 'user');
    history.push({ role: 'user', content: question });

    const typingEl = addTyping();
    const reply = await getReply(question);
    typingEl.remove();

    addMessage(reply, 'bot');
    history.push({ role: 'assistant', content: reply });
  });
}

// Self-init: roda sozinho, não depende de nenhum outro arquivo chamar initLyraChat().
document.addEventListener('DOMContentLoaded', initLyraChat);
