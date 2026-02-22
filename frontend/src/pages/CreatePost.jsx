import React, { cache } from 'react'
import axios from "axios"
import { Navigate, useNavigate } from 'react-router-dom'

const CreatePost = () => {

    const navigate = useNavigate();

    const handelSubmit = async (e)=>{
        //preventdefault se hamara form submit hone par reloade nhi hota
        e.preventDefault()

        const formData = new FormData(e.target)
        axios.post("http://localhost:5000/create-post",formData)
        .then((res)=>{
            navigate("/feed")

        })
        .catch((error)=>{
            console.log(error)
            alert("error creating post")

        })

    }
  return (
   
    <section className='create-post-section'>
        <h1>Create post</h1>

        <form onSubmit={handelSubmit}>
            <input type='file' name='image' accept='image/*'/>
            <input type='text' name='caption' placeholder='Enter caption' required/>
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost