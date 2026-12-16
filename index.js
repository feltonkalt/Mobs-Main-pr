const Animal = [
    {
        name: 'Аксолотль', health: 14, biom: 'Водный',
        behaviour: 'Дружелюбное',
        classification: 'Водный моб', chanceMeet: 25, img: 'images/Axolotl_Idle_Floor_Underwater.gif'
    },
    {
        name: 'Пчела', health: 10, biom: 'Горные луга',
        behaviour: 'Нейтральное',
        classification: 'Членистоногое', chanceMeet: 100, img: 'images/Bee_JE1.gif'
    },
    {
        name: 'Лиса', health: 10, biom: 'Тайга',
        behaviour: 'Дружелюбное',
        classification: 'Животное', chanceMeet: 80, img: 'images/Fox_JE1_BE1.png'
    },
];

const behaviourFriendly = document.getElementById('BehaviorFriendly');
const biomWater = document.getElementById('BiomWater');
const biomMountainous = document.getElementById('BiomMountainous');
const biomForest = document.getElementById('BiomForest');

const minimumChanceInput = document.getElementById('MinimumChanceInput');
const maxChanceInput = document.getElementById('MaxChanceInput');
const chanceInputBtn = document.getElementById('ChanceInputBtn');

const searchItemInp = document.getElementById('SearchItemInp');
const searchBtn = document.getElementById('SearchBtn');

const cardsUl = document.getElementById('CardsUl');

const AddBtn = document.getElementById('AddBtn');
const addNewCard = document.getElementById('AddNewCard');

renderCards();

behaviourFriendly.addEventListener('change', () => {
    renderCards();
});

biomWater.addEventListener('change', () => {
    renderCards();
});

biomMountainous.addEventListener('change', () => {
    renderCards();
});

biomForest.addEventListener('change', () => {
    renderCards();
});

chanceInputBtn.addEventListener('click', () => {
    renderCards();
});

searchBtn.addEventListener('click', () => {
    renderCards();
});

AddBtn.addEventListener('click', () => {
    if (addNewCard.children.length > 0) return;
    addCardFunc();
});

function renderCards() {
    cardsUl.innerHTML = '';

    const maxChanceInputVal = +maxChanceInput.value;
    const searchItemInpVal = searchItemInp.value.trim();

    let FilteredAnimal = Animal.filter((animal) => {
        if (behaviourFriendly.checked && animal.behaviour !== 'Дружелюбное') {
            return false;
        }
        return true;
    });

    FilteredAnimal = FilteredAnimal.filter((animal) => {
        if (biomMountainous.checked && animal.biom !== 'Горные луга') {
            return false;
        }
        if (biomWater.checked && animal.biom !== 'Водный') {
            return false;
        }
        if (biomForest.checked && animal.biom !== 'Тайга') {
            return false;
        }
        return true;
    });

    FilteredAnimal = FilteredAnimal.filter((animal) => {
        if (minimumChanceInput.value !== '' && animal.chanceMeet < +minimumChanceInput.value) {
            return false;
        }
        if (maxChanceInput.value !== '' && animal.chanceMeet > +maxChanceInput.value) {
            return false;
        }
        return true;
    });

    FilteredAnimal = FilteredAnimal.filter((animal) => {
        if (searchItemInpVal !== '' && searchItemInpVal !== animal.name) {
            return false;
        }
        return true;
    });

    FilteredAnimal.forEach((card) => {
        const item = document.createElement('div');
        item.className = 'DivItem';
        item.width = 170;

        const imgCard = document.createElement('img');
        imgCard.className = 'ImgCard';
        imgCard.src = card.img;
        imgCard.width = 100;
        imgCard.height = 100;

        const divtext = document.createElement('div');
        divtext.className = 'DivText';

        const tittleCard = document.createElement('h1');
        tittleCard.className = 'TittleCard';
        tittleCard.textContent = card.name;

        const healthCard = document.createElement('p');
        healthCard.className = 'HealthCard';
        healthCard.textContent = `Здоровье: ${card.health}`;

        const biomCard = document.createElement('p');
        biomCard.className = 'BiomCard';
        biomCard.textContent = `Биом: ${card.biom}`;

        divtext.append(tittleCard, healthCard, biomCard);
        item.append(imgCard, divtext);
        cardsUl.append(item);
    });
}

