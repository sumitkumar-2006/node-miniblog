import mongoose from "mongoose";
import Blog from "../models/blogModels.js";
import User from "../models/authModels.js";

export async function handleShowAllPosts(req, res){
    try{
        const data = await Blog.find().populate("author");
        return res.render("home", {posts: data});
    }
    catch(error){
        res.status(500).send("Internal Server Error");
    }
}

export async function handleCreateBlogPost(req, res){
    try{
        const body = req.body;
        console.log(`BODY: ${body}`);
        await Blog.create({
            title: body.title,
            content: body.content,
            author: req.user.userId,
        });
        res.redirect("/posts");
    }
    catch(error){
        res.status(500).send("Interbak Server Error");
        console.log(`ERROR MSG: ${error}`);
    }
}

export async function handleDeleteBlogPost(req, res){
    try{
        const id = req.params.id;
        await Blog.findByIdAndDelete(id);
        console.log("deleted successfully");
        res.redirect("/posts");
    }
    catch(error){
        res.status(500).send("Internal Server Error");
        console.log(`ERROR MSG: ${error}`);
    }
}

export async function handleEditBlogPost(req, res){
    try {
        const id = req.params.id;
        const {editContent, editTitle} = req.body;
        await Blog.findByIdAndUpdate(id,{
            title: editTitle,
            content: editContent
        }, { returnDocument: "after"});
        res.redirect("/posts");
    }catch(error){
        console.log(`ERROR: ${error}`);
        res.redirect("/posts");
    }
}
