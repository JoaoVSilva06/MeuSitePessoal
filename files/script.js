const fadeEls = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.background      = 'rgba(10,10,10,0.95)';
    nav.style.backdropFilter  = 'blur(12px)';
    nav.style.borderBottom    = '1px solid #2e2e2e';
  } else {
    nav.style.background      = 'linear-gradient(to bottom, #0a0a0a, transparent)';
    nav.style.backdropFilter  = 'none';
    nav.style.borderBottom    = 'none';
  }
});

document.querySelector('.form-submit button').addEventListener('click', () => {
  const nome = document.querySelector('input[type="text"]').value;
  const email = document.querySelector('input[type="email"]').value;
  const mensagem = document.querySelector('textarea').value;

  if (!nome || !email || !mensagem) {
    alert('Preencha todos os campos!');
    return;
  }

  const texto = `Olá João! Me chamo *${nome}* (${email}).%0A%0A${mensagem}`;

  window.open(`https://wa.me/54999125569?text=${texto}`, '_blank');
});
