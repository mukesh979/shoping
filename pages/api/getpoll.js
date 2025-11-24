// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import Product from "../../models/Poll"
import connectDb from "../../middleware/mongoose"


const handler = async (req, res)=>{
    let products = await Product.find()

       res.status(200).json(products)

}
export default connectDb(handler);


// export default function handler(req, res) {
//     res.status(200).json([341503, 341504, 341505, 341506])
//   }