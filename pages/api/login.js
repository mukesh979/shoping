import User from "../../models/User"
import connectDb from "../../middleware/mongoose"
var CryptoJS = require("crypto-js");
const jwt = require('jsonwebtoken');

const handler = async (req, res) => {
    if (req.method == 'POST') {

        console.log(req.body)
        let user = await User.findOne({ "email": req.body.email })
        var bytes = CryptoJS.AES.decrypt(user.password, "secret123");
        var decryptPassword = bytes.toString(CryptoJS.enc.Utf8);
        if (user) {
            if (req.body.email == user.email && req.body.password == decryptPassword) {
                var token = jwt.sign({ email: user.email, name: user.name }, 'jwtSecretKey', { expiresIn: '2d' });

                res.status(200).json({success: true, token})
            }
            else {

                res.status(200).json({ success: false, error: "invalid credentials" })
            }
        }
        else {
            res.status(200).json({ success: false, error: "user not found" })

        }
    }

    else {
        res.status(400).json({ error: "This method is not allowed" })
    }

}
export default connectDb(handler);