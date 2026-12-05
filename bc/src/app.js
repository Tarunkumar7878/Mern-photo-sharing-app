  const  cors =require('cors')
 require('dotenv').config();
const express = require("express");

 const uploadfile= require('./services/storage.service');

 const app = express(); 
 app.use(cors());

 const multer=require("multer");
 const upload =multer({ storage:multer.memoryStorage() });
 app.use(express.json());
 const postmodel=require('./model/post.model');


   app.post('/create-post', upload.single('image'), async (req, res) => {
  try {
         if (!req.file) {
      return res.status(400).json({
        message: 'Image is required'
      });
    }
       const result = await uploadfile(req.file.buffer);
       
    const post = await postmodel.create({
      image: result.url,
      caption: req.body.caption
    });
    res.status(201).json({ message: 'done', post });  // ✅ `post`, not `posts`
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

    app.get( "/getposts" ,async (req, res) => {
   try {
    const posts = await postmodel.find();
    res.status(200).json({ message: 'notes fetched successfully', posts });
  } catch (err) {
    res.status(500).json({ message: err.message });
   }
   }); 
     



module.exports= app;