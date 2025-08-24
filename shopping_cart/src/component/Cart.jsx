


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { applyTempUpdate, removeFromCart,updateTempQuantity } from "../Feature/shopCart/CartSlice";

function Cart() {
  const {items:cartItems,tempItems,totalPrice} = useSelector(state => state.cart)
  useSelector(state => console.log(state))
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleRemoveItem = (id) =>{
    dispatch(removeFromCart(id))
  }
  const handleUpdateQuantity = (id,quantity) =>{
    dispatch(updateTempQuantity({id,quantity}))
  } 

  const handleApplyUpdates = () =>{
    tempItems.ForEach((item) =>{
      dispatch(applyTempUpdate(item.id))

    })
  }
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">
          Your Cart
        </h2>

        {/* Cart Item */}
       { cartItems.map((item)=>(
        <div className="flex items-center gap-6 py-6 border-b" key = {item.id}>
          <img
            src={item.image}
            alt={item.title}
            className="w-28 h-28 object-cover rounded-lg shadow-md"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-700">
              {item.title}
            </h3>
            <p className="text-gray-600 mt-1">
              Price: <span className="font-bold text-blue-600">${item.price}</span>
            </p>
            <div className="flex items-center gap-3 mt-3">
              <input
                type="number"
                min="1"
                value={tempItems.find((tempItem) => tempItem.id)?. quantity || item.quantity}
                onChange={(e)=>handleUpdateQuantity(item.id,parseInt(e.target.value))}
                className="w-16 px-2 py-1 border rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"onClick={handleApplyUpdates}>
                Update
              </button>
              <button className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200" onClick={()=>handleRemoveItem(item.id)}>
                Remove
              </button>
            </div>
          </div>
        </div>
       ))}

        {/* Total */}
        <div className="flex justify-between items-center py-6 border-t">
          <p className="text-lg font-semibold text-gray-700">
            Total: <span className="text-blue-600">${totalPrice}</span>
          </p>
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200">
            Checkout
          </button>
        </div>

        {/* Back Button */}
        <div className="mt-4">
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200" onClick={()=>navigate("/")}>
            Back to Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
