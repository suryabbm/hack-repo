import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Phone, Mail, MapPin, Calendar, Award } from 'lucide-react';
import userAvatar from '@/assets/user-avatar.jpg';

export default function UserProfile() {
  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          <span className="gradient-text">Driver Profile</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-shrink-0">
            <img
              src={userAvatar}
              alt="Driver"
              className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
            />
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-xl font-semibold">Michael Rodriguez</h3>
              <p className="text-muted-foreground">Premium Driver</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>michael.r@email.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span>Member since 2020</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                Achievements
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Safe Driver</Badge>
                <Badge variant="secondary">Eco-Friendly</Badge>
                <Badge variant="secondary">10K+ Miles</Badge>
                <Badge variant="secondary">Premium Member</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9</div>
                <div className="text-xs text-muted-foreground">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24.5K</div>
                <div className="text-xs text-muted-foreground">Total Miles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">145</div>
                <div className="text-xs text-muted-foreground">Trips</div>
              </div>
            </div>
            
            <Button className="w-full mt-4" variant="outline">
              Edit Profile
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}