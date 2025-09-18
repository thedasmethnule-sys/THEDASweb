document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    let errors = [];
    if(name.length < 2) errors.push('Please enter your full name.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
    if(msg.length < 10) errors.push('Message must be at least 10 characters.');
    if(errors.length){
      e.preventDefault();
      alert('Please fix the following:\n\n' + errors.map(s=>'• '+s).join('\n'));
    }
  });
});