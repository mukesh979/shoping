import React from 'react'
import { AiFillCloseCircle, AiFillMinusCircle, AiFillPlusCircle, AiOutlineShoppingCart } from 'react-icons/ai'
import Link from 'next/link'

const Checkout = ({ cart, addtoCart, removeFromCart, clearCart, subTotal }) => {
  return (
    <div className='container px-14 sm:m-auto'>
      <h1 className='font-bold text-3xl my-8 text-center'>Checkout</h1>
      <h2 className='font-semibold text-xl'>1. Delivery Details</h2>
      <div className='mx-auto flex my-2'>
        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="name" className="leading-7 text-sm text-gray-600">Name</label>
            <input type="name" id="name" name="name" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>
        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="email" className="leading-7 text-sm text-gray-600">Email</label>
            <input type="email" id="email" name="email" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>

      </div>
      <div className='px-2 w-full'>

        <div className="mb-4">
          <label for="Address" className="leading-7 text-sm text-gray-600">Address</label>

          <textarea id="Address" name="Address" cols="30" rows="2" className="w-full bg-white rounded border border-gray-300
 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none
  text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
          ></textarea>
        </div>
      </div>
      <div className='mx-auto flex my-2'>
        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="phone" className="leading-7 text-sm text-gray-600">Phone</label>
            <input type="phone" id="phone" name="phone" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>
        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="City" className="leading-7 text-sm text-gray-600">City</label>
            <input type="text" id="City" name="City" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>
      </div>
      <div className='mx-auto flex my-2'>

        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="Pincode" className="leading-7 text-sm text-gray-600">Pincode</label>
            <input type="Pincode" id="Pincode" name="Pincode" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>
        <div className='px-2 w-1/2'>

          <div className="mb-4">
            <label for="State" className="leading-7 text-sm text-gray-600">State</label>
            <input type="text" id="State" name="State" className="w-full bg-white rounded border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
          </div>
        </div>
      </div>

      <h2 className='font-semiboldv text-xl'>2. Review Cart Items and Pay</h2>

      <div className=" sidecart bg-pink-100 p-6 m-2 " >

        <ol className='list-decimal font-semibold'>
          {Object.keys(cart).length == 0 && <div className='my-4 font-semibold'>Your cart is empty!</div>}
          {Object.keys(cart).map((k) => {
            return <li key={k}>
              <div className="item flex my-5">
                <div className='font-semibold '>{cart[k].name}{cart[k].size}/{cart[k].variant}</div>
                <div className='font-semibold w-1/3 flex items-center justify-center text-lg'><AiFillMinusCircle onClick={() => { removeFromCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className='cursor-pointer text-pink-500' /><span className='mx-2 text-sm'>{cart[k].qty}</span><AiFillPlusCircle onClick={() => { addtoCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className='cursor-pointer text-pink-500' /></div>

              </div>

            </li>

          })}

        </ol>
        <span className="font-bold">SubTotal= ₹{subTotal}</span>
      </div>
      <div className='mx-8'>
        <button className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline disabled:bg-pink-400 disabled:cursor-not-allowed">Pay Now</button>
      </div>

    </div>
  )

}

export default Checkout