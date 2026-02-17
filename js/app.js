/**
 * MAPLE MORNING - APP LOGIC
 * Favorites, history-based suggestions, and guide dropdowns.
 */

const recipes = [
    {
        name: "Peameal Bacon Sammy",
        ingredients: ["Peameal Bacon", "Eggs", "Buns", "Cheese", "Black Pepper"],
        steps: [
            "Fry peameal bacon over medium-high heat until edges are crisp.",
            "Cook eggs to your preference.",
            "Toast buns and add a slice of cheese.",
            "Assemble and serve hot."
        ],
        coffee: "Medium roast with balanced acidity to cut through the bacon and yolk."
    },
    {
        name: "Breakfast Poutine",
        ingredients: ["Potatoes", "Cheese Curds", "Gravy", "Eggs", "Black Pepper"],
        steps: [
            "Cube and fry potatoes until golden and crisp.",
            "Top with cheese curds while potatoes are hot.",
            "Pour hot gravy over the bowl.",
            "Finish with a poached or fried egg."
        ],
        coffee: "Dark roast for enough body to match rich gravy and curds."
    },
    {
        name: "Classic Buttermilk Pancakes",
        ingredients: ["Flour", "Milk", "Eggs", "Maple Syrup", "Butter", "Cinnamon", "Vanilla"],
        steps: [
            "Whisk dry ingredients and fold in wet ingredients gently.",
            "Pour onto a hot, lightly buttered pan.",
            "Flip when bubbles rise and edges set.",
            "Serve with butter and warm maple syrup."
        ],
        coffee: "Light roast with bright notes that complement maple sweetness."
    },
    {
        name: "West Coast Bagel",
        ingredients: ["Bagel", "Cream Cheese", "Smoked Salmon", "Onion"],
        steps: [
            "Toast the bagel halves.",
            "Spread cream cheese generously.",
            "Layer smoked salmon and thinly sliced onion.",
            "Add capers or dill if available."
        ],
        coffee: "Cold brew or iced latte for a smooth contrast to salmon richness."
    },
    {
        name: "French Toast",
        ingredients: ["Bread", "Eggs", "Milk", "Butter", "Maple Syrup", "Cinnamon", "Vanilla"],
        steps: [
            "Whisk eggs and milk in a shallow bowl.",
            "Dip bread slices until coated on both sides.",
            "Cook in buttered pan until golden.",
            "Serve with maple syrup."
        ],
        coffee: "Medium roast complements the caramelized toast flavor."
    },
    {
        name: "Breakfast Burrito",
        ingredients: ["Tortilla", "Eggs", "Cheese", "Bell Pepper", "Onion", "Black Pepper", "Chili Flakes"],
        steps: [
            "Saute diced bell pepper and onion until soft.",
            "Scramble eggs and mix with vegetables.",
            "Warm tortilla and fill with egg mix and cheese.",
            "Roll tightly and serve."
        ],
        coffee: "Dark roast balances savory and cheesy flavors."
    },
    {
        name: "Veggie Omelette",
        ingredients: ["Eggs", "Spinach", "Mushrooms", "Cheese", "Onion", "Black Pepper", "Paprika"],
        steps: [
            "Cook mushrooms and onion for 2-3 minutes.",
            "Add spinach and cook until wilted.",
            "Pour beaten eggs into pan and cook gently.",
            "Add cheese, fold, and finish."
        ],
        coffee: "Light roast keeps the meal fresh and bright."
    },
    {
        name: "Avocado Toast",
        ingredients: ["Bread", "Avocado", "Eggs", "Lemon", "Salt", "Black Pepper", "Chili Flakes"],
        steps: [
            "Toast bread until crisp.",
            "Mash avocado with lemon and salt.",
            "Spread avocado on toast.",
            "Top with a fried or poached egg."
        ],
        coffee: "Pour-over coffee works well with the creamy avocado texture."
    },
    {
        name: "Yogurt Parfait",
        ingredients: ["Greek Yogurt", "Granola", "Berries", "Honey"],
        steps: [
            "Add Greek yogurt to a bowl or jar.",
            "Layer granola and berries.",
            "Drizzle honey on top.",
            "Serve chilled."
        ],
        coffee: "Iced coffee pairs nicely with this light breakfast."
    },
    {
        name: "Overnight Oats",
        ingredients: ["Oats", "Milk", "Chia Seeds", "Banana", "Honey"],
        steps: [
            "Mix oats, milk, and chia seeds in a jar.",
            "Refrigerate overnight.",
            "Top with sliced banana and honey in the morning.",
            "Eat cold or warm briefly."
        ],
        coffee: "Cold brew keeps this quick breakfast smooth and easy."
    },
    {
        name: "Breakfast Quesadilla",
        ingredients: ["Tortilla", "Eggs", "Cheese", "Salsa", "Chili Flakes"],
        steps: [
            "Scramble eggs until softly set.",
            "Fill tortilla with eggs, cheese, and salsa.",
            "Fold and toast in a pan until crisp.",
            "Slice and serve."
        ],
        coffee: "Medium-dark roast stands up to salsa and melted cheese."
    },
    {
        name: "Banana Pancakes",
        ingredients: ["Banana", "Eggs", "Flour", "Milk", "Butter"],
        steps: [
            "Mash banana and whisk with eggs and milk.",
            "Fold in flour to make batter.",
            "Cook in buttered pan until bubbles form.",
            "Flip and finish until golden."
        ],
        coffee: "Light roast highlights the natural banana sweetness."
    },
    {
        name: "Egg and Cheese Bagel",
        ingredients: ["Bagel", "Eggs", "Cheese", "Butter"],
        steps: [
            "Toast bagel halves.",
            "Cook egg to desired texture.",
            "Add cheese so it melts over egg.",
            "Assemble and serve hot."
        ],
        coffee: "Classic medium roast makes this an easy daily breakfast."
    },
    {
        name: "Breakfast Hash",
        ingredients: ["Potatoes", "Eggs", "Bell Pepper", "Onion", "Sausage", "Paprika", "Black Pepper"],
        steps: [
            "Brown diced potatoes until crispy.",
            "Add sausage, onion, and bell pepper.",
            "Cook until vegetables are tender.",
            "Top with eggs and finish."
        ],
        coffee: "Bold dark roast complements the hearty hash."
    },
    {
        name: "Smoked Salmon Scramble",
        ingredients: ["Eggs", "Smoked Salmon", "Cream Cheese", "Onion"],
        steps: [
            "Whisk eggs and scramble over low heat.",
            "Fold in cream cheese for richness.",
            "Add smoked salmon and thin onion at the end.",
            "Serve immediately."
        ],
        coffee: "Smooth latte balances the saltiness of salmon."
    },
    {
        name: "Ham and Cheese Croissant",
        ingredients: ["Croissant", "Ham", "Cheese", "Butter"],
        steps: [
            "Slice croissant and add ham and cheese.",
            "Brush lightly with butter.",
            "Warm in oven or pan until cheese melts.",
            "Serve warm."
        ],
        coffee: "Medium roast complements buttery pastry layers."
    },
    {
        name: "Breakfast Smoothie Bowl",
        ingredients: ["Banana", "Berries", "Greek Yogurt", "Granola", "Honey"],
        steps: [
            "Blend banana, berries, and yogurt until thick.",
            "Pour into a bowl.",
            "Top with granola and honey.",
            "Serve immediately."
        ],
        coffee: "A bright light roast balances fruit-forward flavors."
    },
    {
        name: "Simple Oatmeal Bowl",
        ingredients: ["Oats", "Milk", "Banana", "Honey"],
        steps: [
            "Cook oats with milk until creamy.",
            "Top with banana slices.",
            "Drizzle with honey.",
            "Serve warm."
        ],
        coffee: "Medium roast keeps this cozy breakfast balanced."
    },
    {
        name: "Shakshuka Toast Plate",
        ingredients: ["Eggs", "Tomatoes", "Onion", "Bell Pepper", "Bread", "Cumin", "Paprika", "Chili Flakes"],
        steps: [
            "Saute onion and bell pepper until soft.",
            "Add crushed tomatoes and simmer 5-7 minutes.",
            "Crack eggs into sauce and cover until set.",
            "Serve with toasted bread."
        ],
        coffee: "A medium-dark roast complements the rich tomato base."
    },
    {
        name: "Spinach Feta Wrap",
        ingredients: ["Tortilla", "Eggs", "Spinach", "Cheese", "Onion", "Oregano", "Black Pepper"],
        steps: [
            "Cook onion and spinach in a lightly oiled pan.",
            "Add beaten eggs and scramble until just set.",
            "Add cheese and let it melt.",
            "Wrap in a warm tortilla and serve."
        ],
        coffee: "A bright pour-over balances the savory feta-style flavor."
    },
    {
        name: "Apple Cinnamon Oats",
        ingredients: ["Oats", "Milk", "Apple", "Honey", "Butter", "Cinnamon", "Nutmeg"],
        steps: [
            "Dice apple and saute with a little butter.",
            "Cook oats with milk until thick.",
            "Fold in cooked apple and honey.",
            "Serve warm with extra apple on top."
        ],
        coffee: "Light roast highlights the sweet apple notes."
    },
    {
        name: "Turkey Breakfast Sandwich",
        ingredients: ["Bread", "Eggs", "Cheese", "Onion", "Butter", "Turkey", "Black Pepper", "Garlic Powder"],
        steps: [
            "Toast bread with a light spread of butter.",
            "Cook egg and onion in the same pan.",
            "Layer egg, cheese, and warm turkey slices.",
            "Close sandwich and serve hot."
        ],
        coffee: "Classic medium roast keeps this sandwich balanced."
    },
    {
        name: "Berry French Toast Roll-Up",
        ingredients: ["Bread", "Eggs", "Milk", "Berries", "Butter"],
        steps: [
            "Flatten bread slices and add mashed berries.",
            "Roll tightly and dip in egg-milk mixture.",
            "Cook in buttered pan until golden on all sides.",
            "Serve warm."
        ],
        coffee: "A light roast complements berry sweetness."
    },
    {
        name: "Savory Potato Egg Bowl",
        ingredients: ["Potatoes", "Eggs", "Spinach", "Onion", "Cheese", "Paprika"],
        steps: [
            "Cook diced potatoes until crisp and golden.",
            "Add onion and spinach; cook until wilted.",
            "Crack eggs in and scramble gently.",
            "Top with cheese and serve."
        ],
        coffee: "Dark roast stands up to the hearty potato base."
    },
    {
        name: "Peanut Banana Toast",
        ingredients: ["Bread", "Banana", "Honey", "Butter", "Cinnamon"],
        steps: [
            "Toast bread and spread a thin layer of butter.",
            "Top with sliced banana.",
            "Drizzle honey over the top.",
            "Serve immediately."
        ],
        coffee: "Cold brew gives a smooth contrast to sweet toast."
    },
    {
        name: "Masala Scrambled Eggs",
        ingredients: ["Eggs", "Onion", "Tomatoes", "Butter", "Turmeric", "Cumin", "Coriander", "Black Pepper"],
        steps: [
            "Saute onion and tomatoes in butter until soft.",
            "Add turmeric, cumin, coriander, and black pepper.",
            "Pour in beaten eggs and scramble gently.",
            "Serve hot with toast."
        ],
        coffee: "Bold medium roast works well with warm spice notes."
    }
];

