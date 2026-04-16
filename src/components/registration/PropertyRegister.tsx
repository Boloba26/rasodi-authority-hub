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
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Home, Plus, Search, MapPin, User, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { Property } from '@/lib/types';

const PropertyRegister: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([
    { id: '1', ownerId: 'John Doe', plotNumber: 'A-102', propertyType: 'Residential', registeredDate: '2022-05-12' },
    { id: '2', ownerId: 'Mary Sibanda', plotNumber: 'C-05', propertyType: 'Agricultural', registeredDate: '2023-01-20' },
    { id: '3', ownerId: 'Chief Moloi', plotNumber: 'HQ-01', propertyType: 'Commercial', registeredDate: '2010-11-05' },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newProp, setNewProp] = useState<Partial<Property>>({ propertyType: 'Residential' });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProp.ownerId || !newProp.plotNumber) {
      toast.error('Please provide owner name and plot number');
      return;
    }

    const propToAdd: Property = {
      id: Math.random().toString(36).substr(2, 9),
      ownerId: newProp.ownerId!,
      plotNumber: newProp.plotNumber!,
      propertyType: newProp.propertyType as any,
      registeredDate: new Date().toISOString().split('T')[0]
    };

    setProperties([propToAdd, ...properties]);
    setIsAdding(false);
    setNewProp({ propertyType: 'Residential' });
    toast.success('Property registered successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <Home className="w-6 h-6 text-amber-600" />
            Property Owners Registry
          </h2>
          <p className="text-stone-500">Official record of land and property ownership within the community.</p>
        </div>
        {!isAdding && (
          <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => setIsAdding(true)}>
            <Plus className="w-4 h-4 mr-2" /> Register New Property
          </Button>
        )}
      </div>

      {isAdding && (
        <Card className="border-amber-200 bg-amber-50/20">
          <CardHeader>
            <CardTitle>Property Registration Form</CardTitle>
            <CardDescription>Enter details to officially register a community property.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="owner">Owner Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <Input 
                    id="owner" 
                    className="pl-10" 
                    placeholder="Enter owner's name" 
                    value={newProp.ownerId || ''}
                    onChange={(e) => setNewProp({...newProp, ownerId: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="plot">Plot/Site Number</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <Input 
                    id="plot" 
                    className="pl-10" 
                    placeholder="e.g. Block A, Site 24" 
                    value={newProp.plotNumber || ''}
                    onChange={(e) => setNewProp({...newProp, plotNumber: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Property Type</Label>
                <Select 
                  value={newProp.propertyType} 
                  onValueChange={(v) => setNewProp({...newProp, propertyType: v as any})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Residential">Residential</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Agricultural">Agricultural</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end gap-3">
                <Button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-700">Submit Registration</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card className="border-stone-200">
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <Input placeholder="Search by plot number or owner..." className="pl-10" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-stone-100 overflow-hidden">
            <Table>
              <TableHeader className="bg-stone-50">
                <TableRow>
                  <TableHead className="font-bold">Plot Number</TableHead>
                  <TableHead className="font-bold">Owner Name</TableHead>
                  <TableHead className="font-bold">Type</TableHead>
                  <TableHead className="font-bold">Date Registered</TableHead>
                  <TableHead className="text-right font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {properties.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-bold text-amber-700">{p.plotNumber}</TableCell>
                    <TableCell className="font-medium">{p.ownerId}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        p.propertyType === 'Agricultural' ? 'bg-green-100 text-green-700' :
                        p.propertyType === 'Commercial' ? 'bg-blue-100 text-blue-700' : 'bg-stone-100 text-stone-700'
                      }`}>
                        {p.propertyType}
                      </span>
                    </TableCell>
                    <TableCell className="text-stone-500 text-sm">{p.registeredDate}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PropertyRegister;