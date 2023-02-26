import express from "express";
import auth from '../middleware/auth.js'
const router = express.Router();
import {getPosts,createPost,updatePost,deletePost,likePost,getPostsBySearch,getPost,getPostsByCreator,commentPost} from '../controllers/posts.js';

router.get('/',getPosts);
router.get('/search', getPostsBySearch);
router.get('/:id',getPost)
router.get('/creator', getPostsByCreator);

router.post('/',auth,createPost);
router.post('/:id/commentPost', commentPost);

router.patch('/:id',auth,updatePost);
router.patch('/:id/likePost',auth,likePost);

router.delete('/:id',auth,deletePost);

export default router