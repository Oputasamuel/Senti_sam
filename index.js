// Chatbot functionality
class Chatbot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatForm = document.getElementById('chatForm');
        this.userInput = document.getElementById('userInput');
        this.isProcessing = false;
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleUserMessage();
        });
        
        // Allow Enter key to send message
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleUserMessage();
            }
        });
        
        // Auto-focus on input when page loads
        this.userInput.focus();
    }
    
    handleUserMessage() {
        const message = this.userInput.value.trim();
        if (!message || this.isProcessing) return;
        
        // Add user message to chat
        this.addMessage(message, 'user');
        this.userInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate bot response (replace with actual Flowise API call)
        this.simulateBotResponse(message);
    }
    
    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageText = document.createElement('p');
        messageText.textContent = content;
        
        messageContent.appendChild(messageText);
        messageDiv.appendChild(messageContent);
        this.chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        this.scrollToBottom();
        
        return messageDiv;
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        const typingContent = document.createElement('div');
        typingContent.className = 'message-content';
        
        const dots = document.createElement('div');
        dots.className = 'typing-dot';
        dots.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        
        typingContent.appendChild(dots);
        typingDiv.appendChild(typingContent);
        this.chatMessages.appendChild(typingDiv);
        
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    // Call Flowise API for bot response
    async simulateBotResponse(userMessage) {
        this.isProcessing = true;
        
        try {
            // Call the actual Flowise API
            const response = await this.callFlowiseAPI(userMessage);
            
            this.hideTypingIndicator();
            
            // Add bot response
            this.addMessage(response, 'bot');
            
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage("I'm sorry, I encountered an error. Please try again.", 'bot');
            console.error('Error in bot response:', error);
        }
        
        this.isProcessing = false;
    }
    
    // Simple response generator - REPLACE WITH FLOWISE INTEGRATION
    generateSimpleResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return "Hello! How can I help you today?";
        } else if (message.includes('how are you')) {
            return "I'm doing great, thank you for asking! How can I assist you?";
        } else if (message.includes('help')) {
            return "I'm here to help! What would you like to know about?";
        } else if (message.includes('name')) {
            return "I'm Senti, an AI assistant created with Flowise. What's your name?";
        } else if (message.includes('weather')) {
            return "I can't check the weather yet, but I'd be happy to help with other questions!";
        } else if (message.includes('thank')) {
            return "You're welcome! Is there anything else I can help you with?";
        } else if (message.includes('bye') || message.includes('goodbye')) {
            return "Goodbye! Feel free to come back if you have more questions!";
        } else {
            return "That's interesting! Tell me more about what you'd like to know.";
        }
    }
    
    // Flowise API Integration
    async callFlowiseAPI(message) {
        try {
            // Use configuration from config.js
            const headers = { ...FLOWISE_CONFIG.HEADERS };
            
            // Add API key if required
            if (FLOWISE_CONFIG.API_KEY) {
                headers['Authorization'] = `Bearer ${FLOWISE_CONFIG.API_KEY}`;
            }
            
            const response = await fetch(FLOWISE_CONFIG.API_URL, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify({
                    question: message, // Most Flowise flows expect 'question' parameter
                    // Add any other required parameters for your specific flow
                    // history: [], // If you want to include conversation history
                    // overrideConfig: {} // If you need to override any flow configuration
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Handle different response formats from Flowise
            if (data.text) {
                return data.text;
            } else if (data.response) {
                return data.response;
            } else if (data.message) {
                return data.message;
            } else if (data.answer) {
                return data.answer;
            } else {
                console.log('Flowise response:', data);
                return "I received a response but couldn't parse it properly.";
            }
            
        } catch (error) {
            console.error('Error calling Flowise API:', error);
            return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
        }
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', () => {
    const chatbot = new Chatbot();
    
    // Add some initial styling to body for proper layout
    document.body.style.display = 'flex';
    document.body.style.flexDirection = 'column';
    document.body.style.minHeight = '100vh';
});

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll behavior for modern browsers
    if ('scrollBehavior' in document.documentElement.style) {
        document.documentElement.style.scrollBehavior = 'smooth';
    }
});

// Add loading animation for better visual feedback
function addLoadingAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        .loading {
            opacity: 0.6;
            pointer-events: none;
        }
        
        .loading::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            margin: -10px 0 0 -10px;
            border: 2px solid #ffd700;
            border-top: 2px solid transparent;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

// Initialize loading animation
addLoadingAnimation();
