import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { TrendingUp, Users, FolderKanban, DollarSign, Activity } from 'lucide-react';

const projectProgressData = [
  { name: 'Skyline Tower', progress: 67, budget: 80 },
  { name: 'Metro Line', progress: 45, budget: 55 },
  { name: 'Green Valley', progress: 100, budget: 95 },
  { name: 'Industrial Park', progress: 15, budget: 20 },
];

const budgetData = [
  { month: 'Jan', allocated: 45, spent: 40 },
  { month: 'Feb', allocated: 50, spent: 48 },
  { month: 'Mar', allocated: 48, spent: 45 },
  { month: 'Apr', allocated: 52, spent: 50 },
  { month: 'May', allocated: 55, spent: 52 },
  { month: 'Jun', allocated: 60, spent: 58 },
];

const workforceData = [
  { name: 'Engineers', value: 45, color: '#191979' },
  { name: 'Workers', value: 150, color: '#C9A227' },
  { name: 'Supervisors', value: 25, color: '#10B981' },
  { name: 'Admin', value: 15, color: '#6366F1' },
];

const attendanceData = [
  { day: 'Mon', present: 185, absent: 5, leave: 5 },
  { day: 'Tue', present: 182, absent: 8, leave: 5 },
  { day: 'Wed', present: 188, absent: 3, leave: 4 },
  { day: 'Thu', present: 180, absent: 10, leave: 5 },
  { day: 'Fri', present: 178, absent: 12, leave: 5 },
  { day: 'Sat', present: 120, absent: 60, leave: 15 },
];

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1A1A2E]">Analytics Dashboard</h1>
        <p className="text-[#5C5F6D] mt-1">Comprehensive overview of all organizational metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Projects</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">24</p>
              </div>
              <FolderKanban className="w-8 h-8 text-[#191979]" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+4 this quarter</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Employees</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">235</p>
              </div>
              <Users className="w-8 h-8 text-[#C9A227]" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+12 new hires</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Monthly Budget</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">₹285Cr</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <Activity className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-blue-600">On track</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Avg Progress</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">56.7%</p>
              </div>
              <Activity className="w-8 h-8 text-[#191979]" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+5.2% this month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Chart */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Project Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectProgressData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: '#5C5F6D', fontSize: 12 }} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#1A1A2E', fontSize: 12 }} width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  />
                  <Bar dataKey="progress" fill="#191979" radius={[0, 4, 4, 0]} name="Progress %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Workforce Distribution */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Workforce Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 flex items-center">
              <ResponsiveContainer width="60%" height="100%">
                <PieChart>
                  <Pie
                    data={workforceData}
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {workforceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3">
                {workforceData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-[#1A1A2E]">{item.name}</span>
                    <span className="text-sm text-[#5C5F6D] ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Line Chart */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Budget Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fill: '#5C5F6D', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#5C5F6D', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="allocated" stroke="#191979" strokeWidth={3} dot={{ fill: '#191979' }} />
                  <Line type="monotone" dataKey="spent" stroke="#C9A227" strokeWidth={3} dot={{ fill: '#C9A227' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Weekly Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="day" tick={{ fill: '#5C5F6D', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#5C5F6D', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="present" fill="#10B981" radius={[4, 4, 0, 0]} name="Present" />
                  <Bar dataKey="absent" fill="#EF4444" radius={[4, 4, 0, 0]} name="Absent" />
                  <Bar dataKey="leave" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Leave" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
