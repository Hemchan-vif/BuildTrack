import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Package,
  Truck,
  DollarSign,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Building2,
  Calendar,
  MapPin,
  ClipboardList
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface SidebarProps {
  userRole: string;
}

const navItemsByRole: Record<string, { icon: React.ElementType; label: string; path: string }[]> = {
  org_admin: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', path: '/projects' },
    { icon: Users, label: 'Workforce', path: '/workforce' },
    { icon: Package, label: 'Materials', path: '/materials' },
    { icon: Truck, label: 'Resources', path: '/resources' },
    { icon: DollarSign, label: 'Budget', path: '/budget' },
    { icon: ClipboardList, label: 'Procurement', path: '/procurement' },
    { icon: FileText, label: 'Reports', path: '/reports' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  ],
  project_manager: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', path: '/projects' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: Calendar, label: 'Schedule', path: '/schedule' },
    { icon: MapPin, label: 'Site Monitor', path: '/site-monitor' },
    { icon: DollarSign, label: 'Budget', path: '/budget' },
    { icon: FileText, label: 'Reports', path: '/reports' },
  ],
  site_engineer: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Tasks', path: '/tasks' },
    { icon: MapPin, label: 'Site Monitor', path: '/site-monitor' },
    { icon: Package, label: 'Materials', path: '/materials' },
    { icon: FileText, label: 'Reports', path: '/reports' },
  ],
  contractor: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', path: '/projects' },
    { icon: Users, label: 'Workers', path: '/workers' },
    { icon: FileText, label: 'Reports', path: '/reports' },
  ],
  site_worker: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: ClipboardList, label: 'Tasks', path: '/tasks' },
    { icon: Calendar, label: 'Attendance', path: '/attendance' },
  ],
  client: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', path: '/projects' },
    { icon: FileText, label: 'Documents', path: '/documents' },
    { icon: FileText, label: 'Reports', path: '/reports' },
  ],
};

export function Sidebar({ userRole }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const location = useLocation();

  const navItems = navItemsByRole[userRole] || navItemsByRole.org_admin;

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-full bg-white border-r border-[#E5E7EB] flex flex-col transition-all duration-300 z-40',
        collapsed ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-[#E5E7EB]">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#191979] rounded-xl flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg text-[#191979]">BuildTrack</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 overflow-y-auto scrollbar-thin">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  'nav-item group relative',
                  location.pathname === item.path && 'nav-item-active'
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="font-medium">{item.label}</span>}
                {collapsed && (
                  <div className="absolute left-full ml-3 px-3 py-1.5 bg-[#1A1A2E] text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Profile Section */}
      <div className="p-3 border-t border-[#E5E7EB]">
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className={cn(
              'w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#F7F8FA] transition-colors',
              collapsed && 'justify-center'
            )}
          >
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback className="bg-[#191979] text-white text-xs">RS</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-[#1A1A2E] truncate">Rahul Sharma</p>
                <p className="text-xs text-[#5C5F6D] truncate">Organization Admin</p>
              </div>
            )}
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className={cn(
              'absolute bottom-full mb-2 bg-white rounded-xl shadow-soft-lg border border-[#E5E7EB] overflow-hidden',
              collapsed ? 'left-full ml-3 w-48' : 'left-0 right-0'
            )}>
              <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#1A1A2E] hover:bg-[#F7F8FA]">
                <Users className="w-4 h-4" />
                Profile
              </Link>
              <Link to="/settings" className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#1A1A2E] hover:bg-[#F7F8FA]">
                <Settings className="w-4 h-4" />
                Settings
              </Link>
              <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 border-t border-[#E5E7EB]">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-[#E5E7EB] rounded-full flex items-center justify-center shadow-soft hover:shadow-soft-md transition-all"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-[#5C5F6D]" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-[#5C5F6D]" />
        )}
      </button>
    </aside>
  );
}
