import mongoose from 'mongoose';
const S = new mongoose.Schema({name:String,website:String,location:String,description:String},{timestamps:true});
export default mongoose.model('Company', S);
