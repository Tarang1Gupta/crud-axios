import React, { useEffect, useState } from "react";
import { addPost } from "../PostApi";

const AddData = ({ data, setData, editPost, setEditPost }) => {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  console.log(editPost)

  const addPostData = async () => {
    const res = await addPost(formData);
    console.log("res: ", res);
    if (res.status === 201 || res.status === 200) {
      const newPost = {
        ...res.data,
        id: data.length ? data[data.length - 1].id + 1 : 1,
      };

      setData((prev) => [...prev, newPost]);
    }

    setFormData({
      title: "",
      body: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(editPost){
        setData(prev =>
            prev.map(item=>
                item.id === editPost.id 
                ? {...item, ...formData}
                : item
            )
        );
        setFormData({
            title: "",
            body: "",
        });
        setEditPost('');
    }else{
        addPostData();
    }
    
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(()=>{
    if(editPost){
        setFormData({
            title: editPost.title,
            body: editPost.body
        });
    }
  },[editPost])
  return (
    <div className="form-wrapper">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2>
            {
                editPost == ''
                ? "Add New Post"
                : "Update Post"
            }
           </h2>

        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Body</label>
          <textarea
            name="body"
            placeholder="Enter body"
            rows="4"
            value={formData.body}
            onChange={handleChange}
          ></textarea>
        </div>

        {
            editPost == ''
            ?
            <button type="submit" className="submit-btn">
                ➕ Add Post
            </button>
            :
            <button type="submit" className="submit-btn">
             Update Post
            </button>
        }
        
      </form>
    </div>
  );
};

export default AddData;
