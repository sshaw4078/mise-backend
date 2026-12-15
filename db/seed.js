import db from "#db/client";
import { createUser } from "#db/queries/users";

const USERS = [
  { username: "demo", password: "password123" },
  { username: "maria", password: "password123" },
  { username: "devon", password: "password123" },
];

const TAGS = [
  "breakfast",
  "lunch",
  "dinner",
  "dessert",
  "snack",
  "vegetarian",
  "vegan",
  "gluten-free",
  "quick",
  "budget",
];

const RECIPES = [
  {
    title: "Garlic Butter Spaghetti",
    description: "A fast weeknight pasta with lots of garlic and parmesan.",
    servings: 4,
    prepMinutes: 5,
    cookMinutes: 15,
    tags: ["dinner", "vegetarian", "quick"],
    ingredients: [
      [400, "g", "spaghetti"],
      [4, "tbsp", "butter"],
      [6, "each", "garlic clove", "minced"],
      [0.5, "cup", "parmesan", "grated"],
      [2, "tbsp", "parsley", "chopped"],
      [0.5, "tsp", "salt"],
    ],
    instructions: [
      "Cook the spaghetti in salted water until al dente, saving 1/2 cup of pasta water.",
      "Melt the butter over medium heat and cook the garlic for 1 minute.",
      "Toss the pasta with the garlic butter, parmesan and a splash of pasta water.",
      "Top with parsley and serve.",
    ],
  },
  {
    title: "Red Lentil Soup",
    description: "Hearty, cheap and ready in about half an hour.",
    servings: 6,
    prepMinutes: 10,
    cookMinutes: 25,
    tags: ["dinner", "vegan", "gluten-free", "budget"],
    ingredients: [
      [2, "tbsp", "olive oil"],
      [1, "each", "onion", "diced"],
      [2, "each", "carrot", "diced"],
      [3, "each", "garlic clove", "minced"],
      [1.5, "cup", "red lentils", "rinsed"],
      [6, "cup", "vegetable broth"],
      [1, "tsp", "cumin"],
      [1, "tsp", "salt"],
      [1, "each", "lemon", "juiced"],
    ],
    instructions: [
      "Warm the olive oil and cook the onion and carrot for 5 minutes.",
      "Add the garlic and cumin and cook for 1 minute.",
      "Add the lentils and broth, bring to a boil, then simmer for 20 minutes.",
      "Stir in the salt and lemon juice before serving.",
    ],
  },
  {
    title: "Blueberry Overnight Oats",
    description: "Mix it the night before for a no-cook breakfast.",
    servings: 1,
    prepMinutes: 5,
    cookMinutes: 0,
    tags: ["breakfast", "vegetarian", "quick"],
    ingredients: [
      [0.5, "cup", "rolled oats"],
      [0.5, "cup", "milk"],
      [0.25, "cup", "greek yogurt"],
      [1, "tbsp", "honey"],
      [1, "tbsp", "chia seeds"],
      [0.25, "cup", "blueberries"],
    ],
    instructions: [
      "Stir together the oats, milk, yogurt, honey and chia seeds in a jar.",
      "Cover and refrigerate overnight.",
      "Top with blueberries in the morning.",
    ],
  },
  {
    title: "Chicken Street Tacos",
    description: "Spiced chicken thighs with onion, cilantro and lime.",
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 15,
    tags: ["dinner", "gluten-free"],
    ingredients: [
      [500, "g", "chicken thighs", "boneless"],
      [1, "tbsp", "chili powder"],
      [1, "tsp", "cumin"],
      [1, "tsp", "salt"],
      [1, "tbsp", "olive oil"],
      [8, "each", "corn tortillas"],
      [0.5, "each", "onion", "finely diced"],
      [0.25, "cup", "cilantro", "chopped"],
      [2, "each", "lime", "cut into wedges"],
    ],
    instructions: [
      "Rub the chicken with the chili powder, cumin and salt.",
      "Cook in the olive oil over medium-high heat for 6 minutes per side, then slice.",
      "Warm the tortillas in a dry pan.",
      "Fill with chicken, onion and cilantro, and serve with lime.",
    ],
  },
  {
    title: "Banana Pancakes",
    description: "Fluffy pancakes that use up ripe bananas.",
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 15,
    tags: ["breakfast", "vegetarian"],
    ingredients: [
      [1, "cup", "flour"],
      [2, "tsp", "baking powder"],
      [1, "tbsp", "sugar"],
      [0.25, "tsp", "salt"],
      [1, "cup", "milk"],
      [1, "each", "egg"],
      [2, "each", "banana", "mashed"],
      [2, "tbsp", "butter", "melted"],
    ],
    instructions: [
      "Whisk the flour, baking powder, sugar and salt in a bowl.",
      "Stir in the milk, egg, banana and melted butter until just combined.",
      "Cook 1/4 cup portions on a buttered pan until bubbles form, then flip.",
    ],
  },
  {
    title: "Mediterranean Chickpea Salad",
    description: "A crunchy, no-cook lunch that keeps well for days.",
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 0,
    tags: ["lunch", "vegan", "gluten-free", "quick"],
    ingredients: [
      [400, "g", "chickpeas", "drained and rinsed"],
      [1, "each", "cucumber", "diced"],
      [1, "cup", "cherry tomatoes", "halved"],
      [0.25, "each", "red onion", "thinly sliced"],
      [3, "tbsp", "olive oil"],
      [1, "each", "lemon", "juiced"],
      [2, "tbsp", "parsley", "chopped"],
      [0.5, "tsp", "salt"],
    ],
    instructions: [
      "Combine the chickpeas, cucumber, tomatoes and red onion in a bowl.",
      "Whisk the olive oil, lemon juice and salt, and pour over the salad.",
      "Toss with parsley and serve.",
    ],
  },
  {
    title: "Sheet Pan Lemon Salmon",
    description: "Salmon and broccoli roasted together on one pan.",
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 15,
    tags: ["dinner", "gluten-free", "quick"],
    ingredients: [
      [4, "each", "salmon fillet"],
      [500, "g", "broccoli", "cut into florets"],
      [2, "tbsp", "olive oil"],
      [2, "each", "garlic clove", "minced"],
      [1, "each", "lemon", "sliced"],
      [1, "tsp", "salt"],
    ],
    instructions: [
      "Heat the oven to 425°F (220°C).",
      "Toss the broccoli with half the olive oil and salt and spread on a sheet pan.",
      "Add the salmon, brush with the remaining oil and garlic, and top with lemon slices.",
      "Roast for 12 to 15 minutes until the salmon flakes easily.",
    ],
  },
  {
    title: "Brown Butter Chocolate Chip Cookies",
    description: "A family recipe I'm keeping private for now.",
    servings: 24,
    prepMinutes: 20,
    cookMinutes: 12,
    isPublic: false,
    tags: ["dessert", "vegetarian"],
    ingredients: [
      [2.25, "cup", "flour"],
      [1, "tsp", "baking soda"],
      [1, "tsp", "salt"],
      [1, "cup", "butter", "browned and cooled"],
      [0.75, "cup", "sugar"],
      [0.75, "cup", "brown sugar"],
      [2, "each", "egg"],
      [1, "tsp", "vanilla extract"],
      [2, "cup", "chocolate chips"],
    ],
    instructions: [
      "Heat the oven to 375°F (190°C).",
      "Beat the browned butter with both sugars, then mix in the eggs and vanilla.",
      "Stir in the flour, baking soda and salt, then fold in the chocolate chips.",
      "Bake rounded tablespoons for 10 to 12 minutes.",
    ],
  },
  {
    title: "Veggie Fried Rice",
    description: "The best use for leftover rice.",
    servings: 4,
    prepMinutes: 10,
    cookMinutes: 10,
    tags: ["dinner", "vegetarian", "quick", "budget"],
    ingredients: [
      [4, "cup", "cooked rice", "day-old"],
      [2, "each", "egg", "beaten"],
      [1, "cup", "frozen peas"],
      [1, "each", "carrot", "diced"],
      [2, "each", "garlic clove", "minced"],
      [3, "tbsp", "soy sauce"],
      [1, "tbsp", "sesame oil"],
      [3, "each", "green onion", "sliced"],
    ],
    instructions: [
      "Scramble the eggs in a hot pan, then set them aside.",
      "Cook the carrot, peas and garlic in the sesame oil for 3 minutes.",
      "Add the rice and soy sauce and stir-fry until hot.",
      "Fold in the eggs and green onion.",
    ],
  },
  {
    title: "Tomato Basil Bruschetta",
    description: "A summery appetizer with fresh tomatoes and basil.",
    servings: 6,
    prepMinutes: 15,
    cookMinutes: 5,
    tags: ["snack", "vegan", "quick"],
    ingredients: [
      [1, "each", "baguette", "sliced"],
      [4, "each", "tomato", "diced"],
      [0.25, "cup", "basil", "chopped"],
      [1, "each", "garlic clove", "minced"],
      [2, "tbsp", "olive oil"],
      [1, "tbsp", "balsamic vinegar"],
      [0.5, "tsp", "salt"],
    ],
    instructions: [
      "Toast the baguette slices until golden.",
      "Mix the tomato, basil, garlic, olive oil, balsamic vinegar and salt.",
      "Spoon the tomato mixture onto the toast just before serving.",
    ],
  },
];

