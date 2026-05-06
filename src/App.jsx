import './App.css'
import { RouterProvider } from 'react-router-dom'
import Login from './Components/Auth/Login'
import { router } from './routes/router'
import { AuthProvider } from './context/AuthContext'

function App() {

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
