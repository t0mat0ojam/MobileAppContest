export interface Recipe {
  name: string;
  ingredients: string[];
  steps: string[];
  reason: string;
}

export interface RecipeData {
  [dishName: string]: {
    [mood: string]: Recipe;
  };
}

export const recipes: RecipeData = {
  "pizza": {
    "stressed": {
      name: "Warm Cheese & Veggie Pizza",
      ingredients: ["pizza base", "cheese", "tomato", "bell peppers", "olive oil"],
      steps: [
        "Preheat oven to 220°C.",
        "Spread tomato and chopped bell peppers over base.",
        "Sprinkle cheese & bake 10‑12 minutes.",
        "Drizzle olive oil & serve."
      ],
      reason: "Warm, cheesy foods can be comforting on stressful days."
    },
    "happy": {
      name: "Fresh Margherita Pizza",
      ingredients: ["pizza base", "tomato sauce", "mozzarella", "basil"],
      steps: [
        "Preheat oven to 220°C.",
        "Spread sauce, add cheese, bake 12-15 minutes.",
        "Add fresh basil at the end."
      ],
      reason: "Bright flavors match a happy mood."
    },
    "tired": {
      name: "Quick Margherita Pizza",
      ingredients: ["pre-made pizza base", "tomato sauce", "mozzarella", "oregano"],
      steps: [
        "Preheat oven to 200°C.",
        "Spread sauce and cheese on base.",
        "Bake for 8-10 minutes.",
        "Sprinkle oregano and serve."
      ],
      reason: "Simple and quick to make when you're feeling tired."
    },
    "neutral": {
      name: "Classic Margherita Pizza",
      ingredients: ["pizza base", "tomato sauce", "mozzarella", "basil", "olive oil"],
      steps: [
        "Preheat oven to 220°C.",
        "Spread sauce evenly on base.",
        "Add mozzarella and bake 12-15 minutes.",
        "Top with basil and drizzle olive oil."
      ],
      reason: "A balanced classic that works for any mood."
    }
  },
  "pasta": {
    "stressed": {
      name: "Creamy Carbonara",
      ingredients: ["pasta", "eggs", "parmesan", "bacon", "black pepper"],
      steps: [
        "Cook pasta according to package directions.",
        "Fry bacon until crispy.",
        "Mix eggs and parmesan in a bowl.",
        "Combine hot pasta with bacon, then egg mixture.",
        "Serve with black pepper."
      ],
      reason: "Rich and comforting pasta helps soothe stress."
    },
    "happy": {
      name: "Fresh Basil Pesto Pasta",
      ingredients: ["pasta", "fresh basil", "pine nuts", "parmesan", "olive oil", "garlic"],
      steps: [
        "Blend basil, pine nuts, garlic, and parmesan.",
        "Slowly add olive oil while blending.",
        "Cook pasta and toss with pesto.",
        "Serve with extra parmesan."
      ],
      reason: "Fresh, vibrant flavors celebrate your happy mood."
    },
    "tired": {
      name: "Simple Aglio e Olio",
      ingredients: ["pasta", "garlic", "olive oil", "red pepper flakes", "parsley"],
      steps: [
        "Cook pasta according to package directions.",
        "Heat olive oil and sauté minced garlic.",
        "Add red pepper flakes.",
        "Toss pasta with oil mixture and parsley."
      ],
      reason: "Minimal ingredients for when you're too tired to cook complex dishes."
    },
    "neutral": {
      name: "Classic Marinara Pasta",
      ingredients: ["pasta", "tomato sauce", "onion", "garlic", "basil", "olive oil"],
      steps: [
        "Sauté onion and garlic in olive oil.",
        "Add tomato sauce and simmer 15 minutes.",
        "Cook pasta and toss with sauce.",
        "Garnish with fresh basil."
      ],
      reason: "A reliable, satisfying meal for any day."
    }
  },
  "salad": {
    "stressed": {
      name: "Warm Quinoa Bowl",
      ingredients: ["quinoa", "roasted vegetables", "feta cheese", "olive oil", "lemon"],
      steps: [
        "Cook quinoa according to package directions.",
        "Roast your favorite vegetables.",
        "Mix quinoa with vegetables and feta.",
        "Drizzle with olive oil and lemon juice."
      ],
      reason: "Warm, nourishing ingredients help calm stress."
    },
    "happy": {
      name: "Rainbow Veggie Salad",
      ingredients: ["mixed greens", "cherry tomatoes", "bell peppers", "carrots", "avocado", "lemon dressing"],
      steps: [
        "Wash and chop all vegetables.",
        "Arrange in colorful layers.",
        "Top with avocado slices.",
        "Drizzle with lemon dressing."
      ],
      reason: "Bright, colorful ingredients match your cheerful mood."
    },
    "tired": {
      name: "Simple Green Salad",
      ingredients: ["mixed greens", "cucumber", "tomato", "olive oil", "salt"],
      steps: [
        "Wash and chop vegetables.",
        "Toss greens with cucumber and tomato.",
        "Drizzle with olive oil and salt.",
        "Serve immediately."
      ],
      reason: "Light and refreshing when you need something simple."
    },
    "neutral": {
      name: "Classic Caesar Salad",
      ingredients: ["romaine lettuce", "parmesan", "croutons", "caesar dressing", "lemon"],
      steps: [
        "Wash and chop romaine lettuce.",
        "Add parmesan and croutons.",
        "Toss with caesar dressing.",
        "Squeeze lemon over top."
      ],
      reason: "A timeless favorite that works for any occasion."
    }
  },
  "sandwich": {
    "stressed": {
      name: "Grilled Cheese Sandwich",
      ingredients: ["bread", "cheddar cheese", "butter", "tomato soup"],
      steps: [
        "Butter bread slices.",
        "Add cheese between slices.",
        "Grill until golden and cheese melts.",
        "Serve with warm tomato soup."
      ],
      reason: "Comforting grilled cheese is perfect for stressful days."
    },
    "happy": {
      name: "Mediterranean Veggie Sandwich",
      ingredients: ["ciabatta", "hummus", "cucumber", "tomato", "olives", "feta"],
      steps: [
        "Slice ciabatta and spread hummus.",
        "Layer cucumber, tomato, and olives.",
        "Top with feta cheese.",
        "Close sandwich and enjoy."
      ],
      reason: "Fresh Mediterranean flavors celebrate your good mood."
    },
    "tired": {
      name: "Simple Turkey Sandwich",
      ingredients: ["bread", "turkey slices", "lettuce", "mayo", "salt"],
      steps: [
        "Spread mayo on bread.",
        "Add turkey and lettuce.",
        "Season with salt.",
        "Close and serve."
      ],
      reason: "Quick and easy when you're feeling tired."
    },
    "neutral": {
      name: "Classic Club Sandwich",
      ingredients: ["bread", "turkey", "bacon", "lettuce", "tomato", "mayo"],
      steps: [
        "Toast bread slices.",
        "Layer turkey, bacon, lettuce, and tomato.",
        "Spread mayo between layers.",
        "Cut diagonally and serve."
      ],
      reason: "A reliable sandwich that satisfies any appetite."
    }
  }
};

export const moods = [
  { id: "happy", emoji: "😊", label: "Happy" },
  { id: "stressed", emoji: "😰", label: "Stressed" },
  { id: "tired", emoji: "😴", label: "Tired" },
  { id: "neutral", emoji: "😐", label: "Neutral" }
];

