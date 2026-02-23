import axios from 'axios';


export const usePostLike = () => {

    const handleLike = async (announcementId, onLike) => {
        try {
            const response = await axios.post(`http://localhost:3000/announcements/${announcementId}/like`, { userId: '6989c2620568121862f633b7' });
            console.log('Like added successfully:', response.data);
            if (onLike) {
                onLike(response.data);
            }
        } catch (error) {
            console.error('Error adding like:', error);
        }
    }

    return {
        handleLike,
    }
}