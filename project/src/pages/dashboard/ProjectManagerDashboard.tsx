import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Users,
  CheckCircle2,
  Clock,
  Calendar,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { sampleProject, sampleTasks } from '@/data/mockData';

export default function ProjectManagerDashboard() {
  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Assigned Projects</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">3</p>
              </div>
              <div className="w-10 h-10 bg-[#191979]/10 rounded-xl flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-[#191979]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Team Members</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">28</p>
              </div>
              <div className="w-10 h-10 bg-[#C9A227]/10 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-[#C9A227]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Tasks Today</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">12</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Pending Approvals</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">5</p>
              </div>
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Project Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Project */}
          <Card className="card-premium">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Current Project</CardTitle>
              <Link to="/projects/1">
                <Button variant="ghost" size="sm" className="text-[#191979]">
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-24 h-20 rounded-xl overflow-hidden">
                    <img
                      src={sampleProject.images[0]}
                      alt={sampleProject.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#1A1A2E]">{sampleProject.name}</h4>
                    <p className="text-sm text-[#5C5F6D] mt-0.5">{sampleProject.location}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-[#5C5F6D]">Client: <span className="text-[#1A1A2E]">{sampleProject.client}</span></span>
                      <span className={cn(
                        'px-2 py-0.5 rounded-full text-xs font-medium',
                        sampleProject.status === 'in_progress' && 'bg-blue-100 text-blue-700'
                      )}>
                        {sampleProject.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-[#5C5F6D]">Overall Progress</span>
                    <span className="font-semibold text-[#191979]">{sampleProject.progress}%</span>
                  </div>
                  <Progress value={sampleProject.progress} className="h-3" />
                </div>

                {/* Budget vs Time */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB]">
                  <div>
                    <p className="text-sm text-[#5C5F6D]">Budget Utilized</p>
                    <p className="text-lg font-semibold text-[#1A1A2E]">
                      ₹{(sampleProject.spent / 10000000).toFixed(1)}Cr
                      <span className="text-sm font-normal text-[#9CA3AF]"> / ₹{(sampleProject.budget / 10000000).toFixed(1)}Cr</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#5C5F6D]">Timeline</p>
                    <p className="text-lg font-semibold text-[#1A1A2E]">
                      67 Days Left
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Today's Tasks */}
          <Card className="card-premium">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Today's Tasks</CardTitle>
              <Link to="/tasks">
                <Button variant="ghost" size="sm" className="text-[#191979]">View All</Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 bg-[#F7F8FA] rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'w-3 h-3 rounded-full',
                        task.status === 'done' && 'bg-green-500',
                        task.status === 'in_progress' && 'bg-blue-500',
                        task.status === 'review' && 'bg-amber-500',
                        task.status === 'todo' && 'bg-gray-400'
                      )} />
                      <div>
                        <p className="text-sm font-medium text-[#1A1A2E]">{task.title}</p>
                        <p className="text-xs text-[#5C5F6D]">Assigned to: {task.assignee}</p>
                      </div>
                    </div>
                    <span className={cn(
                      'text-xs px-2 py-1 rounded-full',
                      task.priority === 'high' && 'bg-red-100 text-red-700',
                      task.priority === 'medium' && 'bg-amber-100 text-amber-700',
                      task.priority === 'low' && 'bg-gray-100 text-gray-700'
                    )}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Worker Attendance */}
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5C5F6D]">Team Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#1A1A2E]">Present</span>
                  <span className="text-lg font-semibold text-green-600">25</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#1A1A2E]">Absent</span>
                  <span className="text-lg font-semibold text-red-600">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#1A1A2E]">On Leave</span>
                  <span className="text-lg font-semibold text-amber-600">1</span>
                </div>
                <div className="pt-3 border-t border-[#E5E7EB]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#5C5F6D]">Attendance Rate</span>
                    <span className="font-semibold text-[#191979]">89%</span>
                  </div>
                  <Progress value={89} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* deadlines */}
          <Card className="card-premium">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5C5F6D]">Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-[#F7F8FA] rounded-xl">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#1A1A2E]">Floor 16 Casting</span>
                    <Calendar className="w-4 h-4 text-[#C9A227]" />
                  </div>
                  <p className="text-xs text-[#5C5F6D]">July 15, 2024</p>
                </div>
                <div className="p-3 bg-[#F7F8FA] rounded-xl">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#1A1A2E]">Electrical Layout</span>
                    <Calendar className="w-4 h-4 text-[#191979]" />
                  </div>
                  <p className="text-xs text-[#5C5F6D]">July 20, 2024</p>
                </div>
                <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-red-700">Safety Inspection</span>
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                  </div>
                  <p className="text-xs text-red-600">Overdue by 2 days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="card-premium border-[#C9A227]/20">
            <CardContent className="p-5">
              <h4 className="font-semibold text-[#1A1A2E] mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button className="w-full justify-start bg-[#191979] hover:bg-[#141461]">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Update Task Status
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Request Resources
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
