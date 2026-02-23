import Announcement from '../../model/announcementModel.js';
import User from '../../model/userModel.js';

export async function getAllAnnouncements(req, res) {
    try {
        const announcements = await Announcement.find()
        .populate('author', 'name avatar role')
        .populate('comments.commenter', 'name avatar role')
        .sort({ createdAt: -1 });
        res.status(200).json(announcements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function createAnnouncement(req, res) {
    const { author, title, content, category } = req.body;

    try {
        // Validate that author exists and is an admin
        const user = await User.findById(author);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: 'Only admins can create announcements' });
        }

        const newAnnouncement = new Announcement({
            author,
            title,
            content,
            category
        });
        
        const savedAnnouncement = await newAnnouncement.save();
        await savedAnnouncement.populate('author', 'name avatar role');
        
        res.status(201).json(savedAnnouncement);
    } catch (error) {
        console.error('Error creating announcement:', error);
        res.status(500).json({ message: error.message });
    }
}

export async function postComment(req, res){
    
    const { commenter, comment } = req.body;
    const { id } = req.params;

    try {
        const announcement = await Announcement.findById(id);
        if (!announcement) {
            return res.status(404).json({ message: 'Announcement not found' });
        }
        announcement.comments.push({ commenter, comment });
        await announcement.save();
        await announcement.populate('comments.commenter', 'name avatar role');
        res.status(200).json(announcement);
    } catch (error) {
        console.error('Error posting comment:', error);
        res.status(500).json({ message: error.message });
    }
}

export async function likeAnnouncement(req, res){
    const { id } = req.params;
    const { userId } = req.body;

    try {
        const announcement = await Announcement.findById(id);
        if (!announcement) {
            return res.status(404).json({ message: 'Announcement not found' });
        }
        if (announcement.likes.includes(userId)) {
            //unlike
            announcement.likes = announcement.likes.filter(id => id.toString() !== userId);
            await announcement.save();
            await announcement.populate('author', 'name avatar role');
            return res.status(200).json(announcement);
        }
        
        announcement.likes.push(userId);
        await announcement.save();
        await announcement.populate('author', 'name avatar role');
        res.status(200).json(announcement);
    } catch (error) {
        console.error('Error liking announcement:', error);
        res.status(500).json({ message: error.message });
    }
}

export async function deleteAnnouncement(req, res){
    const { id } = req.params;

    try {
        const announcement = await Announcement.findById(id);
        if(!announcement){
            return res.status(404).json({ message: 'Announcement not found' });
        }
        if(announcement.author.toString() !== req.body.userId){
            return res.status(403).json({ message: 'Unauthorized' });
        }
        await Announcement.findByIdAndDelete(id);
        res.status(200).json({ message: 'Announcement deleted successfully' });
    } catch (error) {
        console.error('Error deleting announcement:', error);
        res.status(500).json({ message: error.message });
    }
}