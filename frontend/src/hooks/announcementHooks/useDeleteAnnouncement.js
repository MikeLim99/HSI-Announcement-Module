import axios from "axios";

export const useDeleteAnnouncement = () => {

    //once users model is finalized, change userId to be dynamic based on logged in user
    //userId is hard coded as of the moment for testing purposes
    const handleDelete = async (announcementId, onDelete, userId = "698aef82fc4958e64c1004e4") => {
        try {
            const response = await axios.delete(`http://localhost:3000/announcements/${announcementId}`, { data: { userId } });
            console.log('Announcement deleted successfully:', response.data);
            if (onDelete) {
                onDelete(response.data);
            }
        } catch (error) {
            console.error('Error deleting announcement:', error);
        }
    }

    return {
        handleDelete,
    }
}