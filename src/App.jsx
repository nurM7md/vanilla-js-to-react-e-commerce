
import { createHashRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import './index.css'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import CartPage from './Pages/CartPage'
import LayOut from './Components/Layout/LayOut'

function App() {
  const routes = createHashRouter([
    {
      path : '/',
      element : <LayOut />,
      children : [
        {
          index : true,
          element : <Home />
        },
        {
          path : 'login',
          element : <Login />
        },
        {
          path : '/register',
          element : <Register />
        },
        {
          path : '/cart',
          element : <CartPage />
        }
      ]
    }
  ])

  return (
    <>
    <RouterProvider router={routes}/>
    </>
  )
}

export default App
