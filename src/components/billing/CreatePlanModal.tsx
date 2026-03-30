import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, Minus } from 'lucide-react';

interface CreatePlanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPlanCreated: (plan: Omit<Plan, 'id'>) => Promise<void>;
}

const CreatePlanModal = ({ open, onOpenChange, onPlanCreated }: CreatePlanModalProps) => {
  const [formData, setFormData] = useState({
    planName: '',
    monthlyPrice: '',
    maxBranches: '',
    gracePeriod: '7',
    lateFee: '25',
    active: true,
  });
  const [features, setFeatures] = useState(['']);
  const [addons, setAddons] = useState(['']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!formData.planName || !formData.monthlyPrice || !formData.maxBranches) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const newPlan = {
        planName: formData.planName,
        monthlyPrice: parseFloat(formData.monthlyPrice),
        maxBranches: formData.maxBranches === '999' ? 999 : parseInt(formData.maxBranches),
        features: features.filter(f => f.trim() !== ''),
        addons: addons.filter(a => a.trim() !== ''),
        active: formData.active,
        gracePeriod: parseInt(formData.gracePeriod),
        lateFee: parseFloat(formData.lateFee),
      };

      await onPlanCreated(newPlan);
      
      // Reset form
      setFormData({
        planName: '',
        monthlyPrice: '',
        maxBranches: '',
        gracePeriod: '7',
        lateFee: '25',
        active: true,
      });
      setFeatures(['']);
      setAddons(['']);
      onOpenChange(false);
    } catch (error) {
      console.error('Create error:', error);
      toast({
        title: "Error",
        description: "Failed to create plan",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const addFeature = () => {
    setFeatures([...features, '']);
  };

  const removeFeature = (index: number) => {
    if (features.length > 1) {
      setFeatures(features.filter((_, i) => i !== index));
    }
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const addAddon = () => {
    setAddons([...addons, '']);
  };

  const removeAddon = (index: number) => {
    if (addons.length > 1) {
      setAddons(addons.filter((_, i) => i !== index));
    }
  };

  const updateAddon = (index: number, value: string) => {
    const newAddons = [...addons];
    newAddons[index] = value;
    setAddons(newAddons);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Payment Plan</DialogTitle>
          <DialogDescription>
            Configure a new subscription plan with pricing and features.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="planName">Plan Name *</Label>
                  <Input
                    id="planName"
                    value={formData.planName}
                    onChange={(e) => setFormData({ ...formData, planName: e.target.value })}
                    placeholder="e.g., Premium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyPrice">Monthly Price ($) *</Label>
                  <Input
                    id="monthlyPrice"
                    type="number"
                    value={formData.monthlyPrice}
                    onChange={(e) => setFormData({ ...formData, monthlyPrice: e.target.value })}
                    placeholder="799"
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxBranches">Max Branches *</Label>
                  <Input
                    id="maxBranches"
                    value={formData.maxBranches}
                    onChange={(e) => setFormData({ ...formData, maxBranches: e.target.value })}
                    placeholder="10 or 999 for unlimited"
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 pt-8">
                  <Switch
                    id="active"
                    checked={formData.active}
                    onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                  />
                  <Label htmlFor="active">Active Plan</Label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gracePeriod">Grace Period (days)</Label>
                  <Input
                    id="gracePeriod"
                    type="number"
                    value={formData.gracePeriod}
                    onChange={(e) => setFormData({ ...formData, gracePeriod: e.target.value })}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lateFee">Late Fee ($)</Label>
                  <Input
                    id="lateFee"
                    type="number"
                    value={formData.lateFee}
                    onChange={(e) => setFormData({ ...formData, lateFee: e.target.value })}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <Label>Features</Label>
                <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    placeholder="e.g., Advanced Analytics"
                  />
                  {features.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeFeature(index)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <Label>Available Add-ons</Label>
                <Button type="button" variant="outline" size="sm" onClick={addAddon}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {addons.map((addon, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={addon}
                    onChange={(e) => updateAddon(index, e.target.value)}
                    placeholder="e.g., Cloud Backup: $49/month"
                  />
                  {addons.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeAddon(index)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-amber-600 hover:bg-amber-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating...' : 'Create Plan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePlanModal;