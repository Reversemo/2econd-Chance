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
  const data = new FormData(event.currentTarget);
  const subject = `Second Chance inquiry — ${data.get('interest')}`;
  const body = `Hello Rishi,\n\nI would like help with ${data.get('interest').toLowerCase()}.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}\n\nThank you.`;
  window.location.href = `mailto:yes@2econdchance.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-status').textContent = 'Your email draft is ready. Review it in your email app and send it when you’re ready. You can also email yes@2econdchance.ca directly.';
});
const guides = {
  income: {title: 'Your business is more than one number.', body: '<p>Self-employed income can include salary, dividends, contract payments or business profits. Lenders use their own rules to calculate qualifying income, so the first step is understanding the records behind it.</p><h3>Have these ready</h3><ul><li>Recent personal tax returns and Notices of Assessment.</li><li>Business financial statements and bank statements, where requested.</li><li>Business registration and an overview of how long you have operated.</li><li>A summary of debts, down payment or available home equity.</li></ul><h3>Explain what has changed</h3><p>A recent growth period, seasonal work or a change in pay structure may need supporting documents. Explain those changes clearly. Business expenses and retained earnings are assessed according to the lender’s criteria.</p><p>We can help you understand which documents apply to your circumstances and what an available lender may consider.</p>'},
  decline: {title: 'A bank said no. What can you do next?', body: '<p>Ask for the reason your application was declined. Income documentation, debt levels, credit history and the property can each affect an application.</p><h3>Review the whole picture</h3><p>Another lender may assess your income differently. An alternative mortgage can be worth exploring when it fits your circumstances, but compare the full borrowing cost and the conditions of the offer.</p><ul><li>Interest rate and payment amount.</li><li>Lender and brokerage fees, where applicable.</li><li>Term, renewal conditions and repayment restrictions.</li><li>Legal, appraisal and possible mortgage discharge costs.</li></ul><h3>Consider the longer term</h3><p>Ask what may need to improve before your next renewal. A future move to another lender requires qualification at that time. A review may also show that waiting or staying with your current lender is appropriate.</p>'},
  renewal: {title: 'Before you sign your renewal.', body: '<p>Start with three things — your current mortgage balance, interest rate and maturity date. Add the renewal offer when it arrives.</p><h3>Compare the total cost</h3><p>A lower rate is one part of the decision. Consider any penalty for moving early, legal or discharge costs, new fees and the flexibility of the proposed term.</p><h3>Prepare for a new application</h3><p>A new lender may need updated income records, credit information and property details. If your income or business has changed, allow time to gather supporting documents.</p><h3>Know what you are signing</h3><p>Review the payment, term, prepayment options and renewal conditions. We can help you compare the available choices before you commit.</p>'},
  checklist: {title: 'Your first conversation checklist.', body: '<p>You can start with an overview. Gather the following for your own reference, and share documents only through the secure process agreed with your mortgage agent.</p><ul><li>Whether you are buying, renewing or refinancing.</li><li>Your work or business type and how long you have been self-employed.</li><li>How you pay yourself and which income records you have.</li><li>Your approximate down payment or property value and mortgage balance.</li><li>Your current rate and renewal date, if you have a mortgage.</li><li>Any credit concerns, debts or previous decline reason.</li><li>What you want to achieve and your preferred timeline.</li></ul><p>You do not need every answer before getting in touch. A brief introduction is enough to begin the conversation.</p>'}
};
const dialog = document.querySelector('#guide-dialog');
document.querySelectorAll('[data-guide]').forEach(button => button.addEventListener('click', () => {
  const guide = guides[button.dataset.guide];
  document.querySelector('#guide-title').textContent = guide.title;
  document.querySelector('#guide-body').innerHTML = guide.body;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('#guide-contact').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {if (event.target === dialog) {const bounds = dialog.getBoundingClientRect();if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();}});
document.querySelector('#year').textContent = new Date().getFullYear();
