import axios from "axios";
import { useState } from "react";

export const usePostAnnouncement = () => {
    const [ formData, setFormData ] = useState({
        title: '',
        category: '',
        content: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/announcements', { ...formData, author: '698aef82fc4958e64c1004e4' });
            console.log('Announcement posted successfully:', response.data);
            setFormData({
                title: '',
                category: '',
                content: '',
            });
            window.location.reload();
        } catch (error) {
            console.error('Error posting announcement:', error);
        }
    }

    return {
        formData,
        handleChange,
        handleSubmit,
    }
}