import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Car, Fuel, MapPin,DollarSign , TrendingUp, AlertTriangle } from 'lucide-react';

const stats = [
  {
    title: "Total Miles",
    value: "24,567",
    change: "+12.5%",
    icon: MapPin,
    trend: "up",
    color: "text-primary"
  },
  {
    title: "Fuel Efficiency",
    value: "32.4 MPG",
    change: "+2.1%",
    icon: Fuel,
    trend: "up",
    color: "text-success"
  },
  {
    title: "Monthly Cost",
    value: "$909",
    change: "+8.3%",
    icon: DollarSign,
    trend: "up",
    color: "text-accent"
  },
  {
    title: "Performance Score",
    value: "8.7/10",
    change: "+0.3",
    icon: TrendingUp,
    trend: "up",
    color: "text-primary"
  },
  {
    title: "Maintenance Alerts",
    value: "2",
    change: "-1",
    icon: AlertTriangle,
    trend: "down",
    color: "text-warning"
  },
  {
    title: "Vehicle Health",
    value: "Excellent",
    change: "Stable",
    icon: Car,
    trend: "stable",
    color: "text-success"
  }
];

export default function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {stats.map((stat, index) => (
        <Card key={index} className="automotive-card hover:glow-effect">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="flex items-center gap-2">
              <Badge 
                variant={stat.trend === 'up' ? 'default' : stat.trend === 'down' ? 'destructive' : 'secondary'}
                className="text-xs"
              >
                {stat.change}
              </Badge>
              <p className="text-xs text-muted-foreground">
                from last month
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}