import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Download, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleBudgetItems } from '@/data/mockData';

const categoryBreakdown = sampleBudgetItems.map(item => ({
  name: item.category.split(' ')[0],
  value: item.spent,
}));

const COLORS = ['#191979', '#C9A227', '#10B981', '#6366F1', '#F59E0B', '#EF4444'];

export default function BudgetDashboard() {
  const totalAllocated = sampleBudgetItems.reduce((sum, item) => sum + item.allocated, 0);
  const totalSpent = sampleBudgetItems.reduce((sum, item) => sum + item.spent, 0);
  const totalRemaining = totalAllocated - totalSpent;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Budget Management</h1>
          <p className="text-[#5C5F6D] mt-1">Track expenses and manage project finances</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-[#E5E7EB]">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" className="border-[#E5E7EB]">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Budget</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">₹{(totalAllocated / 10000000).toFixed(1)}Cr</p>
              </div>
              <DollarSign className="w-8 h-8 text-[#191979]" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Amount Spent</p>
                <p className="text-2xl font-bold text-[#1A1A2E]">₹{(totalSpent / 10000000).toFixed(1)}Cr</p>
              </div>
              <TrendingUp className="w-8 h-8 text-red-500" />
            </div>
            <div className="mt-2">
              <Progress value={(totalSpent / totalAllocated) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Remaining</p>
                <p className="text-2xl font-bold text-green-600">₹{(totalRemaining / 10000000).toFixed(1)}Cr</p>
              </div>
              <TrendingDown className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Utilization</p>
                <p className="text-2xl font-bold text-[#C9A227]">{((totalSpent / totalAllocated) * 100).toFixed(0)}%</p>
              </div>
              <DollarSign className="w-8 h-8 text-[#C9A227]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryBreakdown.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(0)}L`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {sampleBudgetItems.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                  <span className="text-xs text-[#5C5F6D]">{item.category.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Budget vs Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sampleBudgetItems} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis type="number" tick={{ fill: '#5C5F6D', fontSize: 11 }} />
                  <YAxis type="category" dataKey="category" tick={{ fill: '#1A1A2E', fontSize: 10 }} width={100} />
                  <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(0)}L`} />
                  <Bar dataKey="allocated" fill="#19197960" radius={[0, 4, 4, 0]} name="Allocated" />
                  <Bar dataKey="spent" fill="#C9A227" radius={[0, 4, 4, 0]} name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expense Table */}
      <Card className="card-premium">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F7F8FA]">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Category</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Allocated</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Spent</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Remaining</th>
                  <th className="text-center px-4 py-3 text-sm font-medium text-[#5C5F6D]">Utilization</th>
                </tr>
              </thead>
              <tbody>
                {sampleBudgetItems.map((item) => {
                  const percent = (item.spent / item.allocated) * 100;
                  return (
                    <tr key={item.id} className="border-b border-[#E5E7EB] last:border-0">
                      <td className="px-4 py-4 text-sm font-medium text-[#1A1A2E]">{item.category}</td>
                      <td className="px-4 py-4 text-sm text-right text-[#1A1A2E]">₹{(item.allocated / 100000).toFixed(0)}L</td>
                      <td className="px-4 py-4 text-sm text-right text-[#1A1A2E]">₹{(item.spent / 100000).toFixed(0)}L</td>
                      <td className={cn(
                        'px-4 py-4 text-sm text-right font-medium',
                        item.remaining > 0 ? 'text-green-600' : 'text-red-600'
                      )}>
                        ₹{(item.remaining / 100000).toFixed(0)}L
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Progress value={percent} className="h-2 flex-1" />
                          <span className={cn(
                            'text-sm font-medium w-12 text-right',
                            percent > 90 ? 'text-red-600' : percent > 70 ? 'text-amber-600' : 'text-[#1A1A2E]'
                          )}>
                            {percent.toFixed(0)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
