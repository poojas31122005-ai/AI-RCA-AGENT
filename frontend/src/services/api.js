import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const analyzeSystem = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/analyze`
    );

    return response.data;
  } catch (error) {
    console.error(error);
  }
};