const coffeeGuide = [
    {
        name: "Espresso",
        ingredients: ["18g fine coffee", "Hot water"],
        method: ["Dose and tamp coffee.", "Pull 25-30 second shot.", "Serve immediately."]
    },
    {
        name: "Americano",
        ingredients: ["1 espresso shot", "Hot water"],
        method: ["Pull espresso shot.", "Add 120-180 ml hot water.", "Adjust strength to taste."]
    },
    {
        name: "Cappuccino",
        ingredients: ["1 espresso shot", "Steamed milk", "Milk foam"],
        method: ["Pull espresso shot.", "Steam milk with airy foam.", "Pour equal milk and foam."]
    },
    {
        name: "Latte",
        ingredients: ["1 espresso shot", "Steamed milk", "Thin foam"],
        method: ["Pull espresso shot.", "Steam milk smooth and glossy.", "Pour milk and finish with light foam."]
    },
    {
        name: "Flat White",
        ingredients: ["2 ristretto shots", "Microfoam milk"],
        method: ["Pull short double shot.", "Steam milk with fine microfoam.", "Pour with minimal foam cap."]
    },
    {
        name: "Mocha",
        ingredients: ["1 espresso shot", "Chocolate", "Steamed milk"],
        method: ["Mix espresso with chocolate.", "Add steamed milk.", "Top with cocoa if desired."]
    },
    {
        name: "Macchiato",
        ingredients: ["1 espresso shot", "Small milk foam"],
        method: ["Pull espresso shot.", "Add spoon of foam.", "Serve short."]
    },
    {
        name: "Pour Over",
        ingredients: ["20g medium coffee", "320g hot water"],
        method: ["Rinse filter.", "Bloom coffee 30 seconds.", "Pour slowly in circles until 320g."]
    },
    {
        name: "French Press",
        ingredients: ["30g coarse coffee", "500ml hot water"],
        method: ["Add coffee and water.", "Steep 4 minutes.", "Press plunger and serve."]
    },
    {
        name: "Cold Brew",
        ingredients: ["80g coarse coffee", "1L cold water"],
        method: ["Combine coffee and water.", "Steep 12-16 hours chilled.", "Filter and serve over ice."]
    },
    {
        name: "Turkish Coffee",
        ingredients: ["Fine coffee", "Water", "Sugar optional"],
        method: ["Mix in cezve.", "Heat until foam rises.", "Pour without filtering."]
    },
    {
        name: "Affogato",
        ingredients: ["Vanilla ice cream", "1 espresso shot"],
        method: ["Scoop ice cream in cup.", "Pour hot espresso over top.", "Serve immediately."]
    }
];

