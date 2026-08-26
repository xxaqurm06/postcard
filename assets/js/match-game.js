document.addEventListener('DOMContentLoaded', () => {

    const itemsData = [
        { id: 'mom',    photo: 'assets/images/gallery/mom.jpg',    author: 'Мама',    text: 'Юляшка, очень тебя люблю! Целую!' },
        { id: 'dad',    photo: 'assets/images/gallery/dad.jpg',    author: 'Папа',    text: 'Будь всегда сытой и довольной!' },
        { id: 'egor',   photo: 'assets/images/gallery/egor.jpg',   author: 'Егор',   text: 'С днем рождения, моя нежный бегемотик))))!!!' },
        { id: 'miron',  photo: 'assets/images/gallery/miron.jpg',  author: 'Мирон',  text: 'Пусть жизнь дарит тебе только любовь, счастье и радость! Мы тебя любим!' },
        { id: 'anton',  photo: 'assets/images/gallery/anton.jpg',  author: 'Антон',  text: 'С днем рождения, сестра!' },
        { id: 'grandma',photo: 'assets/images/gallery/grandma.jpg', author: 'Баба Люба', text: 'Всего самого хорошего и прекрасного!' },
        { id: 'ted',    photo: 'assets/images/gallery/ted.jpg',    author: 'Тэд',    text: 'Wrooouwrooowwooowhhhkk' }
    ];

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    let photos = itemsData.map(item => ({ ...item }));
    let texts = itemsData.map(item => ({ ...item }));
    shuffle(photos);
    shuffle(texts);

    const photosRow = document.getElementById('photosRow');
    const textsRow = document.getElementById('textsRow');
    const progressEl = document.getElementById('progress');
    const collectedCards = document.getElementById('collectedCards');

    // Отрисовка фото
    photos.forEach(item => {
        const div = document.createElement('div');
        div.className = 'photo-item';
        div.dataset.id = item.id;
        div.innerHTML = `<img src="${item.photo}" alt="Фото">`;
        photosRow.appendChild(div);
    });

    // Отрисовка текстов
    texts.forEach(item => {
        const div = document.createElement('div');
        div.className = 'text-item';
        div.dataset.id = item.id;
        div.innerHTML = `
            <div class="author-name">${item.author}</div>
            <div class="message-text">${item.text}</div>
        `;
        textsRow.appendChild(div);
    });

    // Состояние
    let selectedPhoto = null;
    let selectedText = null;
    let matchedCount = 0;
    const totalPairs = itemsData.length;

    function updateProgress() {
        progressEl.textContent = `Сопоставлено: ${matchedCount} / ${totalPairs}`;
    }

    // ---- Функция создания собранной карточки ----
    function createCollectedCard(photoEl, textEl) {
        const id = photoEl.dataset.id;
        const item = itemsData.find(i => i.id === id);
        if (!item) return;

        const card = document.createElement('div');
        card.className = 'collected-card';
        card.innerHTML = `
            <img src="${item.photo}" alt="Фото" class="card-photo">
            <div class="card-info">
                <div class="card-author">${item.author}</div>
                <div class="card-text">${item.text}</div>
            </div>
        `;
        collectedCards.appendChild(card);

        // Удаляем элементы из рядов
        photoEl.remove();
        textEl.remove();
    }

    // ---- Обработка кликов (как раньше, но вместо matchPair вызываем createCollectedCard) ----
    photosRow.addEventListener('click', (e) => {
        const photoItem = e.target.closest('.photo-item');
        if (!photoItem) return;
        // Если элемент уже удалён (может быть, его нет в DOM) – игнорируем
        if (!photoItem.parentNode) return;

        if (selectedText) {
            const photoId = photoItem.dataset.id;
            const textId = selectedText.dataset.id;
            if (photoId === textId) {
                // Правильно! Создаём карточку и удаляем оба элемента
                createCollectedCard(photoItem, selectedText);
                // Сбрасываем выделение
                selectedText = null;
                selectedPhoto = null;
            } else {
                // Неверно – снимаем выделение
                if (selectedText) {
                    selectedText.classList.remove('selected');
                    selectedText = null;
                }
                if (selectedPhoto) {
                    selectedPhoto.classList.remove('selected');
                    selectedPhoto = null;
                }
                photoItem.style.borderColor = '#f44336';
                setTimeout(() => photoItem.style.borderColor = 'transparent', 400);
            }
            // Увеличиваем счётчик и обновляем прогресс внутри createCollectedCard
            // Но там мы не знаем о matchedCount, поэтому добавим инкремент в createCollectedCard
            // Сделаем так: createCollectedCard будет вызывать updateProgress
            return;
        }

        // Выбираем фото
        if (selectedPhoto) {
            selectedPhoto.classList.remove('selected');
        }
        photoItem.classList.add('selected');
        selectedPhoto = photoItem;
    });

    textsRow.addEventListener('click', (e) => {
        const textItem = e.target.closest('.text-item');
        if (!textItem) return;
        if (!textItem.parentNode) return;

        if (selectedPhoto) {
            const photoId = selectedPhoto.dataset.id;
            const textId = textItem.dataset.id;
            if (photoId === textId) {
                createCollectedCard(selectedPhoto, textItem);
                selectedPhoto.classList.remove('selected');
                textItem.classList.remove('selected');
                selectedPhoto = null;
                selectedText = null;
            } else {
                if (selectedPhoto) {
                    selectedPhoto.classList.remove('selected');
                    selectedPhoto = null;
                }
                if (selectedText) {
                    selectedText.classList.remove('selected');
                    selectedText = null;
                }
                textItem.style.borderColor = '#f44336';
                setTimeout(() => textItem.style.borderColor = 'transparent', 400);
            }
            return;
        }

        if (selectedText) {
            selectedText.classList.remove('selected');
        }
        textItem.classList.add('selected');
        selectedText = textItem;
    });

    // Переопределяем createCollectedCard, чтобы обновлять прогресс
    const originalCreate = createCollectedCard;
    createCollectedCard = function(photoEl, textEl) {
        originalCreate(photoEl, textEl);
        matchedCount++;
        updateProgress();
    };

    // Инициализация
    updateProgress();
});