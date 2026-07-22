import mongoose from "mongoose";
import User from "../models/authModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Blog from "../models/blogModels.js";

export async function handleSignUp(req, res){
    try {
        const { name, email, password} = req.body;
        
        if(!name || !email || !password){
            return res.status(400).send("All fiels are required");
        }
        
        const data = await User.findOne({email});
        if(data) return res.status(400).send("This User already exist pls login");
        
        const saltRound = 10;
        const hashPassword = await bcrypt.hash(password, saltRound);

        await User.create({
            name,
            email,
            password: hashPassword
        });
        res.redirect("/login");
    } catch (error) {
        res.status(500).send("Internal Server Error");
        console.log(`Error Msg: ${error}`);
    }
}

export async function handleLogIn(req, res){
    try {
        const { email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.redirect("/signup");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).send(`Wrong Password`);
        //req.session.userId = user._id; 
        //req.session.save(() => res.redirect("/posts")); //first save session then redirect to posts, because js is asynchronous sometimes it redirec to posts without saving sessionID.
        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        )
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 1000*60*60
        })
        res.redirect("/posts");
    } catch (error) {
        console.log(`Error Msg: ${error}`);
        res.redirect("/login");
    }
};

export function isAuthenicated(req, res, next){
    //if(!req.session.userId){ return res.redirect("/signup") }
    const token = req.cookies?.token;
    if(!token) return res.redirect("/signup");
    try {
        const payload =  jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        console.log(req.user);
        next();
    } catch (error) {
        console.log(`ERROR: ${error}`);
        res.clearCookie("token");
        return res.redirect("/signup");
    }
}

export async function isAuthor(req, res, next){
    try {
        const {id} = req.params;
        const blogPost = await Blog.findById(id);
        const blogAuthor = blogPost.author.toString();
        const loggedInUser = req.user.userId.toString();
        const isAuthor = blogAuthor===loggedInUser;
        if(!isAuthor){
            return res.send("only author can delete or edit");
        }
        next();
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}