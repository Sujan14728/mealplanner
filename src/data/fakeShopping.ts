export type FakeShoppingItem = {
  id: string
  name: string
  quantity: string
  note?: string
  checked?: boolean
}

export type FakeShoppingGroup = {
  category: string
  items: FakeShoppingItem[]
}

const item = (
  name: string,
  quantity: string,
  note?: string,
  checked?: boolean,
): FakeShoppingItem => ({ id: name, name, quantity, note, checked })

export const FAKE_SHOPPING: FakeShoppingGroup[] = [
  {
    category: 'Vegetables',
    items: [
      item('Onion', '10', '8 meals'),
      item('Garlic', '26 cloves', '8 meals'),
      item('Tomato', '6'),
      item('Potato', '1.5 kg', '500 g + 1 kg'),
      item('Ginger', '80 g'),
      item('Green chilli', '6'),
      item('Coriander', '50 g', undefined, true),
      item('Carrot', '3'),
      item('Cucumber', '1½'),
      item('Red pepper', '4'),
      item('Broccoli', '1'),
      item('Cabbage', '200 g', undefined, true),
    ],
  },
  {
    category: 'Fruit',
    items: [
      item('Banana', '2'),
      item('Mixed berries', '80 g'),
      item('Avocado', '1', undefined, true),
      item('Lemon', '3'),
      item('Lime', '1½'),
      item('Mango', '1'),
    ],
  },
  {
    category: 'Dairy & eggs',
    items: [
      item('Egg', '7'),
      item('Milk', '300 ml', '100 ml + 150 ml + 50 ml'),
      item('Plain yogurt', '650 g', '200 g + 200 g + 250 g'),
      item('Ghee', '100 g'),
      item('Parmesan', '40 g', undefined, true),
    ],
  },
  {
    category: 'Meat & fish',
    items: [
      item('Chicken thigh', '1.8 kg', '800 g + 1 kg'),
      item('Minced beef', '500 g'),
      item('Minced chicken', '500 g'),
      item('Salmon fillet', '300 g'),
      item('Prawns', '250 g'),
      item('Tinned tuna', '160 g'),
    ],
  },
  {
    category: 'Pantry',
    items: [
      item('Basmati rice', '800 g', '500 g + 300 g'),
      item('Red lentils', '300 g'),
      item('Rolled oats', '180 g', '120 g + 60 g'),
      item('Plain flour', '800 g', '400 g + 0.4 kg'),
      item('Chickpeas', '480 g'),
      item('Chopped tomatoes', '800 g'),
      item('Vegetable oil', '6 tbsp'),
      item('Olive oil', '12 tbsp'),
      item('Soy sauce', '4 tbsp'),
      item('Vegetable stock', '1.2 l'),
      item('Chia seeds', '1 tbsp', undefined, true),
      item('Honey', '1 tsp + 1 tbsp', 'Different units, kept separate'),
      item('Almonds', '20 g'),
      item('Peanut butter', '1 tbsp'),
      item('Sugar', '1 tbsp', undefined, true),
      item('Rice noodles', '200 g'),
      item('Spaghetti', '400 g'),
      item('Penne', '250 g'),
      item('Baking powder', '1 tsp'),
      item('Coconut milk', '400 ml'),
    ],
  },
  {
    category: 'Spices',
    items: [
      item('Cumin', '2 tsp'),
      item('Garam masala', '2 tsp + 1 tbsp', 'Different units, kept separate'),
      item('Turmeric', '2 tsp'),
      item('Salt', '3 tsp + to taste', 'Some recipes give no amount'),
      item('Paprika', '1 tbsp'),
      item('Chilli powder', '1 tsp'),
      item('Black pepper', 'To taste'),
    ],
  },
  {
    category: 'Bakery',
    items: [item('Bread', '2 slices')],
  },
]
