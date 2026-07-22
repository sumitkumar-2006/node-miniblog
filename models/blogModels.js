import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema({
    title:{
        required: true,
        type: String
    },
    content:{
        required: true,
        type: String
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
})

const Blog = mongoose.model("Blog", BlogSchema);

export default Blog;