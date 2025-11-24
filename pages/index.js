// import Image from 'next/image'
// import { Inter } from 'next/font/google'
// import Navbar from '../components/Navbar'
// import Link from 'next/link'
// import Head from 'next/head'
// import Footer from '../components/Footer'
import Product from '@/models/Product'
import React from 'react'
import mongoose from "mongoose"
import { useState, useEffect } from 'react';
import axios from 'axios';
// const inter = Inter({ subsets: ['latin'] })

import ProductList from '../components/ProductList';



const index = ({ products }) => {

  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/blog/posts/').then((response) => {
      setData(response.data);
    })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <>
      <div>
        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-wrap -m-4 justify-center">

              {Object.keys(products).map((item) => {

                return <div key={products[item]._id} className="cursor-pointer rounded-sm relative bg-gray-100 p-4 m-2 sm:m-0 shadow-sm hover:shadow-2xl hover:scale-105 transition-all transform duration-500 lg:w-1/4 md:w-1/2 p-4 w-full shadow-lg ">
                  <a className="block relative rounded overflow-hidden">
                    <img alt="ecommerce" className="m-auto md-0 h-[45vh] block" src={products[item].img} />
                  </a>
                  <div className="mt-4 text-center">
                    <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">T-Shirts</h3>
                    <h2 className="text-gray-900 title-font text-lg font-medium">{products[item].title}</h2>
                    <p className="mt-1">₹{products[item].price}</p>
                    <div className="mt-1">
                      {products[item].size.includes('S') && <span className='border border-gray-300 px-1 mx-1'>S</span>}
                      {products[item].size.includes('M') && <span className='border border-gray-300 px-1 mx-1'>M</span>}
                      {products[item].size.includes('XL') && <span className='border border-gray-300 px-1 mx-1'>XL</span>}
                      {products[item].size.includes('XXL') && <span className='border border-gray-300 px-1 mx-1'>XXL</span>}
                      {products[item].size.includes('L') && <span className='border border-gray-300 px-1 mx-1'>L</span>}
                    </div>
                    <div className='mt-1'>
                      {products[item].color.includes('red') && <button className="border-2 border-gray-300 ml-1 bg-red-700 rounded-full w-4 h-4 focus:outline-none"></button>}
                      {products[item].color.includes('blue') && <button className="border-2 border-gray-300 ml-1 bg-blue-700 rounded-full w-4 h-4 focus:outline-none"></button>}
                      {products[item].color.includes('yellow') && <button className="border-2 border-gray-300 ml-1 bg-yellow-700 rounded-full w-4 h-4 focus:outline-none"></button>}
                      {products[item].color.includes('green') && <button className="border-2 border-gray-300 ml-1 bg-green-700 rounded-full w-4 h-4 focus:outline-none"></button>}
                      {products[item].color.includes('black') && <button className="border-2 border-gray-300 ml-1 bg-black rounded-full w-4 h-4 focus:outline-none"></button>}
                    </div>
                    <button className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline disabled:bg-pink-400 disabled:cursor-not-allowed"><a href={`/product/${products[item].slug}`}>Buy now</a></button>
                  </div>
                </div>

              })}
              {/* <Link herf={'/product/wear-the-code'}> </Link> */}




            </div>
          </div>
        </section>
      </div>
      {/* <section class="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
        <div class="mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-md text-center">
          <h2 class="font-montserrat text-2xl font-bold sm:text-3xl">Décor Delights</h2>
          <p class="mt-4 text-base font-futura text-gray-700">Transform Your Space with Rajasthani Charm</p>
        </div>
          <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:mt-16 lg:grid-cols-4 lg:gap-4">
            {Object.keys(products).map((item) => {

              return <article key={products[item]._id} class="cursor-pointer rounded-sm relative bg-gray-100 p-4 m-2 sm:m-0 shadow-sm hover:shadow-2xl hover:scale-105 transition-all transform duration-500" href="/product/Tealight%20Candle%20Holder%20for%20Home%20D%C3%A9cor%20%7C%20Perfect%20Candle%20Stand%20for%20Diwali%20Decoration%20and%20Table%20D%C3%A9cor">
                <div class="aspect-square overflow-hidden">
                  <img class="group-hover:scale-125 rounded-sm h-full w-full object-cover transition-all duration-300" src="https://www.backend.camlio.shop/media/prodctimages/d1_Ju7IWsQ.jpg" alt="" />
                </div>
                <div class="absolute font-futura top-5 m-1 rounded-full bg-white">
                  <p class="text-[10px] rounded-full bg-red-500 font-bold uppercase tracking-wide text-white px-3 py-1">NEW</p>
                </div>
                <div class="mt-4 flex items-start justify-between"><div class="">
                  <h3 class="text-md text-gray-900 font-futura sm:text-lg md:text-base">
                    <a title="" class="cursor-pointer">Tealight Candle Holder | Perfect Candle Stand for Diwali Decoration<span class="absolute" aria-hidden="true"></span>
                    </a>
                  </h3>
                  <div class="mt-2 flex items-center"><p class="text-sm font-futura sm:text-md capitalize md:text-md ">Home Decor</p>
                  </div>
                </div>
                  <div class="text-right">
                    <del class="mt-px text-md font-futura text-gray-500 sm:text-md">₹448.5</del>
                    <p class="text-lg font-futura text-green-800 sm:text-lg md:text-lg">
                      ₹299</p></div></div>
              </article>
            })}
          </div>
        </div>
      </section> */}
      {/* <article class="cursor-pointer rounded-sm relative bg-gray-100 p-4 m-2 sm:m-0 shadow-sm hover:shadow-2xl hover:scale-105 transition-all transform duration-500" href="/product/Tealight%20Candle%20Holder%20for%20Home%20D%C3%A9cor%20%7C%20Perfect%20Candle%20Stand%20for%20Diwali%20Decoration%20and%20Table%20D%C3%A9cor">
        <div class="aspect-square overflow-hidden">
          <img class="group-hover:scale-125 rounded-sm h-full w-full object-cover transition-all duration-300" src="https://www.backend.camlio.shop/media/prodctimages/d1_Ju7IWsQ.jpg" alt="" />
        </div>
        <div class="absolute font-futura top-5 m-1 rounded-full bg-white">
          <p class="text-[10px] rounded-full bg-red-500 font-bold uppercase tracking-wide text-white px-3 py-1">NEW</p>
        </div>
        <div class="mt-4 flex items-start justify-between">
          <div class=""><h3 class="text-md text-gray-900 font-futura sm:text-lg md:text-base">
            <a title="" class="cursor-pointer">Tealight Candle Holder | Perfect Candle Stand for Diwali Decoration<span class="absolute" aria-hidden="true">
            </span>
            </a>
          </h3>
            <div class="mt-2 flex items-center">
              <p class="text-sm font-futura sm:text-md capitalize md:text-md ">Home Decor</p>
            </div>
          </div>
          <div class="text-right"><del class="mt-px text-md font-futura text-gray-500 sm:text-md">₹448.5</del>
            <p class="text-lg font-futura text-green-800 sm:text-lg md:text-lg">₹299</p>
          </div>
        </div>
      </article> */}

    </>



  )

}

export async function getServerSideProps(context) {
  if (mongoose.connections[0].readyState) {

  }
  await mongoose.connect(process.env.MONGO_URI)
  let products = await Product.find({ category: 'hoodies' })
  let tshirts = {}
  for (let item of products) {
    if (item.title in tshirts) {
      if (!tshirts[item.title].color.includes(item.color) && item.availableqty > 0) {
        tshirts[item.title].color.push(item.color)
      }
      if (!tshirts[item.title].size.includes(item.size) && item.availableqty > 0) {
        tshirts[item.title].size.push(item.size)
      }

    }
    else {
      tshirts[item.title] = JSON.parse(JSON.stringify(item))
      if (item.availableqty > 0) {
        tshirts[item.title].color = [item.color]
        tshirts[item.title].size = [item.size]
      }
    }
  }



  return {
    props: { products: JSON.parse(JSON.stringify(tshirts)) },
  }
}

export default index