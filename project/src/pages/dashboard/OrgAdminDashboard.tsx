import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  FolderKanban,
  DollarSign,
  Clock,
  TrendingUp,
  TrendingDown,
  Search,
  Calendar,
  ChevronRight,
  UserCheck,
  UserX,
  UserMinus
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { sampleProject, sampleEmployees, attendanceSummary, orgStats, sampleBudgetItems } from '@/data/mockData';

export default function OrgAdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredEmployees = sampleEmployees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-premium">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D] mb-1">Total Employees</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">{orgStats.totalEmployees}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">+12% this month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-[#191979]/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-[#191979]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D] mb-1">Active Projects</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">{orgStats.activeProjects}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">+3 new this quarter</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-[#C9A227]/10 rounded-xl flex items-center justify-center">
                <FolderKanban className="w-6 h-6 text-[#C9A227]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D] mb-1">Total Budget</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">₹{(orgStats.totalBudget / 10000000).toFixed(0)}Cr</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">On track</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D] mb-1">Attendance Today</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">{orgStats.attendanceToday}%</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="w-4 h-4 text-amber-500" />
                  <span className="text-sm text-amber-600">-2.3% from yesterday</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Employee Attendance */}
        <div className="lg:col-span-2">
          <Card className="card-premium">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Employee Attendance</CardTitle>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-[#5C5F6D]">Present: {attendanceSummary.present}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="text-[#5C5F6D]">Absent: {attendanceSummary.absent}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-[#5C5F6D]">Leave: {attendanceSummary.onLeave}</span>
                  </div>
                </div>
              </div>
              {/* Search and Filter */}
              <div className="flex items-center gap-3 mt-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                  <Input
                    placeholder="Search employees..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-[#E5E7EB] rounded-xl"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32 border-[#E5E7EB] rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="present">Present</SelectItem>
                    <SelectItem value="absent">Absent</SelectItem>
                    <SelectItem value="leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[#F7F8FA] border-b border-[#E5E7EB]">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Employee</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Role</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Department</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Status</th>
                      <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((employee) => (
                      <tr key={employee.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F7F8FA]/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-9 h-9">
                              <AvatarImage src={employee.avatar} />
                              <AvatarFallback className="bg-[#191979] text-white text-xs">
                                {employee.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-[#1A1A2E]">{employee.name}</p>
                              <p className="text-xs text-[#5C5F6D]">{employee.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-[#5C5F6D]">{employee.role}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-[#5C5F6D]">{employee.department}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn(
                            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                            employee.status === 'present' && 'bg-green-100 text-green-700',
                            employee.status === 'absent' && 'bg-red-100 text-red-700',
                            employee.status === 'leave' && 'bg-amber-100 text-amber-700'
                          )}>
                            {employee.status === 'present' && <UserCheck className="w-3 h-3" />}
                            {employee.status === 'absent' && <UserX className="w-3 h-3" />}
                            {employee.status === 'leave' && <UserMinus className="w-3 h-3" />}
                            {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button variant="ghost" size="sm" className="text-[#191979]">
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          {/* Active Project Card */}
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5C5F6D]">Active Project</CardTitle>
            </CardHeader>
            <CardContent>
              <Link to="/projects/1" className="block group">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden">
                    <img
                      src={sampleProject.images[0]}
                      alt={sampleProject.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-[#1A1A2E] truncate group-hover:text-[#191979]">
                      {sampleProject.name}
                    </h4>
                    <p className="text-sm text-[#5C5F6D] mt-0.5">{sampleProject.location}</p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-[#5C5F6D]">Progress</span>
                        <span className="font-medium text-[#191979]">{sampleProject.progress}%</span>
                      </div>
                      <Progress value={sampleProject.progress} className="h-2" />
                    </div>
                  </div>
                </div>
              </Link>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E5E7EB]">
                <div>
                  <p className="text-xs text-[#5C5F6D]">Budget Spent</p>
                  <p className="text-lg font-semibold text-[#1A1A2E]">₹{(sampleProject.spent / 100000).toFixed(0)}L</p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
              </div>
            </CardContent>
          </Card>

          {/* Budget Overview */}
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-[#5C5F6D]">Budget Overview</CardTitle>
                <Link to="/budget" className="text-xs text-[#191979] hover:underline">View All</Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleBudgetItems.slice(0, 4).map((item) => {
                const percentage = (item.spent / item.allocated) * 100;
                return (
                  <div key={item.id}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-[#1A1A2E]">{item.category}</span>
                      <span className="text-[#5C5F6D]">{percentage.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 bg-[#F7F8FA] rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          percentage > 90 ? 'bg-red-500' :
                          percentage > 70 ? 'bg-amber-500' : 'bg-[#191979]'
                        )}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="card-premium bg-gradient-to-br from-[#191979] to-[#141461]">
            <CardContent className="p-6">
              <h4 className="font-semibold text-white mb-4">Quick Actions</h4>
              <div className="space-y-2">
                <Link to="/projects/new">
                  <Button variant="secondary" className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-0">
                    <FolderKanban className="w-4 h-4 mr-2" />
                    Create New Project
                  </Button>
                </Link>
                <Link to="/workforce/new">
                  <Button variant="secondary" className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-0">
                    <Users className="w-4 h-4 mr-2" />
                    Add Employee
                  </Button>
                </Link>
                <Link to="/reports">
                  <Button variant="secondary" className="w-full justify-start bg-white/10 hover:bg-white/20 text-white border-0">
                    <Calendar className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
