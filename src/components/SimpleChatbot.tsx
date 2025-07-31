import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Send, 
  User, 
  Heart, 
  MessageCircle,
  Loader2,
  X,
  Minimize2,
  Wifi,
  WifiOff,
  Sparkles,
  Clock
} from "lucide-react";
import { toast } from "sonner";
import { GoogleGenAI } from "@google/genai";
import Lottie from "lottie-react";
import botTypingAnimation from "@/assets/animations/bot-typing.json";
import botAvatarAnimation from "@/assets/animations/bot-avatar.json";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatbotProps {
  onClose?: () => void;
  onMinimize?: () => void;
  isFullscreen?: boolean;
}

const Chatbot = ({ onClose, onMinimize, isFullscreen = false }: ChatbotProps) => {
  console.log('Chatbot rendering');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your FeelFree assistant. I'm here to provide emotional support, guide you through our features, and help you on your wellness journey. How can I support you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [lastSeen, setLastSeen] = useState(new Date());
  const [apiKey, setApiKey] = useState(() => {
    // Get API key from localStorage if available, or use the provided default
    return localStorage.getItem('gemini-api-key') || 'AIzaSyDvUtfeLW-XEed0_zemUxukuz-S3SDmsaE';
  });
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]') as HTMLElement;
        if (viewport) {
          setTimeout(() => {
            viewport.scrollTo({
              top: viewport.scrollHeight,
              behavior: 'smooth'
            });
          }, 100);
        }
      }
    };
    
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    // Save API key to localStorage when it changes
    if (apiKey) {
      localStorage.setItem('gemini-api-key', apiKey);
    }
  }, [apiKey]);

  const generateResponse = async (userMessage: string) => {
    if (!apiKey) {
      toast.error("Please enter your Gemini API key first");
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
      });
      
      const model = 'gemini-2.0-flash';
      const contents = [
        {
          role: 'user',
          parts: [
            {
              text: `You are a compassionate FeelFree assistant focused on emotional wellness and mental health support. 
              Please respond with empathy and care to: ${userMessage}`,
            },
          ],
        },
      ];

      const response = await ai.models.generateContent({
        model,
        contents,
      });

      return response.text || "I'm here to support you, but I couldn't generate a response right now. Please try again.";
    } catch (error) {
      console.error('Error generating response:', error);
      toast.error("Sorry, I'm having trouble connecting to the AI service. Please check your API key and try again.");
      return "I apologize, but I'm experiencing some technical difficulties. Please try again in a moment, or consider reaching out to our other support options.";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const response = await generateResponse(userMessage.content);
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response || "I'm here to help, but I'm having trouble responding right now. Please try again.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card className={`
      relative flex flex-col overflow-hidden backdrop-blur-sm
      ${isFullscreen ? 'w-full h-full' : 'w-full max-w-2xl mx-auto h-[600px] min-h-[600px] max-h-[600px]'}
      bg-gradient-to-br from-card via-card/95 to-muted/30
      border-border/50 shadow-xl
      hover:shadow-2xl transition-all duration-300
    `}>
      {/* Enhanced Header with Status */}
      <CardHeader className="
        relative flex flex-row items-center justify-between space-y-0 pb-4 
        flex-shrink-0 border-b border-border/30 
        bg-gradient-to-r from-card to-muted/20
        backdrop-blur-sm
      ">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-primary/10 to-transparent">
                <Lottie 
                  animationData={botAvatarAnimation} 
                  loop={true}
                  className="w-full h-full scale-125"
                />
              </div>
            </div>
            {/* Online Status Indicator */}
            <div className={`
              absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card
              ${isOnline ? 'bg-healing animate-pulse' : 'bg-muted-foreground'}
            `} />
          </div>
          
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-2 text-lg">
              FeelFree Assistant
              <Badge variant="secondary" className="
                bg-gradient-to-r from-accent/20 to-primary/20 
                text-accent border-accent/30 text-xs
                animate-fade-in
              ">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Support
              </Badge>
            </CardTitle>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {isOnline ? (
                <>
                  <Wifi className="w-3 h-3 text-healing" />
                  <span>Online • Ready to help</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3" />
                  <span>Last seen {lastSeen.toLocaleTimeString()}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onMinimize && !isFullscreen && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onMinimize}
              className="hover:bg-muted/50 transition-all duration-200 hover:scale-105"
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
          )}
          {onClose && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="hover:bg-destructive/10 hover:text-destructive transition-all duration-200 hover:scale-105"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col p-4 flex-1 overflow-hidden relative min-h-0">
        {/* API Key Section */}
        {!apiKey && (
          <div className="mb-4 space-y-3 shrink-0 p-4 rounded-lg bg-gradient-to-r from-warning/10 to-accent/10 border border-warning/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-warning" />
              <label className="text-sm font-medium">Connect your AI Assistant</label>
            </div>
            <Input
              type="password"
              placeholder="Enter your Gemini API key..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="font-mono text-sm bg-background/50 border-border/50 focus:border-primary/50"
            />
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Stored locally and secure. Get your key at{" "}
              <a 
                href="https://makersuite.google.com/app/apikey" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:underline font-medium transition-colors"
              >
                Google AI Studio
              </a>
            </p>
          </div>
        )}

        {/* Chat Messages */}
        <ScrollArea 
          className="flex-1 min-h-0 h-full" 
          ref={scrollAreaRef}
          type="always"
        >
          <div className="space-y-4 pb-4 pr-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex items-end gap-3 animate-fade-in ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Avatar */}
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center overflow-hidden
                  transition-all duration-200 hover:scale-110
                  ${message.role === 'user' 
                    ? 'bg-gradient-to-br from-primary to-primary-glow shadow-lg shadow-primary/25' 
                    : 'bg-gradient-to-br from-muted to-card shadow-lg shadow-muted/25'
                  }
                `}>
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <div className="w-full h-full">
                      <Lottie 
                        animationData={botAvatarAnimation} 
                        loop={true}
                        className="w-full h-full scale-150"
                      />
                    </div>
                  )}
                </div>

                {/* Message Bubble */}
                <div className={`
                  max-w-[75%] rounded-2xl px-4 py-3 relative
                  transition-all duration-200 hover:scale-[1.02]
                  ${message.role === 'user'
                    ? `bg-gradient-to-br from-primary to-primary-glow text-primary-foreground 
                       shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30
                       ${message.role === 'user' ? 'rounded-br-md' : ''}`
                    : `bg-gradient-to-br from-muted/80 to-card text-foreground
                       shadow-lg shadow-muted/20 hover:shadow-xl hover:shadow-muted/30
                       border border-border/30 ${message.role === 'assistant' ? 'rounded-bl-md' : ''}`
                  }
                `}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <div className={`
                    flex items-center justify-end gap-1 mt-2 text-xs opacity-70
                    ${message.role === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}
                  `}>
                    <Clock className="w-3 h-3" />
                    <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-end gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-muted to-card shadow-lg shadow-muted/25 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full">
                    <Lottie 
                      animationData={botAvatarAnimation} 
                      loop={true}
                      className="w-full h-full scale-150"
                    />
                  </div>
                </div>
                <div className="
                  bg-gradient-to-br from-muted/60 to-card/60 
                  rounded-2xl rounded-bl-md px-4 py-3 
                  shadow-lg shadow-muted/20 border border-border/30
                  min-h-[50px] flex items-center
                ">
                  <div className="w-16 h-6">
                    <Lottie 
                      animationData={botTypingAnimation} 
                      loop={true}
                      className="w-full h-full"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">AI is thinking...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Enhanced Input Area */}
        <div className="
          shrink-0 mt-4 pt-4 
          border-t border-border/30 
          bg-gradient-to-r from-background/50 to-muted/20 
          rounded-lg -mx-4 -mb-4 px-4 pb-4
        ">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Input
                placeholder="Share what's on your mind..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="
                  pr-12 bg-background/80 border-border/50 
                  focus:border-primary/50 focus:bg-background
                  transition-all duration-200
                  placeholder:text-muted-foreground/70
                "
              />
              {input && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <MessageCircle className="w-4 h-4 text-primary animate-pulse" />
                </div>
              )}
            </div>
            <Button 
              onClick={handleSend} 
              disabled={!input.trim() || isLoading}
              className="
                bg-gradient-to-r from-primary to-primary-glow 
                hover:from-primary-glow hover:to-primary
                shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40
                transition-all duration-200 hover:scale-105
                disabled:opacity-50 disabled:hover:scale-100
              "
              size="icon"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
          
          {/* Status Bar */}
          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-healing animate-pulse" />
                <span>Secured by encryption</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3 text-accent" />
              <span>Always here for you</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Chatbot;