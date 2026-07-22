import express from "express";
import { isAuthenicated, isAuthor } from "../controllers/authControllers.js";
import {
    handleShowAllPosts,
    handleCreateBlogPost,
    handleDeleteBlogPost,
    handleEditBlogPost,
} from "../controllers/homeControllers.js";
import Blog from "../models/blogModels.js";
const router = express.Router();

router.route('/')
.get(handleShowAllPosts)
.post( isAuthenicated, handleCreateBlogPost);
router.delete('/:id', isAuthenicated, isAuthor, handleDeleteBlogPost);

router.route('/:id/edit')
.get( isAuthenicated, isAuthor, async(req, res) => {
    const postId = req.params.id;
    const {_id, title, content} = await Blog.findById(postId)
    res.render('editpost', {_id, title, content});
})
.post( isAuthenicated, isAuthor, handleEditBlogPost);

export default router;