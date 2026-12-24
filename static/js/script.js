/* ============ МОДАЛЬНОЕ ОКНО ЗАЯВКИ ============ */
const modal = document.getElementById('modal');
const openButtons = document.querySelectorAll('[data-open-modal]');
const closeButtons = document.querySelectorAll('[data-close-modal]');

openButtons.forEach(btn => {
    btn.addEventListener('click', () => modal.classList.add('active'));
});
closeButtons.forEach(btn => {
    btn.addEventListener('click', () => modal.classList.remove('active'));
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
});


/* ============ ПЛАВНЫЙ СКРОЛЛ ПО ЯКОРЯМ ============ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
    });
});


/* ============ ПАГИНАЦИЯ 01–05 В "ЧТО ВЫ ПОЛУЧИТЕ" ============ */
const getData = [
    { title: 'Не просто дизайн, а атмосферу, <br>в которой хочется жить' },
    { title: 'Индивидуальный проект <br>под ваш образ жизни' },
    { title: 'Подбор материалов, <br>мебели и света' },
    { title: 'Авторский надзор <br>на всех этапах' },
    { title: 'Гарантия результата <br>и соблюдение сроков' }
];

const getTitle = document.querySelector('.get__title');
const getDots = document.querySelectorAll('.get__pagination span');

getDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        getDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        if (getTitle) {
            getTitle.style.opacity = '0';
            setTimeout(() => {
                getTitle.innerHTML = getData[index].title;
                getTitle.style.opacity = '1';
            }, 150);
        }
    });
});


/* ============ СЛАЙДЕР ОТЗЫВОВ (стрелки ← →) ============ */
const reviews = document.querySelectorAll('.review');
const prevBtn = document.querySelector('.arrow--prev');
const nextBtn = document.querySelector('.arrow--next');
let reviewIndex = 0;

function updateReviews() {
    if (window.innerWidth > 1024) {
        reviews.forEach(r => r.style.display = 'flex');
        return;
    }
    reviews.forEach((r, i) => {
        r.style.display = (i === reviewIndex) ? 'flex' : 'none';
    });
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
            reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
            updateReviews();
        }
    });
    nextBtn.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
            reviewIndex = (reviewIndex + 1) % reviews.length;
            updateReviews();
        }
    });
}

window.addEventListener('resize', updateReviews);
updateReviews();


/* ============ ВАЛИДАЦИЯ ТЕЛЕФОНА ============ */
document.querySelectorAll('input[name="phone"]').forEach(phoneInput => {
    phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^\d+]/g, '');
    });
});


/* ============ УВЕДОМЛЕНИЯ ПОСЛЕ ОТПРАВКИ ============ */
const params = new URLSearchParams(window.location.search);
if (params.has('success')) {
    alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами.');
    history.replaceState(null, '', window.location.pathname);
}
if (params.has('subsuccess')) {
    alert('Вы успешно подписались на рассылку!');
    history.replaceState(null, '', window.location.pathname);
}
if (params.has('error')) {
    alert('Пожалуйста, заполните имя и телефон.');
    history.replaceState(null, '', window.location.pathname);
}