import express from "express";
import auth from '../middleware/auth.js'
const router = express.Router();
import {getPosts,createPost,updatePost,deletePost,likePost,getPostsBySearch} from '../controllers/posts.js';

router.get('/',getPosts);
router.post('/',auth,createPost);
router.patch('/:id',auth,updatePost);
router.delete('/:id',auth,deletePost);
router.patch('/:id/likePost',auth,likePost);
router.get("/search", getPostsBySearch);

export default router