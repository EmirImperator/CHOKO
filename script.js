document.addEventListener('DOMContentLoaded', () => {
    // Получение элементов DOM
    const loginForm = document.getElementById('login-form');
    const loginContainer = document.getElementById('login-container');
    const cabinetContainer = document.getElementById('cabinet-container');
    const logoutButton = document.getElementById('logout-button');
    const errorMessage = document.getElementById('error-message');
    
    // Элементы для отображения данных пользователя
    const userNameDisplay = document.getElementById('user-name-display');
    const userEmailDisplay = document.getElementById('user-email-display');

    let usersData = null; // Изменено на null для явного указания, что данные ещё не загружены

    /**
     * Загружает и парсит данные пользователей из users.json.
     * @returns {Promise<void>}
     */
    async function loadUsersData() {
        try {
            // Использование fetch для получения данных
            const response = await fetch('users.json');
            
            // Проверка статуса HTTP-ответа
            if (!response.ok) {
                // Выбрасываем ошибку с полезной информацией
                throw new Error(`Ошибка загрузки: ${response.status} ${response.statusText}`);
            }
            
            // Парсинг JSON в JavaScript-объект
            usersData = await response.json();
            console.log('Данные пользователей загружены:', usersData);
        } catch (error) {
            console.error('Ошибка при загрузке users.json:', error);
            // Уведомление пользователя об ошибке
            errorMessage.textContent = 'Ошибка загрузки данных. Проверьте консоль.';
            // Устанавливаем usersData в пустой массив, чтобы предотвратить ошибки в handleLogin
            usersData = []; 
        }
    }

    /**
     * Обрабатывает отправку формы входа.
     * @param {Event} event Событие отправки формы.
     */
    function handleLogin(event) {
        event.preventDefault(); 

        // Если данные не загружены, выводим ошибку и прекращаем выполнение
        if (!usersData) {
            errorMessage.textContent = 'Данные пользователей еще не загружены. Пожалуйста, подождите.';
            console.warn('Попытка входа до загрузки данных.');
            return;
        }

        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;

        // Поиск пользователя по логину и паролю
        const user = usersData.find(u => 
            u.username === usernameInput && u.password === passwordInput
        );

        if (user) {
            // Успешный вход
            console.log('Вход успешен для:', user.name);
            errorMessage.textContent = '';
            
            // Отображение данных пользователя
            userNameDisplay.textContent = user.name;
            userEmailDisplay.textContent = user.email;

            // Переключение интерфейса
            loginContainer.classList.add('hidden');
            cabinetContainer.classList.remove('hidden');
        } else {
            // Ошибка входа
            errorMessage.textContent = 'Неверный логин или пароль.';
            console.log('Ошибка входа: Неверные учетные данные.');
        }
    }

    /**
     * Обрабатывает выход пользователя.
     */
    function handleLogout() {
        // Очистка формы входа
        document.getElementById('login-form').reset();
        
        // Переключение интерфейса обратно на форму входа
        cabinetContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        console.log('Пользователь вышел.');
    }

    /**
     * Инициализация приложения: загрузка данных и установка обработчиков событий.
     */
    async function initializeApp() {
        await loadUsersData(); // ОЖИДАЕМ загрузки данных

        // Установка обработчиков событий ТОЛЬКО ПОСЛЕ загрузки данных
        loginForm.addEventListener('submit', handleLogin);
        logoutButton.addEventListener('click', handleLogout);
    }

    initializeApp();
});