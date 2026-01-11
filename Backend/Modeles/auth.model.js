import mongoose from "mongoose";

const authSchema=new mongoose.Schema({
    email:{type:String},
    password:{type:String},
    name:{type:String},
    role:{type:String}
})

export default mongoose.model.user || mongoose.model("user",authSchema)