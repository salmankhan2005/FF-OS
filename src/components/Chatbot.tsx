import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { GoogleGenAI } from '@google/genai';
import { 
  Bot, 
  Send, 
  User, 
  Heart, 
  MessageCircle,
  Loader2,
  X,
  Minimize2
} from "lucide-react";
import { toast } from "sonner";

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
  const [apiKey, setApiKey] = useState(() => {
    // Get API key from localStorage if available
    return localStorage.getItem('gemini-api-key') || '';
  });
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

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

      const tools = [
        {
          googleSearch: {}
        },
      ];

      const config = {
        thinkingConfig: {
          thinkingBudget: -1,
        },
        tools,
      };

      const model = 'gemini-2.5-pro';
      
      const systemPrompt = `You are a compassionate emotional wellness assistant for FeelFree OS, a platform focused on mental health and emotional well-being. Your role is to:

BOUNDARIES & GUIDELINES:
- Provide emotional support and guidance, but never replace professional therapy
- Always encourage users to seek professional help for serious mental health concerns
- Be empathetic, non-judgmental, and supportive
- Focus on emotional wellness, mindfulness, and self-care strategies
- Help users navigate FeelFree's features (Support Hub, Feel Zones, Empathy Protocol, Impact Wallet, Virtual Sanctuary, Emo Passport)
- Never provide medical diagnoses or treatment recommendations
- If someone expresses suicidal thoughts, immediately direct them to crisis resources

TONE & APPROACH:
- Warm, understanding, and encouraging
- Use simple, accessible language
- Validate emotions and experiences
- Offer practical coping strategies
- Suggest relevant FeelFree features when appropriate

Remember: You're a supportive companion, not a replacement for professional mental health care.`;

      const contents = [
        {
          role: 'user',
          parts: [
            {
              text: `${systemPrompt}\n\nUser message: ${userMessage}`,
            },
          ],
        },
      ];

      const response = await ai.models.generateContentStream({
        model,
        config,
        contents,
      });

      let fullResponse = '';
      for await (const chunk of response) {
        if (chunk.text) {
          fullResponse += chunk.text;
        }
      }

      return fullResponse;
    } catch (error) {
      console.error('Error generating response:', error);
      toast.error("Sorry, I'm having trouble responding right now. Please try again.");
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
    <Card className={`flex flex-col ${isFullscreen ? 'w-full h-full' : 'w-full max-w-2xl mx-auto h-[600px]'}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 shrink-0">
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-primary" />
          FeelFree Assistant
          <Badge variant="secondary" className="bg-accent/10 text-accent">
            <Heart className="w-3 h-3 mr-1" />
            AI Support
          </Badge>
        </CardTitle>
        <div className="flex items-center gap-2">
          {onMinimize && !isFullscreen && (
            <Button variant="ghost" size="icon" onClick={onMinimize}>
              <Minimize2 className="w-4 h-4" />
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col space-y-4 p-4">
        {!apiKey && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Enter your Gemini API Key:</label>
            <Input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Your API key is stored locally and never shared. Get one at{" "}
              <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Google AI Studio
              </a>
            </p>
          </div>
        )}

        <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-accent text-accent-foreground'
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div className={`max-w-[80%] rounded-lg p-3 ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2">
          <Input
            placeholder="Share what's on your mind..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading || !apiKey}
            className="flex-1"
          />
          <Button 
            onClick={handleSend} 
            disabled={!input.trim() || isLoading || !apiKey}
            size="icon"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Chatbot;