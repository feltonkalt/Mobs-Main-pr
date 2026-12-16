const Animal = [
    {
        name: 'Аксолотль', health: 14, biom: 'Водный',
        behaviour: 'Дружелюбное', decsription: 'это дружелюбный моб, обитающий в воде',
        classification: 'Водный моб', chanceMeet: 25, img: 'images/Axolotl_Idle_Floor_Underwater.gif'
    },
    {
        name: 'Пчела', health: 10, biom: 'Горные луга',
        behaviour: 'Нейтральное', decsription: ' летающий нейтральный моб, живущий в ульях и пчелиных гнёздах. Игрока, спровоцировавшего пчелу, атакует рой, который отравляет его',
        classification: 'Членистоногое', chanceMeet: 100, img: 'images/Bee_JE1.gif'
    },
    {
        name: 'Лиса', health: 10, biom: 'Тайга',
        behaviour: 'Дружелюбное', decsription: 'это дружночной нейтральный моб, который спаунится в биомах тайги, подзолистой тайги и заснеженной тайгиелюбный моб, обитающий в воде',
        classification: 'Животное', chanceMeet: 80, img: 'images/Fox_JE1_BE1.png'
    },
];
//checkbox
const behaviourFriendly = document.getElementById('BehaviorFriendly');
const biomWater = document.getElementById('BiomWater');
const biomMountainous = document.getElementById('BiomMountainous');
const biomForest = document.getElementById('BiomForest');

//inputChance
const minimumChanceInput = document.getElementById('MinimumChanceInput');
const maxChanceInput = document.getElementById('MaxChanceInput');
const chanceInputBtn = document.getElementById('ChanceInputBtn');

//search
const searchItemInp = document.getElementById('SearchItemInp');
const searchBtn = document.getElementById('SearchBtn');

const cardsUl = document.getElementById('CardsUl');

//addCard
const AddBtn = document.getElementById('AddBtn');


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



function renderCards() {
    cardsUl.innerHTML = '';

    const maxChanceInputVal = +maxChanceInput.value;
    console.log(maxChanceInputVal)

    const searchItemInpVal = searchItemInp.value.trim();

    let FilteredAnimal = Animal.filter((animal, index) => {
        if (behaviourFriendly.checked) {
            return Animal[index].behaviour == 'Дружелюбное';
        }
        else {
            return Animal;
        }
    });

    FilteredAnimal = FilteredAnimal.filter((animal, index) => {
        if (biomMountainous.checked) {
            return FilteredAnimal[index].biom === 'Горные луга';
        }
        if (biomWater.checked) {
            return FilteredAnimal[index].biom === 'Водный';
        }
        if (biomForest.checked) {
            console.log(FilteredAnimal[index].biom)
            return FilteredAnimal[index].biom === 'Тайга';
        }
        else {
            return animal;
        }
    });


    FilteredAnimal = FilteredAnimal.filter((animal) => {
        if (minimumChanceInput.value !== '' && animal.chanceMeet < +minimumChanceInput.value) {
            return false;
        }
        if (maxChanceInput.value !== '' && animal.chanceMeet > +maxChanceInput.value) {
            return false;
        }
        else {
            return true;
        }
    });

    FilteredAnimal = FilteredAnimal.filter((animal) => {
        if (searchItemInpVal !== '' && searchItemInpVal !== animal.name) {
            return false;
        }
        else {
            return true;
        }
    })


    FilteredAnimal.forEach((card) => {
        const item = document.createElement('div');
        item.className = 'DivItem';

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

