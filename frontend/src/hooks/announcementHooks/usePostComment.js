import axios from 'axios';
import { useState } from 'react';


export const usePostComment = (announcementId, onCommentAdded) => {
    const [ commentData, setCommentData ] = useState({
        commenter: '',
        comment: '',
    })

    const handleChange = (e) => {
        setCommentData({
            ...commentData,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`http://localhost:3000/announcements/${announcementId}/comments`, {...commentData, commenter: '698aef82fc4958e64c1004e4' });
            console.log('Comment posted successfully:', response.data);
            setCommentData({
                commenter: '',
                comment: '',
            });
            onCommentAdded(response.data);
        } catch (error) {
            console.error('Error posting comment:', error);
    }
    }

    return {
        commentData,
        handleChange,
        handleSubmit,
    }
}
