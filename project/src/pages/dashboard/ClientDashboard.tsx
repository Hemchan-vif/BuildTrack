import { useState } from 'react';
import {
  BarChart3,
  FileText,
  Download,
  Check
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { sampleProject, projectMilestones } from '@/data/mockData';

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const budgetPercent = (sampleProject.spent / sampleProject.budget) * 100;

  return (
    <div className="space-y-6">
      {/* Project Header */}
      <Card className="card-premium overflow-hidden">
        <div className="h-48 relative">
          <img
            src={sampleProject.images[0]}
            alt={sampleProject.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 bg-[#191979] text-white text-xs font-medium rounded-full">
              {sampleProject.status.replace('_', ' ').toUpperCase()}
            </span>
            <h1 className="text-2xl font-bold text-white mt-2">{sampleProject.name}</h1>
            <p className="text-white/80 text-sm">{sampleProject.location}</p>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#5C5F6D]">Project Manager</p>
              <p className="font-medium text-[#1A1A2E]">{sampleProject.manager}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#5C5F6D]">Expected Completion</p>
              <p className="font-medium text-[#1A1A2E]">{sampleProject.endDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-[#E5E7EB] rounded-xl p-1">
          <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-[#191979] data-[state=active]:text-white">
            Overview
          </TabsTrigger>
          <TabsTrigger value="timeline" className="rounded-lg data-[state=active]:bg-[#191979] data-[state=active]:text-white">
            Timeline
          </TabsTrigger>
          <TabsTrigger value="gallery" className="rounded-lg data-[state=active]:bg-[#191979] data-[state=active]:text-white">
            Gallery
          </TabsTrigger>
          <TabsTrigger value="documents" className="rounded-lg data-[state=active]:bg-[#191979] data-[state=active]:text-white">
            Documents
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="card-premium">
              <CardContent className="p-5">
                <p className="text-sm text-[#5C5F6D] mb-1">Progress</p>
                <p className="text-3xl font-bold text-[#191979]">{sampleProject.progress}%</p>
                <Progress value={sampleProject.progress} className="h-2 mt-3" />
              </CardContent>
            </Card>

            <Card className="card-premium">
              <CardContent className="p-5">
                <p className="text-sm text-[#5C5F6D] mb-1">Budget Spent</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">₹{(sampleProject.spent / 10000000).toFixed(1)}Cr</p>
                <Progress value={budgetPercent} className="h-2 mt-3" />
              </CardContent>
            </Card>

            <Card className="card-premium">
              <CardContent className="p-5">
                <p className="text-sm text-[#5C5F6D] mb-1">Days Remaining</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">175</p>
                <p className="text-xs text-[#5C5F6D] mt-2">Until {sampleProject.endDate}</p>
              </CardContent>
            </Card>

            <Card className="card-premium">
              <CardContent className="p-5">
                <p className="text-sm text-[#5C5F6D] mb-1">Milestones</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">1/6</p>
                <p className="text-xs text-green-600 mt-2">On Schedule</p>
              </CardContent>
            </Card>
          </div>

          {/* Budget Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Budget Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F7F8FA] rounded-xl">
                    <div>
                      <p className="text-sm text-[#5C5F6D]">Total Budget</p>
                      <p className="text-2xl font-bold text-[#1A1A2E]">₹{(sampleProject.budget / 10000000).toFixed(1)} Cr</p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-[#191979]" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-xl">
                      <p className="text-sm text-green-600">Spent</p>
                      <p className="text-xl font-bold text-green-700">₹{(sampleProject.spent / 10000000).toFixed(1)} Cr</p>
                    </div>
                    <div className="p-4 bg-[#191979]/5 rounded-xl">
                      <p className="text-sm text-[#5C5F6D]">Remaining</p>
                      <p className="text-xl font-bold text-[#191979]">₹{((sampleProject.budget - sampleProject.spent) / 10000000).toFixed(1)} Cr</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-[#5C5F6D]">Budget Utilization</span>
                      <span className="font-medium text-[#1A1A2E]">{budgetPercent.toFixed(1)}%</span>
                    </div>
                    <Progress value={budgetPercent} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Description */}
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#5C5F6D] leading-relaxed">{sampleProject.description}</p>

                <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                  <h4 className="font-medium text-[#1A1A2E] mb-3">Key Features</h4>
                  <div className="space-y-2">
                    {['Green building certification', 'Smart building systems', 'Underground parking', 'Retail & office spaces'].map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-[#5C5F6D]">
                        <Check className="w-4 h-4 text-[#C9A227]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Project Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {projectMilestones.map((milestone, index) => (
                  <div key={milestone.id} className="relative pl-8 pb-6 last:pb-0">
                    {/* Line */}
                    {index < projectMilestones.length - 1 && (
                      <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-[#E5E7EB]" />
                    )}

                    {/* Dot */}
                    <div className={cn(
                      'absolute left-0 w-6 h-6 rounded-full flex items-center justify-center',
                      milestone.status === 'completed' && 'bg-green-500',
                      milestone.status === 'in_progress' && 'bg-[#C9A227]',
                      milestone.status === 'upcoming' && 'bg-gray-200'
                    )}>
                      {milestone.status === 'completed' && <Check className="w-4 h-4 text-white" />}
                      {milestone.status === 'in_progress' && <span className="w-2 h-2 bg-white rounded-full" />}
                    </div>

                    <div className="flex items-start justify-between">
                      <div>
                        <p className={cn(
                          'font-medium',
                          milestone.status === 'completed' && 'text-green-700',
                          milestone.status === 'in_progress' && 'text-[#C9A227]',
                          milestone.status === 'upcoming' && 'text-[#1A1A2E]'
                        )}>
                          {milestone.name}
                        </p>
                        <p className="text-sm text-[#5C5F6D] mt-0.5">{milestone.date}</p>
                      </div>
                      <span className={cn(
                        'px-2 py-1 rounded-full text-xs font-medium',
                        milestone.status === 'completed' && 'bg-green-100 text-green-700',
                        milestone.status === 'in_progress' && 'bg-[#C9A227]/10 text-[#C9A227]',
                        milestone.status === 'upcoming' && 'bg-gray-100 text-gray-600'
                      )}>
                        {milestone.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gallery" className="space-y-6">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Site Photos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sampleProject.images.map((image, index) => (
                  <div key={index} className="aspect-video rounded-xl overflow-hidden group cursor-pointer">
                    <img
                      src={image}
                      alt={`Site photo ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
                {/* More placeholder images */}
                {['https://images.unsplash.com/photo-1541888946425-d81bb19240f9?w=400&h=300&fit=crop',
                  'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=400&h=300&fit=crop'].map((img, i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden group cursor-pointer">
                    <img
                      src={img}
                      alt={`Site photo ${i + 4}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Project Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Project Proposal.pdf', size: '2.4 MB', date: '2024-03-15' },
                  { name: 'Architectural Drawings.pdf', size: '15.8 MB', date: '2024-04-01' },
                  { name: 'Budget Breakdown.xlsx', size: '456 KB', date: '2024-04-10' },
                  { name: 'Safety Guidelines.pdf', size: '1.2 MB', date: '2024-05-01' },
                  { name: 'Progress Report - June.pdf', size: '890 KB', date: '2024-07-01' },
                ].map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-[#F7F8FA] rounded-xl hover:bg-[#F0F1F3] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#191979]/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-[#191979]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1A1A2E]">{doc.name}</p>
                        <p className="text-xs text-[#5C5F6D]">{doc.size} • {doc.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#191979]">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
