import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ChatBubble } from './ChatBubble';

interface DashboardShellProps {
  title?: string;
  userRole?: string;
}

export function DashboardShell({ title, userRole = 'org_admin' }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar userRole={userRole} />
      <div className="ml-[72px] transition-all duration-300">
        <Header title={title} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
      <ChatBubble />
    </div>
  );
}
