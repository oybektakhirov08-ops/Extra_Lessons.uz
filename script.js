// 1. Загрузка данных репетиторов
const defaultTutors = [
    { id: 1, name: "Амина", age: 24, experience: "3 года", subject: "Математика", price: "80 000 сум" },
    { id: 2, name: "Данияр", age: 30, experience: "7 лет", subject: "Английский", price: "100 000 сум" },
    { id: 3, name: "Мария", age: 28, experience: "5 лет", subject: "Русский", price: "70 000 сум" }
];

let tutors = JSON.parse(localStorage.getItem('tutorsData')) || defaultTutors;

// 2. Функция отрисовки карточек репетиторов
function renderTutors(filter = 'all') {
    const container = document.getElementById("tutors");
    if (!container) return;
    
    container.innerHTML = "";
    const isAdminPage = window.location.pathname.includes("admin.html");

    const filteredTutors = filter === 'all' 
        ? tutors 
        : tutors.filter(t => t.subject === filter);

    filteredTutors.forEach((tutor) => {
        const div = document.createElement("div");
        div.className = "tutor show";
        
        const ageText = tutor.age ? `${tutor.age} лет` : "";
        const expText = tutor.experience || "не указан";

        div.innerHTML = `
            <div class="subject-img" style="font-size: 40px; margin-bottom: 10px;">👤</div>
            <h4>${tutor.name}${ageText ? ', ' + ageText : ''}</h4>
            <p><strong>Предмет:</strong> ${tutor.subject}</p>
            <p><strong>Опыт:</strong> ${expText}</p>
            <p style="color:#1b4a77; font-weight:bold; font-size: 1.1em; margin-top:10px;">${tutor.price}</p>
            ${isAdminPage 
                ? `<button class="delete-btn" onclick="deleteTutor(${tutor.id})">Удалить профиль</button>` 
                : `<a href="order.html?id=${tutor.id}" class="btn" style="text-decoration:none; display:block; text-align:center; margin-top:10px;">Оставить заявку</a>`
            }
        `;
        container.appendChild(div);
    });
}

// 3. Добавление нового репетитора (для админки)
window.addNewTutor = function() {
    const name = document.getElementById("admin-name").value;
    const age = document.getElementById("admin-age").value;
    const exp = document.getElementById("admin-experience").value;
    const subject = document.getElementById("admin-subject").value;
    const price = document.getElementById("admin-price").value;

    if (name && price && age && exp) {
        const newTutor = { id: Date.now(), name, age, experience: exp, subject, price };
        tutors.push(newTutor);
        localStorage.setItem('tutorsData', JSON.stringify(tutors));
        
        // Очистка полей
        document.getElementById("admin-name").value = "";
        document.getElementById("admin-age").value = "";
        document.getElementById("admin-experience").value = "";
        document.getElementById("admin-price").value = "";
        
        renderTutors();
        alert("Репетитор добавлен!");
    } else {
        alert("Заполните все поля!");
    }
};

// 4. Удаление репетитора
window.deleteTutor = function(id) {
    if(confirm("Удалить профиль?")) {
        tutors = tutors.filter(t => t.id !== id);
        localStorage.setItem('tutorsData', JSON.stringify(tutors));
        renderTutors();
    }
};

// 5. Логика для Большого окна информации о предметах
function initSubjectModal() {
    const modal = document.getElementById('subject-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const cards = document.querySelectorAll('.subject-card');

    if (!modal) return;

    // Тексты для каждого предмета
    const extraInfo = {
        "Математика": "Подробный курс подготовки к государственным экзаменам ДТМ. Включает в себя алгебру, геометрию и тригонометрию. Мы разбираем сложные задачи и учим решать тесты быстро и без ошибок.",
        "Английский": "Курсы General English и подготовка к IELTS. Изучаем грамматику, увеличиваем словарный запас и практикуем Speaking. Программа адаптирована под все уровни.",
        "Русский": "Глубокое изучение правил орфографии и пунктуации. Подготовка к диктантам, сочинениям и вступительным экзаменам в ВУЗы.",
        "Химия": "Изучение общей, неорганической и органической химии. Решение химических уравнений и подготовка к поступлению в мед. ВУЗы.",
        "Биология": "Полный курс биологии: анатомия человека, ботаника, зоология и генетика. Наглядные материалы и подготовка к сложным тестам ДТМ.",
        "Физика": "Разбор всех разделов физики от механики до квантовой физики. Учим понимать формулы и решать задачи любого уровня сложности."
    };

    // Открытие модалки по клику на карточку
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h4').innerText;
            modalTitle.innerText = title;
            modalDesc.innerText = extraInfo[title] || "Информация скоро появится...";
            modal.classList.add('active');
        });
    });

    // Закрытие при клике в любое место модалки
    modal.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

// 6. Запуск всех функций при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
    renderTutors();
    initSubjectModal();

    // Фильтр предметов (если есть на странице)
    const subjectSelect = document.getElementById('subjectSelect');
    if (subjectSelect) {
        subjectSelect.addEventListener('change', (e) => {
            renderTutors(e.target.value);
        });
    }
});