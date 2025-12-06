import { fetchSupportiveMessage } from '../../src/services/huggingfaceApi';

describe('HuggingFace API Integration Tests', () => {
    it('should fetch a supportive message from the HuggingFace API', async () => {
        const message = await fetchSupportiveMessage();
        expect(message).toBeDefined();
        expect(typeof message).toBe('string');
        expect(message.length).toBeGreaterThan(0);
    });

    it('should handle errors gracefully when the API call fails', async () => {
        jest.spyOn(global, 'fetch').mockImplementationOnce(() => Promise.reject(new Error('API is down')));
        
        await expect(fetchSupportiveMessage()).rejects.toThrow('API is down');
        
        global.fetch.mockRestore();
    });
});