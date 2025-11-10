import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface SuggestionChip {
  id: string;
  label: string;
  response: string;
}

const suggestionChips: SuggestionChip[] = [
  {
    id: 'explore-temples',
    label: 'Explore Temples',
    response: 'We feature 12+ magnificent Indian temples including the Brihadeeshwara Temple, Konark Sun Temple, Golden Temple, and more! Each temple has its own 3D model, historical information, and virtual tour. Head to our Temples Dashboard to start exploring! 🕉️'
  },
  {
    id: 'fun-fact',
    label: 'Tell me a fun fact',
    response: 'Absolutely! Did you know the main tower of the Brihadeeshwara Temple is constructed from a single 80-ton granite stone? It was moved to the top using a 6km long ramp with elephants! This 1000-year-old architectural marvel still stands without any binding materials. 🐘'
  },
  {
    id: 'vr-tour',
    label: 'What is a VR Tour?',
    response: 'Our VR Tours let you explore ancient Indian temples in immersive 360° virtual reality! Put on a VR headset and walk through sacred spaces, examine intricate carvings up close, and experience the grandeur as if you were there. Download our app to start your virtual pilgrimage! 🥽'
  },
  {
    id: 'artisan-marketplace',
    label: 'Artisan Marketplace?',
    response: 'Our Artisan Marketplace connects you with master craftspeople who create authentic temple-inspired art, sculptures, textiles, and jewelry. Each purchase supports traditional artisans and helps preserve ancient crafts. Browse beautiful handcrafted items with verified authenticity! 🎨'
  },
  {
    id: 'school-programs',
    label: 'School Programs',
    response: 'We offer comprehensive educational programs for schools including virtual field trips, interactive lessons, gamified quizzes, and teacher resources. Students can explore temple architecture, history, and cultural significance through immersive experiences. Contact us for custom school packages! 📚'
  },
  {
    id: 'premium',
    label: 'Premium Features?',
    response: 'Premium members get exclusive access to advanced 3D models, extended VR experiences, downloadable educational content, ad-free browsing, early access to new temples, and special artisan discounts. Unlock the full Echoes of the Past experience! ✨'
  }
];