const smoothieGuide = [
    {
        name: "Strawberry Banana",
        ingredients: ["Banana", "Strawberries", "Milk", "Yogurt"],
        method: ["Add all ingredients to blender.", "Blend until smooth.", "Serve cold."]
    },
    {
        name: "Green Smoothie",
        ingredients: ["Spinach", "Banana", "Apple", "Water"],
        method: ["Blend spinach and water first.", "Add fruit.", "Blend until creamy."]
    },
    {
        name: "Mango Lassi",
        ingredients: ["Mango", "Yogurt", "Milk", "Honey"],
        method: ["Blend mango and yogurt.", "Add milk and honey.", "Serve chilled."]
    },
    {
        name: "Berry Protein",
        ingredients: ["Mixed berries", "Protein powder", "Milk", "Greek yogurt"],
        method: ["Add liquids first.", "Add berries and powder.", "Blend 30-45 seconds."]
    },
    {
        name: "Peanut Butter Banana",
        ingredients: ["Banana", "Peanut butter", "Milk", "Oats"],
        method: ["Blend oats and milk briefly.", "Add banana and peanut butter.", "Blend smooth."]
    },
    {
        name: "Tropical",
        ingredients: ["Pineapple", "Mango", "Orange juice", "Ice"],
        method: ["Add fruit and juice.", "Add ice.", "Blend until frosty."]
    },
    {
        name: "Chocolate Date",
        ingredients: ["Cocoa", "Dates", "Banana", "Milk"],
        method: ["Soak dates if hard.", "Blend all ingredients.", "Serve thick and cold."]
    },
    {
        name: "Avocado Citrus",
        ingredients: ["Avocado", "Orange", "Lime", "Water"],
        method: ["Add avocado and citrus flesh.", "Add water.", "Blend until silky."]
    },
    {
        name: "Oat Breakfast Smoothie",
        ingredients: ["Banana", "Oats", "Milk", "Honey"],
        method: ["Blend oats and milk first.", "Add banana and honey.", "Blend until creamy."]
    },
    {
        name: "Coffee Banana Shake",
        ingredients: ["Banana", "Cold coffee", "Milk", "Ice"],
        method: ["Add all ingredients to blender.", "Blend until frothy.", "Serve immediately."]
    }
];

