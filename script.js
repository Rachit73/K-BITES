// DOM Elements
const bookingForm = document.getElementById('booking-form');
const confirmationMsg = document.getElementById('confirmation-message');
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotModal = document.getElementById('chatbot-modal');
const userInput = document.getElementById('user-input');
const chatMessages = document.getElementById('chat-messages');
const menuCategoryBtns = document.querySelectorAll('.category-btn');
const menuCards = document.querySelectorAll('.menu-card');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Groq API Configuration
// NOTE: Add your own Groq API key from https://console.groq.com
const GROQ_API_KEY = 'YOUR_GROQ_API_KEY_HERE';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Store conversation history
let conversationHistory = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  setupScrollAnimations();
});

// Event Listeners
function setupEventListeners() {
  // Hamburger Menu
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  // Booking Form
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmation();
      bookingForm.reset();
    });
  }

  // Menu Category Filter
  menuCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      menuCategoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      filterMenuCards(category);
    });
  });

  // Chatbot Toggle
  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', toggleChatbot);
  }

  // Chat Message Send
  const sendBtn = document.querySelector('.chatbot-input button');
  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }
}

// Show Confirmation Message
function showConfirmation() {
  confirmationMsg.classList.remove('confirmation-hidden');
  confirmationMsg.classList.add('show');

  setTimeout(() => {
    confirmationMsg.classList.add('confirmation-hidden');
    confirmationMsg.classList.remove('show');
  }, 5000);
}

// Menu Filter
function filterMenuCards(category) {
  menuCards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'block';
      card.style.animation = 'fadeInUp 0.5s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

// Chatbot Toggle
function toggleChatbot() {
  chatbotModal.classList.toggle('open');
}

function closeChatbot() {
  chatbotModal.classList.remove('open');
}

// Send Chat Message
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Add user message to chat
  addMessageToChat(message, 'user');
  userInput.value = '';

  // Add to conversation history
  conversationHistory.push({
    role: 'user',
    content: message
  });

  // Get response from Groq API
  try {
    const response = await callGroqAPI(message);
    addMessageToChat(response, 'bot');

    conversationHistory.push({
      role: 'assistant',
      content: response
    });
  } catch (error) {
    console.error('Error:', error);
    addMessageToChat('Sorry, I encountered an error. Please try again.', 'bot');
  }
}

// Call Groq API
async function callGroqAPI(userMessage) {
  const systemPrompt = `You are a friendly and helpful assistant for k-Bites, a cozy cafe serving crispy fries, snacks, and beverages. 
You have a warm, casual tone that matches the cafe's vibe. You know about:
- Menu items: Classic Fries (₹120), Cheesy Fries (₹150), Spicy Masala Fries (₹140), Loaded Nachos (₹180), Onion Rings (₹130), Crispy Chicken Nuggets (₹160), Iced Lemonade (₹80), Cold Brew Coffee (₹100), Chocolate Shake (₹110)
- Opening hours: Mon-Thu 11 AM - 10 PM, Fri-Sun 11 AM - 11 PM
- Address: 123 Crispy Lane, Food Street, Your City 560001
- Phone: +91 98765 43210
- Special features: Cozy atmosphere, friendly service, fresh-made items

Help customers with menu inquiries, booking questions, and general information. Be concise and friendly. Max 2-3 sentences per response.`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768',
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversationHistory,
          { role: 'user', content: userMessage }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Groq API Error:', error);
    // Fallback response if API fails
    return getLocalResponse(userMessage);
  }
}

// Fallback Local Responses
function getLocalResponse(message) {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('menu') || lowerMessage.includes('food') || lowerMessage.includes('order')) {
    return '🍟 Check our Menu section! We have crispy fries, snacks, and beverages. What would you like to know?';
  }

  if (lowerMessage.includes('book') || lowerMessage.includes('table') || lowerMessage.includes('reservation')) {
    return '📅 You can book a table using our booking form! Just scroll to the "Reserve Your Table" section and fill in your details.';
  }

  if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('timing')) {
    return '🕐 We\'re open Mon-Thu 11 AM - 10 PM, and Fri-Sun 11 AM - 11 PM. See you soon!';
  }

  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return '💰 Our prices range from ₹80-₹180. Classic Fries are ₹120. Check the menu for all items!';
  }

  if (lowerMessage.includes('address') || lowerMessage.includes('location')) {
    return '📍 We\'re at 123 Crispy Lane, Food Street, Your City 560001. Easy to find!';
  }

  if (lowerMessage.includes('contact') || lowerMessage.includes('phone')) {
    return '📞 Call us at +91 98765 43210 or reach out via WhatsApp. We\'re here to help!';
  }

  return '👋 Hey there! Ask me about our menu, bookings, hours, or anything about k-Bites. I\'m here to help!';
}

// Add Message to Chat
function addMessageToChat(message, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message`;

  const p = document.createElement('p');
  p.textContent = message;

  messageDiv.appendChild(p);
  chatMessages.appendChild(messageDiv);

  // Auto-scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Scroll Animations
function setupScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in, .slide-in');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = entry.target.classList.contains('fade-in')
          ? 'fadeInUp 0.6s ease forwards'
          : 'slideIn 0.6s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));
}

// Performance optimization - debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  scrollTimeout = window.requestAnimationFrame(() => {
    // Scroll animations handled
  });
});
