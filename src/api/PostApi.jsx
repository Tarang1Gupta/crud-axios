import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
});

// get method

export const getPost = () =>{
    return api.get("/posts");
}

//Delete method

export const deletePost = (id) =>{
    return api.delete(`/posts/${id}`)
}

//Add Method

export const addPost = (post) =>{
    return api.post("/posts", post)
}

//Edit Method

export const editPost = (id) =>{
    return api.put(`/posts/${id}`)
}