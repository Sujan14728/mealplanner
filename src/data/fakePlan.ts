export const DAYS = [
  { name: 'Mon', fullName: 'Monday', date: 21 },
  { name: 'Tue', fullName: 'Tuesday', date: 22 },
  { name: 'Wed', fullName: 'Wednesday', date: 23 },
  { name: 'Thu', fullName: 'Thursday', date: 24 },
  { name: 'Fri', fullName: 'Friday', date: 25 },
  { name: 'Sat', fullName: 'Saturday', date: 26 },
  { name: 'Sun', fullName: 'Sunday', date: 27 },
]

export const TODAY = 'Thu'

export const MEALS = ['Breakfast', 'Lunch', 'Dinner']

export const FAKE_PLAN: Record<string, { title: string; meta: string }> = {
  'Mon-Breakfast': { title: 'Banana Oat Pancakes', meta: '20 min · 2 serv' },
  'Mon-Dinner': { title: 'Spaghetti Bolognese', meta: '50 min · 4 serv' },
  'Tue-Lunch': { title: 'Greek Salad', meta: '15 min · 2 serv' },
  'Wed-Lunch': { title: 'Chickpea Curry', meta: '35 min · 4 serv' },
  'Sat-Dinner': {
    title:
      'Slow-Roasted Chicken Thighs with Paprika Potatoes, Charred Red Peppers and Lemon Yogurt Sauce',
    meta: '1 h 35 min · 4 serv',
  },
  'Sun-Dinner': { title: 'Aubergine and Coconut Curry', meta: 'Time not set · 4 serv' },
}
