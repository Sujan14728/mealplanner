import { StrictMode } from 'react'
import { ThemeProvider } from 'next-themes'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PlanProvider } from '@/context/PlanProvider'
import { ShoppingProvider } from '@/context/ShoppingProvider'
import { RecipesProvider } from '@/context/RecipesProvider'
import { WorkspaceProvider } from '@/context/WorkspaceProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <RecipesProvider>
        <WorkspaceProvider>
          <PlanProvider>
            <ShoppingProvider>
              <App />
            </ShoppingProvider>
          </PlanProvider>
        </WorkspaceProvider>
      </RecipesProvider>
    </ThemeProvider>
  </StrictMode>,
)
