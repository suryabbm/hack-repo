import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, MapPin, Clock, Fuel, AlertTriangle, CheckCircle } from 'lucide-react';

const historyItems = [
  {
    id: 1,
    type: 'trip',
    title: 'Downtown to Airport',
    time: '2 hours ago',
    details: '23.4 miles • 45 minutes • 32.1 MPG',
    icon: MapPin,
    status: 'completed',
    color: 'text-success'
  },
  {
    id: 2,
    type: 'maintenance',
    title: 'Oil Change Reminder',
    time: '1 day ago',
    details: 'Next service due in 2,500 miles',
    icon: AlertTriangle,
    status: 'pending',
    color: 'text-warning'
  },
  {
    id: 3,
    type: 'trip',
    title: 'Morning Commute',
    time: '1 day ago',
    details: '18.7 miles • 38 minutes • 28.9 MPG',
    icon: MapPin,
    status: 'completed',
    color: 'text-success'
  },
  {
    id: 4,
    type: 'fuel',
    title: 'Fuel Efficiency Alert',
    time: '2 days ago',
    details: 'Above average efficiency this week!',
    icon: Fuel,
    status: 'info',
    color: 'text-primary'
  },
  {
    id: 5,
    type: 'maintenance',
    title: 'Tire Pressure Check',
    time: '3 days ago',
    details: 'All tires properly inflated',
    icon: CheckCircle,
    status: 'completed',
    color: 'text-success'
  },
  {
    id: 6,
    type: 'trip',
    title: 'Weekend Road Trip',
    time: '4 days ago',
    details: '142.8 miles • 2h 45m • 31.2 MPG',
    icon: MapPin,
    status: 'completed',
    color: 'text-success'
  }
];

export default function HistoryFeed() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'info': return 'default';
      default: return 'secondary';
    }
  };

  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5 text-primary" />
          <span className="gradient-text">Activity History</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {historyItems.map((item) => (
            <div key={item.id} className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
              <div className={`p-2 rounded-full bg-muted ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-sm">{item.title}</h4>
                  <Badge variant={getStatusColor(item.status) as any} className="text-xs">
                    {item.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{item.details}</p>
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}