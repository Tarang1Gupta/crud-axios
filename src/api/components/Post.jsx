import React from 'react'
import { deletePost } from '../PostApi'

const Post = ({data, setData, setEditPost}) => {


    const handleDelete = async (id) =>{
      try {
        const res = await deletePost(id);
        if(res.status === 200 || res.status === 204){
          const updateData = data.filter((item)=> item.id !== id
          )
          setData(updateData);
        }else{
          console.log("Failed to delete the post:", res.status);
          
        }

        
      } catch (error) {
        console.log(error.message)
      }
      
      
    }
  return (
  <div className="post-container">
    {data.map((data) => (
      <div className="post-card" key={data.id}>
        
        <div className="post-header">
          <h3>#{data.id}</h3>
          <span className="post-badge">POST</span>
        </div>

        <h4 className="post-title">{data.title}</h4>
        <p className="post-body">{data.body}</p>

        <div className="post-actions">
          <button className="btn edit-btn" onClick={()=>setEditPost(data)}>Edit</button>
          <button className="btn delete-btn" onClick={()=>handleDelete(data.id)}>Delete</button>
        </div>

      </div>
    ))}
  </div>
);

}

export default Post
