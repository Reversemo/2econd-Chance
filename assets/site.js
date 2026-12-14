const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));
document.querySelectorAll('[data-interest]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#interest').value = link.dataset.interest;
}));
document.querySelector('#inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  if (captureSaved) { assessmentAnswers = {}; assessmentStep = 0; captureSaved = null; captureContact.consent = false; captureStartedAt = Date.now(); }
  captureContact.name = document.querySelector('#name').value;
  captureContact.email = document.querySelector('#email').value;
  const goal = {'Buying a home': 'Buying a home', 'Renewing a mortgage': 'Renewing my mortgage', 'Refinancing': 'Taking equity out', 'Understanding my options after a decline': 'I’m exploring my options'}[document.querySelector('#interest').value];
  startAssessmentForGoal(goal);
});
document.querySelector('#year').textContent = new Date().getFullYear();



