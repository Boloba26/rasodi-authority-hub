import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Gavel, 
  Users, 
  Home, 
  ClipboardCheck, 
  Menu, 
  X,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface ShellProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Shell: React.FC<ShellProps> = ({ children, activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'cases', label: 'Community Cases', icon: Gavel },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'property', label: 'Property Owners', icon: Home },
    { id: 'census', label: 'General Registry', icon: Users },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full bg-stone-900 text-stone-100 p-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-amber-500 p-2 rounded-lg">
          <Shield className="w-6 h-6 text-stone-900" />
        </div>
        <div>
          <h1 className="font-bold text-sm leading-tight">RASODI</h1>
          <p className="text-[10px] uppercase tracking-widest text-amber-500 font-semibold">Traditional Authority</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              setIsOpen(false);
            }}
            className={cn(
              "flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors text-sm font-medium",
              activeTab === item.id 
                ? "bg-amber-500 text-stone-900" 
                : "text-stone-400 hover:bg-stone-800 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-stone-800">
        <div className="px-4 py-2">
          <p className="text-xs text-stone-500 italic">Preserving Heritage, Ensuring Justice</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed inset-y-0 left-0">
        <NavContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-stone-200 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-amber-600" />
            <span className="font-bold text-stone-800">RASODI</span>
          </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64">
              <NavContent />
            </SheetContent>
          </Sheet>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Shell;