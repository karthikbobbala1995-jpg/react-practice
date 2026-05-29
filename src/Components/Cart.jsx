import React, { useContext } from 'react'
import ProductContext from '../Context/productContext'

const Cart = () => {
    const productList = useContext(ProductContext);
    console.log('[Cart]',productList)
  return (
    <div>
      <h4>Cart Component</h4>
    </div>
  )
}

export default Cart