const bakeryGuide = [
    {
        name: "Classic Croissant",
        ingredients: ["Flour", "Butter", "Yeast", "Milk", "Sugar", "Salt"],
        method: ["Prepare enriched dough.", "Laminate with cold butter.", "Shape, proof, and bake until flaky."]
    },
    {
        name: "Blueberry Muffin",
        ingredients: ["Flour", "Sugar", "Eggs", "Butter", "Milk", "Blueberries"],
        method: ["Mix wet and dry separately.", "Combine gently with berries.", "Bake at 375F until domed."]
    },
    {
        name: "Cinnamon Roll",
        ingredients: ["Flour", "Yeast", "Milk", "Butter", "Sugar", "Cinnamon"],
        method: ["Prepare soft dough and rise.", "Roll with cinnamon filling.", "Slice, proof, and bake."]
    },
    {
        name: "Sourdough Bread",
        ingredients: ["Bread flour", "Water", "Sourdough starter", "Salt"],
        method: ["Mix and autolyse.", "Fold during bulk fermentation.", "Shape, proof, and bake hot."]
    },
    {
        name: "Banana Bread",
        ingredients: ["Banana", "Flour", "Eggs", "Butter", "Sugar", "Baking soda"],
        method: ["Mash ripe bananas.", "Fold into batter.", "Bake at 350F until set."]
    },
    {
        name: "Scone",
        ingredients: ["Flour", "Butter", "Milk", "Sugar", "Baking powder", "Salt"],
        method: ["Cut cold butter into flour.", "Add milk lightly.", "Shape and bake until golden."]
    },
    {
        name: "Bagel",
        ingredients: ["Bread flour", "Yeast", "Water", "Salt", "Sugar"],
        method: ["Make firm dough and proof.", "Shape rings and boil.", "Bake until chewy and brown."]
    },
    {
        name: "Brioche",
        ingredients: ["Flour", "Eggs", "Butter", "Yeast", "Sugar", "Salt"],
        method: ["Knead enriched dough.", "Add butter gradually.", "Proof and bake until glossy."]
    },
    {
        name: "Pumpkin Muffin",
        ingredients: ["Flour", "Pumpkin puree", "Eggs", "Sugar", "Butter", "Baking powder"],
        method: ["Mix wet ingredients.", "Fold into dry mix.", "Bake at 375F until springy."]
    },
    {
        name: "Apple Turnover",
        ingredients: ["Puff pastry", "Apple", "Sugar", "Butter", "Cinnamon"],
        method: ["Cook apple filling until soft.", "Fill and fold pastry.", "Bake until puffed and golden."]
    }
];