function addCardFunc() {
    const itemNew = document.createElement('div');
    itemNew.className = 'itemNew';

    const h1AddCard = document.createElement('h1');
    h1AddCard.className = 'h1AddCard';
    h1AddCard.textContent = 'Добавление новой карточки';

    const divForInformationTittle = document.createElement('div');
    divForInformationTittle.className = 'divForInformation';

    const pTittle = document.createElement('p');
    pTittle.className = 'pAddCard';
    pTittle.textContent = 'Введите название моба';

    const inputTittle = document.createElement('input');
    inputTittle.className = 'inputNewCard';

    const divForInformationHealth = document.createElement('div');
    divForInformationHealth.className = 'divForInformation';

    const pHealth = document.createElement('p');
    pHealth.className = 'pAddCard';
    pHealth.textContent = 'Введите кол-во здоровья моба';

    const inputHealth = document.createElement('input');
    inputHealth.className = 'inputNewCard';

    const DivForSelect = document.createElement('div');
    DivForSelect.className = 'SelectNewCard';

    const pBiom = document.createElement('p');
    pBiom.className = 'pAddCard';
    pBiom.textContent = 'Выберите биом обитания моба';

    const BiomSelect = document.createElement('select');
    const optionsData = ['Водный', 'Горные луга', 'Тайга'];

    optionsData.forEach(text => {
        const option = new Option(text, text);
        BiomSelect.add(option);
    });

    const divForBehaviour = document.createElement('div');
    divForBehaviour.className = 'divForBehaviour';

    const pbehaviour = document.createElement('p');
    pbehaviour.textContent = 'Выберите поведение';
    pbehaviour.className = 'pAddCard';

    const behaviourSelect = document.createElement('select');
    const optionsDataBehaviour = ['Дружелюбное', 'Нейтральное', 'Враждебное'];
    optionsDataBehaviour.forEach(text => {
        const option = new Option(text, text);
        behaviourSelect.add(option);
    });

    const classificationDiv = document.createElement('div');
    classificationDiv.className = 'classificationDiv';

    const pClassification = document.createElement('p');
    pClassification.textContent = 'Выберите класс';
    pClassification.className = 'pAddCard';

    const classificationSelect = document.createElement('select');
    const optionsDataClassification = ['Водный моб', 'Членистоногое', 'Животное'];
    optionsDataClassification.forEach(text => {
        const option = new Option(text, text);
        classificationSelect.add(option);
    });

    const divForInformationChance = document.createElement('div');
    divForInformationChance.className = 'divForInformation';

    const pchanceMeet = document.createElement('p');
    pchanceMeet.className = 'pAddCard';
    pchanceMeet.textContent = 'Введите шанс встретить моба';

    const inpchanceMeet = document.createElement('input');
    inpchanceMeet.className = 'inputNewCard';

    const divForInformationImg = document.createElement('div');
    divForInformationImg.className = 'divForInformation';

    const pImg = document.createElement('p');
    pImg.className = 'pAddCard';
    pImg.textContent = 'Вставьте ссылку на картинку';

    const inpImg = document.createElement('input');
    inpImg.className = 'inputNewCard';

    const AddbtnC = document.createElement('button');
    AddbtnC.className = 'AddbtnC';
    AddbtnC.textContent = 'Добавить';
    AddbtnC.addEventListener('click', () => {
        const newAnimal = {
            name: inputTittle.value.trim(),
            health: +inputHealth.value,
            biom: BiomSelect.value,
            behaviour: behaviourSelect.value,
            classification: classificationSelect.value,
            chanceMeet: +inpchanceMeet.value,
            img: inpImg.value.trim()
        };

        if (!newAnimal.name || !newAnimal.img) {
            alert('Заполните название и ссылку на картинку');
            return;
        }

        Animal.push(newAnimal);
        addNewCard.innerHTML = '';
        renderCards();
    });

    divForInformationTittle.append(pTittle, inputTittle);
    divForInformationHealth.append(pHealth, inputHealth);
    divForInformationChance.append(pchanceMeet, inpchanceMeet);
    divForInformationImg.append(pImg, inpImg);

    DivForSelect.append(pBiom, BiomSelect);
    divForBehaviour.append(pbehaviour, behaviourSelect);
    classificationDiv.append(pClassification, classificationSelect);

    itemNew.append(
        h1AddCard, divForInformationTittle, divForInformationHealth,
        divForInformationChance, divForInformationImg,
        DivForSelect, divForBehaviour, classificationDiv, AddbtnC
    );

    addNewCard.append(itemNew);
}