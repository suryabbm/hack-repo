import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const infoCategories = [
  { id: 'maintenance', label: 'Maintenance', color: 'warning' },
  { id: 'performance', label: 'Performance', color: 'primary' },
  { id: 'fuel', label: 'Fuel', color: 'success' },
  { id: 'general', label: 'General', color: 'secondary' },
];

export default function NewInfoInput() {
  const [inputText, setInputText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!inputText.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Information Added",
        description: "Your car information has been successfully recorded.",
      });
      setInputText('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5 text-primary" />
          <span className="gradient-text">Add Vehicle Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Category</label>
          <div className="flex flex-wrap gap-2">
            {infoCategories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/10 transition-colors"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Information Details</label>
          <Textarea
            placeholder="Enter new information about your vehicle (e.g., maintenance notes, performance observations, fuel efficiency data...)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg border border-border/50">
          <AlertCircle className="h-4 w-4 text-primary flex-shrink-0" />
          <p className="text-sm text-muted-foreground">
            Information will be automatically processed and integrated into your vehicle's profile and analytics.
          </p>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={handleSubmit} 
            disabled={!inputText.trim() || isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                Processing...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Information
              </>
            )}
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setInputText('')}
            disabled={!inputText.trim()}
          >
            Clear
          </Button>
        </div>

        {inputText.trim() && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Preview:</h4>
            <div className="p-3 bg-muted/20 rounded-lg border border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-xs">
                  {infoCategories.find(c => c.id === selectedCategory)?.label}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm">{inputText}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}