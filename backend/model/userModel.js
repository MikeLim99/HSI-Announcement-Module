import Mongoose from "mongoose";

const userSchema = new Mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        required: false
    },
    role: {
        type: String,
        enum: ['user', 'employee', 'admin'],
        default: 'user'
    },
}, { timestamps: true })

export default Mongoose.model('User', userSchema);