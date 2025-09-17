import React, { useState, useRef, useEffect } from 'react'
import { X, Send, Bot, User, Minimize2 } from 'lucide-react'

const Chatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I'm your PropPal AI assistant. I can help you with property listings, tenant screening, and answer questions about your rentals. How can I assist you today?",
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const predefinedResponses = {
    'hello': "Hello! I'm here to help you with your property management needs. What would you like to know?",
    'listing': "I can help you create compelling property listings! To generate a listing, go to the Listings section and click 'Generate Listing'. I'll create professional titles and descriptions based on your property details.",
    'screening': "For tenant screening, I analyze applicant data including credit scores, income, employment history, and rental background to provide risk assessments. You can add applications in the Tenant Screening section.",
    'syndication': "I can help you post your listings to multiple platforms simultaneously! This includes Zillow, Apartments.com, Rentals.com, and more. Just generate a listing first, then use the syndication feature.",
    'help': "I can assist you with:\n• Creating AI-powered property listings\n• Tenant screening and risk assessment\n• Syndicating listings to multiple platforms\n• General property management questions\n\nWhat specific area would you like help with?",
    'price': "Our pricing is simple:\n• Basic: $29/mo (10 listings, 20 screenings)\n• Pro: $59/mo (30 listings, 50 screenings)\n• Premium: $99/mo (unlimited)\n\nAll plans include AI generation and multi-platform syndication!",
    'default': "I understand you're asking about property management. I can help with listings, tenant screening, syndication, and general questions. Could you be more specific about what you need help with?"
  }

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return predefinedResponses.hello
    }
    if (message.includes('listing') || message.includes('description') || message.includes('generate')) {
      return predefinedResponses.listing
    }
    if (message.includes('screen') || message.includes('tenant') || message.includes('applicant') || message.includes('credit')) {
      return predefinedResponses.screening
    }
    if (message.includes('syndicate') || message.includes('post') || message.includes('platform') || message.includes('zillow')) {
      return predefinedResponses.syndication
    }
    if (message.includes('help') || message.includes('what can you do')) {
      return predefinedResponses.help
    }
    if (message.includes('price') || message.includes('cost') || message.includes('plan') || message.includes('subscription')) {
      return predefinedResponses.price
    }
    
    return predefinedResponses.default
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: getBotResponse(inputMessage),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[500px] bg-dark-surface border border-dark-border rounded-lg shadow-modal z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-dark-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-dark-text-primary">PropPal AI Assistant</h3>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-xs text-dark-text-secondary">Online</span>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-dark-text-secondary hover:text-dark-text-primary"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.type === 'bot' && (
              <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-dark-bg bg-opacity-50 text-dark-text-primary'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
              <p className={`text-xs mt-1 opacity-70`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            {message.type === 'user' && (
              <div className="w-8 h-8 bg-dark-border rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-dark-text-secondary" />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <div className="bg-dark-bg bg-opacity-50 text-dark-text-primary p-3 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-dark-text-secondary rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-dark-text-secondary rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-dark-text-secondary rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-dark-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about property management..."
            className="flex-1 px-3 py-2 bg-dark-bg text-dark-text-primary border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="p-2 bg-primary text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Chatbot