# Senti - AI Chatbot with Flowise Integration

This is a beautiful, responsive chatbot interface that integrates with Flowise AI workflows.

## Setup Instructions

### 1. Get Your Flowise API Details

To integrate your Flowise chatbot, you need to get the following information:

1. **API Endpoint URL**: 
   - Go to your Flowise dashboard
   - Find your chatbot flow
   - Click on the "API" tab
   - Copy the API endpoint URL (format: `https://your-instance.com/api/v1/prediction/{flowId}`)

2. **API Key** (if required):
   - Check if your Flowise instance requires authentication
   - If yes, get your API key from the Flowise dashboard

3. **Flow ID**:
   - This is usually part of the API URL
   - It's the unique identifier for your specific chatbot flow

### 2. Update Configuration

Edit the `config.js` file and update these values:

```javascript
const FLOWISE_CONFIG = {
    // Replace with your actual Flowise API endpoint
    API_URL: 'https://your-flowise-instance.com/api/v1/prediction/your-flow-id',
    
    // Replace with your API key (or set to null if not required)
    API_KEY: 'your-api-key-here',
    
    // Other settings can remain as default
    TIMEOUT: 30000,
    HEADERS: {
        'Content-Type': 'application/json'
    }
};
```

### 3. Test Your Integration

1. Open `index.html` in your web browser
2. Type a message in the chat interface
3. Your Flowise chatbot should respond

### 4. Troubleshooting

**Common Issues:**

1. **CORS Errors**: If you get CORS errors, make sure your Flowise instance allows requests from your domain
2. **API Key Issues**: Double-check your API key is correct
3. **Wrong Endpoint**: Verify the API URL is correct and includes the flow ID
4. **Response Format**: Check the browser console to see the actual response format from Flowise

**Debug Mode:**
- Open browser developer tools (F12)
- Check the Console tab for error messages
- Check the Network tab to see API requests and responses

## File Structure

- `index.html` - Main HTML file with the chatbot interface
- `index.css` - Styling for the chatbot
- `index.js` - Main JavaScript logic for the chatbot
- `config.js` - Configuration file for Flowise API settings
- `model.html` - Dobby model information page
- `README.md` - This file

## Customization

### Styling
Edit `index.css` to customize the appearance of your chatbot.

### Functionality
Edit `index.js` to add features like:
- Conversation history
- File uploads
- Custom response handling
- Additional UI elements

### Flowise Configuration
Edit `config.js` to:
- Add additional headers
- Configure timeouts
- Add custom parameters

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Flowise API endpoint is working
3. Test your Flowise flow directly in the Flowise dashboard
4. Check the Network tab in developer tools for API request/response details
