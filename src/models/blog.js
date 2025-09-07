const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    reqired: true
  },
  category: {
    type: String,
    require: true,
  },
  content: {
    type: String,
    required: true
  },
  featuredImageURL: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
  }
},
  { timestamps: true }
);

const Blog = mongoose.model('blog', blogSchema);

module.exports = Blog;