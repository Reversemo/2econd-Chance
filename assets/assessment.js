// The question text, options and branching rules can be edited here.
const mortgageQuestions = {
  debtTotal: {title: 'How much debt do you have (all loans including credit cards)?', type: 'number', fieldLabel: 'Total debt (CAD)', help: 'Enter an approximate amount or choose “I’m not sure”.', placeholder: 'For example, 50000'},
  debtMonthlyPayment: {title: 'What is your total monthly payment for all debt (approximately)?', type: 'number', fieldLabel: 'Total monthly debt payments (CAD)', help: 'Enter an approximate amount or choose “I’m not sure”.', placeholder: 'For example, 1500'},
  selfEmployed: {"title":"Do you own a business or work for yourself?","options":["Yes","No"]},
  taxReflects: {"title":"Do your tax returns reflect what your business currently earns?","options":["Yes","No or unsure"]},
  consistentIncome: {"title":"Has that income been reasonably consistent?","options":["Yes","No"]},
  businessPay: {"title":"How do you receive the income?","options":["Business profit","Salary","Dividends","A combination"]},
  incomeChange: {"title":"What changed?","options":["Growth","Seasonality","A slow period","A new business","Other or unsure"]},
  bankStatements: {"title":"Can you provide business bank statements?","options":["Yes","No or incomplete"]},
  explainDeposits: {"title":"Can deposits and business expenses be explained?","help":"For example, through invoices, contracts and financial records.","options":["Yes","Partly","No or unsure"]},
  otherRecords: {"title":"What other records are available?","type":"multiple","options":["Tax returns","Financial statements","Invoices","Contracts","None available yet","I’m not sure"]},
  trade: {"title":"What type of self-employed work do you do?","options":["Construction","Plumbing","Electrician","Contractor","Other"]},
  salaried: {"title":"Are you a salaried employee?","options":["Yes","No"]},
  companyOwnership: {"title":"Do you own part of the company paying your salary?","options":["No","Yes"]},
  permanentPosition: {"title":"Is your position permanent and past probation?","options":["Yes","No or unsure"]},
  baseSalary: {"title":"Is your base salary enough for the application, or do you also need bonus, overtime or other income?","help":"If you have not reviewed your borrowing needs yet, choose “I’m not sure”.","options":["Base salary only","Include bonus, overtime or other income","I’m not sure"]},
  employmentHistory: {"title":"What are your start date, probation end date and previous employment history?","type":"text","help":"An approximate overview is enough for now. Please leave out account numbers and identification details."},
  ownerPay: {"title":"How are you paid?","options":["Salary","Dividends","Both"]},
  ownerRecords: {"title":"What business and personal income records can you provide?","type":"multiple","options":["Personal tax returns and Notices of Assessment","Corporate tax returns or financial statements","Pay stubs or T4 slips","Business bank statements","None available yet","I’m not sure"]},
  incomeType: {"title":"How do you earn your income?","options":["Hourly, commission or contract","Pension or other income"]},
  guaranteedIncome: {"title":"Are your hours or payments guaranteed?","options":["Yes","No","Partly or unsure"]},
  earningsRecords: {"title":"What records show your guaranteed income and your variable earnings history?","type":"multiple","options":["Employment letter or contract","Recent pay stubs","T4 slips or tax returns","Bank statements showing income deposits","None available yet","I’m not sure"]},
  incomeDuration: {"title":"Is this income ongoing or time-limited?","options":["Ongoing","Time-limited","I’m not sure"]},
  durationRecords: {"title":"What documents confirm the amount, source and expected duration?","type":"multiple","options":["Pension or benefit statements","Award letter or payment agreement","Rental agreements and supporting records","Tax returns or Notices of Assessment","Bank statements showing deposits","None available yet","I’m not sure"]},
  exploreHomeOwner: {"title": "Do you own your own home?", "options": ["Yes", "No"]},
  exploreEquityUse: {"title": "Would you like to refinance and use that equity for any of these goals?", "type": "multiple", "help": "Select any goals you would like to discuss.", "selectionPrompt": "Select your goals", "selectionNoun": "goal", "options": ["A down payment on my granddaughter’s condo", "In-home care", "Renovations", "An income-producing investment", "A vacation", "No, not at this time", "I’m not sure"], "exclusiveOptions": ["No, not at this time", "I’m not sure"]},
  exploreBuyingSoon: {"title": "Are you looking to buy a home in the near future?", "options": ["Yes", "No"]},
  goal: { title: 'What would you like a second look at?', options: ['Buying a home', 'Renewing my mortgage', 'Taking equity out', 'Consolidating debt', 'I’m exploring my options'] },
  purchaseTiming: {"title": "When are you buying?", "options": ["Within 3 months", "In 3–6 months", "In 6–12 months", "More than a year away", "I’m not sure yet"]},
  purchaseValue: {"title": "What is the value of the new home?", "help": "Choose the estimated purchase price in Canadian dollars.", "options": ["Under $500,000", "$500,000–$749,999", "$750,000–$999,999", "$1,000,000–$1,499,999", "$1,500,000–$1,999,999", "$2,000,000 or more", "I’m not sure yet"]},
  firstHome: {"title": "Is this your first home?", "options": ["Yes", "No", "I’m not sure"]},
  ownership: { title: 'Do you currently own a property?', options: ['Yes, I own a property', 'No, I’m working toward buying', 'I’m buying with someone who owns'] },
  purchase: { title: 'What stage are you at with buying?', options: ['Planning and saving', 'Looking at properties', 'I have a property in mind', 'I have an accepted offer'] },
  equityAmount: {"title": "How much are you looking to take out?", "type": "number", "fieldLabel": "Amount you would like to access (CAD)", "placeholder": "For example, 100000"},
  propertyValue: {"title": "What is the approximate value of your home today?", "type": "number", "fieldLabel": "Estimated current property value (CAD)", "placeholder": "For example, 850000"},
  equity: { title: 'What would you like the funds to help with?', options: ['Renovations or repairs', 'Business needs', 'Another property', 'A major expense', 'A few different goals'] },
  debt: { title: 'What would you like to simplify?', options: ['Credit cards or lines of credit', 'Loans or other monthly payments', 'Both', 'I’d like help reviewing everything'] },
  renewalDate: {"title": "What is your renewal date?", "type": "date", "fieldLabel": "Mortgage renewal date"},
  currentRate: {"title": "What is your current interest rate?", "type": "number", "fieldLabel": "Current annual interest rate (%)", "placeholder": "For example, 4.75"},
  mortgageAmount: {"title": "What is your mortgage balance?", "type": "number", "fieldLabel": "Current mortgage balance (CAD)", "placeholder": "For example, 350000"},
  renewal: { title: 'When does your mortgage renew?', options: ['Within 3 months', 'In 3–6 months', 'More than 6 months away', 'I’m not sure yet'] },
  concern: { title: 'What feels like the biggest question?', options: ['How my income will be assessed', 'My credit history', 'Payments and borrowing costs', 'A previous bank decline', 'Understanding the options'] },
  timing: { title: 'When would you like to move forward?', options: ['As soon as possible', 'Within 3 months', 'In 3–6 months', 'I’m planning ahead'] }
};
const assessmentDialog = document.querySelector('#assessment-dialog');
const assessmentContent = document.querySelector('#assessment-content');
let assessmentAnswers = {};
let assessmentStep = 0;
const captureEndpoint = 'https://script.google.com/macros/s/AKfycby5Za25pm9W2FDOrUOj1HFjYeRk0fIySO3BsZsPvLitkM1-DHss7r5NAxV6K_oCEwBMdw/exec';
const captureConsent = "I consent to Rishi Bulsara at Premiere Mortgage Centre Inc. using the information I provide to review my mortgage inquiry and contact me by email or phone. I can withdraw my consent at any time.";
let captureStartedAt = Date.now();
let captureContact = {name: '', email: '', phone: '', consent: false};
let captureRequest = null;
let captureSaved = null;
let captureSending = false;