const allIngredients = [...new Set(recipes.flatMap(recipe => recipe.ingredients))].sort();
let userPantry = JSON.parse(localStorage.getItem('myPantry')) || [];
let favorites = JSON.parse(localStorage.getItem('favoriteBreakfasts')) || [];
let history = JSON.parse(localStorage.getItem('breakfastHistory')) || [];
let pantrySearchQuery = '';

function render() {
    renderChips();
    renderRecipes();
    renderNextStep();
    renderBreakfastHub();
    persist();
}

function persist() {
    localStorage.setItem('myPantry', JSON.stringify(userPantry));
    localStorage.setItem('favoriteBreakfasts', JSON.stringify(favorites));
    localStorage.setItem('breakfastHistory', JSON.stringify(history.slice(0, 25)));
}

function renderChips() {
    const chipsContainer = document.getElementById('ingredient-chips');
    const chipMeta = document.getElementById('chip-meta');
    const filteredIngredients = allIngredients.filter(ingredient =>
        ingredient.toLowerCase().includes(pantrySearchQuery.toLowerCase().trim())
    );

    chipsContainer.innerHTML = filteredIngredients.map(ingredient => `
        <button
            type="button"
            class="chip ${userPantry.includes(ingredient) ? 'active' : ''}"
            onclick="toggleIngredient('${ingredient}')"
            aria-pressed="${userPantry.includes(ingredient)}"
        >
            ${ingredient}
        </button>
    `).join('');

    if (filteredIngredients.length === 0) {
        chipsContainer.innerHTML = '<p class="empty-state">No ingredient found. Try another search.</p>';
    }

    chipMeta.textContent = pantrySearchQuery
        ? `Showing ${filteredIngredients.length} result${filteredIngredients.length === 1 ? '' : 's'} for "${pantrySearchQuery}".`
        : `Showing all ${allIngredients.length} ingredients and spices.`;
}

