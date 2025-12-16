import React, { useEffect, useState } from 'react'
import Post from './api/components/Post'
import "./App.css"
import AddData from './api/components/AddData'
import { getPost } from './api/PostApi'

const App = () => {

  const [data, setData] = useState([]);
  const [editPost, setEditPost] = useState([]);

  const getPostData = async () => {
          const res = await getPost();
          setData(res.data);
          
      }
  useEffect(() => {
    getPostData();
  }, []);
  return (
    <>
      <AddData data={data} setData={setData} editPost={editPost} setEditPost={setEditPost}/>
      <Post data={data} setData={setData}  setEditPost={setEditPost}/>
    </>
  )
}

export default App
