// Rolagem suave para as seções da página.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var destino = document.querySelector(link.getAttribute('href'));
    if (destino) { event.preventDefault(); destino.scrollIntoView({ behavior: 'smooth' }); }
  });
});