const FAVORITES = [
  [0, 1],
  [0, 3],
  [0, 6],
  [1, 0],
  [1, 5],
  [2, 2],
  [2, 4],
  [2, 9],
];

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const users = [];
  for (const user of USERS) {
    users.push(await createUser(user.username, user.password));
  }

  const tagIdsByName = await createTags(TAGS);

  const recipeIds = [];
  for (const [index, recipe] of RECIPES.entries()) {
    const author = users[index % users.length];
    recipeIds.push(await createSeedRecipe(author.id, recipe, tagIdsByName));
  }

  for (const [userIndex, recipeIndex] of FAVORITES) {
    await db.query("INSERT INTO favorites (user_id, recipe_id) VALUES ($1, $2)", [
      users[userIndex].id,
      recipeIds[recipeIndex],
    ]);
  }
}

async function createTags(names) {
  const tagIdsByName = {};
  for (const name of names) {
    const {
      rows: [tag],
    } = await db.query("INSERT INTO tags (name) VALUES ($1) RETURNING id", [name]);
    tagIdsByName[name] = tag.id;
  }
  return tagIdsByName;
}

async function findOrCreateIngredient(name) {
  const sql = `
    INSERT INTO ingredients (name)
    VALUES ($1)
    ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
    RETURNING id
  `;
  const {
    rows: [ingredient],
  } = await db.query(sql, [name]);
  return ingredient.id;
}

async function createSeedRecipe(userId, recipe, tagIdsByName) {
  const sql = `
    INSERT INTO recipes
      (user_id, title, description, instructions, servings, prep_minutes, cook_minutes, is_public)
    VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id
  `;
  const {
    rows: [{ id: recipeId }],
  } = await db.query(sql, [
    userId,
    recipe.title,
    recipe.description,
    recipe.instructions.join("\n"),
    recipe.servings,
    recipe.prepMinutes,
    recipe.cookMinutes,
    recipe.isPublic ?? true,
  ]);

  for (const [quantity, unit, name, note] of recipe.ingredients) {
    const ingredientId = await findOrCreateIngredient(name);
    await db.query(
      `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit, note)
       VALUES ($1, $2, $3, $4, $5)`,
      [recipeId, ingredientId, quantity, unit, note ?? null],
    );
  }

  for (const tagName of recipe.tags) {
    await db.query("INSERT INTO recipe_tags (recipe_id, tag_id) VALUES ($1, $2)", [
      recipeId,
      tagIdsByName[tagName],
    ]);
  }

  return recipeId;
}