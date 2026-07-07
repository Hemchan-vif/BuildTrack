import { useState } from 'react';
import { Search, Plus, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { sampleEmployees, attendanceSummary } from '@/data/mockData';

const shifts = [
  { name: 'Morning Shift (6AM - 2PM)', workers: 65, color: '#191979' },
  { name: 'Afternoon Shift (2PM - 10PM)', workers: 45, color: '#C9A227' },
  { name: 'Night Shift (10PM - 6AM)', workers: 25, color: '#6366F1' },
];

export default function WorkforceDashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Workforce Management</h1>
          <p className="text-[#5C5F6D] mt-1">Manage employees, attendance, and shift schedules</p>
        </div>
        <Button className="bg-[#191979] hover:bg-[#141461]">
          <Plus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Total Workforce</p>
            <p className="text-3xl font-bold text-[#1A1A2E] mt-1">{attendanceSummary.totalEmployees}</p>
          </CardContent>
        </Card>

        <Card className="card-premium border-green-200">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Present Today</p>
            <p className="text-3xl font-bold text-green-600 mt-1">{attendanceSummary.present}</p>
            <div className="flex items-center gap-1 mt-1">
              <Progress value={attendanceSummary.attendancePercentage} className="h-1.5" />
              <span className="text-xs text-green-600 font-medium">{attendanceSummary.attendancePercentage}%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-red-200">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Absent</p>
            <p className="text-3xl font-bold text-red-600 mt-1">{attendanceSummary.absent}</p>
          </CardContent>
        </Card>

        <Card className="card-premium border-amber-200">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">On Leave</p>
            <p className="text-3xl font-bold text-amber-600 mt-1">{attendanceSummary.onLeave}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="directory" className="space-y-6">
        <TabsList className="bg-white border border-[#E5E7EB] rounded-xl">
          <TabsTrigger value="directory" className="rounded-lg">Employee Directory</TabsTrigger>
          <TabsTrigger value="attendance" className="rounded-lg">Attendance</TabsTrigger>
          <TabsTrigger value="shifts" className="rounded-lg">Shift Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-6">
          {/* Search */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <Input
                placeholder="Search employees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-[#E5E7EB] rounded-xl"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40 border-[#E5E7EB] rounded-xl">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="construction">Construction</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Employee Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleEmployees.map((employee) => (
              <Card key={employee.id} className="card-premium hover:shadow-soft-md cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={employee.avatar} />
                      <AvatarFallback className="bg-[#191979] text-white text-lg">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#1A1A2E] truncate">{employee.name}</h3>
                      <p className="text-sm text-[#5C5F6D]">{employee.role}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">{employee.id}</p>
                    </div>
                    <span className={cn(
                      'px-2 py-1 rounded-full text-xs font-medium',
                      employee.status === 'present' && 'bg-green-100 text-green-700',
                      employee.status === 'absent' && 'bg-red-100 text-red-700',
                      employee.status === 'leave' && 'bg-amber-100 text-amber-700'
                    )}>
                      {employee.status}
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#5C5F6D]">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{employee.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#5C5F6D]">
                      <Phone className="w-4 h-4" />
                      <span>{employee.phone}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs text-[#9CA3AF] mb-1">Assigned Projects</p>
                    <div className="flex flex-wrap gap-1">
                      {employee.assignedProjects.map((projectId) => (
                        <span key={projectId} className="px-2 py-0.5 bg-[#191979]/10 text-[#191979] text-xs rounded-full">
                          {projectId}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Attendance Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="py-2 text-sm font-medium text-[#5C5F6D]">{day}</div>
                ))}
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 6;
                  const isToday = day === 7;
                  const isPresent = day > 0 && day <= 5 && Math.random() > 0.1;
                  return (
                    <div
                      key={i}
                      className={cn(
                        'aspect-square rounded-lg flex items-center justify-center text-sm',
                        day < 1 || day > 31 ? 'text-[#9CA3AF]' : 'text-[#1A1A2E]',
                        isPresent && 'bg-green-100',
                        !isPresent && day > 0 && day <= 5 && 'bg-red-50',
                        isToday && 'ring-2 ring-[#191979]'
                      )}
                    >
                      {day > 0 && day <= 31 ? day : ''}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shifts" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {shifts.map((shift, idx) => (
              <Card key={idx} className="card-premium">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: shift.color }} />
                    <h3 className="font-medium text-[#1A1A2E]">{shift.name}</h3>
                  </div>
                  <p className="text-4xl font-bold text-[#1A1A2E]">{shift.workers}</p>
                  <p className="text-sm text-[#5C5F6D] mt-1">workers assigned</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
