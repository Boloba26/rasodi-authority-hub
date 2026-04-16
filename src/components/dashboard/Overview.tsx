import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Gavel, 
  Users, 
  Home, 
  ClipboardCheck, 
  TrendingUp, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

interface OverviewProps {
  onNavigate: (tab: string) => void;
}

const Overview: React.FC<OverviewProps> = ({ onNavigate }) => {
  const stats = [
    { label: 'Active Cases', value: '12', icon: Gavel, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Registered Owners', value: '1,240', icon: Home, color: 'text-stone-600', bg: 'bg-stone-50' },
    { label: 'Community Members', value: '4,582', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Roll Calls Today', value: '2', icon: ClipboardCheck, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const quickActions = [
    { id: 'cases', label: 'Record New Case', icon: Gavel, desc: 'File a new community dispute or case' },
    { id: 'attendance', label: 'Start Roll Call', icon: ClipboardCheck, desc: 'Mark attendance for meetings' },
    { id: 'property', label: 'Register Property', icon: Home, desc: 'Add a new property owner' },
    { id: 'census', label: 'General Registry', icon: Users, desc: 'Register a community member' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl border border-stone-200">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3f8a1e01-b788-4a9e-b167-1a2af5d2d466/community-hero-c8e18509-1776327990323.webp" 
          alt="Rasodi Community" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 to-stone-900/20 flex flex-col justify-center p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Rasodi Traditional Authority
            </h2>
            <p className="text-amber-200 text-lg md:text-xl max-w-2xl font-medium">
              Digital Management System for Community Leadership and Administration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className={`${stat.bg} ${stat.color} p-3 rounded-lg w-fit mb-4`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-stone-500 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-stone-900">{stat.value}</h3>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Cases */}
        <Card className="border-stone-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Cases</CardTitle>
              <CardDescription>Latest community disputes and resolutions</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('cases')}>
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-lg hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-100">
                <div className="bg-amber-100 p-2 rounded-full">
                  <Gavel className="w-4 h-4 text-amber-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-stone-900 text-sm">Land Dispute: Sector {i * 4}</h4>
                  <p className="text-xs text-stone-500">Filed by John Doe • 2 days ago</p>
                </div>
                <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">Pending</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="font-bold text-stone-800 text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-600" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className="flex flex-col items-start p-4 bg-white border border-stone-200 rounded-xl hover:border-amber-500 hover:shadow-lg transition-all text-left group"
              >
                <div className="bg-stone-100 group-hover:bg-amber-100 p-2 rounded-lg mb-3 transition-colors">
                  <action.icon className="w-5 h-5 text-stone-600 group-hover:text-amber-600" />
                </div>
                <h4 className="font-bold text-stone-900 group-hover:text-amber-700">{action.label}</h4>
                <p className="text-xs text-stone-500 mt-1 line-clamp-1">{action.desc}</p>
              </button>
            ))}
          </div>
          
          <Card className="bg-amber-900 text-amber-50 border-none">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-400 shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Administrative Notice</h4>
                  <p className="text-sm text-amber-200/90">
                    The next Executive Committee meeting is scheduled for Friday, Oct 25th at 10:00 AM. Please ensure roll call registers are ready.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Overview;