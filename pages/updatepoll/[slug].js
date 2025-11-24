

import mongoose from 'mongoose'
import React, { useState } from 'react'
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import Poll1 from '@/models/Poll'
import Link from 'next/link'
import { ThemeProvider } from "@mui/material/styles";
import {
    Grid,
    Stack,
    TextField,
    Button,
} from "@mui/material";
import { Editor } from '@tinymce/tinymce-react'
// import axios from 'axios';
// import TinyMCEEditor from '@/components/TinyMCEEditor';
// import { Editor } from '@tinymce/tinymce-react'
// import JoditEditor from 'jodit-react';
// import { useRef } from 'react';
// import { useEffect } from "react";
// import CKeditor from '@/src/components/CKeditor';

const Poll = ({ products }) => {
    // console.log(products[0].vote1)
    const [option, setOption] = useState();
    const [submitted, setSubmitted] = useState(false);

    const router = useRouter()
    const vote1 = products[0].vote1;
    const vote2 = products[0].vote2;
    const vote3 = products[0].vote3;
    const vote4 = products[0].vote4;

    // Calculate the total sum of votes
    const totalVotes = vote1 + vote2 + vote3 + vote4;

    // Calculate the percentages
    const percentage1 = parseInt((vote1 / totalVotes) * 100);
    const percentage2 = parseInt((vote2 / totalVotes) * 100);
    const percentage3 = parseInt((vote3 / totalVotes) * 100);
    const percentage4 = parseInt((vote4 / totalVotes) * 100);
    // const value= (percentage4/100)
    // console.log(value)



    const handleChange = (e) => {
        if (e.target.name == 'poll') {
            setOption(e.target.value)
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch('http://localhost:3000/api/updatepoll', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                _id: products[0]._id,
                option: option,


            }),


        });
        router.push(router)
        setSubmitted(true);
        toast.success('Your vote sumbited successfully!', {
            position: "bottom-center",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });

        if (response.ok) {
            // Post updated successfully
            // Redirect or perform any other necessary action
        } else {
            // Handle error response
            const data = await response.json();
            console.error(data.message);
        }
    };


    return <>
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
        />
        {/* <section className="text-gray-600 body-font relative">
            {Object.keys(products).map((item) => {
                return <div key={item} className="container px-5 py-24 mx-auto">
                    <div className="flex flex-col text-center w-full mb-12">
                        <h1 className="sm:text-3xl text-2xl font-medium border-gray-200  title-font mb-4 text-gray-900">{products[item].question} ?</h1>
                        <div className="lg:w-2/3 mx-auto leading-relaxed text-base">
                            <form onSubmit={handleSubmit} >
                                <div className="form-group">
                                    <div className="radio">

                                        <div className="flex justify-center w-56">
                                            <ul onChange={handleChange} name="poll" className="w-48 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                                <li className="w-full border-b border-gray-200 rounded-t-lg dark:border-gray-600">
                                                    <div className="flex items-center pl-3">
                                                        <input onChange={handleChange} id="list-radio-license" type="radio" value={products[item].option1} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                                        <label for="list-radio-license" value={products[item].option1} className="w-full py-3 px-16 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"> {products[item].option1}</label>
                                                    </div>

                                                </li>
                                                <div className={`bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none w-3/5`} >{percentage1}% ({vote1})</div>

                                                <li className="w-full border-b border-gray-200 rounded-t-lg dark:border-gray-600">
                                                    <div className="flex items-center pl-3">
                                                        <input onChange={handleChange} id="list-radio-id" type="radio" value={products[item].option2} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                                        <label for="list-radio-id" value={products[item].option2} className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">{products[item].option2}</label>
                                                    </div>
                                                </li>
                                                <div className={`bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none w-${percentage2}`} >{percentage2}% ({vote2})</div>
                                                <li className="w-full border-b border-gray-200 rounded-t-lg dark:border-gray-600">
                                                    <div className="flex items-center pl-3">
                                                        <input onChange={handleChange} id="list-radio-millitary" type="radio" value={products[item].option3} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                                        <label for="list-radio-millitary" value={products[item].option3} className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">{products[item].option3}</label>
                                                    </div>
                                                </li>
                                                <div className={`bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none w-${percentage3}%`} > {percentage3}% ({vote3})</div>

                                                <li className="w-full border-b border-gray-200 rounded-t-lg dark:border-gray-600">
                                                    <div className="flex items-center pl-3">
                                                        <input onChange={handleChange} id="list-radio-passport" type="radio" value={products[item].option4} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                                        <label for="list-radio-passport" value={products[item].option4} className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">{products[item].option4}</label>
                                                    </div>
                                                </li>
                                                <div className={`bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none w-${percentage4}%`} > {percentage4}% ({vote4})</div>

                                            </ul>


                                            <select onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" name="poll">
                                                <option value={products[item].option1}>{products[item].option1}</option>
                                                <option value={products[item].option2}>{products[item].option2}</option>
                                                <option value={products[item].option3}>{products[item].option3}</option>
                                                <option value={products[item].option4}>{products[item].option4}</option>
                                            </select>

                                        </div>
                                    </div>
                                    <button type="submit" className='flex mx-auto mt-16 text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg' >
                                        Vote
                                    </button>
                                </div>


                                <br />
                                <div className="bg-red-500 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" >
                                    <Link href={`whatsapp://send?text= 🇮🇳   ने आपके लिए स्वतंत्रता दिवस के अवसर पर ख़ास सन्देश भेजा है 👉 *https://edu.livemandi.in/ind/*`}>
                                        <b >👉  Share 👈</b>
                                    </Link>
                                </div>

                            </form>
                        </div>
                    </div>

                </div>
            })}
        </section> */}
        <section class="text-gray-600 body-font">

            {Object.keys(products).map((item) => {
                return <div key={item} class="container px-5 py-24 mx-auto">
                    <form onSubmit={handleSubmit} >
                        <div class="text-center mb-20">
                            <h1 class="sm:text-3xl text-2xl font-medium text-center title-font text-gray-900 mb-4">{products[item].question} ?</h1>
                            {/* <p class="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto">Blue bottle crucifix vinyl post-ironic four dollar toast vegan taxidermy. Gastropub indxgo juice poutine, ramps microdosing banh mi pug.</p> */}
                        </div>
                        <div class="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2 -mx-2">
                            <div class="p-2 sm:w-1/2 w-full">
                                <div class="bg-gray-100 rounded flex p-4 h-full items-center">
                                    <input onChange={handleChange} id="list-radio-license" type="radio" value={products[item].option1} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                    <span value={products[item].option1} class="title-font font-medium">{products[item].option1}</span>

                                </div>
                                {submitted && (
                                    <div class="w-full bg-gray-200 rounded-full dark:bg-gray-700">
                                        <div class="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full " style={{ width: `${percentage1}%` }} >  {percentage1}% ({vote1})</div>
                                    </div>
                                )}
                            </div>
                            <div class="p-2 sm:w-1/2 w-full">
                                <div class="bg-gray-100 rounded flex p-4 h-full items-center">
                                    <input onChange={handleChange} id="list-radio-license" type="radio" value={products[item].option2} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                    <span value={products[item].option2} class="title-font font-medium">{products[item].option2}</span>
                                </div>
                                {submitted && (
                                    <div class="w-full bg-gray-200 rounded-full dark:bg-gray-700">
                                        <div class="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full " style={{ width: `${percentage2}%` }} >  {percentage2}% ({vote2})</div>
                                    </div>
                                )}  </div>
                            <div class="p-2 sm:w-1/2 w-full">
                                <div class="bg-gray-100 rounded flex p-4 h-full items-center">
                                    <input onChange={handleChange} id="list-radio-license" type="radio" value={products[item].option3} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                    <span value={products[item].option3} class="title-font font-medium">{products[item].option3}</span>
                                </div>
                                {submitted && (
                                    <div class="w-full bg-gray-200 rounded-full dark:bg-gray-700">
                                        <div class="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full " style={{ width: `${percentage3}%` }} >  {percentage3}% ({vote3})</div>
                                    </div>
                                )}   </div>
                            <div class="p-2 sm:w-1/2 w-full">
                                <div class="bg-gray-100 rounded flex p-4 h-full items-center">
                                    <input onChange={handleChange} id="list-radio-license" type="radio" value={products[item].option4} name="poll" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                    <span value={products[item].option4} class="title-font font-medium">  {products[item].option4}</span>
                                </div>
                                {submitted && (
                                    <div class="w-full bg-gray-200 rounded-full dark:bg-gray-700">
                                        <div class="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full " style={{ width: `${percentage4}%` }} >  {percentage4}% ({vote4})</div>
                                    </div>
                                )}   </div>

                        </div>
                        <button type="submit" class="flex mx-auto mt-16 text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Vote</button>

                    </form>
                </div>
            })}
        </section>



    </>

}

export async function getServerSideProps(context) {
    if (!mongoose.connections[0].readyState) {
        await mongoose.connect(process.env.MONGO_URI)
    }

    let products = await Poll1.find({ _id: context.query.slug })

    return {
        props: { products: JSON.parse(JSON.stringify(products)) },
    }
}

export default Poll



