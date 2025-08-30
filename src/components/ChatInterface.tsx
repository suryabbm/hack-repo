import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Send, Car, MapPin, DollarSign, Phone } from 'lucide-react';

const chatResponses = [
  {
    type: 'cars',
    cards: [
      {
        id: 1,
        title: '2024 Tesla Model S',
        price: '$89,990',
        location: 'San Francisco, CA',
        details: 'Electric • 405 miles range • Autopilot',
        dealer: 'Tesla Downtown',
        phone: '(555) 123-4567',
        image: '/placeholder.svg'
      },
      {
        id: 2,
        title: '2024 BMW i4 M50',
        price: '$73,400',
        location: 'Palo Alto, CA',
        details: 'Electric • 270 miles range • Performance',
        dealer: 'BMW Premium Motors',
        phone: '(555) 987-6543',
        image: '/placeholder.svg'
      }
    ]
  }
];

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I can help you find cars, dealers, and pricing information. What are you looking for?', sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const [showCards, setShowCards] = useState(false);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const userMessage = { id: Date.now(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage = { 
        id: Date.now() + 1, 
        text: 'Here are some vehicles that match your criteria:', 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, botMessage]);
      setShowCards(true);
    }, 1000);
    
    setInputText('');
  };

  return (
    <>
    <Card className="automotive-card h-full flex flex-col" style={{height:"calc(100vh - 124px)",overflowY:"scroll"}}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <span className="gradient-text">Vehicle Assistant</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          
          {showCards && (
            <div className="space-y-3">
              {chatResponses[0].cards.map((car) => (
                <Card key={car.id} className="bg-muted/30 border border-border/50">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-sm">{car.title}</h4>
                      <Badge variant="secondary" className="text-xs font-bold">
                        {car.price}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-3">{car.details}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <MapPin className="h-3 w-3 text-primary" />
                        <span>{car.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs">
                        <Car className="h-3 w-3 text-primary" />
                        <span>{car.dealer}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs">
                        <Phone className="h-3 w-3 text-primary" />
                        <span>{car.phone}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1 text-xs">
                        Details
                      </Button>
                      <Button size="sm" className="flex-1 text-xs">
                        Contact
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex gap-2" style={{position:"sticky",height:84,width:"calc(100% + 16px)",bottom:0, backgroundColor:"white",paddingTop:16}}>
          <Input
            placeholder="Ask about cars, dealers, or prices..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
    </>
  );
}