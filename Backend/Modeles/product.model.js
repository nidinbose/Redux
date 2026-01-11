import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    image:{type:String},
    title:{type:String},
    description:{type:String},
    price:{type:Number}
})

export default mongoose.model.product || mongoose.model("product",productSchema)