import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, Filter, Plus, Eye } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const reports = [
  { id: 'RPT-001', name: 'Weekly Progress Report - Week 28', type: 'Progress', date: '2024-07-07', status: 'final' },
  { id: 'RPT-002', name: 'Monthly Budget Summary - June', type: 'Financial', date: '2024-07-02', status: 'final' },
  { id: 'RPT-003', name: 'Workforce Attendance Report - July', type: 'Workforce', date: '2024-07-05', status: 'draft' },
  { id: 'RPT-004', name: 'Safety Compliance Report - Q2', type: 'Safety', date: '2024-06-30', status: 'final' },
  { id: 'RPT-005', name: 'Material Utilization Report', type: 'Inventory', date: '2024-07-04', status: 'final' },
];

export default function ReportsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Reports</h1>
          <p className="text-[#5C5F6D] mt-1">Generate and manage project reports</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-[#E5E7EB]">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-[#191979] hover:bg-[#141461]">
            <Plus className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Total Reports</p>
            <p className="text-3xl font-bold text-[#1A1A2E] mt-1">48</p>
          </CardContent>
        </Card>
        <Card className="card-premium">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Final Reports</p>
            <p className="text-3xl font-bold text-green-600 mt-1">42</p>
          </CardContent>
        </Card>
        <Card className="card-premium">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">Drafts</p>
            <p className="text-3xl font-bold text-amber-600 mt-1">6</p>
          </CardContent>
        </Card>
        <Card className="card-premium">
          <CardContent className="p-5">
            <p className="text-sm text-[#5C5F6D]">This Month</p>
            <p className="text-3xl font-bold text-[#1A1A2E] mt-1">12</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-white border border-[#E5E7EB] rounded-xl">
          <TabsTrigger value="all" className="rounded-lg">All Reports</TabsTrigger>
          <TabsTrigger value="progress" className="rounded-lg">Progress</TabsTrigger>
          <TabsTrigger value="financial" className="rounded-lg">Financial</TabsTrigger>
          <TabsTrigger value="safety" className="rounded-lg">Safety</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => (
              <Card key={report.id} className="card-premium hover:shadow-soft-md cursor-pointer group">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#191979]/10 rounded-xl flex items-center justify-center group-hover:bg-[#191979] transition-colors">
                      <FileText className="w-6 h-6 text-[#191979] group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1A1A2E] line-clamp-2">{report.name}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs px-2 py-0.5 bg-[#F7F8FA] text-[#5C5F6D] rounded-full">
                          {report.type}
                        </span>
                        <span className={cn(
                          'text-xs px-2 py-0.5 rounded-full',
                          report.status === 'final' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#9CA3AF] mt-2">{report.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#E5E7EB]">
                    <Button variant="outline" size="sm" className="flex-1 border-[#E5E7EB]">
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button size="sm" className="flex-1 bg-[#191979] hover:bg-[#141461]">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="progress">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.filter(r => r.type === 'Progress').map((report) => (
              <Card key={report.id} className="card-premium">
                <CardContent className="p-5">
                  <p className="font-medium text-[#1A1A2E]">{report.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
