import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FilterProvider } from './context/FilterContext.jsx'
import { QueryClient, QueryClientContext, QueryClientProvider } from '@tanstack/react-query'


const client = new QueryClient()
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={client}>
    <FilterProvider>
      <App />
    </FilterProvider>
  </QueryClientProvider>

)
