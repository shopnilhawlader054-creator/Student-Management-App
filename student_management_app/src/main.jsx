import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import StudentContextApi from './StudentContextApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <StudentContextApi> 
      <App/>
    </StudentContextApi>
    </BrowserRouter>
  </StrictMode>

)
