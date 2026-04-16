import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { ClipboardCheck, Users, ShieldCheck, Save, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface Person {
  id: string;
  name: string;
  role: string;
}

const AttendanceRegister: React.FC = () => {
  const [execMembers] = useState<Person[]>([
    { id: '1', name: 'Chief Thabo Moloi', role: 'Head of Authority' },
    { id: '2', name: 'Elder Sarah Sibanda', role: 'Counselor' },
    { id: '3', name: 'Elder Moses Khumalo', role: 'Secretary' },
    { id: '4', name: 'Elder David Mokoena', role: 'Treasurer' },
    { id: '5', name: 'Mrs. Patience Dlamini', role: 'Woman Representative' },
  ]);

  const [communityMembers] = useState<Person[]>([
    { id: 'c1', name: 'John Smith', role: 'Resident' },
    { id: 'c2', name: 'Mary Johnson', role: 'Resident' },
    { id: 'c3', name: 'Robert Brown', role: 'Resident' },
    { id: 'c4', name: 'Patricia Williams', role: 'Resident' },
    { id: 'c5', name: 'Michael Jones', role: 'Resident' },
    { id: 'c6', name: 'Linda Miller', role: 'Resident' },
  ]);

  const [execAttendance, setExecAttendance] = useState<Record<string, boolean>>({});
  const [commAttendance, setCommAttendance] = useState<Record<string, boolean>>({});

  const toggleExec = (id: string) => {
    setExecAttendance(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleComm = (id: string) => {
    setCommAttendance(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = (type: 'Executive' | 'Community') => {
    const count = Object.values(type === 'Executive' ? execAttendance : commAttendance).filter(Boolean).length;
    toast.success(`${type} attendance saved. Total present: ${count}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-amber-600" />
            Attendance Registers
          </h2>
          <p className="text-stone-500">Record and track attendance for meetings and gatherings.</p>
        </div>
        <div className="flex items-center gap-2 bg-stone-100 px-3 py-1.5 rounded-lg border border-stone-200">
          <Calendar className="w-4 h-4 text-stone-500" />
          <span className="text-sm font-semibold text-stone-700">{new Date().toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
        </div>
      </div>

      <Tabs defaultValue="executive" className="w-full">
        <TabsList className="bg-stone-200/50 p-1 mb-6">
          <TabsTrigger value="executive" className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Executive Committee
          </TabsTrigger>
          <TabsTrigger value="community" className="flex items-center gap-2">
            <Users className="w-4 h-4" /> Community Gathering
          </TabsTrigger>
        </TabsList>

        <TabsContent value="executive">
          <Card className="border-stone-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Executive Committee Roll Call</CardTitle>
                <CardDescription>Attendance for the weekly committee meeting.</CardDescription>
              </div>
              <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => handleSave('Executive')}>
                <Save className="w-4 h-4 mr-2" /> Save Register
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-stone-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-stone-50">
                    <TableRow>
                      <TableHead className="w-[100px]">Present</TableHead>
                      <TableHead>Member Name</TableHead>
                      <TableHead>Role/Title</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {execMembers.map((member) => (
                      <TableRow key={member.id} className={execAttendance[member.id] ? "bg-amber-50/30" : ""}>
                        <TableCell>
                          <Checkbox 
                            checked={!!execAttendance[member.id]} 
                            onCheckedChange={() => toggleExec(member.id)}
                            className="border-stone-300 data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-stone-100 font-bold uppercase text-stone-600">
                            {member.role}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community">
          <Card className="border-stone-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Community Attendance Register</CardTitle>
                <CardDescription>Roll call for the general community gathering.</CardDescription>
              </div>
              <Button className="bg-amber-600 hover:bg-amber-700" onClick={() => handleSave('Community')}>
                <Save className="w-4 h-4 mr-2" /> Save Register
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-stone-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-stone-50">
                    <TableRow>
                      <TableHead className="w-[100px]">Present</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {communityMembers.map((member) => (
                      <TableRow key={member.id} className={commAttendance[member.id] ? "bg-amber-50/30" : ""}>
                        <TableCell>
                          <Checkbox 
                            checked={!!commAttendance[member.id]} 
                            onCheckedChange={() => toggleComm(member.id)}
                            className="border-stone-300 data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell className="text-stone-500 text-sm">{member.role}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 p-4 bg-stone-50 rounded-lg border border-stone-200 border-dashed">
                <p className="text-center text-stone-500 text-sm">
                  Displaying {communityMembers.length} active community members for today's roll call.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AttendanceRegister;