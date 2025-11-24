import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { useRef } from 'react';
import { AiFillCloseCircle, AiFillMinusCircle, AiFillPlusCircle, AiOutlineShoppingCart } from 'react-icons/ai'
import { MdAccountCircle } from 'react-icons/md';


const Navbar = ({ Logout, user, cart, addtoCart, removeFromCart, clearCart, subTotal }) => {
  const [dropdown, setDropdown] = useState(false)
  const toogleDropdown = () => {

  }
  const toogleCart = () => {
    if (ref.current.classList.contains('translate-x-full')) {
      ref.current.classList.remove('translate-x-full')
      ref.current.classList.add('translate-x-0')
    }
    else if (!ref.current.classList.contains('translate-x-full')) {
      ref.current.classList.remove('translate-x-0')
      ref.current.classList.add('translate-x-full')
    }

  }
  const ref = useRef()
  return (
    <div className="flex flex-col md:flex-row md:justify-start justify-center  items-center mb-1 py-2 shadow-md sticky top-0 bg-white z-10">
      <div className="logo mr-auto  md:mx-5" >
        <Link href={'/'}> <Image width={200} height={40} src="/logo.png" alt="" /></Link>
      </div>
      <div className="nav">
        <ul className='flex items-center space-x-6 font-bold md:text-md'>
          <Link href={'/tshirts'}><li className='hover:text-pink-600'>Tshirts</li></Link>
          <Link href={'/hoodies'}><li className='hover:text-pink-600'>Hoodies</li></Link>
          {/* <Link href={'/mugs'}><li className='hover:text-pink-600'>Mugs</li></Link> */}
          {/* <Link href={'/stickers'}><li className='hover:text-pink-600'>Stickers</li></Link> */}
          {/* <Link href={'/'}><li>Tshirts</li></Link> */}
        </ul>
      </div>
      <div className="cursor-pointer absolute right-7 top-25 mx-5">
        <a onMouseOver={() => setDropdown(true)} onMouseLeave={() => setDropdown(false)}>{dropdown &&
          <div onMouseOver={toogleDropdown} onMouseLeave={toogleDropdown} className='absolute right-8 bg-pink-300 top-5 rounded-md px-5 w-40'>
            <ul>
              <a href='/myaccount'> <li className='py-1 hover:text-pink-700  text-sm'>My Account</li></a>
              <a href='/orders'><li className='py-1 hover:text-pink-700  text-sm'>Orders</li></a>
              <li onClick={Logout} className='py-1 hover:text-pink-700  text-sm'>Logout</li>
            </ul>
          </div>}
          {user.value && <MdAccountCircle className='text-2xl mx-2 md:text-2xl ' />}</a>
      </div>
      {/* {!user.value && <div className='cursor-pointer absolute right-10 top-25 mx-10'>
        <a href={'/login'}  >
          <button className='bg-pink-600 px-2 py-1 rounded-md text-sm text-white' >login</button>
        </a>
      </div>} */}
      {/* <div onClick={toogleCart} className="cursor-pointer cart absolute right-0 top-25 mx-5">
        <AiOutlineShoppingCart className='text-2xl' />
      </div> */}

      {/* <div ref={ref} className={`w-72 h-[100vh] sidecart overflow-y-scroll absolute  top-0 right-0 bg-pink-100 px-8 py-10 transform transition-transform ${Object.keys(cart).length !== 0 ? 'translate-x-0' : 'translate-x-full'} `} >
        <h2 className='font-bold text-xl text-center'>Shopping Cart</h2>
        <span onClick={toogleCart} className="absolute top-5 right-2 cursor-pointertext-2xl text-pink-500"><AiFillCloseCircle /></span>
        <ol className='list-decimal font-semibold'>
          {Object.keys(cart).length == 0 && <div className='my-4 font-semibold'>Your cart is empty!</div>}
          {Object.keys(cart).map((k) => {
            return <li key={k}>
              <div className="item flex my-5">
                <div className='font-semibold w-2/3'>{cart[k].name}({cart[k].size}/{cart[k].variant})</div>
                <div className='font-semibold w-1/3 flex items-center justify-center text-lg'><AiFillMinusCircle onClick={() => { removeFromCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className='cursor-pointer text-pink-500' /><span className='mx-2 text-sm'>{cart[k].qty}</span><AiFillPlusCircle onClick={() => { addtoCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant) }} className='cursor-pointer text-pink-500' /></div>
              </div>
            </li>
          })}

        </ol>
        <div className="font-bold my-2">SubTotal= ₹{subTotal}</div>
        <button className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-3 rounded-full focus:outline-none focus:shadow-outline disabled:bg-pink-400 disabled:cursor-not-allowed"><a href="/checkout">Check out</a></button>
        <button onClick={clearCart} className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-3 rounded-full focus:outline-none focus:shadow-outline disabled:bg-pink-400 disabled:cursor-not-allowed">Clear Cart</button>

      </div> */}
      {/* <div ref={ref} className={`w-72 h-[100vh] sidecart overflow-y-scroll absolute  top-0 right-0 bg-pink-100 px-8 py-10 transform transition-transform ${Object.keys(cart).length !== 0 ? 'translate-x-0' : 'translate-x-full'} `} >
        <h2 className='font-bold text-xl text-center'>Shopping Cart</h2>
        <span onClick={toogleCart} className="absolute top-5 right-2 cursor-pointertext-2xl text-pink-500"><AiFillCloseCircle /></span>
        <ol className='list-decimal font-semibold'>
          <div className='my-4 font-semibold'>Your cart is empty!</div>

        </ol>

      </div> */}
    </div>
  )

}

export default Navbar