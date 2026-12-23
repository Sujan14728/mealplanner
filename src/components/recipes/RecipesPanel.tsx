export const RecipesPanel = () => {
  return (
    <ul className="space-y-2 p-4">
      {Array.from({ length: 30 }, (_, i) => (
        <li key={i} className="text-muted-foreground rounded-lg border p-3 text-sm">
          Recipe placeholder {i + 1}
        </li>
      ))}
    </ul>
  )
}
