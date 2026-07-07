import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-soft-lg flex items-center justify-center transition-all z-50',
          isOpen ? 'bg-[#5C5F6D] text-white' : 'bg-[#191979] text-white hover:bg-[#141461]'
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-2xl shadow-soft-xl border border-[#E5E7EB] flex flex-col overflow-hidden z-50 animate-scale-in">
          {/* Header */}
          <div className="p-4 bg-[#191979] text-white">
            <h3 className="font-semibold">BuildTrack Assistant</h3>
            <p className="text-xs text-white/70 mt-0.5">Ask me anything about your projects</p>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-[#191979] rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div className="bg-[#F7F8FA] rounded-2xl rounded-tl-none p-3 max-w-[200px]">
                <p className="text-sm text-[#1A1A2E]">
                  Hello! I'm your BuildTrack assistant. How can I help you today?
                </p>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#191979]"
              />
              <button className="p-2 bg-[#191979] text-white rounded-xl hover:bg-[#141461] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
