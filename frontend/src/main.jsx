import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import ThemeRoot from './components/ThemeRoot.jsx'
import { store } from './store/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeRoot>
        <App />
      </ThemeRoot>
    </Provider>
  </StrictMode>,
)
