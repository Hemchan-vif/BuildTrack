import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, Truck, FileText, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleVendors, samplePurchaseOrders } from '@/data/mockData';

export default function ProcurementDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Procurement</h1>
          <p className="text-[#5C5F6D] mt-1">Manage vendors, purchase orders, and invoices</p>
        </div>
        <Button className="bg-[#191979] hover:bg-[#141461]">
          Create Purchase Order
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Vendors</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">24</p>
              </div>
              <Truck className="w-8 h-8 text-[#191979]" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Active Orders</p>
                <p className="text-3xl font-bold text-blue-600">8</p>
              </div>
              <Package className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Pending Invoices</p>
                <p className="text-3xl font-bold text-amber-600">3</p>
              </div>
              <FileText className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">This Month</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">₹45L</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vendors */}
      <Card className="card-premium">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Registered Vendors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sampleVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="flex items-center justify-between p-4 bg-[#F7F8FA] rounded-xl hover:bg-[#F0F1F3] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#191979] rounded-xl flex items-center justify-center text-white font-semibold">
                    {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A2E]">{vendor.name}</p>
                    <p className="text-sm text-[#5C5F6D]">{vendor.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#5C5F6D]">{vendor.contactPerson}</p>
                  <p className="text-sm text-[#1A1A2E]">★ {vendor.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Purchase Orders */}
      <Card className="card-premium">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Recent Purchase Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F7F8FA]">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">PO Number</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[#5C5F6D]">Vendor</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[#5C5F6D]">Amount</th>
                  <th className="text-center px-4 py-3 text-sm font-medium text-[#5C5F6D]">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...samplePurchaseOrders, ...samplePurchaseOrders].map((po, idx) => (
                  <tr key={`${po.id}-${idx}`} className="border-b border-[#E5E7EB] last:border-0">
                    <td className="px-4 py-4 font-medium text-[#191979]">{po.id}</td>
                    <td className="px-4 py-4 text-[#5C5F6D]">UltraTech Cement Ltd.</td>
                    <td className="px-4 py-4 text-right font-medium text-[#1A1A2E]">₹{(po.total / 100000).toFixed(1)}L</td>
                    <td className="px-4 py-4 text-center">
                      <span className={cn(
                        'px-3 py-1 rounded-full text-xs font-medium',
                        po.status === 'pending' && 'bg-amber-100 text-amber-700',
                        po.status === 'approved' && 'bg-blue-100 text-blue-700',
                        po.status === 'delivered' && 'bg-green-100 text-green-700'
                      )}>
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
