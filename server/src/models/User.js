import mongoose from 'mongoose';
const userSchema=new mongoose.Schema({ownerName:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,index:true},passwordHash:{type:String,required:true},emailVerified:{type:Boolean,default:false},businessType:{type:String,enum:['salon','freelancer'],default:'salon'},parlourId:{type:mongoose.Schema.Types.ObjectId,ref:'Parlour',default:null},role:{type:String,enum:['owner','staff'],default:'owner'}},{timestamps:true});
export default mongoose.model('User',userSchema);
