
import './App.css'

import ProductList from './component/ProductList'
import Cart from './component/Cart'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

function App() {
  

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element = {<ProductList/>}/>
        <Route path='/cart' element = {<Cart/>}/>
      </Routes>
    </Router>
   
    
    </>
  )
}

export default App
