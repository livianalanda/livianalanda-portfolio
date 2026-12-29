document.addEventListener('DOMContentLoaded', () => {
  const tabs = [...document.querySelectorAll('.project-tab')];
  const cards = [...document.querySelectorAll('[data-project-status]')];
  const count = document.getElementById('project-count');
  function select(filter) {
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.filter === filter)));
    let visible = 0;
    cards.forEach(card => {
      const show = filter === 'all' || card.dataset.projectStatus === filter;
      card.hidden = !show;
      visible += Number(show);
    });
    if (count) count.textContent = visible === 1 ? '1 projeto exibido' : visible + ' projetos exibidos';
  }
  tabs.forEach(tab => {
    tab.querySelector('span').textContent = cards.filter(card => tab.dataset.filter === 'all' || tab.dataset.filter === card.dataset.projectStatus).length;
    tab.addEventListener('click', () => select(tab.dataset.filter));
  });
  const dialog = document.getElementById('project-preview-dialog');
  const dialogImage = document.getElementById('preview-image');
  const previewTitle = document.getElementById('preview-title');
  document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
    if (!dialog || !dialogImage || !previewTitle) return;
    dialogImage.src = button.querySelector('img').src;
    dialogImage.alt = button.querySelector('img').alt;
    previewTitle.textContent = button.dataset.previewCaption;
    dialog.showModal();
  }));
  document.getElementById('preview-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const contactForm = document.getElementById('contact-form');
  const contactButton = document.getElementById('contact-submit');
  const contactLabel = document.getElementById('contact-button-label');
  const contactStatus = document.getElementById('contact-status');
  let sending = false;
  contactForm?.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const data = { name, email, message, _subject: 'Novo contato pelo portfólio de Lívia Nalanda' };
    function showStatus(text, state) {
      contactStatus.textContent = text;
      contactStatus.dataset.state = state;
    }
    if (!name || !email || !message) {
      showStatus('Preencha seu nome, e-mail e mensagem.', 'error');
      return;
    }
    sending = true;
    contactButton.disabled = true;
    contactLabel.textContent = 'Enviando...';
    contactForm.setAttribute('aria-busy','true');
    showStatus('Enviando sua mensagem...', 'pending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result && result.ok !== false && !result.errors) {
        contactForm.reset();
        showStatus('Mensagem enviada! Obrigada pelo contato. Retornarei pelo e-mail que você informou.', 'success');
      } else {
        showStatus('Não foi possível enviar. Seus dados foram mantidos; tente novamente ou use o e-mail direto.', 'error');
      }
    } catch {
      showStatus('Não consegui confirmar o envio. Seus dados foram mantidos. Se necessário, entre em contato pelo e-mail direto.', 'error');
    } finally {
      clearTimeout(timer);
      contactButton.disabled = false;
      contactLabel.textContent = 'Enviar mensagem';
      contactForm.setAttribute('aria-busy','false');
      sending = false;
    }
  });
});
