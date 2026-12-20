// Mailing list signup. Paste your Kit form ID below to turn it on.
// (Kit → Grow → Landing Pages & Forms → your form → Publish → HTML: the number in
//  action="https://app.kit.com/forms/1234567/subscriptions" is the form ID.)
// Last name is sent as a custom field, so in Kit add a custom field called "Last name"
// (Grow → Subscribers → any subscriber → Add a field) — its key must be last_name.
// While it's empty, the signup boxes stay hidden so nobody fills in a form that goes nowhere.
window.NEWSLETTER_FORM_ID = "";

(function(){
  const id = window.NEWSLETTER_FORM_ID;
  const spots = document.querySelectorAll('[data-newsletter]');
  if(!id){ spots.forEach(s => s.hidden = true); return; }
  spots.forEach(spot => {
    spot.hidden = false;
    const f = spot.querySelector('form'), msg = spot.querySelector('.nl-msg'), btn = f.querySelector('button');
    f.action = `https://app.kit.com/forms/${id}/subscriptions`;
    f.method = 'post';
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = f.email_address.value.trim();
      if(!f.first_name.value.trim()){ msg.textContent = 'What should we call you? Add your first name 🐰'; f.first_name.focus(); return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ msg.textContent = 'Double-check that email address 💌'; return; }
      btn.disabled = true; btn.textContent = 'Joining…';
      try{
        const r = await fetch(f.action, { method:'POST', body:new FormData(f), headers:{ 'Accept':'application/json' } });
        if(!r.ok) throw new Error(r.status);
        f.hidden = true;
        msg.textContent = "You're in! Check your inbox to confirm your email. 🐰💗";
      }catch(err){
        f.target = '_blank'; HTMLFormElement.prototype.submit.call(f);   // fall back to Kit's own page
        btn.disabled = false; btn.textContent = 'Join the Buddies';
        msg.textContent = 'Almost there! Finish signing up in the tab that just opened.';
      }
    });
  });
})();
