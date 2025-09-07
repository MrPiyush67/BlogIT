require('dotenv').config();

const express = require('express');
const path = require('path');
const userRoutes = require('./routes/user');
const blogRoutes = require('./routes/blog');
const { connectDB } = require('./connections/db')
const cookieParser = require('cookie-parser');
const { checkUserCookie } = require('./middlewares/authentication');
const Blog = require('./models/blog')

const app = express();
const PORT = process.env.PORT;
connectDB(process.env.MONGO_URL);

//views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser());
app.use(checkUserCookie('user'))
app.use(express.static(path.resolve('./src/public')))


//Routes

app.get('/', async (req, res) => {
    const allBlogs = await Blog.find({}).sort({ createdAt: -1 })
    // console.log(req.user)
    res.render('home', { user: req.user, blogs: allBlogs });
});

app.use('/user', userRoutes);
app.use('/blog', blogRoutes);

app.listen(PORT, () => {
    console.log(`......Server started at ${PORT}......`);
});