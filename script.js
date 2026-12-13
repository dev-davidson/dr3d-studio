// Contador de camadas da impressora ilustrada na capa.
(function () {
  var el = document.getElementById('camada');
  if (!el) return;
  var camada = 128;
  setInterval(function () {
    camada = camada >= 214 ? 96 : camada + 1;
    el.textContent = camada;
  }, 900);
})();
