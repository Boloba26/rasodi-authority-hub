import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Users, Search, Fingerprint, MapPin, Phone, Database } from 'lucide-react';
import { toast } from 'sonner';

interface CommunityMember {
  id: string;
  fullName: string;
  idNumber: string;
  phone: string;
  sector: string;
  sensorId?: string; // Digital ID or Sensor tag for automated census
}

const GeneralRegister: React.FC = () => {
  const [members] = useState<CommunityMember[]>([
    { id: '1', fullName: 'Thabo Mokoena', idNumber: '8501015800081', phone: '071 234 5678', sector: 'Sector 4', sensorId: 'RF-9921' },
    { id: '2', fullName: 'Lindiwe Sisulu', idNumber: '9205125800085', phone: '082 345 6789', sector: 'Sector 1', sensorId: 'RF-9925' },
    { id: '3', fullName: 'Kabelo Smit', idNumber: '7809225800083', phone: '061 456 7890', sector: 'Sector 2', sensorId: 'RF-8812' },
  ]);

  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Member successfully added to the general census registry');
    setIsRegistering(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-amber-600" />
            General Registration Census
          </h2>
          <p className="text-stone-500">Comprehensive database of all community residents and digital ID sensors.</p>
        </div>
        <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => setIsRegistering(true)}>
          <Database className="w-4 h-4 mr-2" /> New Registration
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-stone-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Community Census Database</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <Input placeholder="Search ID or Name..." className="pl-10" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-stone-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-stone-50">
                    <TableRow>
                      <TableHead className="font-bold">Full Name</TableHead>
                      <TableHead className="font-bold">ID Number</TableHead>
                      <TableHead className="font-bold">Sector</TableHead>
                      <TableHead className="font-bold">Sensor ID</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell className="font-medium">{m.fullName}</TableCell>
                        <TableCell className="text-stone-500 text-sm">{m.idNumber}</TableCell>
                        <TableCell className="text-stone-500 text-sm">{m.sector}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Fingerprint className="w-3 h-3 text-amber-600" />
                            <span className="font-mono text-xs">{m.sensorId}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {isRegistering ? (
            <Card className="border-amber-200 shadow-md">
              <CardHeader>
                <CardTitle>Member Registration</CardTitle>
                <CardDescription>Register a new individual for the community census.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Legal Name</Label>
                    <Input placeholder="e.g. Sipho Nkosi" required />
                  </div>
                  <div className="space-y-2">
                    <Label>National ID Number</Label>
                    <Input placeholder="13-digit ID" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <Input placeholder="0XX XXX XXXX" className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Sector/Area</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <Input placeholder="e.g. Sector 3" className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Sensor Tag (Optional)</Label>
                    <div className="relative">
                      <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <Input placeholder="e.g. RF-0000" className="pl-10" />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-700">Submit</Button>
                    <Button type="button" variant="outline" onClick={() => setIsRegistering(false)}>Cancel</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="bg-stone-900 text-stone-100 p-8 rounded-2xl flex flex-col items-center text-center shadow-lg">
              <div className="bg-amber-500 p-4 rounded-full mb-6">
                <Database className="w-8 h-8 text-stone-900" />
              </div>
              <h3 className="text-xl font-bold mb-2">Registration Census</h3>
              <p className="text-stone-400 text-sm mb-6 leading-relaxed">
                Collecting accurate community data helps the Traditional Authority allocate resources and plan infrastructure effectively.
              </p>
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3f8a1e01-b788-4a9e-b167-1a2af5d2d466/census-icon-8a9c530b-1776327989624.webp" 
                alt="Census Icon" 
                className="w-32 h-32 object-contain mb-6 mix-blend-screen opacity-80"
              />
              <Button className="w-full bg-stone-100 text-stone-900 hover:bg-white" onClick={() => setIsRegistering(true)}>
                Start Registration
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneralRegister;