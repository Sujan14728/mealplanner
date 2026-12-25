import { useMemo } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, X } from 'lucide-react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useWorkspace } from '@/hooks/useWorkspace'
import { capitalize } from '@/lib/format'
import {
  createRecipeFormSchema,
  DEFAULT_RECIPE_FORM,
  EMPTY_INGREDIENT,
  toFormValues,
  toRecipe,
  type RecipeFormValues,
} from '@/schemas/recipeForm'
import {
  CATEGORIES,
  DIETS,
  DIFFICULTIES,
  MEAL_TYPES,
  UNITS,
  type Diet,
  type Difficulty,
  type MealType,
  type Recipe,
  type Unit,
} from '@/schemas/recipe'

const ROW_GRID = 'md:grid-cols-[minmax(0,2fr)_5rem_6rem_minmax(0,1.4fr)_2.5rem]'

type NewRecipeFormProps = { onClose: () => void; recipe?: Recipe }

export const NewRecipeForm = ({ onClose, recipe }: NewRecipeFormProps) => {
  const recipesState = useRecipesContext()
  const { addRecipe, updateRecipe } = recipesState
  const { setPanel, openRecipeDetails } = useWorkspace()

  const takenTitles = useMemo(
    () =>
      recipesState.status === 'success'
        ? recipesState.recipes.filter((item) => item.id !== recipe?.id).map((item) => item.title)
        : [],
    [recipesState, recipe?.id],
  )
  const schema = useMemo(() => createRecipeFormSchema(takenTitles), [takenTitles])

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<RecipeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: recipe ? toFormValues(recipe) : DEFAULT_RECIPE_FORM,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'ingredients' })

  const onSubmit = (values: RecipeFormValues) => {
    if (recipe) {
      const updated = toRecipe(values, recipe.id)
      updateRecipe(updated)
      onClose()
      openRecipeDetails(updated.id)
      toast.success(`Saved changes to “${updated.title}”`)
      return
    }

    const created = toRecipe(values)
    addRecipe(created)
    onClose()
    toast.success(`Saved “${created.title}”`, {
      action: { label: 'Open recipes', onClick: () => setPanel('recipes') },
    })
  }

  return (
    <form noValidate className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit(onSubmit)}>
      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-5 p-4 md:p-6">
          <Field data-invalid={!!errors.title}>
            <FieldLabel htmlFor="recipe-title">Title</FieldLabel>
            <Input
              id="recipe-title"
              className="h-10"
              placeholder="e.g. Coconut Dal with Spinach"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? 'recipe-title-error' : undefined}
              {...register('title')}
            />
            <FieldError id="recipe-title-error" errors={[errors.title]} />
          </Field>

          <Field data-invalid={!!errors.description}>
            <FieldLabel htmlFor="recipe-description">
              Description <span className="text-muted-foreground font-normal">(optional)</span>
            </FieldLabel>
            <Textarea
              id="recipe-description"
              rows={2}
              placeholder="One line about the dish"
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? 'recipe-description-error' : undefined}
              {...register('description')}
            />
            <FieldError id="recipe-description-error" errors={[errors.description]} />
          </Field>

          <div className="grid grid-cols-3 gap-3">
            <Field data-invalid={!!errors.cookingTimeMinutes}>
              <FieldLabel htmlFor="recipe-time">Time (min)</FieldLabel>
              <Input
                id="recipe-time"
                inputMode="numeric"
                className="h-10"
                aria-invalid={!!errors.cookingTimeMinutes}
                aria-describedby={errors.cookingTimeMinutes ? 'recipe-time-error' : undefined}
                {...register('cookingTimeMinutes')}
              />
              <FieldError id="recipe-time-error" errors={[errors.cookingTimeMinutes]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="recipe-difficulty">Difficulty</FieldLabel>
              <Controller
                control={control}
                name="difficulty"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(value) => field.onChange(value as Difficulty)}
                  >
                    <SelectTrigger
                      id="recipe-difficulty"
                      ref={field.ref}
                      onBlur={field.onBlur}
                      className="h-10 w-full"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DIFFICULTIES.map((difficulty) => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {capitalize(difficulty)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <Field data-invalid={!!errors.servings}>
              <FieldLabel htmlFor="recipe-servings">Servings</FieldLabel>
              <Input
                id="recipe-servings"
                inputMode="numeric"
                className="h-10"
                aria-invalid={!!errors.servings}
                aria-describedby={errors.servings ? 'recipe-servings-error' : undefined}
                {...register('servings')}
              />
              <FieldError id="recipe-servings-error" errors={[errors.servings]} />
            </Field>
          </div>

          <Field data-invalid={!!errors.mealTypes}>
            <FieldLabel id="meal-type-label">Meal type</FieldLabel>
            <Controller
              control={control}
              name="mealTypes"
              render={({ field }) => (
                <ToggleGroup
                  type="multiple"
                  variant="outline"
                  spacing={1}
                  aria-labelledby="meal-type-label"
                  className="flex-wrap"
                  value={field.value}
                  onValueChange={(value) => field.onChange(value as MealType[])}
                >
                  {MEAL_TYPES.map((meal) => (
                    <ToggleGroupItem key={meal} value={meal} aria-invalid={!!errors.mealTypes}>
                      {capitalize(meal)}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              )}
            />
            <FieldError errors={[errors.mealTypes]} />
          </Field>

          <Field>
            <FieldLabel id="diet-label">Dietary tags</FieldLabel>
            <Controller
              control={control}
              name="diet"
              render={({ field }) => (
                <ToggleGroup
                  type="multiple"
                  variant="outline"
                  spacing={1}
                  aria-labelledby="diet-label"
                  className="flex-wrap"
                  value={field.value}
                  onValueChange={(value) => field.onChange(value as Diet[])}
                >
                  {DIETS.map((diet) => (
                    <ToggleGroupItem key={diet} value={diet}>
                      {capitalize(diet)}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              )}
            />
          </Field>

          <section className="space-y-3">
            <div>
              <h3 className="text-base font-semibold">Ingredients</h3>
              <FieldDescription>
                Leave amount and unit empty for “to taste”. The category groups your shopping list.
              </FieldDescription>
            </div>

            <div
              className={`text-muted-foreground hidden gap-2 text-xs font-semibold md:grid ${ROW_GRID}`}
            >
              <span>Name</span>
              <span>Amount</span>
              <span>Unit</span>
              <span>Category</span>
              <span />
            </div>

            {fields.map((field, index) => {
              const rowErrors = errors.ingredients?.[index]
              return (
                <div key={field.id} className="space-y-1.5">
                  <div
                    className={`grid grid-cols-3 gap-2 rounded-lg border p-3 md:border-0 md:p-0 ${ROW_GRID}`}
                  >
                    <Input
                      aria-label={`Ingredient ${index + 1} name`}
                      placeholder="Name"
                      className="col-span-2 h-10 md:col-span-1"
                      aria-invalid={!!rowErrors?.name}
                      {...register(`ingredients.${index}.name`)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-10 justify-self-end md:order-last"
                      aria-label={`Remove ingredient ${index + 1}`}
                      disabled={fields.length === 1}
                      onClick={() => remove(index)}
                    >
                      <X />
                    </Button>
                    <Input
                      aria-label={`Ingredient ${index + 1} amount`}
                      placeholder="Amount"
                      inputMode="decimal"
                      className="h-10"
                      aria-invalid={!!rowErrors?.quantity}
                      {...register(`ingredients.${index}.quantity`)}
                    />
                    <Controller
                      control={control}
                      name={`ingredients.${index}.unit`}
                      render={({ field: unitField }) => (
                        <Select
                          value={unitField.value || undefined}
                          onValueChange={(value) =>
                            unitField.onChange(value === 'none' ? '' : (value as Unit))
                          }
                        >
                          <SelectTrigger
                            ref={unitField.ref}
                            onBlur={unitField.onBlur}
                            aria-label={`Ingredient ${index + 1} unit`}
                            className="h-10 w-full"
                          >
                            <SelectValue placeholder="Unit" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No unit</SelectItem>
                            {UNITS.map((unit) => (
                              <SelectItem key={unit} value={unit}>
                                {unit}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <Controller
                      control={control}
                      name={`ingredients.${index}.category`}
                      render={({ field: categoryField }) => (
                        <Select
                          value={categoryField.value || undefined}
                          onValueChange={categoryField.onChange}
                        >
                          <SelectTrigger
                            ref={categoryField.ref}
                            onBlur={categoryField.onBlur}
                            aria-label={`Ingredient ${index + 1} category`}
                            aria-invalid={!!rowErrors?.category}
                            className="h-10 w-full"
                          >
                            <SelectValue placeholder="Category" />
                          </SelectTrigger>
                          <SelectContent>
                            {CATEGORIES.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <FieldError
                    errors={[rowErrors?.name, rowErrors?.quantity, rowErrors?.category]}
                  />
                </div>
              )
            })}

            <FieldError errors={[errors.ingredients?.root, errors.ingredients]} />

            <Button
              type="button"
              variant="outline"
              className="h-10 border-dashed"
              onClick={() => append(EMPTY_INGREDIENT)}
            >
              <Plus />
              Add ingredient
            </Button>
          </section>
        </div>
      </ScrollArea>

      <div className="flex items-center justify-between gap-2 border-t p-4">
        <p role="alert" className="text-destructive text-sm">
          {isSubmitted && Object.keys(errors).length > 0 && 'Some fields need attention.'}
        </p>
        <div className="flex gap-2">
          <Button type="button" variant="outline" className="h-10 px-4" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="h-10 px-5">
            {recipe ? 'Save changes' : 'Save recipe'}
          </Button>
        </div>
      </div>
    </form>
  )
}
