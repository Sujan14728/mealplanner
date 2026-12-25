import { X } from 'lucide-react'

import { NewRecipeForm } from '@/components/recipes/NewRecipeForm'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useWorkspace } from '@/hooks/useWorkspace'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'

export const NewRecipeDialog = () => {
  const {
    newRecipeOpen: open,
    setNewRecipeOpen: onOpenChange,
    editingRecipeId,
    isDesktop,
  } = useWorkspace()
  const recipesState = useRecipesContext()
  const editing =
    recipesState.status === 'success'
      ? recipesState.recipes.find((recipe) => recipe.id === editingRecipeId)
      : undefined
  const title = editing ? 'Edit recipe' : 'New recipe'
  const form = (
    <NewRecipeForm
      key={editing?.id ?? 'new'}
      recipe={editing}
      onClose={() => onOpenChange(false)}
    />
  )

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          aria-describedby={undefined}
          className="flex h-[90dvh] flex-col gap-0 p-0 sm:max-w-2xl"
        >
          <DialogHeader className="border-b p-6 pr-14">
            <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
          </DialogHeader>
          {form}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        aria-describedby={undefined}
        className="gap-0 rounded-t-2xl p-0 data-[side=bottom]:h-[95dvh]"
      >
        <SheetHeader className="flex-row items-center justify-between border-b">
          <SheetTitle className="text-lg font-semibold tracking-tight">{title}</SheetTitle>
          <SheetClose asChild>
            <Button variant="outline" size="icon" className="size-10" aria-label="Close form">
              <X />
            </Button>
          </SheetClose>
        </SheetHeader>
        {form}
      </SheetContent>
    </Sheet>
  )
}
