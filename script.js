// Мобильное меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

// Плавная прокрутка к разделам с учётом высоты шапки
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = link.getAttribute('href') === '#top'
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - document.querySelector('.header').offsetHeight;
    window.scrollTo({ top, behavior: 'smooth' });
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Форма обратной связи: проверка email на наличие @
const form = document.getElementById('feedback');
const emailError = document.getElementById('email-error');
const ok = document.getElementById('form-ok');

form.addEventListener('submit', e => {
  e.preventDefault();
  ok.hidden = true;
  let valid = true;

  form.querySelectorAll('input, textarea').forEach(field => {
    const empty = field.value.trim() === '';
    field.classList.toggle('invalid', empty);
    if (empty) valid = false;
  });

  const email = form.email.value.trim();
  if (!email.includes('@')) {
    form.email.classList.add('invalid');
    emailError.textContent = 'Email должен содержать символ @';
    valid = false;
  } else {
    emailError.textContent = '';
  }

  if (!valid) return;

  ok.hidden = false;
  const subject = encodeURIComponent('Сообщение с сайта от ' + form.name.value.trim());
  const body = encodeURIComponent(form.message.value.trim() + '\n\nОбратный адрес: ' + email);
  window.location.href = `mailto:nikitzhilkin2008@gmail.com?subject=${subject}&body=${body}`;
  form.reset();
});

form.email.addEventListener('input', () => {
  if (form.email.value.includes('@')) {
    form.email.classList.remove('invalid');
    emailError.textContent = '';
  }
});
