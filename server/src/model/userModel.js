const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true
    },
    email: String,
    password: String,
    cart : {
        type:Array,
        default:[],
    },
    isAdmin : Boolean,
    contact: Number,
    picture:String,
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }]
})

module.exports = mongoose.model("user", userSchema)