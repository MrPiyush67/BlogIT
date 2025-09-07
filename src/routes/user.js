const { Router } = require('express');
const User = require('../models/user');
const { randomBytes, createHmac } = require('crypto');
const { createUserToken, validateUserToken } = require('../services/authentication')

const router = Router();

router
    .route('/signup')
    .get((req, res) => {
        return res.render('signup');
    })
    .post(async (req, res) => {
        const { FirstName, LastName, Email, Password } = req.body;

        if (!FirstName || !LastName || !Email || !Password) {
            return res.redirect('/user/signup')
        }

        let user = await User.findOne({ email: Email });
        if (user) {
            return res.redirect('/user/signup')
        }
        user = await User.create({
            firstName: FirstName,
            lastName: LastName,
            email: Email,
            password: Password,
        });
        const token = createUserToken(user)
        return res.cookie("user", token).redirect('/');
    });

router
    .route('/login')
    .get((req, res) => {
        return res.render('login')
    })
    .post(async (req, res) => {
        const { Email, Password } = req.body;

        const user = await User.findOne({ email: Email });
        if (!user)
            return res.redirect('/user/signup') //user do not exist

        const pass = createHmac('sha256', user.salt).update(Password).digest('hex');
        if (pass != user.password)
            return res.redirect('/user/login') // password incorrect

        const token = createUserToken(user);
        res.cookie('user', token).redirect('/');
    });

router.get('/logout', (req, res) => {
    res.clearCookie('user').redirect('/');
})




module.exports = router;