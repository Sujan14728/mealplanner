# Checklist

Legend: [x] done, [~] layout only (fake data, no logic), [ ] not started

## Assignment requirements

### Recipe list

- [x] Search by name (also matches ingredients)
- [x] Filter by diet
- [x] Filter by cooking time
- [x] Sort recipes
- [x] Load `recipes.json` like an API
- [~] Handle missing data (null description, time, quantity)
- [ ] Very long title (r28)

### Weekly meal plan

- [x] 7 days x breakfast, lunch, dinner
- [x] Add recipe
- [x] Remove recipe
- [x] Move recipe (tap: pick Move, then a slot; swaps if occupied)
- [x] Drag and drop (recipe to slot, slot to slot, slot to remove zone)
- [x] Keyboard alternative (dnd-kit keyboard drag, plus Add button and slot menu)
- [x] Tap alternative

### Shopping list

- [x] Auto-update when the plan changes
- [x] Combine identical ingredients
- [x] g/kg, ml/l and tsp/tbsp conversion, to-taste rule
- [x] Checkboxes, progress, hide checked
- [x] Copy list (copies unchecked items)

### Add a recipe

- [x] Form (dialog on desktop, sheet on mobile)
- [x] Add and remove ingredient rows
- [x] Validation with clear messages
- [x] Save and show in the recipe list (marked "Yours"; lost on reload until Step 8)

### Undo

- [x] Undo plan changes (button, Ctrl+Z, toast action; no redo)

### States and responsiveness

- [x] Loading state (recipes)
- [~] Empty states (recipes and shopping list done; empty planner hint left)
- [x] Error state with retry (recipes)
- [x] Desktop layout
- [x] Mobile layout

### Submission

- [ ] Public live link
- [ ] Repository on GitHub
- [x] README (design decisions, incomplete features, future improvements)

## Open issues

- [x] Remove the servings stepper (brief says no scaling)
- [ ] Decide on shadcn vs "no pre-styled UI kits" (plan: keep, restyle, explain in README)

## Leftovers from the old plan

- [x] Dark/light mode toggle (light, dark, system; saved by next-themes)
- [x] Final theme (own palette, Bricolage Grotesque + Figtree, meal colours, both modes; contrast checked by script, not yet by eye)
- [x] Safe-area inset on mobile (bottom nav)
- [x] Replace hard-coded values (57 badge, 17 planned meals)
- [x] Lift state so the mobile "Adding to" banner works
- [x] Controlled filters and search
- [~] Keep recipe selection and checked items when the panel closes (checked items kept; recipe selection and filters still reset)
- [x] Stop prop-drilling `onNewRecipe` (WorkspaceContext)

## Order of work

1. [x] Data layer: zod schemas, async load, null handling, remove servings stepper
2. [x] Recipes list logic: search, filters, sort, states
3. [x] Plan state: add, remove, move (tap and select first)
4. [x] Undo
5. [x] Drag and drop (pointer, touch, keyboard)
6. [x] Shopping list logic
7. [x] Add-recipe form validation and saving
8. [x] Persistence (localStorage)
9. [x] Dark/light toggle, then final theme
10. [x] Accessibility pass
11. [~] README, GitHub, deploy

## Added during Step 3

- [x] Open recipe details from a planner slot (click, tap, Enter, or View details in the ⋯ menu)
- [ ] Empty-week hint in the planner
- [x] Week switcher: plan any week. Slots are keyed by date (`2026-12-25-dinner`), the shopping list and checked items are per visible week
- [ ] Warn when a recipe's meal type does not match the slot (currently allowed)
- [~] Test dragging by hand (keyboard drag, escape and undo verified in a real browser; mouse drag and touch still to try by hand)
- [ ] Mobile: recipes cannot be dragged out of the sheet (tap Add is the path)
- [ ] Reject a new recipe whose title already exists
- [ ] Custom recipes are hidden if the recipe load fails
- [ ] Persistence: sync between browser tabs, a Reset / Clear week button
- [x] Look at both themes in the browser (checked with screenshots)
- [x] Check the top bar at 320 and 360 px wide (brand icon hides below 380 px)

- [x] Loading skeletons for planned meals and the shopping list while recipes load (no "Recipe unavailable" flash on reload); PDF button waits too
- [x] Export the visible week as a printable PDF (jsPDF, landscape A4, schedule only)

## Added during Step 10 (accessibility pass, all fixed)

- [x] Focus returned to the page body after closing a dialog or panel: now returns to the button that opened it
- [x] Page scrolled sideways at 320 px: fixed (WCAG reflow)
- [x] Visible text not in the accessible name (day buttons, Shopping list button, planned slots): fixed
- [x] Hover colour of primary buttons below 4.5:1 contrast: now darkens instead of fading
- [x] Select boxes were 32 px tall: now 40 px
- [x] Skip to planner link added
- [x] "1 servings" now reads "1 serving"
- [ ] Try the app with a real screen reader (NVDA / VoiceOver); automated checks cannot judge the spoken result
- [ ] Mouse drag and touch drag still to try by hand
- [x] Removed the "Adding to" selector and tip; filters moved into a popover with Apply; sort moved next to Clear filters
- [ ] Mobile: nothing shows the destination slot while the recipes sheet is open (the toast confirms after adding)
