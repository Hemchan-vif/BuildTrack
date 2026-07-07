import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Search, Plus, AlertTriangle, Package, TrendingDown } from 'lucide-react';
import { sampleMaterials } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function MaterialsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Material & Inventory</h1>
          <p className="text-[#5C5F6D] mt-1">Track stock levels and manage material requests</p>
        </div>
        <Button className="bg-[#191979] hover:bg-[#141461]">
          <Plus className="w-4 h-4 mr-2" />
          New Request
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Items</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">156</p>
              </div>
              <Package className="w-8 h-8 text-[#191979]" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-amber-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Low Stock</p>
                <p className="text-3xl font-bold text-amber-600">8</p>
              </div>
              <TrendingDown className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-red-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Critical</p>
                <p className="text-3xl font-bold text-red-600">3</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Value</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">₹2.4Cr</p>
              </div>
              <Package className="w-8 h-8 text-[#C9A227]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="max-w-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input placeholder="Search materials..." className="pl-10 border-[#E5E7EB] rounded-xl" />
        </div>
      </div>

      {/* Materials List */}
      <Card className="card-premium">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Material Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F7F8FA]">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Material</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Category</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Stock</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Min Stock</th>
                  <th className="text-center px-4 py-3 text-sm font-medium text-[#5C5F6D]">Status</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Value</th>
                </tr>
              </thead>
              <tbody>
                {[...sampleMaterials, ...sampleMaterials, ...sampleMaterials].map((material, idx) => {
                  const stockPercent = (material.quantity / material.minStock) * 100;
                  const status = stockPercent < 50 ? 'critical' : stockPercent < 100 ? 'low' : 'ok';
                  return (
                    <tr key={`${material.id}-${idx}`} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F7F8FA]/50">
                      <td className="px-4 py-4">
                        <div>
                          <p className="font-medium text-[#1A1A2E]">{material.name}</p>
                          <p className="text-xs text-[#5C5F6D]">{material.vendor}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm text-[#5C5F6D]">{material.category}</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="font-medium text-[#1A1A2E]">
                          {material.quantity} {material.unit}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-sm text-[#5C5F6D]">{material.minStock} {material.unit}</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Progress value={Math.min(stockPercent, 100)} className="h-2 w-20" />
                          <span className={cn(
                            'text-xs font-medium px-2 py-0.5 rounded-full',
                            status === 'critical' && 'bg-red-100 text-red-700',
                            status === 'low' && 'bg-amber-100 text-amber-700',
                            status === 'ok' && 'bg-green-100 text-green-700'
                          )}>
                            {status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="font-medium text-[#1A1A2E]">
                          ₹{(material.quantity * material.price / 100000).toFixed(1)}L
                        </span>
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
