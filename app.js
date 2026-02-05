const RecipeApp = (() => {

    /* ================= DATA ================= */
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            ingredients: ["Spaghetti", "Eggs", "Cheese", "Pancetta", "Pepper"],
            steps: [
                "Boil pasta",
                {
                    text: "Prepare sauce",
                    substeps: ["Beat eggs", "Add cheese", "Add pepper"]
                },
                "Combine pasta and sauce"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Spiced creamy chicken curry.",
            ingredients: ["Chicken", "Tomato", "Cream", "Spices"],
            steps: [
                "Marinate chicken",
                "Cook sauce",
                "Combine and simmer"
            ]
        }
    ];

    /* ================= STATE ================= */
    let currentFilter = "all";
    let currentSort = "none";
    let searchQuery = "";
    let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];

    /* ================= DOM ================= */
    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortButtons = document.querySelectorAll(".sort-btn");
    const searchInput = document.querySelector("#search-input");
    const clearBtn = document.querySelector(".clear-btn");
    const recipeCountDisplay = document.querySelector("#recipe-count");

    /* ================= HELPERS ================= */

    // Recursive steps renderer
    const renderSteps = (steps) => {
        return `<ul>${steps.map(step => {
            if (typeof step === "string") {
                return `<li>${step}</li>`;
            }
            return `<li>${step.text}${renderSteps(step.substeps)}</li>`;
        }).join("")}</ul>`;
    };

    const createRecipeCard = (recipe) => {
        const isFavorited = favorites.includes(recipe.id);

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <button class="favorite-btn" data-id="${recipe.id}">
                    ${isFavorited ? "❤️" : "🤍"}
                </button>

                <h3>${recipe.title}</h3>

                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">
                        ${recipe.difficulty}
                    </span>
                </div>

                <p>${recipe.description}</p>

                <div class="card-actions">
                    <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>
                    <button class="toggle-btn" data-toggle="steps">Show Steps</button>
                </div>

                <div class="ingredients-container">
                    <ul>
                        ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                    </ul>
                </div>

                <div class="steps-container">
                    ${renderSteps(recipe.steps)}
                </div>
            </div>
        `;
    };

    const renderRecipes = (list) => {
        recipeContainer.innerHTML = list.map(createRecipeCard).join("");
    };

    /* ================= FILTERS ================= */

    const filterByDifficulty = (recipes, level) =>
        recipes.filter(r => r.difficulty === level);

    const filterByTime = (recipes, max) =>
        recipes.filter(r => r.time <= max);

    const filterBySearch = (recipes, query) => {
        if (!query.trim()) return recipes;
        const q = query.toLowerCase();

        return recipes.filter(r =>
            r.title.toLowerCase().includes(q) ||
            r.description.toLowerCase().includes(q) ||
            r.ingredients.some(i => i.toLowerCase().includes(q))
        );
    };

    const filterFavorites = (recipes) =>
        recipes.filter(r => favorites.includes(r.id));

    const applyFilter = (recipes, type) => {
        switch (type) {
            case "easy": return filterByDifficulty(recipes, "easy");
            case "medium": return filterByDifficulty(recipes, "medium");
            case "hard": return filterByDifficulty(recipes, "hard");
            case "quick": return filterByTime(recipes, 30);
            case "favorites": return filterFavorites(recipes);
            default: return recipes;
        }
    };

    /* ================= SORT ================= */

    const sortByName = (recipes) =>
        [...recipes].sort((a, b) => a.title.localeCompare(b.title));

    const sortByTime = (recipes) =>
        [...recipes].sort((a, b) => a.time - b.time);

    const applySort = (recipes, type) => {
        switch (type) {
            case "name": return sortByName(recipes);
            case "time": return sortByTime(recipes);
            default: return recipes;
        }
    };

    /* ================= UI HELPERS ================= */

    const updateActiveButtons = () => {
        filterButtons.forEach(btn =>
            btn.classList.toggle("active", btn.dataset.filter === currentFilter)
        );
        sortButtons.forEach(btn =>
            btn.classList.toggle("active", btn.dataset.sort === currentSort)
        );
    };

    const updateRecipeCounter = (showing, total) => {
        if (recipeCountDisplay) {
            recipeCountDisplay.textContent = `Showing ${showing} of ${total} recipes`;
        }
    };

    const updateDisplay = () => {
        let list = recipes;

        list = filterBySearch(list, searchQuery);
        list = applyFilter(list, currentFilter);
        list = applySort(list, currentSort);

        updateRecipeCounter(list.length, recipes.length);
        renderRecipes(list);
        updateActiveButtons();
    };

    /* ================= EVENTS ================= */

    const handleCardClick = (e) => {
        const card = e.target.closest(".recipe-card");
        if (!card) return;

        if (e.target.classList.contains("toggle-btn")) {
            const type = e.target.dataset.toggle;
            card.querySelector(`.${type}-container`)
                .classList.toggle("visible");
        }

        if (e.target.classList.contains("favorite-btn")) {
            const id = Number(e.target.dataset.id);
            favorites = favorites.includes(id)
                ? favorites.filter(f => f !== id)
                : [...favorites, id];

            localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
            updateDisplay();
        }
    };

    const setupEventListeners = () => {
        recipeContainer.addEventListener("click", handleCardClick);

        filterButtons.forEach(btn =>
            btn.addEventListener("click", () => {
                currentFilter = btn.dataset.filter;
                updateDisplay();
            })
        );

        sortButtons.forEach(btn =>
            btn.addEventListener("click", () => {
                currentSort = btn.dataset.sort;
                updateDisplay();
            })
        );

        searchInput.addEventListener("input", e => {
            searchQuery = e.target.value;
            updateDisplay();
        });

        clearBtn.addEventListener("click", () => {
            searchQuery = "";
            searchInput.value = "";
            updateDisplay();
        });
    };

    /* ================= INIT ================= */

    const init = () => {
        setupEventListeners();
        updateDisplay();
    };

    return { init };
})();

RecipeApp.init();
