const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelector('.sr-only').textContent = 'Abrir menu';
}
menuToggle.addEventListener('click', () => {
  if (navigation.classList.contains('open')) return closeMenu();
  navigation.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.querySelector('.sr-only').textContent = 'Fechar menu';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu(); menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});
window.matchMedia('(min-width:721px)').addEventListener('change', closeMenu);

const correct = ['Extrair', 'Validar', 'Transformar', 'Carregar', 'Disponibilizar'];
const shuffled = ['Transformar', 'Disponibilizar', 'Validar', 'Carregar', 'Extrair'];
const options = document.querySelector('#stage-options');
const order = document.querySelector('#stage-order');
const check = document.querySelector('#check-order');
const feedback = document.querySelector('#challenge-feedback');
let selection = [];
function reset() {
  selection = []; order.replaceChildren(); options.replaceChildren();
  feedback.textContent = ''; feedback.className = 'challenge-feedback'; check.disabled = true;
  shuffled.forEach(label => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = label;
    button.addEventListener('click', () => {
      selection.push(label);
      const item = document.createElement('li'); item.textContent = label; order.append(item);
      button.disabled = true; check.disabled = selection.length !== correct.length;
      const next = options.querySelector('button:not(:disabled)');
      if (next) next.focus(); else check.focus();
    });
    options.append(button);
  });
}
check.addEventListener('click', () => {
  if (selection.length !== correct.length) return;
  const matched = correct.every((stage, index) => stage === selection[index]);
  feedback.className = 'challenge-feedback ' + (matched ? 'success' : 'error');
  feedback.textContent = matched ? 'Fluxo completo! Os dados foram extraídos, validados, transformados, carregados e disponibilizados.' : 'Ainda não. Pense em como os dados chegam, são validados, transformados e finalmente carregados. Recomece para tentar outra ordem.';
});
document.querySelector('#reset-order').addEventListener('click', () => { reset(); options.querySelector('button').focus(); });
reset();
