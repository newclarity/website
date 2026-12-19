// Endless beta signup: posts to a Loops form endpoint.
// Loops sends the confirmation email (double opt-in is set in Loops).
(function () {
  var form = document.getElementById('beta-signup');
  if (!form) return;
  var email = form.querySelector('input[name="email"]');
  var button = form.querySelector('button');
  var msg = form.querySelector('.signup-msg');

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  function say(text, kind) {
    msg.textContent = text;
    msg.className = 'signup-msg' + (kind ? ' is-' + kind : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      say('Please enter a valid email address.', 'error');
      email.focus();
      return;
    }
    // Honeypot: bots fill every field. Pretend it worked.
    if (form.querySelector('input[name="website"]').value) {
      say('Thanks! Check your inbox to confirm.', 'ok');
      form.reset();
      return;
    }
    if (form.dataset.ready !== 'true') {
      say("Signup isn't open yet. Email info@newclarity.net and we'll add you by hand.", 'error');
      return;
    }

    // Loops' own embed allows one signup per browser per minute; do the same.
    var KEY = 'loops-form-timestamp';
    var now = Date.now();
    var last = Number(store(KEY)) || 0;
    if (last && now - last < 60000) {
      say('Too many signups from here just now. Please try again in a minute.', 'error');
      return;
    }
    store(KEY, String(now));

    // Same body Loops' embed sends: userGroup, mailingLists, email.
    var body = 'userGroup=' + encodeURIComponent(form.querySelector('input[name="userGroup"]').value) +
      '&mailingLists=' + encodeURIComponent(form.querySelector('input[name="mailingLists"]').value) +
      '&email=' + encodeURIComponent(value);

    button.disabled = true;
    say('Sending…');
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    })
      .then(function (res) {
        if (res.status === 429) throw new Error('Too many signups from here just now. Please try again in a minute.');
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || data.success === false) throw new Error(data.message || 'Something went wrong. Please try again.');
        });
      })
      .then(function () {
        say('Thanks! Check your inbox to confirm your address.', 'ok');
        form.reset();
      })
      .catch(function (err) {
        store(KEY, ''); // a failed try shouldn't lock the form for a minute
        var network = err instanceof TypeError;
        say(network || !err.message ? "We couldn't reach our email service. Please try again, or email info@newclarity.net." : err.message, 'error');
      })
      .finally(function () { button.disabled = false; });
  });
})();
