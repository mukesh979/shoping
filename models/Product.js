const mongoose = require('mongoose');

const ProductSchema= new mongoose.Schema({
    title: {type: String, requried: true},
    slug: {type: String, requried: true, unique: true},
    desc: {type: String, requried: true},
    img: {type: String, requried: true},
    category: {type: String, requried: true},
    size: {type: String},
    color: {type: String},
    price: {type: Number, requried: true},
    availableqty: {type: Number, requried: true}

}, {timestamps: true});

mongoose.models = {}
export default mongoose.model("Product", ProductSchema);

