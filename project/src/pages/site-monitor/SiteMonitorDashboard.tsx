import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Camera, Calendar, Activity, Check, ChevronRight, Clock, Hammer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleProject, projectMilestones } from '@/data/mockData';

const siteActivities = [
  { id: 1, activity: 'Foundation reinforcement - Block B completed', time: '2 hours ago', type: 'completed' },
  { id: 2, activity: 'Concrete pouring - Floor 15', time: '4 hours ago', type: 'in_progress' },
  { id: 3, activity: 'Electrical conduit installation - Block A', time: '6 hours ago', type: 'ongoing' },
  { id: 4, activity: 'Safety inspection scheduled', time: 'Tomorrow 10:00 AM', type: 'upcoming' },
];

const weeklyProgress = [
  { day: 'Mon', progress: 15 },
  { day: 'Tue', progress: 22 },
  { day: 'Wed', progress: 18 },
  { day: 'Thu', progress: 25 },
  { day: 'Fri', progress: 20 },
  { day: 'Sat', progress: 10 },
];

export default function SiteMonitorDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Site Monitoring</h1>
          <p className="text-[#5C5F6D] mt-1">Real-time site activity and progress tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-[#E5E7EB]">
            <Calendar className="w-4 h-4 mr-2" />
            Select Date
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Overall Progress</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">{sampleProject.progress}%</p>
              </div>
              <Activity className="w-8 h-8 text-[#191979]" />
            </div>
            <Progress value={sampleProject.progress} className="h-2 mt-3" />
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Workers On Site</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">127</p>
              </div>
              <Hammer className="w-8 h-8 text-[#C9A227]" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Active Tasks</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">18</p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-green-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Safety Status</p>
                <p className="text-xl font-bold text-green-600">All Clear</p>
              </div>
              <Check className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photo Gallery */}
        <div className="lg:col-span-2">
          <Card className="card-premium">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Site Photo Gallery</CardTitle>
              <Button variant="ghost" size="sm" className="text-[#191979]">
                <Camera className="w-4 h-4 mr-2" />
                Upload Photo
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {[
                  sampleProject.images[0],
                  sampleProject.images[1],
                  sampleProject.images[2],
                  'https://images.unsplash.com/photo-1541888946425-d81bb19240f9?w=400&h=300&fit=crop',
                  'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=400&h=300&fit=crop',
                  'https://images.unsplash.com/photo-1504307651254-35680f358dfd?w=400&h=300&fit=crop',
                ].map((img, idx) => (
                  <div key={idx} className="aspect-video rounded-xl overflow-hidden group cursor-pointer">
                    <img
                      src={img}
                      alt={`Site photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weekly Progress */}
          <Card className="card-premium mt-6">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Daily Progress This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-40">
                {weeklyProgress.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-[#191979] rounded-t-lg"
                      style={{ height: `${day.progress * 3}%` }}
                    />
                    <span className="text-xs text-[#5C5F6D] mt-2">{day.day}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <div className="space-y-6">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Site Activity Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {siteActivities.map((activity, idx) => (
                  <div
                    key={activity.id}
                    className={cn(
                      'p-3 rounded-xl',
                      idx < siteActivities.length - 1 && 'border-b border-[#E5E7EB] pb-4'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                        activity.type === 'completed' && 'bg-green-100',
                        activity.type === 'in_progress' && 'bg-blue-100',
                        activity.type === 'ongoing' && 'bg-[#C9A227]/10',
                        activity.type === 'upcoming' && 'bg-gray-100'
                      )}>
                        {activity.type === 'completed' && <Check className="w-4 h-4 text-green-600" />}
                        {activity.type === 'in_progress' && <Activity className="w-4 h-4 text-blue-600" />}
                        {activity.type === 'ongoing' && <Hammer className="w-4 h-4 text-[#C9A227]" />}
                        {activity.type === 'upcoming' && <Clock className="w-4 h-4 text-gray-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[#1A1A2E]">{activity.activity}</p>
                        <p className="text-xs text-[#9CA3AF] mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Milestones */}
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Upcoming Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {projectMilestones.filter(m => m.status !== 'completed').slice(0, 3).map((milestone) => (
                  <div key={milestone.id} className="p-3 bg-[#F7F8FA] rounded-xl">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-[#1A1A2E]">{milestone.name}</p>
                      <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                    </div>
                    <p className="text-xs text-[#5C5F6D] mt-1">{milestone.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
