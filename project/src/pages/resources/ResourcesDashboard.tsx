import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wrench, Check, AlertTriangle, Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleEquipment } from '@/data/mockData';

const equipmentList = [
  { ...sampleEquipment, id: 'EQP-001' },
  { ...sampleEquipment, id: 'EQP-002', name: 'Concrete Mixer CM-500', status: 'available', location: 'Zone B' },
  { ...sampleEquipment, id: 'EQP-003', name: 'Excavator EX-220', status: 'maintenance', location: 'Maintenance Bay' },
  { ...sampleEquipment, id: 'EQP-004', name: 'Crane Mobile MC-45', status: 'in_use', location: 'Zone A' },
];

export default function ResourcesDashboard() {
  const statusCount = {
    available: equipmentList.filter(e => e.status === 'available').length,
    in_use: equipmentList.filter(e => e.status === 'in_use').length,
    maintenance: equipmentList.filter(e => e.status === 'maintenance').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A2E]">Resource Management</h1>
          <p className="text-[#5C5F6D] mt-1">Track equipment, machinery, and resource allocation</p>
        </div>
        <Button className="bg-[#191979] hover:bg-[#141461]">
          Add Equipment
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-premium">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Total Equipment</p>
                <p className="text-3xl font-bold text-[#1A1A2E]">{equipmentList.length}</p>
              </div>
              <Wrench className="w-8 h-8 text-[#191979]" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-green-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Available</p>
                <p className="text-3xl font-bold text-green-600">{statusCount.available}</p>
              </div>
              <Check className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-blue-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">In Use</p>
                <p className="text-3xl font-bold text-blue-600">{statusCount.in_use}</p>
              </div>
              <Wrench className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-premium border-amber-200">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#5C5F6D]">Maintenance</p>
                <p className="text-3xl font-bold text-amber-600">{statusCount.maintenance}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment List */}
      <Card className="card-premium">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-[#1A1A2E]">Equipment Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {equipmentList.map((equipment) => (
              <Card key={equipment.id} className="bg-[#F7F8FA] border-[#E5E7EB] hover:shadow-soft transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-[#1A1A2E]">{equipment.name}</h3>
                      <p className="text-sm text-[#5C5F6D]">{equipment.type}</p>
                    </div>
                    <span className={cn(
                      'px-3 py-1 rounded-full text-xs font-medium',
                      equipment.status === 'available' && 'bg-green-100 text-green-700',
                      equipment.status === 'in_use' && 'bg-blue-100 text-blue-700',
                      equipment.status === 'maintenance' && 'bg-amber-100 text-amber-700'
                    )}>
                      {equipment.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#5C5F6D]">
                      <MapPin className="w-4 h-4" />
                      <span>{equipment.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#5C5F6D]">
                      <Calendar className="w-4 h-4" />
                      <span>Next maintenance: {equipment.nextMaintenance}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1">View Details</Button>
                    <Button size="sm" className="bg-[#191979] hover:bg-[#141461]">Assign</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
