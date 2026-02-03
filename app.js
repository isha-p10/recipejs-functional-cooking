/* nnn */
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
            steps: ["Marinate chicken", "Cook sauce", "Combine and simmer"]
        }
        // (Add remaining recipes similarly if required)
    ];

    /* ================= STATE ================= */
    let currentFilter = "all";
    let currentSort = "none";

    /* ================= DOM ================= */
    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortButtons = document.querySelectorAll(".sort-btn");

    /* ================= HELPERS ================= */

    const renderSteps = (steps) => {
        return `<ul>${steps.map(step => {
            if (typeof step === "string") {
                return `<li>${step}</li>`;
            }
            return `<li>${step.text}${renderSteps(step.substeps)}</li>`;
        }).join("")}</ul>`;
    };

    const createRecipeCard = (recipe) => `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>

            <div class="card-actions">
                <button class="toggle-btn" data-toggle="ingredients">Ingredients</button>
                <button class="toggle-btn" data-toggle="steps">Steps</button>
            </div>

            <div class="ingredients-container">
                <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
            </div>

            <div class="steps-container">
                ${renderSteps(recipe.steps)}
            </div>
        </div>
    `;

    const renderRecipes = (list) => {
        recipeContainer.innerHTML = list.map(createRecipeCard).join("");
    };

    const updateDisplay = () => {
        renderRecipes(recipes);
    };

    /* ================= EVENTS ================= */

    const handleToggleClick = (e) => {
        if (!e.target.classList.contains("toggle-btn")) return;

        const card = e.target.closest(".recipe-card");
        const type = e.target.dataset.toggle;
        const container = card.querySelector(`.${type}-container`);
        container.classList.toggle("visible");
    };

    const setupEventListeners = () => {
        recipeContainer.addEventListener("click", handleToggleClick);
    };

    /* ================= INIT ================= */

    const init = () => {
        setupEventListeners();
        updateDisplay();
    };

    return { init };
})();

RecipeApp.init();
