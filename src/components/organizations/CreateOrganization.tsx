import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { authAPI, plansAPI } from '@/services/api';

const CreateOrganization = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [plans, setPlans] = useState<Array<{ id: number; planName: string; monthlyPrice: number; maxBranches: number }>>([]);

  const [formData, setFormData] = useState({
    domainOrIp: '',
    businessName: '',
    userName: '',
    email: '',
    password: '',
    businessAddress: '',
    planId: 0,
    maxBranches: 1,
    autoRenew: true,
    dbName:"",
    startDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const plansData = await plansAPI.getAll();
        setPlans(plansData);
      } catch (error) {
        console.error('Failed to fetch plans:', error);
        // Set default plans if API fails
        setPlans([
          { id: 1, planName: 'Basic', monthlyPrice: 299, maxBranches: 3 },
          { id: 2, planName: 'Professional', monthlyPrice: 799, maxBranches: 10 },
          { id: 3, planName: 'Enterprise', monthlyPrice: 1999, maxBranches: 999 },
        ]);
      }
    };

    fetchPlans();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authAPI.register({
        domainOrIp:formData.domainOrIp,
        userName: formData.userName,
        password: formData.password,
        dbName:formData.dbName,
        email: formData.email,
        businessName: formData.businessName,
        businessAddress: formData.businessAddress,
        planId: formData.planId,
      });

      toast({
        title: "Organization Created",
        description: `${formData.businessName} has been successfully created.`,
      });
      
      navigate('/organizations');
    } catch (error) {
      console.error('Registration error:', error);
      toast({
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "Failed to create organization",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const selectedPlan = plans.find(p => p.id === formData.planId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/organizations')}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Organizations
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create New Organization</h1>
          <p className="text-slate-600">Set up a new organization with admin account</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="mr-2 h-5 w-5" />
                Business Information
              </CardTitle>
              <CardDescription>Enter the organization details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name *</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  placeholder="Enter business name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="businessAddress">Business Address *</Label>
                <Input
                  id="businessAddress"
                  value={formData.businessAddress}
                  onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                  placeholder="Enter business address"
                  required
                />
              </div>
               
               <div className="space-y-2">
                <Label htmlFor="domainOrIp">domainOrIp*</Label>
                <Input
                  id="domainOrIp"
                  value={formData.domainOrIp}
                  onChange={(e) => handleInputChange('domainOrIp', e.target.value)}
                  placeholder="Enter domainOrIp"
                  required
                />
              </div>
                <div className="space-y-2">
                <Label htmlFor="dbName">dbName*</Label>
                <Input
                  id="dbName"
                  value={formData.dbName}
                  onChange={(e) => handleInputChange('dbName', e.target.value)}
                  placeholder="Enter dbName"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Admin Account */}
          <Card>
            <CardHeader>
              <CardTitle>Admin Account</CardTitle>
              <CardDescription>Create the organization administrator</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="userName">Username *</Label>
                <Input
                  id="userName"
                  value={formData.userName}
                  onChange={(e) => handleInputChange('userName', e.target.value)}
                  placeholder="Enter admin username"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter admin email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Enter admin password"
                  required
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subscription Plan */}
        <Card>
          <CardHeader>
            <CardTitle>Subscription Plan</CardTitle>
            <CardDescription>Choose the appropriate plan for this organization</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="planSelect">Select Plan *</Label>
              <Select onValueChange={(value) => handleInputChange('planId', parseInt(value))}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a plan" />
                </SelectTrigger>
                <SelectContent>
                  {plans.map((plan) => (
                    <SelectItem key={plan.id} value={plan.id.toString()}>
                      <div className="flex flex-col">
                        <span className="font-medium">{plan.planName}</span>
                        <span className="text-sm text-slate-500">
                          ${plan.monthlyPrice}/month - Up to {plan.maxBranches === 999 ? 'Unlimited' : plan.maxBranches} branches
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedPlan && (
              <div className="p-4 bg-amber-50 rounded-lg">
                <h3 className="font-medium text-slate-900">{selectedPlan.planName}</h3>
                <p className="text-2xl font-bold text-slate-900 mt-1">${selectedPlan.monthlyPrice}</p>
                <p className="text-sm text-slate-500">per month</p>
                <p className="text-sm text-slate-600 mt-2">
                  Up to {selectedPlan.maxBranches === 999 ? 'Unlimited' : selectedPlan.maxBranches} branches
                </p>
              </div>
            )}

            {selectedPlan && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label htmlFor="maxBranches">Max Branches</Label>
                  <Input
                    id="maxBranches"
                    type="number"
                    value={formData.maxBranches}
                    onChange={(e) => handleInputChange('maxBranches', parseInt(e.target.value))}
                    max={selectedPlan.maxBranches}
                    min={1}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                  />
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="autoRenew"
                    checked={formData.autoRenew}
                    onCheckedChange={(checked) => handleInputChange('autoRenew', checked)}
                  />
                  <Label htmlFor="autoRenew">Auto-renew subscription</Label>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/organizations')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-amber-600 hover:bg-amber-700"
            disabled={isLoading || !formData.businessName || !formData.userName || !formData.email || !formData.password || !formData.planId}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </div>
            ) : (
              'Create Organization'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateOrganization;
