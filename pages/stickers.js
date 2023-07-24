import Product from '@/models/Product'
import React from 'react'
import mongoose from "mongoose"


const Stickers = ({ products }) => {

  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-4 justify-center">
          {Object.keys(products).length ===  0 && <p>Soory all the Stickers are currently out of stock. New stock coming soon!</p>}
            {Object.keys(products).map((item) => {

              return <div key={products[item]._id} className="lg:w-1/4 md:w-1/2 p-4 w-full shadow-lg ">
                <a className="block relative rounded overflow-hidden">
                  <img alt="ecommerce" className="m-auto md-0 h-[45vh] block" src={products[item].img} />
                </a>
                <div className="mt-4 text-center">
                  <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1"> Stickers</h3>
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
  )

}

export async function getServerSideProps(context) {
  if (mongoose.connections[0].readyState) {

  }
  await mongoose.connect(process.env.MONGO_URI)
  let products = await Product.find({ category: 'stickers' })
  let sticker = {}
  for (let item of products) {
    if (item.title in sticker) {
      if (!sticker[item.title].color.includes(item.color) && item.availableqty > 0) {
        sticker[item.title].color.push(item.color)
      }
      if (!sticker[item.title].size.includes(item.size) && item.availableqty > 0) {
        sticker[item.title].size.push(item.size)
      }

    }
    else {
      sticker[item.title] = JSON.parse(JSON.stringify(item))
      if (item.availableqty > 0) {
        sticker[item.title].color = [item.color]
        sticker[item.title].size = [item.size]
      }
    }
  }



  return {
    props: { products: JSON.parse(JSON.stringify(sticker)) },
  }
}

export default Stickers