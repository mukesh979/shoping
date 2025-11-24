
import connectDb from "../../middleware/mongoose"
import Poll from "../../models/Poll"

const handler = async (req, res) => {
    if (req.method == 'POST') {

        console.log(req.body)
        const { question, option1,  option2, option3, option4, vote1, vote2,  vote3,  vote4} = req.body
        let p = new Poll({ question, option1, option2, option3, option4, vote1, vote2,  vote3,  vote4})
        await p.save()

        // for (let i = 0; i < req.body.length; i++) {
        //     let p = new Poll({
        //         question: req.body[i].question,
        //         option1: req.body[i].option1,
        //         option2: req.body[i].option2,
        //         option3: req.body[i].option3,
        //         option4: req.body[i].option4,
        //         vote1: req.body[i].vote1,
        //         vote2: req.body[i].vote2,
        //         vote3: req.body[i].vote3,
        //         vote4: req.body[i].vote4,

        //     })

        //     await p.save()
        // }
        res.status(200).json({ success: "success" })
    }
    else {
        res.status(400).json({ error: "This method is not allowed" })


    }

}
export default connectDb(handler);