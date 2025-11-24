const mongoose = require('mongoose');

const PollSchema= new mongoose.Schema({
    question: {type: String, requried: true},
    option1: {type: String, requried: true, unique: true},
    option2: {type: String, requried: true, unique: true},
    option3: {type: String, requried: true, unique: true},
    option4: {type: String, requried: true, unique: true},
    vote1: {type: Number },
    vote2: {type: Number },
    vote3: {type: Number },
    vote4: {type: Number },
   

}, {timestamps: true});
mongoose.models = {}
export default mongoose.model("Poll", PollSchema);