const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")


const app = express();
app.use(cors());
app.use(express.json());

//file ko read krne ke liye express multer ko  use krta hai.
const upload = multer({storage:multer.memoryStorage()})


app.post("/create-post",upload.single("image"), async(req,res)=>{

    console.log(req.body);
    console.log(req.file);


    const result = await uploadFile(req.file.buffer)
    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption
    })


    return res.status(201).json({
        message:"post created sucessfully",
        post
    })
})


app.get("/posts",async (req,res)=>{
    const posts = await postModel.find()


    res.status(200).json({
        message:"add all posts",
        posts
    })

})





module.exports = app;