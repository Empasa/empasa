// Contact form shared by the home page and every solution page.
// The `page` field tells us which page the message came from.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('cf-status');
  var button = form.querySelector('button');
  var requestId = null;
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 3) | 8).toString(16);
    });
  }
  function say(text, kind) {
    status.textContent = text;
    status.className = 'cf-status' + (kind ? ' ' + kind : '');
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      company: form.elements.company.value.trim(),
      message: form.elements.message.value.trim(),
      website_confirm: form.elements.website_confirm.value,
      page: location.pathname
    };
    if (data.name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) || data.message.length < 20) {
      say('Please fill in your name, a valid email and a message of at least 20 characters.', 'error');
      return;
    }
    requestId = requestId || uuid();
    data.requestId = requestId;
    button.disabled = true;
    say('Sending…');
    fetch('https://empavision.com/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (body) {
          if (!response.ok) throw new Error(body.error || 'Your message could not be sent. Please try again.');
          form.reset();
          requestId = null;
          if (window.posthog) window.posthog.capture('contact_submitted');
          say('Thank you. Your message was sent; we will answer by email.', 'ok');
        });
      })
      .catch(function (error) {
        var failed = error && error.message && error.message !== 'Failed to fetch';
        say(failed ? error.message : 'Your message could not be sent. Please try again in a minute.', 'error');
      })
      .then(function () { button.disabled = false; });
  });
})();
