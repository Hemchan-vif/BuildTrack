import { Link } from 'react-router-dom';
import { Plus, Search, Calendar, Users, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { sampleProject } from '@/data/mockData';

const projects = [
  { ...sampleProject, id: '1' },
  { ...sampleProject, id: '2', name: 'Metro Line Extension Phase 2', progress: 45, status: 'in_progress' },
  { ...sampleProject, id: '3', name: 'Green Valley Residential Township', progress: 100, status: 'completed' },
  { ...sampleProject, id: '4', name: 'Industrial Warehouse Complex', progress: 15, status: 'planning' },
];

export default function ProjectList() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Projects</h1>
          <p className="text-[#5C5F6D] mt-1">Manage and monitor all your construction projects</p>
        </div>
        <Link to="/projects/new">
          <Button className="bg-[#191979] hover:bg-[#141461]">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input placeholder="Search projects..." className="pl-10 border-[#E5E7EB] rounded-xl" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-40 border-[#E5E7EB] rounded-xl">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="planning">Planning</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="on_hold">On Hold</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-white border border-[#E5E7EB] rounded-xl">
          <TabsTrigger value="all" className="rounded-lg">All Projects</TabsTrigger>
          <TabsTrigger value="active" className="rounded-lg">Active</TabsTrigger>
          <TabsTrigger value="completed" className="rounded-lg">Completed</TabsTrigger>
          <TabsTrigger value="upcoming" className="rounded-lg">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link key={project.id} to={`/projects/${project.id}`}>
              <Card className="card-premium overflow-hidden group cursor-pointer">
                <div className="aspect-video relative">
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={cn(
                      'px-3 py-1 rounded-full text-xs font-medium',
                      project.status === 'in_progress' && 'bg-blue-500 text-white',
                      project.status === 'completed' && 'bg-green-500 text-white',
                      project.status === 'planning' && 'bg-amber-500 text-white',
                      project.status === 'on_hold' && 'bg-gray-500 text-white'
                    )}>
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-semibold text-white truncate">{project.name}</h3>
                    <p className="text-sm text-white/80 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5C5F6D]">Progress</span>
                      <span className="font-medium text-[#191979]">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-[#E5E7EB]">
                      <div className="flex items-center gap-1 text-[#5C5F6D]">
                        <Users className="w-4 h-4" />
                        <span>28 workers</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#5C5F6D]">
                        <Calendar className="w-4 h-4" />
                        <span>{project.endDate}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </TabsContent>

        <TabsContent value="active" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => p.status === 'in_progress').map((project) => (
            <Link key={project.id} to={`/projects/${project.id}`}>
              <p className="text-[#5C5F6D]">Active project cards...</p>
            </Link>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
