// The question text, options and branching rules can be edited here.
const mortgageQuestions = {
  selfEmployed: { title: 'Are you self-employed?', options: ['Yes', 'No'] },
  trade: { title: 'What type of self-employed work do you do?', options: ['Construction', 'Plumbing', 'Electrician', 'Contractor', 'Other'] },
  salaried: { title: 'Are you a salaried employee?', options: ['Yes', 'No'] },
  employmentLength: { title: 'How long have you been with your current employer?', options: ['Less than 3 months', '3–12 months', '1–2 years', 'More than 2 years'] },
  incomeType: { title: 'How do you earn your income?', options: ['Hourly employment', 'Contract or freelance work', 'Retirement income', 'Other or a mix of income sources'] },
  goal: { title: 'What would you like a second look at?', options: ['Buying a home', 'Renewing my mortgage', 'Taking equity out', 'Consolidating debt', 'I’m exploring my options'] },
  ownership: { title: 'Do you currently own a property?', options: ['Yes, I own a property', 'No, I’m working toward buying', 'I’m buying with someone who owns'] },
  purchase: { title: 'What stage are you at with buying?', options: ['Planning and saving', 'Looking at properties', 'I have a property in mind', 'I have an accepted offer'] },
  equity: { title: 'What would you like the funds to help with?', options: ['Renovations or repairs', 'Business needs', 'Another property', 'A major expense', 'A few different goals'] },
  debt: { title: 'What would you like to simplify?', options: ['Credit cards or lines of credit', 'Loans or other monthly payments', 'Both', 'I’d like help reviewing everything'] },
  renewal: { title: 'When does your mortgage renew?', options: ['Within 3 months', 'In 3–6 months', 'More than 6 months away', 'I’m not sure yet'] },
  concern: { title: 'What feels like the biggest question?', options: ['How my income will be assessed', 'My credit history', 'Payments and borrowing costs', 'A previous bank decline', 'Understanding the options'] },
  timing: { title: 'When would you like to move forward?', options: ['As soon as possible', 'Within 3 months', 'In 3–6 months', 'I’m planning ahead'] }
};
const assessmentDialog = document.querySelector('#assessment-dialog');
const assessmentContent = document.querySelector('#assessment-content');
let assessmentAnswers = {};
let assessmentStep = 0;
function assessmentPath() {
  const goal = assessmentAnswers.goal;
  let branch = [];
  if (goal === 'Buying a home') branch = ['purchase'];
  if (goal === 'Renewing my mortgage') branch = ['renewal'];
  if (goal === 'Taking equity out') branch = ['equity'];
  if (goal === 'Consolidating debt') branch = ['debt'];
  const employment = ['selfEmployed'];
  if (assessmentAnswers.selfEmployed === 'Yes') employment.push('trade');
  if (assessmentAnswers.selfEmployed === 'No') {
    employment.push('salaried');
    if (assessmentAnswers.salaried === 'Yes') employment.push('employmentLength');
    if (assessmentAnswers.salaried === 'No') employment.push('incomeType');
  }
  return [...employment, 'goal', 'ownership', ...branch, 'concern', 'timing'];
}
function assessmentSummary() {
  const goal = assessmentAnswers.goal;
  const owner = assessmentAnswers.ownership === 'Yes, I own a property';
  if ((goal === 'Taking equity out' || goal === 'Consolidating debt') && !owner) {
    return {title: 'Start with your property and borrowing goals.', text: 'Equity take-out requires an ownership interest and sufficient available equity. A conversation can clarify your situation and whether mortgage financing is relevant to your goal. Other borrowing or planning options may need consideration.'};
  }
  const results = {
    'Buying a home': {title: 'Let’s explore your home-buying options.', text: 'A purchase review would look at your documented income, down payment, debts, credit and the property. Your next step is to understand a realistic borrowing range and the records a lender may require.'},
    'Renewing my mortgage': {title: 'A renewal comparison is a good starting point.', text: 'Gather your current balance, rate, maturity date and renewal offer. A comparison can help you understand the cost of staying or switching, including any fees and qualification requirements.'},
    'Taking equity out': {title: 'Let’s review your equity take-out goal.', text: 'A refinance review would consider property value, your mortgage balance, income, credit and the amount you hope to access. Costs, any existing mortgage penalty and lender limits will affect what is available.'},
    'Consolidating debt': {title: 'Let’s look at the complete cost of consolidating.', text: 'A review can compare current debt payments with a potential refinance. Lower monthly payments can extend repayment and increase total interest, so the balance, fees, mortgage penalty and longer-term plan all matter.'},
    'I’m exploring my options': {title: 'A clear overview is your next step.', text: 'A first conversation can help clarify your goals, available income records and current borrowing position. From there, we can identify what is worth exploring and what information is needed.'}
  };
  return results[goal];
}
function renderAssessment() {
  const path = assessmentPath();
  assessmentContent.replaceChildren();
  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = assessmentStep < path.length ? `YOUR SECOND LOOK · ${assessmentStep + 1} OF ${path.length}` : 'YOUR STARTING POINT';
  assessmentContent.append(eyebrow);
  const title = document.createElement('h2');
  title.id = 'assessment-title';
  title.tabIndex = -1;
  assessmentContent.append(title);
  if (assessmentStep === path.length) {
    const result = assessmentSummary();
    title.textContent = result.title;
    const description = document.createElement('p');
    description.textContent = result.text;
    assessmentContent.append(description);
    const list = document.createElement('dl');
    list.className = 'answer-summary';
    path.forEach(key => {
      const term = document.createElement('dt'); term.textContent = mortgageQuestions[key].title;
      const value = document.createElement('dd'); value.textContent = assessmentAnswers[key];
      list.append(term, value);
    });
    assessmentContent.append(list);
    const caveat = document.createElement('p'); caveat.className = 'form-note';
    caveat.textContent = 'This summary is a starting point for a conversation. It does not determine eligibility, available equity or mortgage approval. A full review and lender assessment are required.';
    assessmentContent.append(caveat);
    const email = document.createElement('a'); email.className = 'button'; email.textContent = 'Email your summary ↗';
    const responses = path.map(key => `${mortgageQuestions[key].title}\n${assessmentAnswers[key]}`).join('\n\n');
    email.href = `mailto:yes@2econdchance.ca?subject=${encodeURIComponent('My Second Chance mortgage summary')}&body=${encodeURIComponent('Hello Rishi,\n\nI would like to discuss my options. Here is my questionnaire summary.\n\n'+responses+'\n\nMy name:\nBest way to reach me:\n')}`;
    assessmentContent.append(email);
    const note = document.createElement('p');note.className='form-note';note.textContent='Opens an email draft for you to review and send. Your answers stay in this browser until you choose to share them.';assessmentContent.append(note);
  } else {
    const key = path[assessmentStep];
    title.textContent = mortgageQuestions[key].title;
    const options = document.createElement('div'); options.className = 'assessment-options';
    mortgageQuestions[key].options.forEach(answer => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = answer;
      button.setAttribute('aria-pressed', String(assessmentAnswers[key] === answer));
      button.addEventListener('click', () => {
        // Clear dependent answers when an earlier choice changes.
        if (assessmentAnswers[key] !== answer) {
          path.slice(assessmentStep + 1).forEach(nextKey => delete assessmentAnswers[nextKey]);
        }
        assessmentAnswers[key] = answer;
        assessmentStep += 1;
        renderAssessment();
      });
      options.append(button);
    });
    assessmentContent.append(options);
  }
  const controls = document.createElement('div'); controls.className = 'assessment-controls';
  if (assessmentStep > 0) {
    const back = document.createElement('button');back.className='text-link';back.textContent='← Back';back.addEventListener('click',()=>{assessmentStep-=1;renderAssessment();});controls.append(back);
  }
  const reset = document.createElement('button');reset.className='text-link';reset.textContent='Start again';reset.addEventListener('click',()=>{assessmentStep=0;assessmentAnswers={};renderAssessment();});controls.append(reset);assessmentContent.append(controls);
  title.focus();
}
function openAssessment(event) {
  if (event) event.preventDefault();
  assessmentStep = 0; assessmentAnswers = {};
  assessmentDialog.showModal(); renderAssessment();
}
document.querySelectorAll('.assessment-start, .button[href="#contact"], [data-interest]').forEach(button=>button.addEventListener('click',openAssessment));
document.querySelector('.assessment-close').addEventListener('click',()=>assessmentDialog.close());
