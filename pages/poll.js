import React from 'react'
import { ThemeProvider } from "@mui/material/styles";
import { Grid } from '@mui/material';
import connectDb from "../middleware/mongoose"
import Product from '@/models/Poll';
import mongoose from "mongoose"

import Link from 'next/link';




const allPost = ({ products }) => {

    //  const router = useRouter()

    //     useEffect(() => {

    //       const token = localStorage.getItem('token')
    //       if(!token){
    //         router.push('/');
    //         //  return ( 
    //         //   <p>इस पेज तक पहुंचने से पहले आपको लॉगइन करना होगा || before access this page you need to login</p>

    //         //  );
    //       }

    //     }, [router.query])


    return (




        <div>
            {Object.keys(products).map((item) => {
                return <div key={item} className='md:pl-40 md:pr-40  pl-4 pr-4'>



                    <Link href={`/updatepoll/${products[item]._id}`}>

                        <section class="text-gray-600 body-font">
                            <div class="container px-5 py-16 mx-auto shadow-md">
                                <div class="lg:w-2/3 flex flex-col sm:flex-row sm:items-center items-start mx-auto">
                                    <h1 class="flex-grow sm:pr-16 text-2xl font-medium title-font text-gray-900">Who is next {products[item].question} ?</h1>
                                    <button class="flex-shrink-0 text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg mt-10 sm:mt-0">Vote</button>
                                </div>
                            </div>
                        </section>
                    </Link>



                </div>
            })}


        </div>
    );
}

export async function getServerSideProps(context) {
    if (mongoose.connections[0].readyState) {

    }
    await mongoose.connect(process.env.MONGO_URI)
    let products = await Product.find().sort({ createdAt: -1 })




    return {
        props: { products: JSON.parse(JSON.stringify(products)) },
    }
}

export default allPost




