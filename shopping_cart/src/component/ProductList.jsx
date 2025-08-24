


import React, { useEffect, } from 'react'
import Navbar from './Navbar'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../Feature/shopCart/ProductSlice'
import { addToCart } from '../Feature/shopCart/CartSlice'

function ProductList() {

  const {items:products,status} =  useSelector((state)=>state.products)
  const dispatch = useDispatch()

  useEffect(() => {
    if(status === 'idle'){
      dispatch(fetchProducts())
    }
  }, [status])
  if(status === 'loading') return <p>Loading products....</p>
  if(status === 'failed') return <p>Failed to load products....</p>

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen py-10 px-6" >
        <h1 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Product List
        </h1>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Wrapper */}
              <div className="h-56 flex items-center justify-center bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain p-4"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col justify-between h-40">
                <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {product.title}
                </h2>
                <p className="text-gray-600 mt-2">
                  Price:{' '}
                  <span className="font-bold text-blue-600">
                    ${product.price}
                  </span>
                </p>
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200" onClick={()=>dispatch(addToCart(product))}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default ProductList
