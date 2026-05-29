import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout'
import Dashboard from './Components/Dashboard'
import Cart from './Components/Cart'
import ProductContext from './Context/productContext'
import ProtectedRoute from './Components/ProtectedRoute'
import Login from './Components/Login'
import UserContext from './Context/UserContext'


function App() {
  const [productResponse, setProductResponse] = useState([]);
  const [userInfo,setUserInfo] = useState('')
  console.log('[APP]',userInfo)
  return (
    <>
      <ProductContext.Provider value={{ productResponse, setProductResponse }}>
        <UserContext.Provider value={{userInfo,setUserInfo}}>
          <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Dashboard />} />
              <Route path='/cart'
            element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
            }></Route>
            <Route path='/login' element={<Login/>}></Route>
          </Route>
        </Routes>
        </UserContext.Provider>

      </ProductContext.Provider>



    </>
  )
}

export default App
