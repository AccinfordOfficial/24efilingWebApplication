import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m here to help you with business registration, GST, income tax, and other compliance services. What would you like to know?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);

  const quickQuestions = [
    'How to register a Private Limited Company?',
    'What documents are required for GST registration?',
    'Income tax filing process?',
    'Trademark registration cost?'
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(message),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('private limited') || msg.includes('company registration')) {
      return 'For Private Limited Company registration, you need minimum 2 directors and the process takes 7-15 days. The package starts at ₹7,999 + govt fees. Would you like me to connect you with our expert?';
    } else if (msg.includes('gst')) {
      return 'GST registration requires your PAN, Aadhaar, business address proof, and bank statement. The process takes 3-7 days and costs ₹2,999 + govt fees. Shall I help you get started?';
    } else if (msg.includes('income tax') || msg.includes('itr')) {
      return 'Income tax filing starts at ₹999. We handle all ITR forms (1-7) with expert CA review. The process ensures maximum refund and compliance. Which ITR form do you need help with?';
    } else if (msg.includes('trademark')) {
      return 'Trademark registration protects your brand name/logo. It costs ₹6,999 + govt fees and takes 18-24 months. We handle search, filing, and follow-up. What would you like to trademark?';
    } else if (msg.includes('price') || msg.includes('cost')) {
      return 'Our pricing is transparent with no hidden charges:\n• Private Limited: ₹7,999\n• GST Registration: ₹2,999\n• Income Tax Filing: ₹999\n• Trademark: ₹6,999\nAll prices + applicable govt fees. Need details for any specific service?';
    } else if (msg.includes('contact') || msg.includes('call')) {
      return 'You can reach us at:\n📞 +91 81870 44222\n📧 support@24efiling.com\n💬 WhatsApp support available\n\nOr I can connect you with our expert right now. Would you like that?';
    } else {
      return 'I can help you with company registration, GST, income tax filing, trademark registration, and other compliance services. Could you please specify what you\'re looking for, or choose from the quick questions below?';
    }
  };

  const handleQuickQuestion = (question: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: question,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(question),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-blue rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 ${
          isOpen ? 'hidden' : 'block'
        }`}
        style={{ boxShadow: '0 10px 30px hsl(var(--blue) / 0.4)' }}
      >
        <MessageCircle className="text-white" size={24} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] glass rounded-2xl flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-glass-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue flex items-center justify-center">
                <Bot className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">24efiling Assistant</h3>
                <p className="text-xs text-text-muted">Online • Replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-glass-hover rounded-xl transition-colors"
            >
              <X size={20} className="text-text-muted" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl ${
                    msg.sender === 'user'
                      ? 'bg-blue text-white'
                      : 'glass border border-glass-border'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {msg.sender === 'bot' && (
                      <Bot size={16} className="text-blue mt-1 flex-shrink-0" />
                    )}
                    {msg.sender === 'user' && (
                      <User size={16} className="text-white mt-1 flex-shrink-0" />
                    )}
                    <p className="text-sm whitespace-pre-line">{msg.text}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Questions */}
            {messages.length <= 1 && (
              <div className="space-y-2">
                <p className="text-xs text-text-muted">Quick questions:</p>
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="block w-full text-left p-2 text-xs glass rounded-lg hover:bg-glass-hover transition-colors text-text-muted"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-glass-border">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about business services..."
                className="flex-1 px-3 py-2 glass rounded-xl border border-glass-border focus:outline-none focus:ring-2 focus:ring-blue text-sm"
              />
              <Button
                onClick={handleSendMessage}
                className="w-10 h-10 p-0 bg-blue hover:bg-blue-600 rounded-xl"
              >
                <Send size={16} />
              </Button>
            </div>
            <div className="flex justify-center mt-3">
              <a
                href="https://wa.me/918187044222"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue hover:underline"
              >
                Prefer WhatsApp? Chat with us directly →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;