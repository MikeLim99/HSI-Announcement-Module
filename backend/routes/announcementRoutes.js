import express from 'express';
import { getAllAnnouncements, createAnnouncement, postComment, likeAnnouncement, deleteAnnouncement } from '../controller/announcementController/announcementController.js';

const announcementRouter = express.Router();

announcementRouter.get('/', getAllAnnouncements);

announcementRouter.get('/:id', (req, res) => {
    res.send('get data by id!');
})
announcementRouter.post('/', createAnnouncement);
announcementRouter.post('/:id/comments', postComment);
announcementRouter.post('/:id/like', likeAnnouncement);
announcementRouter.put('/:id', (req, res) => {
    res.send('update data by id!');
})
announcementRouter.delete('/:id', deleteAnnouncement);

export default announcementRouter;
