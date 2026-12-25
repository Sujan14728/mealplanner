import { Trash2 } from 'lucide-react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

type DeleteRecipeDialogProps = {
  title: string
  plannedCount: number
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export const DeleteRecipeDialog = ({
  title,
  plannedCount,
  open,
  onOpenChange,
  onConfirm,
}: DeleteRecipeDialogProps) => (
  <AlertDialog open={open} onOpenChange={onOpenChange}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogMedia className="bg-destructive/10 text-destructive">
          <Trash2 />
        </AlertDialogMedia>
        <AlertDialogTitle>Delete “{title}”?</AlertDialogTitle>
        <AlertDialogDescription>
          {plannedCount > 0
            ? `It is planned in ${plannedCount} ${plannedCount === 1 ? 'meal' : 'meals'}, so it will be removed from your plan and shopping list as well. `
            : ''}
          This cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep recipe</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={onConfirm}>
          Delete recipe
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
)
