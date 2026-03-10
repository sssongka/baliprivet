const recipes = [
    {
        title: "김치찌개",
        description: "한국의 대표적인 찌개 요리. 잘 익은 김치와 돼지고기를 넣어 만듭니다.",
        image: "https://images.unsplash.com/photo-1576223230978-62424b898a2e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ingredients: ["김치 300g", "돼지고기 150g", "두부 1/2모", "대파 1/2대", "물 500ml"],
        instructions: "1. 돼지고기를 볶다가 김치를 넣고 함께 볶습니다. 2. 물을 붓고 끓으면 두부와 대파를 넣고 한소끔 더 끓입니다."
    },
    {
        title: "비빔밥",
        description: "여러 가지 나물과 고기, 계란 등을 밥과 함께 비벼 먹는 음식입니다.",
        image: "https://images.unsplash.com/photo-1596205263045-a4b8f5b3a326?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ingredients: ["밥 1공기", "시금치 50g", "당근 1/4개", "소고기 50g", "계란 1개", "고추장"],
        instructions: "1. 각 재료를 손질하여 볶습니다. 2. 밥 위에 준비된 재료와 계란 후라이를 올리고 고추장과 함께 비벼 먹습니다."
    },
    {
        title: "불고기",
        description: "얇게 썬 소고기를 간장 양념에 재워 볶아 먹는 요리입니다.",
        image: "https://images.unsplash.com/photo-1628345115147-646ea871b0b5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ingredients: ["소고기 300g", "양파 1/2개", "대파 1/2대", "간장, 설탕, 다진 마늘"],
        instructions: "1. 소고기를 양념에 30분간 재웁니다. 2. 양파와 대파를 넣고 함께 볶아냅니다."
    },
    {
        title: "잡채",
        description: "당면과 여러가지 채소, 고기를 간장 양념으로 볶아 만든 잔치 음식입니다.",
        image: "https://plus.unsplash.com/premium_photo-166447268848-1526639945a0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ingredients: ["당면 100g", "시금치 50g", "당근 1/4개", "소고기 50g", "간장, 설탕, 참기름"],
        instructions: "1. 당면을 삶아 찬물에 헹굽니다. 2. 각 재료를 손질하여 볶은 후, 모든 재료를 함께 버무립니다."
    }
];

class RecipeCard extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'recipe-card');

        const image = document.createElement('img');
        image.setAttribute('src', this.getAttribute('image'));
        image.setAttribute('alt', this.getAttribute('title'));

        const title = document.createElement('h3');
        title.textContent = this.getAttribute('title');

        const description = document.createElement('p');
        description.textContent = this.getAttribute('description');

        const ingredientsTitle = document.createElement('h4');
        ingredientsTitle.textContent = '재료';

        const ingredients = document.createElement('ul');
        const ingredientsList = this.getAttribute('ingredients').split(',');
        ingredientsList.forEach(ingredient => {
            const li = document.createElement('li');
            li.textContent = ingredient;
            ingredients.appendChild(li);
        });

        const instructionsTitle = document.createElement('h4');
        instructionsTitle.textContent = '만드는 법';

        const instructions = document.createElement('p');
        instructions.textContent = this.getAttribute('instructions');

        const style = document.createElement('style');
        style.textContent = `
            .recipe-card {
                background-color: var(--card-background, white);
                border-radius: 8px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                overflow: hidden;
                transition: transform 0.2s;
            }
            .recipe-card:hover {
                transform: translateY(-5px);
            }
            img {
                width: 100%;
                height: 200px;
                object-fit: cover;
            }
            h3, p, h4, ul {
                padding: 0 1rem;
            }
            ul {
                padding-left: 2rem;
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(image);
        wrapper.appendChild(title);
        wrapper.appendChild(description);
        wrapper.appendChild(ingredientsTitle);
        wrapper.appendChild(ingredients);
        wrapper.appendChild(instructionsTitle);
        wrapper.appendChild(instructions);
    }
}

customElements.define('recipe-card', RecipeCard);

document.addEventListener('DOMContentLoaded', () => {
    const recipeOfTheDayContainer = document.getElementById('recipe-of-the-day-container');
    const recipeListContainer = document.getElementById('recipe-list-container');

    const recipeOfTheDayIndex = Math.floor(Math.random() * recipes.length);
    const recipeOfTheDay = recipes[recipeOfTheDayIndex];

    const recipeOfTheDayCard = document.createElement('recipe-card');
    recipeOfTheDayCard.setAttribute('title', recipeOfTheDay.title);
    recipeOfTheDayCard.setAttribute('description', recipeOfTheDay.description);
    recipeOfTheDayCard.setAttribute('image', recipeOfTheDay.image);
    recipeOfTheDayCard.setAttribute('ingredients', recipeOfTheDay.ingredients.join(','));
    recipeOfTheDayCard.setAttribute('instructions', recipeOfTheDay.instructions);
    recipeOfTheDayContainer.appendChild(recipeOfTheDayCard);

    recipes.forEach((recipe, index) => {
        if (index !== recipeOfTheDayIndex) {
            const recipeCard = document.createElement('recipe-card');
            recipeCard.setAttribute('title', recipe.title);
            recipeCard.setAttribute('description', recipe.description);
            recipeCard.setAttribute('image', recipe.image);
            recipeCard.setAttribute('ingredients', recipe.ingredients.join(','));
            recipeCard.setAttribute('instructions', recipe.instructions);
            recipeListContainer.appendChild(recipeCard);
        }
    });
});
