const mongoose = require('mongoose');
const { randomBytes, createHmac } = require('crypto');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    salt: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    profilePicture: {
        type: String,
        default: '/images/default.jpg',
    },
    role: {
        type: String,
        enum: ['USER', 'ADMIN'],
        default: 'USER'
    },
},
    { timestamps: true },
);

userSchema.pre('save', function (next) {
    if (!this.isModified('password')) return;

    const salt = randomBytes(16).toString();
    const hash = createHmac('sha256', salt)
        .update(this.password)
        .digest('hex');
    this.salt = salt;
    this.password = hash;
    next();
});

const User = mongoose.model('user', userSchema);

module.exports = User;