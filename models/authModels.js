import mongoose from "mongoose";

const Userchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    }
});

const User = mongoose.model("User", Userchema);
export default User;