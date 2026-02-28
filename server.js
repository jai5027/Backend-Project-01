import express from 'express'
import connectDB from './src/db/db.js';
import postModel from './src/models/post.model.js';
import multer from 'multer';
import uploadFile from './src/service/storage.service.js';
connectDB()

const app = express()
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

app.post('/create-post', upload.single('image'), async (req, res) => {
    console.log(req.body)
    console.log(req.file)

    const result = await uploadFile(req.file.buffer)
    
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        msg: "post created successfully",
        post
    })

})

app.listen(3000, () => {
    console.log(3000);
})