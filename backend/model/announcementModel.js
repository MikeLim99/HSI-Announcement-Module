import Mongoose from "mongoose";

const announcementSchema = new Mongoose.Schema({
    author: {
        type: Mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true 
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Company News', 'Partnerships & Advocacies', 'Policy Changes' ],
        required: true
    },
    likes: [
        {
        type: Mongoose.Schema.Types.ObjectId,
        ref: 'admin',
        default: 0
    }
    ],
    comments: [
        {
            commenter: {
                type: Mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            comment: {
                type: String,
                required: true
            },
            commentedAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
}, { timestamps: true })

export default Mongoose.model('Announcement', announcementSchema);