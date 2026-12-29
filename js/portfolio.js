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
  document.getElementById('contact-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Contato pelo portfólio — ' + name);
    const body = encodeURIComponent('Nome: ' + name + '\nE-mail: ' + email + '\n\n' + message);
    location.href = 'mailto:livianalanda.contato@gmail.com?subject=' + subject + '&body=' + body;
  });
});
