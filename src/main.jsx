import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AppDataProvider } from './context/AppDataContext.jsx'
import { GlobalSearchProvider } from './context/GlobalSearchContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AppDataProvider>
          <GlobalSearchProvider>
            <App />
          </GlobalSearchProvider>
        </AppDataProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
