import axios from 'axios';
import { useEffect, useState } from 'react';

export const useFetchAllAnnouncements = () => {
    const [ announcements, setAnnouncements ] = useState([]);

    useEffect(() => {
        const fetchAllAnnouncements = async () => {
        try {
            const response = await axios.get('http://localhost:3000/announcements')
            setAnnouncements(response.data);
        } catch (error) {
            console.error('Error fetching announcements:', error);
        }
    }

    fetchAllAnnouncements();
    }, []);

    return announcements;
}
