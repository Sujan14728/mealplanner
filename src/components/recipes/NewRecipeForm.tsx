import { useState } from 'react'
import { Plus, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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

const UNITS = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'piece', 'clove', 'slice']
const CATEGORIES = [
  'Vegetables',
  'Fruit',
  'Dairy & eggs',
  'Meat & fish',
  'Pantry',
  'Spices',
  'Bakery',
]

const newRow = () => ({ id: crypto.randomUUID() })

export const NewRecipeForm = ({ onCancel }: { onCancel: () => void }) => {
  const [rows, setRows] = useState([newRow(), newRow()])

  return (
    <form className="flex min-h-0 flex-1 flex-col" onSubmit={(event) => event.preventDefault()}>
      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-5 p-4 md:p-6">
          <div className="space-y-1.5">
            <Label htmlFor="recipe-title">Title</Label>
            <Input id="recipe-title" className="h-10" placeholder="e.g. Coconut Dal with Spinach" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="recipe-description">
              Description <span className="text-muted-foreground font-normal">(optional)</span>
            </Label>
            <Textarea id="recipe-description" rows={2} placeholder="One line about the dish" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="recipe-time">Time (min)</Label>
              <Input id="recipe-time" type="number" min={0} className="h-10" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="recipe-difficulty">Difficulty</Label>
              <Select defaultValue="easy">
                <SelectTrigger id="recipe-difficulty" className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="recipe-servings">Servings</Label>
              <Input id="recipe-servings" type="number" min={1} defaultValue={2} className="h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm leading-none font-medium">Meal type</span>
            <ToggleGroup
              type="multiple"
              variant="outline"
              spacing={1}
              aria-label="Meal type"
              className="flex-wrap"
            >
              <ToggleGroupItem value="breakfast">Breakfast</ToggleGroupItem>
              <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
              <ToggleGroupItem value="dinner">Dinner</ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="space-y-2">
            <span className="text-sm leading-none font-medium">Dietary tags</span>
            <ToggleGroup
              type="multiple"
              variant="outline"
              spacing={1}
              aria-label="Dietary tags"
              className="flex-wrap"
            >
              <ToggleGroupItem value="vegetarian">Vegetarian</ToggleGroupItem>
              <ToggleGroupItem value="vegan">Vegan</ToggleGroupItem>
              <ToggleGroupItem value="dairy-free">Dairy-free</ToggleGroupItem>
              <ToggleGroupItem value="gluten-free">Gluten-free</ToggleGroupItem>
            </ToggleGroup>
          </div>

          <section className="space-y-3">
            <div>
              <h3 className="text-base font-semibold">Ingredients</h3>
              <p className="text-muted-foreground text-sm">
                Leave amount and unit empty for “to taste”. The category groups your shopping list.
              </p>
            </div>

            <div className="text-muted-foreground hidden grid-cols-[minmax(0,2fr)_5rem_6rem_minmax(0,1.4fr)_2.5rem] gap-2 text-xs font-semibold md:grid">
              <span>Name</span>
              <span>Amount</span>
              <span>Unit</span>
              <span>Category</span>
              <span />
            </div>

            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-3 gap-2 rounded-lg border p-3 md:grid-cols-[minmax(0,2fr)_5rem_6rem_minmax(0,1.4fr)_2.5rem] md:border-0 md:p-0"
              >
                <Input
                  aria-label="Ingredient name"
                  placeholder="Name"
                  className="col-span-2 h-10 md:col-span-1"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-10 justify-self-end md:order-last"
                  aria-label="Remove ingredient"
                  disabled={rows.length === 1}
                  onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
                >
                  <X />
                </Button>
                <Input
                  aria-label="Amount"
                  placeholder="Amount"
                  inputMode="decimal"
                  className="h-10"
                />
                <Select>
                  <SelectTrigger aria-label="Unit" className="h-10 w-full">
                    <SelectValue placeholder="Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {UNITS.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger aria-label="Category" className="h-10 w-full">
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
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              className="h-10 border-dashed"
              onClick={() => setRows((current) => [...current, newRow()])}
            >
              <Plus />
              Add ingredient
            </Button>
          </section>
        </div>
      </ScrollArea>

      <div className="flex justify-end gap-2 border-t p-4">
        <Button type="button" variant="outline" className="h-10 px-4" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="h-10 px-5">
          Save recipe
        </Button>
      </div>
    </form>
  )
}
