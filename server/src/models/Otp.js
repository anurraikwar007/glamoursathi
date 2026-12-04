import mongoose from 'mongoose';
const schema=new mongoose.Schema({email:{type:String,required:true,index:true},otpHash:{type:String,required:true},purpose:{type:String,enum:['verify-email','reset-password'],required:true},expiresAt:{type:Date,required:true,expires:0},attempts:{type:Number,default:0},verifiedAt:Date},{timestamps:true});
export default mongoose.model('Otp',schema);
