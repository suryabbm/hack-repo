import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, CarFront, Clock, CheckCircle } from 'lucide-react';

const historyItems = [
  {
    id: 1,
    type: 'trip',
    title: 'Tesla Model Y',
    time: '2 hours ago',
    details: '2003.4 miles • 2015 minutes',
    icon: CarFront,
    status: 'available',
    color: 'text-success'
  },
  {
    id: 2,
    type: 'maintenance',
    title: 'Toyota Camry',
    time: '1 day ago',
    details: '12987 miles • 2015 minutes • 32.1 MPG',
    icon: CarFront,
    status: 'available',
    color: 'text-warning'
  },
  {
    id: 3,
    type: 'trip',
    title: 'Honda Civic',
    time: '1 day ago',
    details: '88730 miles • 2015 minutes • 32.1 MPG',
    icon: CarFront,
    status: 'available',
    color: 'text-success'
  },
  {
    id: 4,
    type: 'fuel',
    title: 'Mazda 3',
    time: '2 days ago',
    details: '98992 miles • 2015 minutes • 32.1 MPG',
    icon: CarFront,
    status: 'available',
    color: 'text-primary'
  },
  {
    id: 5,
    type: 'maintenance',
    title: 'Audi A4',
    time: '3 days ago',
    details: '5449.2 miles • 2015 minutes • 32.1 MPG',
    icon: CarFront,
    status: 'available',
    color: 'text-success'
  },
  {
    id: 6,
    type: 'trip',
    title: 'Ford Mustang Mach-E',
    time: '4 days ago',
    details: '32001.4 miles • 2015 minutes • 32.1 MPG',
    icon: CarFront,
    status: 'unavailable',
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
          <span className="gradient-text">Results History</span>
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