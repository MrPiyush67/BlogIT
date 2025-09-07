const express = require('express')
const multer = require('multer')
const path = require('path')
const Blog = require('../models/blog')
const Comment = require('../models/comment')
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve('./src/public/uploads'))
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`
    cb(null, fileName);
  }
})

const upload = multer({ storage: storage })


router.route('/add-blog')
  .get((req, res) => {
    res.render('add-blog')
  })
  .post(upload.single('featuredImage'), async (req, res) => {
    const body = req.body;
    const file = req.file;
    const blog = await Blog.create({
      ...body,
      featuredImageURL: `/uploads/${file.filename}`,
      createdBy: req.user._id
    })
    res.redirect('/')
  });

router.route('/:id')
  .get(async (req, res) => {
    const id = req.params.id;
    const blog = await Blog.findById(id).populate("createdBy")
    const comments = await Comment.find({ blogId: id }).populate("userId").sort({ createdAt: -1 })
    console.log(comments)
    res.render('view-blog', { user: req.user, blog: blog, comments: comments })
  })

router.route('/comments/:id')
  .post(async (req, res) => {
    await Comment.create({
      content: req.body.comment,
      blogId: req.params.id,
      userId: req.user._id
    });
    res.redirect(`/blog/${req.params.id}`)
  });

module.exports = router;