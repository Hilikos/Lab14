// js/main.js

// --- ЛОГИКА ТЕМЫ (Dark/Light) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');
const htmlElement = document.documentElement;

// Проверяем сохраненную тему или системные настройки
if (localStorage.getItem('theme') === 'dark' || 
   (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    htmlElement.classList.add('dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
} else {
    htmlElement.classList.remove('dark');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

// Обработчик клика по кнопке темы
themeToggleBtn.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    
    if (htmlElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});


// --- ЛОГИКА СМЕНЫ ИЗОБРАЖЕНИЙ ---
const heroImage = document.getElementById('hero-image');
const images = [
    // Картинка 1 (Кодинг)
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    // Картинка 2 (Рабочее место)
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    // Картинка 3 (Абстракция)
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

let currentImageIndex = 0;
const changeInterval = 5000; // 5000 мс = 5 секунд

function changeImage() {
    // Эффект исчезновения
    heroImage.style.opacity = 0;
    
    setTimeout(() => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        heroImage.src = images[currentImageIndex];
        // Эффект появления
        heroImage.style.opacity = 1;
    }, 300); // Ждем 300мс, пока картинка "исчезнет", меняем src и показываем обратно
}

// Автоматическая смена
let sliderInterval = setInterval(changeImage, changeInterval);

// Смена по клику
heroImage.addEventListener('click', () => {
    // Сбрасываем таймер, чтобы не переключилось сразу после клика
    clearInterval(sliderInterval);
    changeImage();
    // Запускаем таймер снова
    sliderInterval = setInterval(changeImage, changeInterval);
});