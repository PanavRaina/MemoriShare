import axios from 'axios';

const url = 'https://localhost:8000/posts';

const fetchPosts = () => axios.get(url);