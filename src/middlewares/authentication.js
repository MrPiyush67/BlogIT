const { validateUserToken } = require("../services/authentication");

function checkUserCookie(cookieName) {
    return (req, res, next) => {
        const cookie = req.cookies[cookieName]
        if (!cookie) return next();

        try {
            const payload = validateUserToken(cookie);
            req.user = payload;
        } catch (err) { }
        next();
    }
}

module.exports = {
    checkUserCookie,
}