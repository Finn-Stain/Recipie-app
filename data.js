// Preloaded recipes. You can add/edit/delete recipes in-app (stored in your browser).

const DEFAULT_CATEGORIES = [
  'Appetizers',
  'Sides',
  'Pasta',
  'Desserts',
  'Vegan',
  'High protein',
  'French Bistro',
  'Breakfast'
];

const PRELOADED_RECIPES = [
  {
    id: 'r_sausage_kale_gnocchi',
    title: 'Sausage, kale & gnocchi',
    type: 'Main',
    categories: ['Pasta','High protein'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 5,
    cookMin: 15,
    featured: true,
    image: makeSvgDataUri('Sausage, kale & gnocchi'),
    description: 'A speedy one-pan dinner with crispy sausage, tender gnocchi and garlicky kale.',
    ingredients: [
      '6 good-quality sausages, sliced',
      '500g fresh gnocchi',
      '2 cloves garlic, sliced',
      '150g kale, shredded',
      '1 tbsp olive oil',
      '2 tbsp grated Parmesan (optional)',
      'Salt and black pepper'
    ],
    steps: [
      'Heat oil in a large pan. Fry the sausage slices until browned.',
      'Add gnocchi and cook until lightly golden, tossing often.',
      'Stir in garlic for 30 seconds, then add kale with a splash of water.',
      'Cook until the kale wilts. Season and top with Parmesan.'
    ]
  },
  {
    id: 'r_healthy_bolognese',
    title: 'Healthy Bolognese',
    type: 'Main',
    categories: ['Pasta','High protein'],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 5,
    cookMin: 20,
    featured: true,
    image: makeSvgDataUri('Healthy Bolognese'),
    description: 'Lean mince, hidden veg, and a rich tomato sauce. Comfort food but lighter.',
    ingredients: [
      '250g lean beef mince',
      '1 small onion, finely chopped',
      '1 carrot, grated',
      '1 stick celery, finely chopped',
      '2 cloves garlic, minced',
      '1 tbsp tomato puree',
      '400g chopped tomatoes',
      '1 tsp dried oregano',
      'Spaghetti to serve'
    ],
    steps: [
      'Fry onion, carrot and celery for 5 minutes until soft.',
      'Add mince and cook until browned.',
      'Stir in garlic and tomato puree for 30 seconds.',
      'Add tomatoes and oregano. Simmer 15 minutes. Serve with spaghetti.'
    ]
  },
  {
    id: 'r_healthy_tikka_masala',
    title: 'Healthy tikka masala',
    type: 'Main',
    categories: ['High protein'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 55,
    featured: true,
    image: makeSvgDataUri('Healthy tikka masala'),
    description: 'Oven-roasted chicken, yoghurt marinade, and a creamy tomato sauce (without loads of cream).',
    ingredients: [
      '600g chicken breast, diced',
      '150g natural yoghurt',
      '2 tsp tikka spice mix (or garam masala + paprika)',
      '1 onion, chopped',
      '2 cloves garlic, minced',
      '1 tbsp grated ginger',
      '400g chopped tomatoes',
      '200ml chicken stock',
      '2 tbsp light cream cheese',
      'Rice to serve'
    ],
    steps: [
      'Mix chicken with yoghurt and spices. Chill 20 minutes (or longer if you want).',
      'Roast chicken on a tray at 200°C for 15–18 minutes.',
      'Fry onion, garlic and ginger until soft.',
      'Add tomatoes and stock. Simmer 25 minutes, then blend smooth.',
      'Stir in cream cheese, add chicken back in, simmer 10 minutes. Serve with rice.'
    ]
  },
  {
    id: 'r_beef_stroganoff',
    title: 'Beef stroganoff',
    type: 'Main',
    categories: ['French Bistro','High protein'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 20,
    featured: true,
    image: makeSvgDataUri('Beef stroganoff'),
    description: 'Creamy mushroom sauce with tender strips of beef. Great with pasta or rice.',
    ingredients: [
      '400g steak, thinly sliced',
      '250g mushrooms, sliced',
      '1 onion, sliced',
      '1 tbsp butter',
      '1 tbsp olive oil',
      '1 tsp Dijon mustard',
      '150ml beef stock',
      '150ml soured cream',
      'Salt and pepper'
    ],
    steps: [
      'Sear beef quickly in a hot pan, then remove.',
      'Cook onion and mushrooms in butter and oil until golden.',
      'Add stock and mustard, simmer 5 minutes.',
      'Lower heat, stir in soured cream, add beef back and warm through.'
    ]
  },
  {
    id: 'r_fajita_chicken_rice',
    title: 'Fajita chicken rice',
    type: 'Main',
    categories: ['High protein'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 5,
    cookMin: 20,
    featured: true,
    image: makeSvgDataUri('Fajita chicken rice'),
    description: 'One pan. Smoky fajita chicken, peppers and fluffy rice.',
    ingredients: [
      '500g chicken thigh, sliced',
      '1 red pepper, sliced',
      '1 onion, sliced',
      '2 tsp fajita seasoning',
      '250g basmati rice',
      '500ml chicken stock',
      '1 tbsp oil',
      'Lime wedges to serve'
    ],
    steps: [
      'Fry chicken with seasoning until sealed.',
      'Add pepper and onion, cook 3 minutes.',
      'Stir in rice and stock. Bring to a simmer.',
      'Cover and cook 12 minutes. Rest 5 minutes, fluff, serve with lime.'
    ]
  },

  // More recipes
  {
    id: 'r_garlic_butter_prawns',
    title: 'Garlic butter prawns',
    type: 'Starter',
    categories: ['Appetizers'],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 5,
    cookMin: 6,
    featured: false,
    image: makeSvgDataUri('Garlic butter prawns'),
    description: 'Fast, fancy starter with lemon and parsley.',
    ingredients: [
      '200g raw prawns',
      '2 cloves garlic, minced',
      '2 tbsp butter',
      '1 tbsp olive oil',
      'Half a lemon (juice)',
      'Handful parsley, chopped',
      'Salt and pepper'
    ],
    steps: [
      'Heat butter and oil. Add garlic for 30 seconds.',
      'Add prawns and cook until pink.',
      'Add lemon and parsley. Season and serve immediately.'
    ]
  },
  {
    id: 'r_tomato_bruschetta',
    title: 'Tomato bruschetta',
    type: 'Starter',
    categories: ['Appetizers','Vegan'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 5,
    featured: false,
    image: makeSvgDataUri('Tomato bruschetta'),
    description: 'Toasted bread with garlicky tomatoes and basil.',
    ingredients: [
      '4–6 slices crusty bread',
      '2 ripe tomatoes, diced',
      '1 clove garlic',
      'Handful basil, torn',
      '1 tbsp olive oil',
      '1 tsp balsamic (optional)',
      'Salt and pepper'
    ],
    steps: [
      'Toast bread. Rub with garlic.',
      'Mix tomatoes, basil, oil and seasoning.',
      'Spoon onto toast and serve.'
    ]
  },
  {
    id: 'r_roasted_garlic_parmesan_potatoes',
    title: 'Roasted garlic Parmesan potatoes',
    type: 'Side',
    categories: ['Sides'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 35,
    featured: false,
    image: makeSvgDataUri('Roasted Parmesan potatoes'),
    description: 'Crispy edges, soft centres, loads of flavour.',
    ingredients: [
      '800g baby potatoes, halved',
      '2 tbsp olive oil',
      '2 cloves garlic, minced',
      '3 tbsp grated Parmesan',
      '1 tsp dried rosemary',
      'Salt and pepper'
    ],
    steps: [
      'Heat oven to 220°C. Toss potatoes with oil, garlic, rosemary and seasoning.',
      'Roast 30 minutes, turning once.',
      'Sprinkle Parmesan and roast 5 more minutes.'
    ]
  },
  {
    id: 'r_vegan_chickpea_curry',
    title: 'Vegan chickpea curry',
    type: 'Main',
    categories: ['Vegan'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 25,
    featured: false,
    image: makeSvgDataUri('Vegan chickpea curry'),
    description: 'Warming, budget-friendly curry with coconut milk.',
    ingredients: [
      '1 onion, chopped',
      '2 cloves garlic, minced',
      '1 tbsp curry powder',
      '400g chopped tomatoes',
      '400g chickpeas (drained)',
      '200ml coconut milk',
      'Handful spinach',
      'Rice to serve'
    ],
    steps: [
      'Cook onion until soft. Add garlic and curry powder for 30 seconds.',
      'Add tomatoes, chickpeas and coconut milk. Simmer 15 minutes.',
      'Stir in spinach to wilt. Season and serve with rice.'
    ]
  },
  {
    id: 'r_french_onion_soup',
    title: 'French onion soup',
    type: 'Starter',
    categories: ['French Bistro'],
    difficulty: 'Medium',
    servings: 4,
    prepMin: 10,
    cookMin: 50,
    featured: false,
    image: makeSvgDataUri('French onion soup'),
    description: 'Slow-caramelised onions, rich stock, cheesy toast on top.',
    ingredients: [
      '3 large onions, thinly sliced',
      '2 tbsp butter',
      '1 tbsp olive oil',
      '1 tbsp plain flour',
      '1.2L beef (or veg) stock',
      '1 tsp thyme',
      'Baguette slices',
      'Grated Gruyère or cheddar'
    ],
    steps: [
      'Cook onions gently in butter and oil for 35–40 minutes until deep golden.',
      'Stir in flour, cook 1 minute.',
      'Add stock and thyme, simmer 10 minutes.',
      'Top with toasted bread and cheese; grill until bubbling.'
    ]
  },
  {
    id: 'r_high_protein_overnight_oats',
    title: 'High-protein overnight oats',
    type: 'Breakfast',
    categories: ['Breakfast','High protein'],
    difficulty: 'Easy',
    servings: 1,
    prepMin: 5,
    cookMin: 0,
    featured: false,
    image: makeSvgDataUri('High-protein overnight oats'),
    description: 'Set it in the fridge, grab it in the morning. Thick, creamy, and filling.',
    ingredients: [
      '50g oats',
      '150g Greek yoghurt',
      '120ml milk (any)',
      '1 tsp honey (optional)',
      'Berries or banana to top'
    ],
    steps: [
      'Stir oats, yoghurt and milk together in a jar.',
      'Sweeten if you want.',
      'Chill overnight. Top with fruit.'
    ]
  },
  {
    id: 'r_pancakes_fluffy',
    title: 'Fluffy pancakes',
    type: 'Breakfast',
    categories: ['Breakfast','Desserts'],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 8,
    cookMin: 12,
    featured: false,
    image: makeSvgDataUri('Fluffy pancakes'),
    description: 'Soft, thick pancakes. Perfect with syrup and fruit.',
    ingredients: [
      '160g plain flour',
      '2 tsp baking powder',
      '1 tbsp sugar',
      '1 egg',
      '220ml milk',
      '1 tbsp melted butter',
      'Pinch of salt'
    ],
    steps: [
      'Mix dry ingredients in a bowl.',
      'Whisk egg, milk and butter, then combine with dry mix.',
      'Cook small ladles in a lightly oiled pan. Flip when bubbles appear.'
    ]
  },
  {
    id: 'r_chocolate_mug_cake',
    title: 'Chocolate mug cake',
    type: 'Dessert',
    categories: ['Desserts'],
    difficulty: 'Easy',
    servings: 1,
    prepMin: 5,
    cookMin: 2,
    featured: false,
    image: makeSvgDataUri('Chocolate mug cake'),
    description: 'Fast dessert for when you need something sweet immediately.',
    ingredients: [
      '4 tbsp plain flour',
      '3 tbsp sugar',
      '2 tbsp cocoa powder',
      '1 egg',
      '3 tbsp milk',
      '2 tbsp oil',
      'Pinch salt'
    ],
    steps: [
      'Mix dry ingredients in a mug.',
      'Stir in egg, milk and oil until smooth.',
      'Microwave 60–90 seconds until risen. Rest 30 seconds and eat.'
    ]
  },
  {
    id: 'r_pesto_pasta_salad',
    title: 'Pesto pasta salad',
    type: 'Side',
    categories: ['Pasta','Sides'],
    difficulty: 'Easy',
    servings: 4,
    prepMin: 10,
    cookMin: 12,
    featured: false,
    image: makeSvgDataUri('Pesto pasta salad'),
    description: 'Great for lunches. Add chicken or mozzarella if you like.',
    ingredients: [
      '300g pasta',
      '3 tbsp pesto',
      'Handful cherry tomatoes, halved',
      'Half cucumber, diced',
      'Salt and pepper',
      'Olive oil (optional)'
    ],
    steps: [
      'Cook pasta and cool under cold water.',
      'Mix with pesto and veg.',
      'Season and chill before serving.'
    ]
  },
  {
    id: 'r_lemon_herb_salmon',
    title: 'Lemon herb salmon',
    type: 'Main',
    categories: ['High protein'],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 5,
    cookMin: 14,
    featured: false,
    image: makeSvgDataUri('Lemon herb salmon'),
    description: 'Oven-baked salmon with lemon, herbs and garlic.',
    ingredients: [
      '2 salmon fillets',
      '1 tbsp olive oil',
      '1 clove garlic, minced',
      'Half lemon (zest + juice)',
      '1 tsp mixed herbs',
      'Salt and pepper'
    ],
    steps: [
      'Heat oven to 200°C. Put salmon on a tray.',
      'Mix oil, garlic, lemon and herbs, then spoon over salmon.',
      'Bake 12–14 minutes until just cooked.'
    ]
  },
  {
    id: 'r_caprese_salad',
    title: 'Caprese salad',
    type: 'Side',
    categories: ['Sides'],
    difficulty: 'Easy',
    servings: 2,
    prepMin: 8,
    cookMin: 0,
    featured: false,
    image: makeSvgDataUri('Caprese salad'),
    description: 'Fresh tomato, mozzarella and basil. Simple but unreal.',
    ingredients: [
      '2 tomatoes, sliced',
      '200g mozzarella, sliced',
      'Fresh basil',
      'Olive oil',
      'Salt and pepper',
      'Balsamic glaze (optional)'
    ],
    steps: [
      'Layer tomato and mozzarella on a plate.',
      'Add basil leaves.',
      'Drizzle oil (and balsamic if you like). Season.'
    ]
  }
];
