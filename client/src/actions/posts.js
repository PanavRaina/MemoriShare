import * as api from '../api';

// Here we describe action creators
// Action creators are functions which return actions
// Action is just an object which contains a type and a payload

// this action creator takes a function as arguement

export const getPosts = () => async (dispatch) => {
    
    try{
        const {data} = await api.fetchPosts();
        // as we are redux thunk we dont have to return , we just have to dispatch the action
    dispatch({type:'FETCH_ALL' , payload:data});
    } catch(error){
        console.log(error.message)
    }
}



export const createPost = (post) => async (dispatch) => {
    try{
        const {data} = await api.createPost(post)
        // sending request to backend
        dispatch({type:'CREATE',payload:data})
    } catch(error){
        console.log(error)
    }
}
