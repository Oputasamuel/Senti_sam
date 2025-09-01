// Flowise Configuration
// Update these values with your actual Flowise setup

const FLOWISE_CONFIG = {
    // Your Flowise API endpoint URL
    // Format: https://your-flowise-instance.com/api/v1/prediction/{flowId}
    API_URL: 'https://flowiseai-railway-production-a261.up.railway.app/api/v1/prediction/62a203b4-6e00-4002-b6ac-85ac65f82850',
    
    // Your API key (if required)
    // Leave as null if no API key is needed
    API_KEY: null,
    
    // Additional configuration options
    TIMEOUT: 30000, // 30 seconds timeout
    
    // Headers to include in requests
    HEADERS: {
        'Content-Type': 'application/json'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FLOWISE_CONFIG;
}
