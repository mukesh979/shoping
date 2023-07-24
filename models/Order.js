const mongoose = require('mongoose');

const OrderSchema= new mongoose.Schema({
    userID: {type: String, requried: true},
    products: [{
        productID: {type: String},
        quantity: {type: Number, default: 1}
    }],
    address: {type: String, required: ture},
    amount: {type: String,  requried: ture},
    status: {type: String, default: 'Pending', requried: ture}



}, {timestamps: true});
mongoose.model={}
export default mongoose.model("Order", OrderSchema);