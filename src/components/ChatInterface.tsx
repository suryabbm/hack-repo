import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Send, Car, MapPin, DollarSign, Phone, Loader2, CheckCircle, Calendar, Tag } from 'lucide-react';

// API configuration
const API_URL = 'http://localhost:8002';

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I can help you find your perfect car. Tell me what you\'re looking for! For example: "I need a reliable Toyota or Honda under $30,000" or "Looking for a fuel-efficient family car"', sender: 'bot', type: 'text' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentFollowUpQuestions, setCurrentFollowUpQuestions] = useState([]);
  const [sessionId] = useState(`chat-${Date.now()}`); // Unique session ID
  const [lastQuestionnaire, setLastQuestionnaire] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;
    
    const currentInput = inputText;
    const userMessage = { id: Date.now(), text: currentInput, sender: 'user', type: 'text' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    // Clear input immediately after sending
    setInputText('');
    // Clear current follow-up questions
    setCurrentFollowUpQuestions([]);
    
    try {
      // Call our FastAPI backend with session context
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: currentInput,
          session_id: sessionId,
          previous_questionnaire: lastQuestionnaire
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        let newMessages = [];
        
        // Add AI response if available
        if (data.ai_response) {
          const botMessage = { 
            id: Date.now() + 1, 
            text: data.ai_response, 
            sender: 'bot',
            type: 'text'
          };
          newMessages.push(botMessage);
        }
        
        // Add car cards as special message type if available
        if (data.car_cards && data.car_cards.length > 0) {
          const carCardsMessage = {
            id: Date.now() + 2,
            carCards: data.car_cards,
            sender: 'bot',
            type: 'car_cards'
          };
          newMessages.push(carCardsMessage);
        }
        
        // Add all new messages to the conversation
        setMessages(prev => [...prev, ...newMessages]);
        
        // Store the questionnaire for next request
        if (data.questionnaire) {
          setLastQuestionnaire(data.questionnaire);
        }
        
        // Set follow-up questions for the current state
        if (data.follow_up_questions) {
          setCurrentFollowUpQuestions(data.follow_up_questions);
        }
      } else {
        // Error message
        const errorMessage = { 
          id: Date.now() + 1, 
          text: 'Sorry, I had trouble understanding that. Could you try rephrasing?', 
          sender: 'bot',
          type: 'text'
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = { 
        id: Date.now() + 1, 
        text: 'Connection error. Please make sure the API server is running on port 8002.', 
        sender: 'bot',
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollowUp = (question) => {
    setInputText(question);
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
            <div key={message.id}>
              {message.type === 'text' ? (
                <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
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
              ) : message.type === 'car_cards' ? (
                <div className="flex justify-start">
                  <div className="max-w-full w-full space-y-3">
                    {message.carCards.map((car) => (
                      <Card key={car.id} className="bg-muted/30 border border-border/50 hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-sm">{car.title}</h4>
                            <Badge variant="secondary" className="text-xs font-bold">
                              ${car.price?.toLocaleString() || car.price}
                            </Badge>
                          </div>
                          
                          {/* Highlights */}
                          {car.highlights && car.highlights.length > 0 && (
                            <div className="mb-3 space-y-1">
                              {car.highlights.map((highlight, idx) => (
                                <p key={idx} className="text-xs text-green-600 flex items-center gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  {highlight}
                                </p>
                              ))}
                            </div>
                          )}
                          
                          <div className="space-y-2">
                            {car.mileage && (
                              <div className="flex items-center gap-2 text-xs">
                                <Car className="h-3 w-3 text-primary" />
                                <span>{car.mileage.toLocaleString()} miles</span>
                              </div>
                            )}
                            
                            {car.year && (
                              <div className="flex items-center gap-2 text-xs">
                                <Calendar className="h-3 w-3 text-primary" />
                                <span>{car.year}</span>
                              </div>
                            )}
                            
                            {car.brand && car.model && (
                              <div className="flex items-center gap-2 text-xs">
                                <Tag className="h-3 w-3 text-primary" />
                                <span>{car.brand} {car.model}</span>
                              </div>
                            )}
                            
                            {car.dealer_info && (
                              <div className="flex items-center gap-2 text-xs">
                                <Phone className="h-3 w-3 text-primary" />
                                <span>{car.dealer_info.phone}</span>
                              </div>
                            )}
                          </div>
                          
                          {car.match_score && (
                            <div className="mt-2">
                              <Badge variant="outline" className="text-xs">
                                {car.match_score}% Match
                              </Badge>
                            </div>
                          )}
                          
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="flex-1 text-xs">
                              Details
                            </Button>
                            <Button size="sm" className="flex-1 text-xs">
                              Contact Dealer
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          
          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching for cars...
              </div>
            </div>
          )}
          
          {/* Follow-up Questions - Only show current ones */}
          {currentFollowUpQuestions.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {currentFollowUpQuestions.map((question, idx) => (
                  <Button
                    key={idx}
                    size="sm"
                    variant="outline"
                    className="text-xs"
                    onClick={() => handleFollowUp(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          {/* Invisible element for auto-scrolling */}
          <div ref={messagesEndRef} />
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