function recipeCard(recipe, index, missing) {
    const isFavorite = favorites.includes(recipe.name);
    return `
        <article class="card" onclick="openModal(${index})">
            <h3>${recipe.name}</h3>
            <p class="small-text">Tap for ingredients and quick steps.</p>
            <div class="action-row">
                <button class="tiny-btn" onclick="event.stopPropagation();toggleFavorite('${recipe.name}')">
                    ${isFavorite ? 'Unfavorite' : 'Favorite'}
                </button>
                <button class="tiny-btn" onclick="event.stopPropagation();markCooked('${recipe.name}')">Cooked it</button>
            </div>
            ${missing.length === 0
                ? '<p class="success">Ready now</p>'
                : `<p class="missing">Need: ${missing.join(', ')}</p>`
            }
        </article>
    `;
}

function renderRecipes() {
    const readyList = document.getElementById('ready-list');
    const almostList = document.getElementById('almost-list');

    readyList.innerHTML = '';
    almostList.innerHTML = '';

    let readyCount = 0;
    let almostCount = 0;

    recipes.forEach((recipe, index) => {
        const missing = getMissingIngredients(recipe);
        const cardHTML = recipeCard(recipe, index, missing);

        if (missing.length === 0) {
            readyList.innerHTML += cardHTML;
            readyCount += 1;
        } else if (missing.length <= 2) {
            almostList.innerHTML += cardHTML;
            almostCount += 1;
        }
    });

    if (readyCount === 0) {
        readyList.innerHTML = '<p class="empty-state">No full match yet. Select more ingredients to unlock options.</p>';
    }

    if (almostCount === 0) {
        almostList.innerHTML = '<p class="empty-state">No near matches right now. Your next picks will appear here.</p>';
    }
}

function renderBreakfastHub() {
    const usualPickElement = document.getElementById('usual-pick');
    const favoritesList = document.getElementById('favorites-list');
    const historyList = document.getElementById('history-list');

    const usual = getUsualRecipe();
    usualPickElement.textContent = usual
        ? `${usual.name} (${usual.count} times)`
        : 'No usual yet. Press "Cooked it" after making breakfast.';

    favoritesList.innerHTML = favorites.length
        ? favorites.map(name => `<li>${name}</li>`).join('')
        : '<li class="empty-state">No favorites saved yet.</li>';

    historyList.innerHTML = history.length
        ? history.slice(0, 6).map(entry => `<li>${entry.name} - ${entry.date}</li>`).join('')
        : '<li class="empty-state">No history yet.</li>';
}

function renderNextStep() {
    const nextStep = document.getElementById('next-step');
    const usual = getUsualRecipe();
    const readyRecipes = recipes.filter(recipe => getMissingIngredients(recipe).length === 0);

    if (readyRecipes.length > 0) {
        nextStep.textContent = `Best next step: Cook ${readyRecipes[0].name} now. You already have everything needed.`;
        return;
    }

    if (usual) {
        nextStep.textContent = `Based on your habit, your usual is ${usual.name}. Select ingredients for it to unlock it faster.`;
        return;
    }

    const suggestion = getBestIngredientSuggestion();
    if (!suggestion) {
        nextStep.textContent = 'Start by selecting ingredients in your kitchen. We will surface the fastest breakfast options first.';
        return;
    }

    nextStep.textContent = `Best next step: Add ${suggestion.ingredient}. It unlocks ${suggestion.count} more breakfast option${suggestion.count > 1 ? 's' : ''}.`;
}

function getBestIngredientSuggestion() {
    const counts = new Map();

    recipes.forEach(recipe => {
        getMissingIngredients(recipe).forEach(ingredient => {
            counts.set(ingredient, (counts.get(ingredient) || 0) + 1);
        });
    });

    const options = [...counts.entries()]
        .map(([ingredient, count]) => ({ ingredient, count }))
        .sort((a, b) => b.count - a.count);

    return options[0] || null;
}

