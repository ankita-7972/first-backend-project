import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Feed = () => {

    const [posts, setPosts]= useState([
        {
        _id : "1",
        image : "https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg",
        caption : "first_image",
        }
        
    ])
// [] this is empty array use krte hai dependence ke liye
    useEffect(()=>{
        axios.get("http://localhost:5000/posts")
        .then((res)=>{
            setPosts(res.data.posts)

        })

    },[])
  return (
   <section className='feed-section'>
    
{
    posts.length > 0 ?(
        posts.map((post)=>(
            <div key={post._id} className='post-card'>
                <img src={post.image} alt={post.image}/>
                <p>{post.caption}</p>

            </div>
        ))
    ) :(
        <h3>NO Post available</h3>
    )
}
   </section>
  )
}

export default Feed