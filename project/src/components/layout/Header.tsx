import { useState } from 'react';
import { Bell, MessageSquare, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleNotifications, sampleMessages } from '@/data/mockData';

interface HeaderProps {
  title?: string;
}

export function Header({ title }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  const unreadNotifications = sampleNotifications.filter(n => !n.read).length;
  const unreadMessages = sampleMessages.filter(m => !m.read).length;

  return (
    <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {title && <h1 className="text-xl font-semibold text-[#1A1A2E]">{title}</h1>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-10 pr-4 py-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#191979] focus:ring-2 focus:ring-[#191979]/20 transition-all"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowMessages(false);
            }}
            className={cn(
              'relative p-2 rounded-xl transition-colors',
              showNotifications ? 'bg-[#191979] text-white' : 'hover:bg-[#F7F8FA] text-[#5C5F6D]'
            )}
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-soft-lg border border-[#E5E7EB] overflow-hidden z-50">
              <div className="p-4 border-b border-[#E5E7EB]">
                <h3 className="font-semibold text-[#1A1A2E]">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {sampleNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      'p-4 border-b border-[#E5E7EB] hover:bg-[#F7F8FA] cursor-pointer',
                      !notification.read && 'bg-[#191979]/5'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-2 h-2 mt-2 rounded-full flex-shrink-0',
                        notification.type === 'warning' && 'bg-amber-500',
                        notification.type === 'success' && 'bg-green-500',
                        notification.type === 'error' && 'bg-red-500',
                        notification.type === 'info' && 'bg-blue-500'
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#1A1A2E]">{notification.title}</p>
                        <p className="text-xs text-[#5C5F6D] mt-1 line-clamp-2">{notification.message}</p>
                        <p className="text-xs text-[#9CA3AF] mt-1">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center">
                <button className="text-sm text-[#191979] font-medium hover:underline">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="relative">
          <button
            onClick={() => {
              setShowMessages(!showMessages);
              setShowNotifications(false);
            }}
            className={cn(
              'relative p-2 rounded-xl transition-colors',
              showMessages ? 'bg-[#191979] text-white' : 'hover:bg-[#F7F8FA] text-[#5C5F6D]'
            )}
          >
            <MessageSquare className="w-5 h-5" />
            {unreadMessages > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A227] text-white text-xs rounded-full flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </button>

          {showMessages && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-soft-lg border border-[#E5E7EB] overflow-hidden z-50">
              <div className="p-4 border-b border-[#E5E7EB]">
                <h3 className="font-semibold text-[#1A1A2E]">Messages</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {sampleMessages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      'p-4 border-b border-[#E5E7EB] hover:bg-[#F7F8FA] cursor-pointer',
                      !message.read && 'bg-[#C9A227]/5'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#191979]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-[#191979]">
                          {message.senderName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-[#1A1A2E]">{message.senderName}</p>
                          <p className="text-xs text-[#9CA3AF]">Now</p>
                        </div>
                        <p className="text-xs text-[#5C5F6D] mt-1 line-clamp-2">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center">
                <button className="text-sm text-[#191979] font-medium hover:underline">
                  Open messages
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