const welcomeMessage: Message = {
  id: 'welcome',
  text: 'Namaste! 🙏 I am Dhruva, your virtual guide to the magnificent world of Indian temple heritage. How can I help you explore today?',
  sender: 'bot',
  timestamp: new Date()
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      sender,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleSuggestionClick = (chip: SuggestionChip) => {
    addMessage(chip.label, 'user');
    setShowSuggestions(false);
    
    // Simulate typing delay
    setTimeout(() => {
      addMessage(chip.response, 'bot');
    }, 800);
  };

  const handleSendMessage = () => {
    const trimmedInput = inputValue.trim();
    if (!trimmedInput) return;

    addMessage(trimmedInput, 'user');
    setInputValue('');
    setShowSuggestions(false);

    // Generate response based on input
    setTimeout(() => {
      const response = generateResponse(trimmedInput);
      addMessage(response, 'bot');
    }, 800);
  };

  const generateResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('namaste')) {
      return 'Namaste! Welcome back! How can I assist you with your temple exploration journey today? 🙏';
    }
    
    if (lowerInput.includes('temple') || lowerInput.includes('explore')) {
      return 'Our platform features 12+ iconic Indian temples with 3D models, historical insights, and VR tours. Visit the Temples Dashboard to explore temples like Brihadeeshwara, Konark, Golden Temple, and more! Which temple interests you? 🕉️';
    }

    if (lowerInput.includes('3d') || lowerInput.includes('model')) {
      return 'Our interactive 3D models let you explore temples from every angle! Rotate, zoom, and examine architectural details up close. You can also take gamified quizzes to test your knowledge. Check out the 3D Explorer section! 🎮';
    }

    if (lowerInput.includes('vr') || lowerInput.includes('virtual reality')) {
      return 'Experience temples in stunning virtual reality! Our VR app offers 360° immersive tours where you can walk through sacred spaces. Available for iOS, Android, and VR headsets. Download now from the VR/App section! 🥽';
    }

    if (lowerInput.includes('artisan') || lowerInput.includes('marketplace') || lowerInput.includes('buy')) {
      return 'The Artisan Marketplace features authentic temple-inspired crafts from master artisans. Each piece comes with a certificate of authenticity. Browse sculptures, textiles, jewelry, and more while supporting traditional craftspeople! 🎨';
    }

    if (lowerInput.includes('school') || lowerInput.includes('education') || lowerInput.includes('student')) {
      return 'We offer tailored educational programs for schools! Virtual field trips, interactive lessons, quizzes, and teacher resources make learning about temple heritage engaging. Visit our School Collaborations page for custom packages! 📚';
    }

    if (lowerInput.includes('premium') || lowerInput.includes('subscription')) {
      return 'Premium membership unlocks exclusive 3D models, extended VR tours, downloadable content, ad-free experience, and artisan discounts. Invest in unlimited cultural exploration! Check out the Premium section for details. ✨';
    }

    if (lowerInput.includes('history') || lowerInput.includes('story')) {
      return 'Every temple has fascinating stories! Our Humorous History blog makes ancient tales entertaining and accessible. Discover the legends, architectural secrets, and cultural significance behind each temple. Happy reading! 📖';
    }

    if (lowerInput.includes('help') || lowerInput.includes('support')) {
      return 'I\'m here to help! You can ask me about temples, 3D models, VR tours, the artisan marketplace, school programs, or premium features. What would you like to know? 😊';
    }

    if (lowerInput.includes('thank')) {
      return 'You\'re most welcome! Enjoy your journey through India\'s incredible temple heritage. Feel free to ask me anything anytime! 🙏';
    }

    // Default response
    return 'That\'s an interesting question! I can help you with information about our temples, 3D explorer, VR tours, artisan marketplace, school programs, and premium features. Try asking about any of these topics, or use the suggestion chips below! 💫';
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-br from-[var(--temple-saffron)] to-[var(--temple-gold)] hover:shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Open chat with Dhruva"
            >
              <MessageCircle className="h-6 w-6" />
              <motion.div
                className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Chat Window */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] md:w-[400px] h-[600px] max-h-[calc(100vh-3rem)] bg-card rounded-2xl shadow-2xl border border-border flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[var(--temple-deep-blue)] to-[var(--temple-saffron)] p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white">Dhruva</h3>
                    <p className="text-white/80 text-sm">Your Virtual Guide</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-br from-[var(--temple-saffron)] to-[var(--temple-gold)] text-white rounded-br-sm'
                          : 'bg-card border border-border rounded-bl-sm text-foreground'
                      }`}
                    >
                      {message.sender === 'bot' && (
                        <div className="flex items-center gap-2 mb-1">
                          <Sparkles className="h-3 w-3 text-[var(--temple-saffron)]" />
                          <span className="text-xs text-muted-foreground">Dhruva</span>
                        </div>
                      )}
                      <p className={message.sender === 'user' ? 'text-white' : 'text-foreground'}>
                        {message.text}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Suggestion Chips */}
                {showSuggestions && messages.length <= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <p className="text-xs text-muted-foreground text-center">Quick suggestions:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {suggestionChips.map((chip) => (
                        <Button
                          key={chip.id}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestionClick(chip)}
                          className="rounded-full bg-card hover:bg-[var(--temple-saffron)] hover:text-white hover:border-[var(--temple-saffron)] transition-all duration-300 text-xs"
                        >
                          {chip.label}
                        </Button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-card border-t border-border">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask Dhruva anything..."
                    className="flex-1 bg-background border-border"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="bg-gradient-to-br from-[var(--temple-saffron)] to-[var(--temple-gold)] hover:shadow-lg transition-all duration-300 text-white"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Press Enter to send • Powered by temple wisdom ✨
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
