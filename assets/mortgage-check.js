(() => {
  'use strict';
  const dialog = document.getElementById('mortgage-check-dialog');
  const form = document.getElementById('mortgage-check-form');
  if (!dialog || !form) return;
  const endpoint = 'https://script.google.com/macros/s/AKfycby5Za25pm9W2FDOrUOj1HFjYeRk0fIySO3BsZsPvLitkM1-DHss7r5NAxV6K_oCEwBMdw/exec';
  const version = 'mortgage-check-v2';
  const consentVersion = 'mortgage-watch-v1';
  const first = document.getElementById('mc-mortgage-step');
  const second = document.getElementById('mc-contact-step');
  const status = document.getElementById('mc-status');
  const estimatePanel = document.getElementById('mc-estimate');
  const progress = dialog.querySelectorAll('.mc-progress li');
  const send = form.querySelector('.mc-submit');
  const next = form.querySelector('.mc-next');
  const back = form.querySelector('.mc-back');
  const numbers = ['balance','rate','amortization','quotedPenalty','homeValue','quotedPayoutFees'];
  let openedAt = Date.now(), request = null, sending = false, saved = false, opener = null, step = 0;
  const currency = new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD'});
  const monthNow = () => {
    const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit'}).formatToParts(new Date());
    return parts.find(x=>x.type==='year').value+'-'+parts.find(x=>x.type==='month').value;
  };
  function readDetails() {
    // Preserve the nullable fields expected by the existing capture service.
    const data = {lender:form.elements.lender.value.trim(),rateType:form.elements.rateType.value,renewalMonth:form.elements.renewalMonth.value,quoteDate:form.elements.quoteDate.value,originalPostedRate:null,originalDiscount:null,comparisonRate:null};
    numbers.forEach(key => {const value=form.elements[key].value; data[key]=value===''?null:Number(value);});
    return data;
  }
  function updateEstimate() {
    const data = readDetails(), result = window.mortgageCheckEstimate(data,monthNow());
    let title = 'A starting point for your review', amount = null, text = 'We’ll review the details you have. More information is needed before estimating a penalty or confirming a saving.';
    if (data.quotedPenalty !== null) {
      title='Payout penalty you entered';amount=data.quotedPenalty;
      text='We’ll verify your lender’s quote and its validity date before comparing the full cost of switching.';
    } else if (data.rateType==='Fixed') {
      title='Fixed penalty needs lender review';text='Your fixed penalty is usually the greater of three months’ interest and the lender’s interest rate differential (IRD).';
      if (result.threeMonthInterest!==null) text+=' Three months’ interest is '+currency.format(result.threeMonthInterest)+' as a reference only. Your actual fixed penalty could be much higher.';
      text+=' We’ll check the lender’s calculation before confirming a saving.';
    } else if (data.rateType==='Variable' && result.indicativePenalty!==null) {
      title='Estimated variable penalty';amount=result.indicativePenalty;text='Based on three months’ interest using your balance and rate. We still need to confirm your contract, payout amount and other switching costs.';
    } else if (data.rateType==='Open') {
      title='Open mortgages work differently';text='Open mortgages generally allow prepayment without a penalty. We’ll confirm your contract and include any discharge and switching fees.';
    }
    estimatePanel.replaceChildren();
    const heading=document.createElement('h3');heading.textContent=title;estimatePanel.append(heading);
    if (amount!==null) {const value=document.createElement('span');value.className='mc-amount';value.textContent=currency.format(amount);estimatePanel.append(value);}
    const note=document.createElement('p');note.textContent=text;estimatePanel.append(note);
    if (data.quotedPayoutFees !== null) {
      const fees = document.createElement('p');
      fees.textContent = 'Other payout fees you entered: ' + currency.format(data.quotedPayoutFees) + '. We’ll verify these fees and review any additional switching costs.';
      estimatePanel.append(fees);
    }
  }
  function showStep(value) {
    step=value;first.hidden=value!==0;first.disabled=value!==0;second.hidden=value!==1;second.disabled=value!==1;
    progress.forEach((item,i)=>{if(i===value)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});
    dialog.querySelector('.mc-scroll').scrollTop=0;
    if(value===1){updateEstimate();form.elements.name.focus();}else form.elements.lender.focus();
  }
  function open(event) {
    if (event) {event.preventDefault();opener=event.currentTarget;}
    if (dialog.open) return;
    if (!request && !saved) openedAt=Date.now();
    const name=document.getElementById('name'), email=document.getElementById('email');
    if(!saved && !sending){if(!form.elements.name.value && name)form.elements.name.value=name.value;if(!form.elements.email.value && email)form.elements.email.value=email.value;}
    dialog.showModal();document.body.classList.add('mc-open');
    if(!saved)showStep(step);
  }
  function close() {dialog.close();}
  document.querySelectorAll('.mc-trigger').forEach(trigger=>trigger.addEventListener('click',open));
  dialog.querySelector('.mc-close').addEventListener('click',close);
  dialog.addEventListener('close',()=>{document.body.classList.remove('mc-open');if(opener)opener.focus();});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();}});
  next.addEventListener('click',()=>{if(first.querySelector(':invalid')){first.querySelector(':invalid').reportValidity();return;}showStep(1);});
  back.addEventListener('click',()=>{if(!sending&&!saved)showStep(0);});
  form.addEventListener('input',()=>{if(!sending&&!saved){request=null;status.textContent='';}});
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(sending||saved)return;
    if(step===0){next.click();return;}
    if(!form.reportValidity())return;
    if(!request)request={...readDetails(),id:crypto.randomUUID(),version,consent:true,consentVersion,name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),website:form.elements.website.value,startedAt:openedAt};
    if(!request.name){status.textContent='Please enter your name.';form.elements.name.focus();return;}
    if(Date.now()-request.startedAt<2000){status.textContent='Please take a moment to review your details, then try again.';return;}
    if(Date.now()-request.startedAt>14300000)request.startedAt=Date.now()-3000;
    sending=true;form.setAttribute('aria-busy','true');
    Array.from(form.elements).forEach(control=>{control.disabled=true;});
    send.textContent='Saving…';status.textContent='Saving your mortgage details. Please wait.';
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);
    try {
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(request),credentials:'omit',redirect:'follow',signal:controller.signal});
      const result=await response.json();
      if(!response.ok||result.ok!==true||result.id!==request.id)throw new Error('Unconfirmed submission');
      saved=true;send.textContent='Mortgage details saved';
      status.textContent='Your mortgage details have been saved for Rishi’s review. We’ll contact you by email if a review identifies a potential saving. Reference: '+result.id;
      if(result.notification!=='sent')status.textContent+=' The broker email notification needs review. For a time-sensitive question, email yes@2econdchance.ca.';
    } catch(error) {
      Array.from(form.elements).forEach(control=>{control.disabled=false;});first.disabled=true;
      send.textContent='Try saving again';status.textContent='We could not confirm your submission. Your details are still here. Retry, or email yes@2econdchance.ca. Retrying unchanged details uses the same reference to prevent duplicates.';
    } finally {clearTimeout(timer);sending=false;form.removeAttribute('aria-busy');}
  });
  if(location.hash==='#mortgage-check')open();
})();
