# Mise: weekly meal planner

A single-page app for planning breakfast, lunch and dinner for a week and getting a combined shopping list.

- Live app: _add link_
- Source: _add link_

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and production build
npm run lint
```

Add `?fail=1` to the URL to see the error state of the recipe loader.

## What it does

- **Recipes:** loaded like an API call (short delay, `fetch`, validation). Search by name or ingredient. Filters (meal, diet, cooking time, and a "My recipes" toggle that shows only the recipes you added) sit behind a filter button next to the search and apply when you press Apply. Sort by name, time or difficulty from the list header.
- **Weekly plan:** 7 days by 3 meals. Add, replace, move (swap if the slot is taken) and remove.
- **Drag and drop or not:** every drag has an alternative. Drag a recipe card or a planned meal with the mouse or by touch; use the keyboard (Space, arrow keys, Space); or use the Add button and the ⋯ menu on each planned meal.
- **Recipe details from the plan:** click or tap a planned meal (or choose View details in its ⋯ menu) to see its ingredients in the recipes panel. Dragging still works because a drag only starts after the pointer moves. The details also list where that recipe appears in the week you are viewing.
- **Edit and delete your own recipes:** recipes you add show Edit and Delete on their details view. Edit reuses the add form, prefilled. Delete asks first in a dialog that says how many planned meals it will also be removed from. Titles must be unique, case-insensitive. Built-in recipes stay read-only.
- **Undo:** button, Ctrl/Cmd+Z, and an Undo action on every toast. Up to 50 steps.
- **PDF export:** the PDF button saves the visible week as a one-page landscape A4 sheet (days across, breakfast, lunch and dinner down) to print or share. It is drawn with jsPDF, loaded only when you click, so it looks the same in any browser or theme and has no browser header or footer.
- **Shopping list:** built from the plan, so it updates on every change, including undo. Identical ingredients are combined, units are converted (g and kg, ml and l, tsp and tbsp), items can be ticked off, hidden once ticked, and copied as text.
- **Add a recipe:** form with ingredient rows you can add and remove, and field-level validation. New recipes appear in the list straight away.
- **States:** loading skeletons, an error with retry, and empty states for no recipes, no search results, an empty shopping list and a finished one.
- **Saved in the browser:** the plan, your own recipes, ticked shopping items, and the theme.
- **Light, dark or system theme.**

## Design decisions

**The week is always on screen.** Planning is the main task, and a recipe list that covers the plan would hide what you are filling. On desktop the recipes and shopping list open in a panel that pushes the planner aside instead of covering it. On mobile there is no room for both, so the same content opens as a bottom sheet and the planner shows one day at a time with a day strip.

**Adding is quick and confirmed.** Tap an empty slot and the recipes open aimed at it (the slot is highlighted). Or just press Add and the recipe goes to the first empty slot, then the next one after that, so filling a day is a few taps. A toast says exactly where it went, with Undo. The recipe details view is read-only, with no add controls.

**Mistakes are cheap, not blocked.** There are no confirmation dialogs. Every change can be undone, and the Undo button names the change it would undo.

**Dragging is never the only way.** Dragging is a shortcut. The same actions exist for keyboard, tap and screen reader users. Move mode (choose "Move to another slot", then tap the destination) also works across days on mobile, where a one-day view cannot drag across days.

**One source of truth.** The plan stores recipe ids, not copies. The shopping list and counts are computed from the plan and never stored, so they cannot go out of date. The plan is changed by one pure reducer, and undo is a history around it.

**Shopping list rules.**

- Quantities are used as given in the recipe. Servings are not scaled.
- Amounts are added within a unit family only: g with kg, ml with l, tsp with tbsp. Counts (piece, clove, slice) are never converted into each other, and a weight is never added to a spoon. If an ingredient appears in two families, it stays on one row, for example "200 g + 2 tsp".
- "To taste" ingredients (no quantity) are never added up.
- Each row notes how many meals use it and, when units were mixed, the original amounts ("600 ml + ½ l + ½ l").
- Matching is by name, ignoring case and spaces.

**Handling the messy data.** Missing description: not shown. Missing cooking time: "Time not set", sorted last, and left out when a time filter is on, because it cannot be promised as quick. Missing quantity: "To taste". Long titles: clamped to three lines in the planner and wrapped in cards. A recipe that fails validation is skipped with a console warning, so one bad record does not break the list.

**Visual design.** A warm paper background and a deep green primary. Breakfast, lunch and dinner each have a tint with an icon and a label, so colour is never the only cue. Bricolage Grotesque for headings and Figtree for text, self-hosted. Light and dark values were chosen separately, and contrast was calculated for every pair.

**Accessibility.** Keyboard operable throughout, with a skip link and visible focus rings. Focus returns to the opener when a dialog or panel closes. Controls have names that include their visible text. Drag actions are announced to screen readers ("Picked up Aloo Paratha", "Dropped on Wed 23 · Lunch"). Reduced-motion settings are respected. Targets are at least 40 px, and the page does not scroll sideways at 320 px. It was checked with axe-core in light and dark, desktop and phone, with 0 violations, plus scripted keyboard tests.

## Tech

React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI primitives through shadcn/ui (copied into `src/components/ui` and restyled with our own tokens, fonts and meal colours, not used as a ready-made theme), zod for validating recipe data and the form, react-hook-form, dnd-kit, motion, sonner, next-themes.

State is React state plus a reducer and four contexts (recipes, workspace, plan, shopping). No state library, because the state is small and has clear owners. Pure logic lives in `src/lib` (plan reducer, recipe query, shopping list, formatting), with no React in it.

```
src/
  api/          fake API call for recipes
  schemas/      zod schemas (recipe, form, stored data)
  lib/          plan reducer + undo history, search/filter/sort, shopping list, formatting
  context/      recipes, workspace, plan, shopping providers
  hooks/        useRecipes, usePlan, useWorkspace, ...
  components/   layout, planner, recipes, shopping, ui
public/recipes.json
```

## What I did not complete

- **No automated tests.** The pure functions (plan reducer, shopping merge, recipe query) are the first place I would add them. I checked them with throwaway scripts, and the UI with axe-core and keyboard scripts run in a browser.
- **No limit on weeks, but no week copy.** You can plan any week with the arrows, but there is no "copy last week" action. Saved plans from before week navigation (keyed by day name) are dropped.
- **No redo.** Undo only covers plan changes, not new recipes or ticked shopping items.
- **Not tried by hand on a real device:** touch dragging. It was not tested with a real screen reader either.
- **Mobile:** recipes cannot be dragged out of the bottom sheet, because it covers the planner. Tap Add instead.
- **A recipe can go in any slot,** for example a breakfast recipe at dinner, with no warning.
- **Shopping list matching is by exact name,** so "tomato" and "tomatoes" are separate rows. Row amounts can still grow after you tick a row.
- **Two browser tabs can overwrite each other,** because there is no cross-tab sync.

## What I would do with more time

- Tests: reducer and shopping-merge unit tests, a few component tests, and one end-to-end drag test.
- A "copy this week to next week" action.
- Redo, and undo for shopping ticks and recipes.
- Ingredient name normalisation (plurals, synonyms) and a pantry list to subtract from the shopping list.
- Warn when a recipe does not fit the meal.
- A real backend, so plans survive across devices and can be shared.
- A test with real screen readers and people, and more checks on real phones.