function renderCaptureForm() {
  const form = document.createElement('form'); form.className = 'assessment-capture-form';
  const heading = document.createElement('h3'); heading.textContent = 'Where can we reach you?';
  const note = document.createElement('p'); note.className = 'form-note';
  note.textContent = 'Send your answers to Rishi for a personal review. Please leave account numbers and identification details out of this questionnaire.';
  form.append(heading, note);
  ['name', 'email', 'phone'].forEach(key => {
    const label = document.createElement('label'); label.htmlFor = 'capture-' + key;
    label.textContent = {name: 'Your name', email: 'Email address', phone: 'Phone number (optional)'}[key];
    const input = document.createElement('input'); input.id = 'capture-' + key; input.name = key;
    input.type = {name: 'text', email: 'email', phone: 'tel'}[key]; input.autocomplete = key === 'phone' ? 'tel' : key;
    input.maxLength = {name: 120, email: 254, phone: 40}[key]; input.required = key !== 'phone';
    input.value = captureContact[key];
    input.addEventListener('input', () => { captureContact[key] = input.value; captureRequest = null; });
    form.append(label, input);
  });
  const honey = document.createElement('input'); honey.type = 'text'; honey.name = 'website'; honey.tabIndex = -1;
  honey.autocomplete = 'off'; honey.className = 'capture-honeypot'; honey.setAttribute('aria-hidden', 'true');
  const consentLabel = document.createElement('label'); consentLabel.className = 'capture-consent';
  const consent = document.createElement('input'); consent.type = 'checkbox'; consent.required = true; consent.checked = captureContact.consent;
  consent.addEventListener('change', () => { captureContact.consent = consent.checked; captureRequest = null; });
  const wording = document.createElement('span'); wording.textContent = captureConsent; consentLabel.append(consent, wording);
  const send = document.createElement('button'); send.type = 'submit'; send.className = 'button assessment-continue'; send.textContent = 'Send my inquiry';
  const status = document.createElement('p'); status.className = 'capture-status'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  const fallback = document.createElement('a'); fallback.href = 'mailto:yes@2econdchance.ca'; fallback.textContent = 'You can also email yes@2econdchance.ca'; fallback.className = 'capture-fallback';
  form.append(honey, consentLabel, send, status, fallback);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (captureSending || captureSaved || !form.reportValidity()) return;
    if (!captureContact.name.trim()) { status.textContent = 'Please enter your name.'; return; }
    if (!captureRequest) {
      const answers = Object.fromEntries(assessmentPath().map(key => [key, assessmentAnswers[key]]));
      captureRequest = {id: crypto.randomUUID(), version: 'second-chance-capture-v4', consent: true, consentVersion: 'inquiry-v2',
        name: captureContact.name.trim(), email: captureContact.email.trim(), phone: captureContact.phone.trim(), answers,
        website: honey.value, startedAt: captureStartedAt};
    }
    if (Date.now() - captureRequest.startedAt > 14300000) captureRequest.startedAt = Date.now() - 3000;
    captureSending = true; form.setAttribute('aria-busy', 'true');
    Array.from(form.elements).forEach(input => { input.disabled = true; });
    document.querySelectorAll('.assessment-controls button').forEach(button => { button.disabled = true; });
    send.textContent = 'Sending…'; status.textContent = 'Saving your inquiry. Please wait.';
    const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(captureEndpoint, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=UTF-8'},
        body: JSON.stringify(captureRequest), redirect: 'follow', credentials: 'omit', signal: controller.signal});
      const result = await response.json();
      if (!response.ok || result.ok !== true || result.id !== captureRequest.id) throw new Error('Unconfirmed submission');
      captureSaved = result; send.textContent = 'Inquiry saved';
      status.textContent = 'Thank you. Your inquiry has been saved for Rishi to review. Reference: ' + result.id;
      if (result.notification !== 'sent') status.textContent += ' The email notification needs review. For time-sensitive questions, email yes@2econdchance.ca.';
    } catch (error) {
      Array.from(form.elements).forEach(input => { input.disabled = false; }); send.textContent = 'Try sending again';
      status.textContent = 'We could not confirm your submission. Your answers are still here. Try again, or email yes@2econdchance.ca. Retrying uses the same reference to prevent duplicates.';
    } finally {
      clearTimeout(timer); captureSending = false; form.removeAttribute('aria-busy');
      document.querySelectorAll('.assessment-controls button').forEach(button => { button.disabled = !!captureSaved && button.textContent.includes('Back'); });
    }
  });
  if (captureSaved) {
    Array.from(form.elements).forEach(input => { input.disabled = true; }); send.textContent = 'Inquiry saved';
    status.textContent = 'Thank you. Your inquiry has been saved for Rishi to review. Reference: ' + captureSaved.id;
  }
  assessmentContent.append(form);
}
function incomeQuestionPath(a) {
  const employment = ['selfEmployed'];
  if (a.selfEmployed === 'Yes') {
    employment.push('taxReflects');
    if (a.taxReflects === 'Yes') {
      employment.push('consistentIncome');
      if (a.consistentIncome === 'Yes') employment.push('businessPay');
      if (a.consistentIncome === 'No') employment.push('incomeChange');
    }
    if (a.taxReflects === 'No or unsure') {
      employment.push('bankStatements');
      if (a.bankStatements === 'Yes') employment.push('explainDeposits');
      if (a.bankStatements === 'No or incomplete') employment.push('otherRecords');
    }
    employment.push('trade');
  }
  if (a.selfEmployed === 'No') {
    employment.push('salaried');
    if (a.salaried === 'Yes') {
      employment.push('companyOwnership');
      if (a.companyOwnership === 'Yes') employment.push('ownerPay', 'ownerRecords');
      if (a.companyOwnership === 'No') {
        employment.push('permanentPosition');
        if (a.permanentPosition === 'Yes') employment.push('baseSalary');
        if (a.permanentPosition === 'No or unsure') employment.push('employmentHistory');
      }
    }
    if (a.salaried === 'No') {
      employment.push('incomeType');
      if (a.incomeType === 'Hourly, commission or contract') employment.push('guaranteedIncome', 'earningsRecords');
      if (a.incomeType === 'Pension or other income') employment.push('incomeDuration', 'durationRecords');
    }
  }
  return employment;
}
function goalFirstPath(a) {
  const opening = ['goal'];
  let remaining = [];
  if (a.goal === 'Buying a home') {
    opening.push('purchaseTiming', 'purchaseValue', 'firstHome');
    remaining = ['ownership', 'purchase'];
  } else if (a.goal === 'Renewing my mortgage') {
    opening.push('renewalDate', 'currentRate', 'mortgageAmount');
    if (a.renewalDate === 'I’m not sure') opening.push('renewal');
  } else if (a.goal === 'Taking equity out') {
    opening.push('equityAmount', 'mortgageAmount', 'propertyValue', 'currentRate');
    remaining = ['equity'];
  } else if (a.goal === 'I’m exploring my options') {
    opening.push('exploreHomeOwner');
    if (a.exploreHomeOwner === 'Yes') opening.push('exploreEquityUse');
    if (a.exploreHomeOwner === 'No') opening.push('exploreBuyingSoon');
  } else if (a.goal === 'Consolidating debt') {
    opening.push('debtTotal', 'debtMonthlyPayment');
    remaining = ['ownership', 'debt'];
  }
  return [...opening, ...incomeQuestionPath(a), ...remaining, 'concern', 'timing'];
}
function assessmentPath() {
  return goalFirstPath(assessmentAnswers);
}
function assessmentSummary() {
  const goal = assessmentAnswers.goal;
  const owner = assessmentAnswers.ownership === 'Yes, I own a property';
  if (goal === 'Renewing my mortgage' && assessmentAnswers.ownership && !owner) {
    return {title: 'Let’s review your mortgage plans.', text: 'We’ll review the answers you’ve shared and clarify the next steps for your situation.'};
  }
  if ((goal === 'Taking equity out' || goal === 'Consolidating debt') && assessmentAnswers.ownership && !owner) {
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
function answerText(value) {
  return Array.isArray(value) ? value.join(', ') : value;
}
function advanceAssessment(key, answer) {
  captureRequest = null;
  if (JSON.stringify(assessmentAnswers[key]) !== JSON.stringify(answer)) {
    assessmentPath().slice(assessmentStep + 1).forEach(nextKey => delete assessmentAnswers[nextKey]);
  }
  assessmentAnswers[key] = answer;
  assessmentStep += 1;
  renderAssessment();
}
function renderAssessment() {
  const path = assessmentPath();
  assessmentContent.replaceChildren();
  const keyNow = path[assessmentStep];
  const stage = assessmentStep === path.length ? 2 : keyNow === 'goal' ? 0 : 1;
  const progress = document.createElement('ol'); progress.className = 'assessment-progress'; progress.setAttribute('aria-label', 'Questionnaire progress');
  ['Your goal', 'Your details', 'Review'].forEach((label, index) => {
    const item = document.createElement('li'); item.textContent = label;
    item.className = index < stage ? 'complete' : index === stage ? 'current' : '';
    if (index === stage) item.setAttribute('aria-current', 'step');
    progress.append(item);
  });
  assessmentContent.append(progress);
  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = assessmentStep < path.length ? `YOUR SECOND LOOK · QUESTION ${assessmentStep + 1}` : 'YOUR STARTING POINT';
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
      const value = document.createElement('dd'); value.textContent = answerText(assessmentAnswers[key]);
      list.append(term, value);
    });
    assessmentContent.append(list);
    const caveat = document.createElement('p'); caveat.className = 'form-note';
    caveat.textContent = 'This summary is a starting point for a conversation. It does not determine eligibility, available equity or mortgage approval. A full review and lender assessment are required.';
    assessmentContent.append(caveat);
    renderCaptureForm();
  } else {
    const key = path[assessmentStep];
    const question = mortgageQuestions[key];
    title.textContent = question.title;
    if (question.help || question.type === 'multiple') {
      const help = document.createElement('p'); help.className = 'assessment-help';
      help.textContent = question.help || 'Select all that apply, then continue. No document upload is needed here.';
      assessmentContent.append(help);
    }
    const options = document.createElement('div'); options.className = 'assessment-options';
    if (['text', 'date', 'number'].includes(question.type)) {
      const form = document.createElement('form'); form.className = 'assessment-detail-form';
      const label = document.createElement('label'); label.htmlFor = 'assessment-detail'; label.textContent = question.fieldLabel || 'Your employment overview';
      const input = document.createElement(question.type === 'text' ? 'textarea' : 'input'); input.id = 'assessment-detail';
      if (question.type === 'text') { input.rows = 4; input.maxLength = 1500; }
      else { input.type = question.type; }
      if (question.type === 'number') { input.min = '0'; input.step = 'any'; input.inputMode = 'decimal'; }
      input.required = true;
      input.placeholder = question.placeholder || (question.type === 'text' ? 'Start date, probation end date (if known), and previous work…' : '');
      input.value = assessmentAnswers[key] === 'I’m not sure' ? '' : (assessmentAnswers[key] || '');
      const next = document.createElement('button'); next.type = 'submit'; next.className = 'button'; next.textContent = 'Continue';
      form.addEventListener('submit', event => { event.preventDefault(); if (form.reportValidity() && input.value.trim()) advanceAssessment(key, question.type === 'number' ? String(input.valueAsNumber) : input.value.trim()); });
      form.append(label, input, next); options.append(form);
      const unsure = document.createElement('button'); unsure.type = 'button'; unsure.textContent = 'I’m not sure';
      unsure.addEventListener('click', () => advanceAssessment(key, 'I’m not sure')); options.append(unsure);
    } else if (question.type === 'multiple') {
      let selected = Array.isArray(assessmentAnswers[key]) ? [...assessmentAnswers[key]] : [];
      const exclusiveOptions = question.exclusiveOptions || ['None available yet', 'I’m not sure'];
      const picker = document.createElement('details'); picker.className = 'assessment-picker';
      const selectionPrompt = question.selectionPrompt || 'Select available records';
      const selectionNoun = question.selectionNoun || 'record';
      const trigger = document.createElement('summary'); trigger.textContent = selectionPrompt;
      const chips = document.createElement('div'); chips.className = 'assessment-chips'; chips.setAttribute('aria-live','polite');
      const menu = document.createElement('div'); menu.className = 'assessment-checklist';
      const inputs = [];
      const next = document.createElement('button'); next.type = 'button'; next.className = 'button assessment-continue'; next.textContent = 'Continue';
      const refresh = () => {
        inputs.forEach(input => { input.checked = selected.includes(input.value); });
        trigger.textContent = selected.length ? selected.length + ' ' + selectionNoun + (selected.length === 1 ? ' selected' : 's selected') : selectionPrompt;
        chips.replaceChildren();
        selected.forEach(answer => {
          const chip = document.createElement('button'); chip.type = 'button'; chip.className = 'assessment-chip'; chip.textContent = answer + ' ×';
          chip.setAttribute('aria-label', 'Remove ' + answer);
          chip.addEventListener('click', () => { selected = selected.filter(v => v !== answer); refresh(); });
          chips.append(chip);
        });
        next.disabled = selected.length === 0;
      };
      question.options.forEach(answer => {
        const label = document.createElement('label'); label.className = 'assessment-check';
        const input = document.createElement('input'); input.type = 'checkbox'; input.value = answer;
        const text = document.createElement('span'); text.textContent = answer;
        input.addEventListener('change', () => {
          if (!input.checked) selected = selected.filter(value => value !== answer);
          else if (exclusiveOptions.includes(answer)) selected = [answer];
          else selected = [...selected.filter(value => !exclusiveOptions.includes(value)), answer];
          refresh();
        });
        inputs.push(input); label.append(input, text); menu.append(label);
      });
      picker.append(trigger, menu);
      next.addEventListener('click', () => { if (selected.length) advanceAssessment(key, selected); });
      refresh(); options.append(chips, picker, next);
    } else {
      let selected = assessmentAnswers[key] || '';
      const next = document.createElement('button'); next.type = 'button'; next.className = 'button assessment-continue'; next.textContent = 'Continue'; next.disabled = !selected;
      if (question.options.length > 3 || ['trade','incomeType','businessPay','ownerPay','incomeDuration'].includes(key)) {
        const label = document.createElement('label'); label.htmlFor = 'assessment-select'; label.className = 'assessment-field-label'; label.textContent = 'Choose your answer';
        const select = document.createElement('select'); select.id = 'assessment-select'; select.setAttribute('aria-labelledby','assessment-title');
        const fill = filter => {
          select.replaceChildren();
          const placeholder = document.createElement('option'); placeholder.value = ''; placeholder.textContent = 'Select an option'; placeholder.disabled = true; select.append(placeholder);
          question.options.filter(answer => !filter || answer.toLowerCase().includes(filter.toLowerCase()) || answer === selected).forEach(answer => {
            const option = document.createElement('option'); option.value = answer; option.textContent = answer; select.append(option);
          });
          select.value = selected;
        };
        if (key === 'trade') {
          const searchLabel = document.createElement('label'); searchLabel.htmlFor = 'assessment-search'; searchLabel.className = 'assessment-field-label'; searchLabel.textContent = 'Search your trade or profession';
          const search = document.createElement('input'); search.type = 'search'; search.id = 'assessment-search'; search.placeholder = 'Search your trade or profession';
          search.addEventListener('input', () => fill(search.value.trim())); options.append(searchLabel, search);
        }
        fill('');
        select.addEventListener('change', () => { selected = select.value; next.disabled = !selected; });
        options.append(label, select);
      } else {
        const choices = document.createElement('div'); choices.className = 'assessment-choice-grid';
        const buttons = [];
        question.options.forEach(answer => {
          const button = document.createElement('button'); button.type = 'button'; button.textContent = answer;
          button.setAttribute('aria-pressed', String(selected === answer));
          button.addEventListener('click', () => {
            selected = answer; buttons.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === selected))); next.disabled = false;
          });
          buttons.push(button); choices.append(button);
        });
        options.append(choices);
      }
      next.addEventListener('click', () => { if (selected) advanceAssessment(key, selected); });
      options.append(next);
    }
    assessmentContent.append(options);
  }
  const controls = document.createElement('div'); controls.className = 'assessment-controls';
  if (assessmentStep > 0 && !captureSaved) {
    const back = document.createElement('button');back.className='text-link';back.textContent='← Back';back.addEventListener('click',()=>{assessmentStep-=1;renderAssessment();});controls.append(back);
  }
  const reset = document.createElement('button');reset.className='text-link';reset.textContent='Start again';reset.addEventListener('click',()=>{assessmentStep=0;assessmentAnswers={};captureRequest=null;captureSaved=null;captureStartedAt=Date.now();captureContact.consent=false;renderAssessment();});controls.append(reset);assessmentContent.append(controls);
  title.focus();
}
function startAssessmentForGoal(goal) {
  if (captureSending) { assessmentDialog.showModal(); return; }
  assessmentAnswers = {goal};
  assessmentStep = 1;
  captureRequest = null;
  captureSaved = null;
  captureContact.consent = false;
  captureStartedAt = Date.now();
  openAssessment();
}
function openAssessment(event) {
  if (event) event.preventDefault();
  if (captureSending) { assessmentDialog.showModal(); return; }
  if (event && event.currentTarget.dataset.interest) {
    const goal = {'Buying a home': 'Buying a home', 'Renewing a mortgage': 'Renewing my mortgage', 'Refinancing': 'Taking equity out'}[event.currentTarget.dataset.interest];
    if (goal) { startAssessmentForGoal(goal); return; }
  }
  if (!captureContact.name) captureContact.name = document.querySelector('#name').value;
  if (!captureContact.email) captureContact.email = document.querySelector('#email').value;
  assessmentDialog.showModal(); renderAssessment();
}
document.querySelectorAll('.assessment-start, .button[href="#contact"], [data-interest]').forEach(button=>button.addEventListener('click',openAssessment));
document.querySelector('.assessment-close').addEventListener('click',()=>assessmentDialog.close());




