# Mise

A weekly meal planner: pick recipes, place them in a 7-day grid of breakfast, lunch and dinner, and get one shopping list for the week.

## Design decisions

**The plan stays on screen.** Planning is the main job, so on desktop the recipes and the shopping list open in a side panel that pushes the planner over instead of covering it. On a phone there isn't room for both, so the same content opens in a bottom sheet and the planner shows one day at a time.

**Adding a recipe takes few taps.** Tapping an empty slot opens the recipes aimed at that slot. Pressing Add on a recipe puts it in the first empty slot, then the next one. A toast says where it went and offers Undo.

**Dragging is never the only way.** Meals can be dragged with a mouse or by touch, moved with the keyboard (Space, arrow keys, Space), or handled with the Add button and the ⋯ menu on each planned meal.

**Undo instead of confirmation.** Moving, replacing and removing meals can be undone with the Undo button, Ctrl/Cmd+Z or the toast, so I didn't add "are you sure?" dialogs. The one exception is deleting one of your own recipes, because that can't be undone.

**The plan stores only recipe ids.** The shopping list and the counts are worked out from the plan each time, so they can't get out of sync. One reducer changes the plan, and undo keeps earlier snapshots of it.

**Shopping list rules.** Quantities are used as written, with no scaling by servings. Amounts are only added within the same kind of unit (g with kg, ml with l, tsp with tbsp), and shown in the larger unit when it reads better, for example 1500 g as 1.5 kg. Pieces, cloves and slices are never converted. An ingredient with no quantity shows as "to taste". Ingredients are matched by name, ignoring case.

**Messy data.** A missing description is left out. A missing cooking time reads "Time not set" and sorts last. A missing quantity reads "To taste". Very long titles are cut off in the planner. A recipe that fails validation is skipped so it can't break the list.

**Look and accessibility.** Each meal has its own plus an icon and a label, so colour is never the only cue. Everything works with the keyboard, focus returns to where it was when a panel closes, drag and drop is announced to screen readers, and reduced-motion settings are respected.

**Tools.** React, TypeScript, Vite and Tailwind. For components I used shadcn/ui and restyled it with my own colours, fonts and meal tints instead of using a ready-made theme. Plain React state with one reducer and a few contexts, no state library.

## Features I did not complete

- No redo, and undo only covers the plan, not recipe edits or ticked shopping items.
- No "copy this week to next week".
- Any recipe can go in any slot, even a breakfast recipe at dinner, and nothing warns you.
- The shopping list matches ingredients by exact name, so "tomato" and "tomatoes" are two rows.
- On mobile you can't drag a recipe out of the bottom sheet, so you use the Add button.
- Two open tabs can overwrite each other's saved data.

## Improvements with more time

- Redo, and undo for shopping ticks and recipe edits.
- A "copy this week" action.
- Smarter ingredient matching (plurals, synonyms) and a pantry list to take away from the shopping list.
- A warning when a recipe doesn't suit the meal.
- A real backend so plans follow you between devices.
