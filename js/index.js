const meals = [
  {
    title: "Classic Beef Burger",
    desc: "Juicy homemade burger with all the fixings",
    image: "css/images/food1.jpg",
    rating: 4.6,
    reviews: 221,
    times: { prep: "15 min", cook: "20 min", servings: "2 people" },
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."

    ],
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },

  {
    title: "Grilled Chicken Bowl",
    desc: "Healthy grilled chicken with fresh veggies",
    image: "css/images/food2.jpg",
    rating: 4.8,
    reviews: 190,
    times: { prep: "15 min", cook: "12 min", servings: "1 person" },
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },

  {
    title: "Creamy Pasta Alfredo",
    desc: "Rich and creamy pasta with parmesan",
    image: "css/images/food3.jpg",
    rating: 4.5,
    reviews: 210,
    times: { prep: "10 min", cook: "15 min", servings: "2 people" },
    ingredients: [
      "Pasta",
      "Heavy cream",
      "Parmesan cheese",
      "Garlic",
      "Butter"
    ],
    instructions: [
      "Boil pasta",
      "Prepare sauce",
      "Mix pasta with sauce"
    ],
    tips: [
      "Use fresh parmesan",
      "Serve hot"
    ]
  },

  {
    title: "Margherita Pizza",
    desc: "Classic Italian pizza with basil",
    image: "css/images/food4.jpg",
    rating: 4.9,
    reviews: 312,
    times: { prep: "90 min", cook: "12 min", servings: "2 people" },
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },

  {
    title: "Caprese Sandwich",
    desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "css/images/food5.jpg",
    rating: 4.5,
    reviews: 189,
    times: { prep: "10 min", cook: "5 min", servings: "2 people" },
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately."
    ],
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich"
    ]
  },

   {
    title: "Honey Garlic Salmon",
    desc: "Pan-seared salmon with a sweet and savory glaze",
     image: "css/images/food6.jpg",
    rating: 4.5,
    reviews: 210,
    times: { prep: "10 min", cook: "15 min", servings: "2 people" },
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
    ],
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  
   {
    title: "Beef Tacos",
    desc: "Flavorful Mexican tacos with seasoned ground beef",
     image: "css/images/food7.jpg",
    rating: 4.6,
    reviews: 280,
    times: { prep: "15 min", cook: "20 min", servings: "2 people" },
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa"
    ],
    instructions: [
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or riceTop with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.."
    ],
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option"
    ]
  },
];


const img = document.querySelector(".box-img img");

// rating
const ratingBox = document.querySelector(".fa-star").parentElement;
const ratingNumber = ratingBox.childNodes[2];
const reviewsSpan = ratingBox.querySelector(".text-muted");

// time info
const timeValues = document.querySelectorAll(".col-4 p");
const prepTime = timeValues[0];
const cookTime = timeValues[1];
const servings = timeValues[2];

// content
const title = document.querySelector(".recipe-title");
const desc = document.querySelector(".recipe-desc");
const ingredientsList = document.querySelector("#ingredients .ingredients-list");
const instructionsList = document.querySelector("#instructions .instructions-list");
const tipsBox = document.querySelector("#tips .chef-tips");

// button
const randomBtn = document.querySelector(".button-try");

// function
function getRandomMeal() {
  return meals[Math.floor(Math.random() * meals.length)];
}

function renderMeal(meal) {

  img.src = meal.image;

  ratingNumber.textContent = ` ${meal.rating} `;
  reviewsSpan.textContent = `(${meal.reviews} reviews)`;

  prepTime.textContent = meal.times.prep;
  cookTime.textContent = meal.times.cook;
  servings.textContent = meal.times.servings;

  title.textContent = meal.title;
  desc.textContent = meal.desc;

  ingredientsList.innerHTML = meal.ingredients
    .map((item, i) => `<li><span>${i + 1}</span>${item}</li>`)
    .join("");

  instructionsList.innerHTML = meal.instructions
    .map((step, i) => `<li><span>${i + 1}</span>${step}</li>`)
    .join("");

  tipsBox.innerHTML = meal.tips
    .map(
      tip => `
      <div class="tip-item">
        <span class="tip-icon"><i class="fa-solid fa-check"></i></span>
        <p>${tip}</p>
      </div>`
    )
    .join("");
}


document.addEventListener("DOMContentLoaded", () => {
  renderMeal(getRandomMeal());

  randomBtn.addEventListener("click", () => {
    renderMeal(getRandomMeal());
  });
});
