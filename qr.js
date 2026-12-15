// QR code de la page en cours : il suit l'adresse où la page est ouverte
// (site publié, serveur local…). Bibliothèque : vendor/qrcode.js (Kazuhiko Arase, licence MIT).
// Usage : <div class="qr-page"></div> puis <script src="vendor/qrcode.js"></script><script src="qr.js"></script>
(function () {
  var t = function (s) { return window.EL ? window.EL.t(s) : s; };
  function svg(texte) {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    var q = qrcode(0, 'M'); q.addData(texte); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  }
  var adresse = location.href.split('#')[0];
  var local = /^(localhost|127\.|\[::1\]|192\.168\.|10\.)/.test(location.hostname) || location.protocol === 'file:';
  document.querySelectorAll('.qr-page').forEach(function (bloc) {
    if (!window.qrcode) return;
    bloc.innerHTML = '<div class="qr-image" title="' + adresse + '">' + svg(adresse) + '</div>' +
      '<div class="qr-texte"><b>' + t('Ouvrir sur un téléphone') + '</b><span>' + adresse.replace(/^https?:\/\//, '') + '</span>' +
      (local ? '<em>' + t('Adresse locale : ce QR code ne marchera depuis un téléphone qu’une fois la page publiée.') + '</em>' : '') + '</div>';
  });
})();
