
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
  onPlanCreated: (plan: any) => void;
}

const CreatePlanModal = ({ open, onOpenChange, onPlanCreated }: CreatePlanModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    maxBranches: '',
    gracePeriod: '7',
    lateFee: '25',
    active: true,
  });
  const [features, setFeatures] = useState(['']);
  const [addOns, setAddOns] = useState(['']);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.maxBranches) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newPlan = {
      id: Date.now(), // Simple ID generation for demo
      name: formData.name,
      price: parseInt(formData.price),
      maxBranches: formData.maxBranches === '999' ? 999 : parseInt(formData.maxBranches),
      features: features.filter(f => f.trim() !== ''),
      addOns: addOns.filter(a => a.trim() !== ''),
      active: formData.active,
      gracePeriod: parseInt(formData.gracePeriod),
      lateFee: parseInt(formData.lateFee),
    };

    onPlanCreated(newPlan);
    toast({
      title: "Plan Created",
      description: `${formData.name} plan has been created successfully.`,
    });
    
    // Reset form
    setFormData({
      name: '',
      price: '',
      maxBranches: '',
      gracePeriod: '7',
      lateFee: '25',
      active: true,
    });
    setFeatures(['']);
    setAddOns(['']);
    onOpenChange(false);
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

  const addAddOn = () => {
    setAddOns([...addOns, '']);
  };

  const removeAddOn = (index: number) => {
    if (addOns.length > 1) {
      setAddOns(addOns.filter((_, i) => i !== index));
    }
  };

  const updateAddOn = (index: number, value: string) => {
    const newAddOns = [...addOns];
    newAddOns[index] = value;
    setAddOns(newAddOns);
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
          {/* Basic Information */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Plan Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Premium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Monthly Price ($) *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="799"
                    required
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
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lateFee">Late Fee ($)</Label>
                  <Input
                    id="lateFee"
                    type="number"
                    value={formData.lateFee}
                    onChange={(e) => setFormData({ ...formData, lateFee: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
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

          {/* Add-ons */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <Label>Available Add-ons</Label>
                <Button type="button" variant="outline" size="sm" onClick={addAddOn}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {addOns.map((addon, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={addon}
                    onChange={(e) => updateAddOn(index, e.target.value)}
                    placeholder="e.g., Cloud Backup: $49/month"
                  />
                  {addOns.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeAddOn(index)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-amber-600 hover:bg-amber-700">
              Create Plan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePlanModal;
