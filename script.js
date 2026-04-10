/**
 * KATRU.GIRLS PORTFOLIO ENGINE
 * Logic: Navigation, Form Simulation, Sakura Petals Generator
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ПЕРЕМЕННЫЕ ИНИЦИАЛИЗАЦИИ ---
    const navLinks = document.querySelectorAll('.nav-link[data-target]');
    const tabContents = document.querySelectorAll('.tab-content');
    const menuBtn = document.getElementById('menu-trigger');
    const navWrapper = document.querySelector('.nav-wrapper');

    /**
     * 2. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ВКЛАДОК (SPA)
     */
    const switchTab = (targetId) => {
        // Убираем активные классы со всех ссылок и секций
        navLinks.forEach(link => link.classList.remove('active'));
        tabContents.forEach(section => section.classList.remove('active'));

        // Активируем нужные ссылки (в шапке и на кнопках внутри текста)
        const targetLinks = document.querySelectorAll(`[data-target="${targetId}"]`);
        targetLinks.forEach(link => link.classList.add('active'));

        // Показываем целевую секцию
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');

            // Плавный скролл наверх страницы
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Вешаем слушатели кликов на все элементы навигации
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');

            if (targetId) {
                switchTab(targetId);

                // Если мобильное меню открыто — закрываем его после перехода
                if (navWrapper.classList.contains('open')) {
                    navWrapper.classList.remove('open');
                    menuBtn.classList.remove('active');
                }
            }
        });
    });

    /**
     * 3. МОБИЛЬНОЕ МЕНЮ (БУРГЕР)
     */
    if (menuBtn && navWrapper) {
        menuBtn.addEventListener('click', () => {
            navWrapper.classList.toggle('open');
            // Анимация полосок в крестик (настроено в CSS)
            menuBtn.classList.toggle('active');
        });
    }

    /**
     * 4. ОБРАБОТКА ФОРМЫ (Имитация отправки письма)
     */
    const teamForm = document.getElementById('team-form');
    if (teamForm) {
        teamForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = teamForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'SENDING...';
            btn.disabled = true;

            // Имитируем задержку сети
            setTimeout(() => {
                btn.innerText = 'DELIVERED! 🌸';
                btn.style.background = '#ff7eb3';
                btn.style.color = '#fff';

                alert('Thank you! Your message to Aida and Dilnaz has been successfully delivered.');

                teamForm.reset();

                // Возвращаем кнопку в исходное состояние
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 2500);
            }, 1500);
        });
    }

    /**
     * 5. ГЕНЕРАТОР ЛЕПЕСТКОВ САКУРЫ
     * Создает эстетичный фон с падающими лепестками
     */
    const sakuraContainer = document.getElementById('sakura-container');

    function createPetal() {
        if (!sakuraContainer) return;

        const petal = document.createElement('div');
        petal.classList.add('sakura-petal');

        // Рандомный размер лепестка (от 8px до 18px)
        const size = Math.random() * 10 + 8;
        petal.style.width = `${size}px`;
        petal.style.height = `${size * 1.2}px`;

        // Рандомная стартовая позиция по горизонтали (0 - 100% экрана)
        petal.style.left = `${Math.random() * 100}vw`;

        // Рандомная длительность падения и покачивания для естественности
        const fallDuration = Math.random() * 6 + 6; // От 6 до 12 секунд
        const swayDuration = Math.random() * 2 + 2; // От 2 до 4 секунд

        petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;

        // Рандомная прозрачность
        petal.style.opacity = Math.random() * 0.5 + 0.3;

        sakuraContainer.appendChild(petal);

        // Удаляем лепесток из DOM после завершения анимации падения
        // Это предотвращает утечку памяти и зависание браузера
        setTimeout(() => {
            petal.remove();
        }, fallDuration * 1000);
    }

    // Запускаем создание лепестка каждые 400 миллисекунд
    setInterval(createPetal, 400);

    console.log("🌸 KATRU.GIRLS Engine: Online and Blooming.");
});