import axios from 'axios';

const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/YOUR_MODEL_NAME';
const HUGGINGFACE_API_TOKEN = 'YOUR_API_TOKEN';

export const fetchSupportiveMessage = async (inputText: string): Promise<string> => {
    try {
        const response = await axios.post(
            HUGGINGFACE_API_URL,
            { inputs: inputText },
            {
                headers: {
                    Authorization: `Bearer ${HUGGINGFACE_API_TOKEN}`,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data[0].generated_text;
    } catch (error) {
        console.error('Error fetching supportive message from HuggingFace API:', error);
        throw new Error('Failed to fetch supportive message');
    }
};