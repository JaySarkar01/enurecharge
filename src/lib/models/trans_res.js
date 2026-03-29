import mongoose from "mongoose";

const transResSchema = new mongoose.Schema({
  date:{
    type:Date,
  },
  response:{
    type:String
  }
});

const TransRes =
  mongoose.models.transres || mongoose.model("transres", transResSchema);

export default TransRes;
