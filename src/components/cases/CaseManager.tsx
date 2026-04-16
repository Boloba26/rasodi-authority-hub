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
import { Textarea } from '@/components/ui/textarea';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Gavel, Plus, Search, Scale } from 'lucide-react';
import { toast } from 'sonner';
import { Case } from '@/lib/types';

const CaseManager: React.FC = () => {
  const [cases, setCases] = useState<Case[]>([
    {
      id: '1',
      title: 'Water Rights Dispute',
      description: 'Dispute over access to the community borehole in Sector B.',
      date: '2023-10-20',
      parties: ['The Moloi Family', 'The Sibanda Family'],
      status: 'Pending'
    },
    {
      id: '2',
      title: 'Land Boundary Trespass',
      description: 'Accusation of moving fence lines during the harvest season.',
      date: '2023-10-15',
      parties: ['Peter Khumalo', 'Moses Dlamini'],
      status: 'Resolved',
      outcome: 'Mediated settlement reached. Boundary markers reinstated as per 1995 records.'
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newCase, setNewCase] = useState<Partial<Case>>({
    status: 'Pending',
    parties: []
  });

  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [outcomeText, setOutcomeText] = useState('');

  const handleAddCase = () => {
    if (!newCase.title || !newCase.description) {
      toast.error('Please fill in title and description');
      return;
    }
    
    const caseToAdd: Case = {
      id: Math.random().toString(36).substr(2, 9),
      title: newCase.title!,
      description: newCase.description!,
      date: new Date().toISOString().split('T')[0],
      parties: newCase.parties || [],
      status: 'Pending'
    };

    setCases([caseToAdd, ...cases]);
    setIsAdding(false);
    setNewCase({ status: 'Pending', parties: [] });
    toast.success('Case recorded successfully');
  };

  const handleUpdateOutcome = () => {
    if (!selectedCase) return;
    
    setCases(cases.map(c => 
      c.id === selectedCase.id 
        ? { ...c, status: 'Resolved', outcome: outcomeText } 
        : c
    ));
    
    setSelectedCase(null);
    setOutcomeText('');
    toast.success('Case verdict recorded');
  };

  const filteredCases = cases.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <Gavel className="w-6 h-6 text-amber-600" />
            Community Cases
          </h2>
          <p className="text-stone-500">Record and track community legal matters and outcomes.</p>
        </div>

        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Plus className="w-4 h-4 mr-2" /> Record New Case
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>New Case Entry</DialogTitle>
              <DialogDescription>Fill in the details for the new community case.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Case Title</label>
                <Input 
                  placeholder="e.g., Boundary Dispute Sector 4" 
                  value={newCase.title || ''}
                  onChange={(e) => setNewCase({...newCase, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea 
                  placeholder="Details of the matter..." 
                  className="min-h-[100px]"
                  value={newCase.description || ''}
                  onChange={(e) => setNewCase({...newCase, description: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Parties Involved (Comma separated)</label>
                <Input 
                  placeholder="Party A, Party B" 
                  onChange={(e) => setNewCase({...newCase, parties: e.target.value.split(',').map(s => s.trim())})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleAddCase}>Record Case</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-stone-200">
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <Input 
              placeholder="Search cases by title or description..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-stone-100 overflow-hidden">
            <Table>
              <TableHeader className="bg-stone-50">
                <TableRow>
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Case Title</TableHead>
                  <TableHead className="font-bold">Parties</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="text-right font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCases.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="text-stone-500 text-sm">{c.date}</TableCell>
                    <TableCell className="font-medium">{c.title}</TableCell>
                    <TableCell className="text-sm">{c.parties.join(' vs ')}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        c.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {c.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => {
                            setSelectedCase(c);
                            setOutcomeText(c.outcome || '');
                          }}>
                            {c.status === 'Resolved' ? 'View Verdict' : 'Record Verdict'}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Scale className="w-5 h-5 text-amber-600" />
                              Case Outcome/Verdict
                            </DialogTitle>
                            <DialogDescription>
                              Recorded for: {selectedCase?.title}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="py-4 space-y-4">
                            <div className="bg-stone-50 p-4 rounded-lg text-sm border border-stone-100">
                              <p className="font-bold mb-1">Details:</p>
                              <p className="text-stone-600">{selectedCase?.description}</p>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Verdict Details</label>
                              {selectedCase?.status === 'Resolved' ? (
                                <div className="p-4 bg-green-50 border border-green-100 rounded-lg text-green-800 text-sm italic">
                                  {selectedCase.outcome}
                                </div>
                              ) : (
                                <Textarea 
                                  placeholder="Enter the final ruling or mediated agreement..." 
                                  className="min-h-[150px]"
                                  value={outcomeText}
                                  onChange={(e) => setOutcomeText(e.target.value)}
                                />
                              )}
                            </div>
                          </div>
                          {selectedCase?.status !== 'Resolved' && (
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setSelectedCase(null)}>Close</Button>
                              <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleUpdateOutcome}>Resolve & Record Verdict</Button>
                            </DialogFooter>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredCases.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-stone-500">
                      No cases found matching your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CaseManager;