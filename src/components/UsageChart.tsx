import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample usage data for the past 7 days
const usageData = [
  { day: 'Mon', miles: 45, hours: 2.5 },
  { day: 'Tue', miles: 32, hours: 1.8 },
  { day: 'Wed', miles: 68, hours: 3.2 },
  { day: 'Thu', miles: 41, hours: 2.1 },
  { day: 'Fri', miles: 55, hours: 2.8 },
  { day: 'Sat', miles: 78, hours: 4.1 },
  { day: 'Sun', miles: 23, hours: 1.2 },
];

export default function UsageChart() {
  return (
    <Card className="automotive-card col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="gradient-text">Weekly Usage Analytics</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={usageData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="day" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--card-foreground))'
                }}
                labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
              />
              <Bar 
                dataKey="miles" 
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
                name="Miles Driven"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          Daily mileage tracking for the past week
        </div>
      </CardContent>
    </Card>
  );
}