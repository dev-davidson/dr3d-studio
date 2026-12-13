// Contador de camadas da impressora ilustrada na capa.
(function () {
  var el = document.getElementById('camada');
  if (el) {
    var camada = 128;
    setInterval(function () {
      camada = camada >= 214 ? 96 : camada + 1;
      el.textContent = camada;
    }, 900);
  }

  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzido) return;

  // Parallax: camadas se movem em velocidades diferentes ao rolar e ao mover o mouse.
  var camadas = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var mouseX = 0, mouseY = 0, rolagem = 0, pendente = false;

  function aplicar() {
    pendente = false;
    camadas.forEach(function (el) {
      var v = parseFloat(el.getAttribute('data-parallax')) || 0;
      var y = rolagem * v + mouseY * v * 60;
      var x = mouseX * v * 60;
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    });
    // Fotos dos cards deslizam dentro da moldura conforme a rolagem.
    document.querySelectorAll('.card-arte img').forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      var progresso = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      progresso = Math.max(0, Math.min(1, progresso));
      img.style.transform = 'translateY(' + ((progresso - 0.5) * 36).toFixed(1) + 'px) scale(1.08)';
    });
  }
  function agendar() {
    if (!pendente) { pendente = true; requestAnimationFrame(aplicar); }
  }
  window.addEventListener('scroll', function () { rolagem = window.scrollY; agendar(); }, { passive: true });
  window.addEventListener('mousemove', function (e) {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
    agendar();
  }, { passive: true });
  aplicar();

  // Seções e cards surgem suavemente ao entrar na tela.
  var alvos = document.querySelectorAll('.card, .etapa, .cta, details, .secao h2, .rotulo');
  alvos.forEach(function (el) { el.classList.add('revelar'); });
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  alvos.forEach(function (el) { observador.observe(el); });
})();

var anoEl=document.getElementById('ano'); if(anoEl) anoEl.textContent=new Date().getFullYear();
