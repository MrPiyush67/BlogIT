const JWT = require('jsonwebtoken');

const SECRET = '12424sasfadfad@7&d##$'

function createUserToken(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        profilePicture: user.profilePicture,
        role: user.role
    }
    const token = JWT.sign(payload, SECRET);
    return token;
}

function validateUserToken(token) {
    const payload = JWT.verify(token, SECRET);
    return payload;
}

module.exports = {
    createUserToken,
    validateUserToken
}