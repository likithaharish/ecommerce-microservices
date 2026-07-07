import axios from "axios";

const API_URL = "http://localhost:4001/products";

export const getProducts = async () => {
    return await axios.get(API_URL);
};