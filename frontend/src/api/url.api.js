import axios from "axios";

const BASE_URL = "http://localhost:5000";

export const shortenUrl = async (originalUrl, customUrl) => {
    const res = await axios.post(`${BASE_URL}/shorten`, {
        originalUrl,
        customUrl,
    });

    return res.data;
};

export const getStats = async () => {
    const res = await axios.get(`${BASE_URL}/stats`);
    return res.data;
};