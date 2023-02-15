import {FETCH_ALL,CREATE,UPDATE,DELETE,LIKE} from '../constants/actionTypes'
import * as api from '../api/index.js';

// Here we describe action creators
// Action creators are functions which return actions
// Action is just an object which contains a type and a payload

// this action creator takes a function as arguement

export const getPosts = () => async (dispatch) => {
    try {
      const { data } = await api.fetchPosts();
  
      dispatch({ type: FETCH_ALL, payload: data });
    } catch (error) {
      console.log(error.message);
    }
  };
  
  export const createPost = (post) => async (dispatch) => {
    try {
      const { data } = await api.createPost(post);
  
      dispatch({ type: CREATE, payload: data });
    } catch (error) {
      console.log(error.message);
    }
  };
  
  export const updatePost = (id, post) => async (dispatch) => {
    try {
      const { data } = await api.updatePost(id, post);
  
      dispatch({ type: UPDATE, payload: data });
    } catch (error) {
      console.log(error);
    }
  };


export const deletePost = (id) => async (dispatch) => {
    try{
      await api.deletePost(id);

      dispatch({type:DELETE,payload:id})

    } catch(error){
      console.log(error)
    }
};
export const likePost = (id) => async (dispatch) => {
  try {
    const { data } = await api.likePost(id);

    dispatch({ type: LIKE, payload: data });
  } catch (error) {
    console.log(error.message);
  }
};