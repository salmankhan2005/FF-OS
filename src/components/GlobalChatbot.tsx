import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SimpleChatbot from "./SimpleChatbot";
import { Bot, MessageCircle } from "lucide-react";

const GlobalChatbot = () => {
  console.log('GlobalChatbot rendering');
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleMinimize = () => {
    setIsOpen(false);
    setIsMinimized(true);
  };

  const handleMaximize = () => {
    setIsMinimized(false);
    setIsOpen(true);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed left-4 bottom-20 lg:bottom-4 z-50">
        {isMinimized ? (
          <Button
            onClick={handleMaximize}
            className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
            size="icon"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        ) : (
          <Button
            onClick={() => setIsOpen(true)}
            className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-emotion hover:opacity-90"
            size="icon"
          >
            <Bot className="w-6 h-6 animate-pulse" />
          </Button>
        )}
      </div>

      {/* Chat Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] w-[95vw] p-0">
          <SimpleChatbot 
            onClose={() => setIsOpen(false)}
            onMinimize={handleMinimize}
            isFullscreen={true}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GlobalChatbot;