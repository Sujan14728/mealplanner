import { Skeleton } from '@/components/ui/skeleton'

export const RecipeListSkeleton = () => (
  <div className="space-y-3" role="status" aria-label="Loading recipes">
    {Array.from({ length: 4 }, (_, index) => (
      <div key={index} className="space-y-3 rounded-xl border p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <Skeleton className="h-10 w-16" />
        </div>
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="h-5 w-24" />
      </div>
    ))}
  </div>
)
