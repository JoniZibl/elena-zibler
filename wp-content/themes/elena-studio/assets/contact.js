/* Kontaktformular -> E-Mail-Programm */
document.querySelectorAll('[data-es-mailform]').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'message'].forEach(function (n) {
      var el = f.elements[n];
      var bad = !el.value.trim();
      el.classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    var subject = 'Anfrage: ' + f.elements.topic.value;
    var body = f.elements.message.value + '\n\nViele Grüße\n' + f.elements.name.value;
    window.location.href = 'mailto:elenazibler@googlemail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
});
