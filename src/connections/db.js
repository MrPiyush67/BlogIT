const mongoose = require('mongoose');


function connectDB(url) {
    mongoose.connect(url)
        .then(() => console.log("....db Connected......"))
        .catch((err) => console.log("db connection error: ", err))
}

module.exports = {
    connectDB,
}