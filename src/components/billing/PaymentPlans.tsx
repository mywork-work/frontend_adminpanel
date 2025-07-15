import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit, Trash2, Check, Building2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import CreatePlanModal from './CreatePlanModal';

const PaymentPlans = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { toast } = useToast();

  // Mock plans data
  const [plans, setPlans] = useState([
    {
      id: 1,
      name: 'Basic',
      price: 299,
      maxBranches: 3,
      features: ['Basic POS', 'Inventory Management', 'Sales Reports', 'Email Support'],
      addOns: ['Cloud Backup: $29/month', 'Advanced Reports: $49/month'],
      active: true,
      gracePeriod: 7,
      lateFee: 25
    },
    {
      id: 2,
      name: 'Professional',
      price: 799,
      maxBranches: 10,
      features: ['All Basic Features', 'Multi-location Management', 'Advanced Analytics', 'Priority Support', 'API Access'],
      addOns: ['Cloud Backup: $49/month', 'Advanced Reports: $79/month', 'Custom Integrations: $199/month'],
      active: true,
      gracePeriod: 10,
      lateFee: 50
    },
    {
      id: 3,
      name: 'Enterprise',
      price: 1999,
      maxBranches: 999,
      features: ['All Professional Features', 'Unlimited Branches', 'White Label', '24/7 Phone Support', 'Custom Development'],
      addOns: ['Dedicated Support: $299/month', 'On-site Training: $499/month'],
      active: true,
      gracePeriod: 14,
      lateFee: 100
    }
  ]);

  const handleSavePlan = () => {
    toast({
      title: "Plan Updated",
      description: "Payment plan has been successfully updated.",
    });
    setIsEditing(false);
    setEditingPlan(null);
  };

  const handleCreatePlan = (newPlan: any) => {
    setPlans([...plans, newPlan]);
  };

  const handleDeletePlan = (planId: number) => {
    setPlans(plans.filter(plan => plan.id !== planId));
    toast({
      title: "Plan Deleted",
      description: "Payment plan has been deleted successfully.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payment Plans & Billing Rules</h1>
          <p className="text-slate-600">Manage subscription plans and billing configurations</p>
        </div>
        <Button 
          className="bg-amber-600 hover:bg-amber-700" 
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Create New Plan
        </Button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative ${!plan.active ? 'opacity-50' : ''}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center">
                    {plan.name}
                    {plan.name === 'Professional' && (
                      <Badge className="ml-2 bg-amber-100 text-amber-800">Most Popular</Badge>
                    )}
                  </CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm" onClick={() => setEditingPlan(plan)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDeletePlan(plan.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardDescription>
                Up to {plan.maxBranches === 999 ? 'Unlimited' : plan.maxBranches} branches
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Features */}
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Features</h4>
                  <ul className="space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-slate-600">
                        <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add-ons */}
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Available Add-ons</h4>
                  <ul className="space-y-1">
                    {plan.addOns.map((addon, index) => (
                      <li key={index} className="flex items-center text-sm text-slate-600">
                        <Zap className="h-4 w-4 text-amber-600 mr-2 flex-shrink-0" />
                        {addon}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Billing Rules */}
                <div className="pt-4 border-t">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Grace Period:</span>
                      <span className="font-medium ml-1">{plan.gracePeriod} days</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Late Fee:</span>
                      <span className="font-medium ml-1">${plan.lateFee}</span>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-slate-600">Active Plan</span>
                  <Switch checked={plan.active} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Global Billing Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Global Billing Settings</CardTitle>
          <CardDescription>Configure system-wide billing rules and policies</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label>Default Grace Period</Label>
              <Input defaultValue="7" type="number" />
              <p className="text-xs text-slate-500">Days before suspension</p>
            </div>
            <div className="space-y-2">
              <Label>Base Late Fee</Label>
              <Input defaultValue="25" type="number" />
              <p className="text-xs text-slate-500">Fixed late fee amount</p>
            </div>
            <div className="space-y-2">
              <Label>Late Fee Percentage</Label>
              <Input defaultValue="5" type="number" />
              <p className="text-xs text-slate-500">% of invoice amount</p>
            </div>
            <div className="space-y-2">
              <Label>Retry Attempts</Label>
              <Input defaultValue="3" type="number" />
              <p className="text-xs text-slate-500">Auto retry failed payments</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Switch id="auto-suspend" />
            <Label htmlFor="auto-suspend">Auto-suspend after grace period</Label>
          </div>

          <div className="flex items-center space-x-4">
            <Switch id="email-reminders" />
            <Label htmlFor="email-reminders">Send payment reminder emails</Label>
          </div>

          <div className="flex items-center space-x-4">
            <Switch id="proration" />
            <Label htmlFor="proration">Enable plan change proration</Label>
          </div>

          <div className="pt-4">
            <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleSavePlan}>
              Save Billing Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Pricing */}
      <Card>
        <CardHeader>
          <CardTitle>Usage-Based Pricing</CardTitle>
          <CardDescription>Configure additional charges based on usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Price per Extra Branch</Label>
                <Input defaultValue="99" type="number" />
                <p className="text-xs text-slate-500">Monthly cost for branches over plan limit</p>
              </div>
              <div className="space-y-2">
                <Label>Price per Terminal</Label>
                <Input defaultValue="15" type="number" />
                <p className="text-xs text-slate-500">Monthly cost per terminal</p>
              </div>
              <div className="space-y-2">
                <Label>Transaction Fee</Label>
                <Input defaultValue="0.02" type="number" step="0.01" />
                <p className="text-xs text-slate-500">Fee per transaction (optional)</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Plan Modal */}
      <CreatePlanModal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        onPlanCreated={handleCreatePlan}
      />
    </div>
  );
};

export default PaymentPlans;