function getUsualRecipe() {
    if (!history.length) {
        return null;
    }

    const countByName = history.reduce((acc, entry) => {
        acc[entry.name] = (acc[entry.name] || 0) + 1;
        return acc;
    }, {});

    const sorted = Object.entries(countByName)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

    return sorted[0] || null;
}

function getMissingIngredients(recipe) {
    return recipe.ingredients.filter(ingredient => !userPantry.includes(ingredient));
}

function buildGuideSelect(selectId, list) {
    const select = document.getElementById(selectId);
    select.innerHTML = list.map((item, index) => `<option value="${index}">${item.name}</option>`).join('');
}

function renderGuideCard(list, selectedIndex, targetId) {
    const item = list[selectedIndex];
    const target = document.getElementById(targetId);

    target.innerHTML = `
        <h4>${item.name}</h4>
        <p class="small-text"><strong>Ingredients:</strong> ${item.ingredients.join(', ')}</p>
        <ol>${item.method.map(step => `<li>${step}</li>`).join('')}</ol>
    `;
}

function setupGuides() {
    buildGuideSelect('coffee-select', coffeeGuide);
    buildGuideSelect('smoothie-select', smoothieGuide);
    buildGuideSelect('bakery-select', bakeryGuide);

    renderGuideCard(coffeeGuide, 0, 'coffee-guide');
    renderGuideCard(smoothieGuide, 0, 'smoothie-guide');
    renderGuideCard(bakeryGuide, 0, 'bakery-guide');

    document.getElementById('coffee-select').addEventListener('change', event => {
        renderGuideCard(coffeeGuide, event.target.value, 'coffee-guide');
    });

    document.getElementById('smoothie-select').addEventListener('change', event => {
        renderGuideCard(smoothieGuide, event.target.value, 'smoothie-guide');
    });

    document.getElementById('bakery-select').addEventListener('change', event => {
        renderGuideCard(bakeryGuide, event.target.value, 'bakery-guide');
    });
}

function setupPantrySearch() {
    const searchInput = document.getElementById('ingredient-search');

    searchInput.addEventListener('input', event => {
        pantrySearchQuery = event.target.value;
        renderChips();
    });
}

window.toggleIngredient = ingredient => {
    userPantry = userPantry.includes(ingredient)
        ? userPantry.filter(item => item !== ingredient)
        : [...userPantry, ingredient];
    render();
};

window.clearPantry = () => {
    userPantry = [];
    render();
};

window.toggleFavorite = recipeName => {
    favorites = favorites.includes(recipeName)
        ? favorites.filter(name => name !== recipeName)
        : [...favorites, recipeName];
    render();
};

window.markCooked = recipeName => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    history = [{ name: recipeName, date }, ...history];
    render();
};

window.openModal = index => {
    const recipe = recipes[index];
    const modal = document.getElementById('recipe-modal');
    const body = document.getElementById('modal-body');
    const missing = getMissingIngredients(recipe);

    body.innerHTML = `
        <h2>${recipe.name}</h2>
        <p class="meta">${missing.length === 0 ? 'You can cook this right now.' : `Missing: ${missing.join(', ')}`}</p>
        <div class="action-row">
            <button class="tiny-btn" onclick="toggleFavorite('${recipe.name}')">${favorites.includes(recipe.name) ? 'Unfavorite' : 'Favorite'}</button>
            <button class="tiny-btn" onclick="markCooked('${recipe.name}')">Cooked it</button>
        </div>
        <div class="coffee-pairing"><strong>Coffee pairing:</strong> ${recipe.coffee}</div>
        <h4>Ingredients</h4>
        <ul>${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}</ul>
        <h4>Steps</h4>
        <ol>${recipe.steps.map(step => `<li>${step}</li>`).join('')}</ol>
        <p class="meta">From Moise T. Sahouo</p>
    `;

    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
};

window.closeModal = () => {
    const modal = document.getElementById('recipe-modal');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
};

window.onclick = event => {
    const modal = document.getElementById('recipe-modal');
    if (event.target === modal) {
        closeModal();
    }
};

setupGuides();
setupPantrySearch();
render();
