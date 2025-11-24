import Product from "../../models/Poll"
import connectDb from "../../middleware/mongoose"

const handler = async (req, res) => {
    if (req.method == 'POST') {
        console.log(req.body.option)

        let user = await Product.find({ "_id": req.body._id })
        // console.log(user[0].option1)
        // for (let i = 0; i < req.body.length; i++) {
            if (req.body.option == user[0].option1) {
                let p = await Product.findByIdAndUpdate(req.body._id, { $inc: { vote1: 1 } }, { new: true })
                // console.log(p);
                p.save()
            }
            if (req.body.option == user[0].option2) {
                let p = await Product.findByIdAndUpdate(req.body._id, { $inc: { vote2: 1 } }, { new: true })
                p.save()
            }
            if (req.body.option == user[0].option3) {
                let p = await Product.findByIdAndUpdate(req.body._id, { $inc: { vote3: 1 } }, { new: true })
                p.save()
            }
            if (req.body.option == user[0].option4) {
                let p = await Product.findByIdAndUpdate(req.body._id, { $inc: { vote4: 1 } }, { new: true })
                p.save()
            }
        // }

        res.status(200).json({ success: "success" })
    }
    else {
        res.status(400).json({ error: "This method is not allowed" })


    }

}
export default connectDb(handler);