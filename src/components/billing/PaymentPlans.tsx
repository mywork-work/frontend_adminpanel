import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit, Trash2, Check, Zap, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CreatePlanModal from "./CreatePlanModal";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Plan {
  id: number;
  planName: string;
  monthlyPrice: number;
  maxBranches: number;
  features: string[];
  addons: string[];
  active: boolean;
  gracePeriod: number;
  lateFee?: number;
}

const PaymentPlans = () => {
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingPlanId, setDeletingPlanId] = useState<number | null>(null);
  const { toast } = useToast();

  // Fetch plans from API
  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("http://72.60.28.176:8081/api/plans");

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response:", data); // Debug log

      // Handle different response structures
      let plansData = data;
      
      // If data is nested in a property, extract it
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        // Try common property names
        if (data.data && Array.isArray(data.data)) {
          plansData = data.data;
        } else if (data.plans && Array.isArray(data.plans)) {
          plansData = data.plans;
        } else if (data.items && Array.isArray(data.items)) {
          plansData = data.items;
        }
      }

      if (!Array.isArray(plansData)) {
        throw new Error("Invalid data format: expected array");
      }

      // Ensure all plans have required fields with safe defaults
      const formattedPlans = plansData.map(plan => ({
        id: plan.id || 0,
        planName: plan.planName || 'Unnamed Plan',
        monthlyPrice: plan.monthlyPrice || 0,
        maxBranches: plan.maxBranches || 0,
        features: Array.isArray(plan.features) ? plan.features : [],
        addons: Array.isArray(plan.addons) ? plan.addons : [],
        active: typeof plan.active === 'boolean' ? plan.active : true,
        gracePeriod: plan.gracePeriod || 7,
        lateFee: plan.lateFee || 25
      }));

      setPlans(formattedPlans);
    } catch (error) {
      console.error("Fetch error:", error);
      setError(error instanceof Error ? error.message : "Failed to load plans");
      toast({
        title: "Error",
        description: "Failed to load payment plans",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleCreatePlan = async (newPlan: Omit<Plan, "id">) => {
    try {
      const response = await fetch("http://72.60.28.176:8081/api/plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPlan),
      });

      if (!response.ok) {
        throw new Error(`Failed to create: ${response.status}`);
      }

      const createdPlan = await response.json();
      setPlans([...plans, createdPlan]);
      
      // Close the modal after successful creation
      setShowCreateModal(false);

      toast({
        title: "Success",
        description: "Plan created successfully",
      });
      
      // Refresh the plans list
      fetchPlans();
    } catch (error) {
      console.error("Create error:", error);
      toast({
        title: "Error",
        description: "Failed to create plan",
        variant: "destructive",
      });
    }
  };

  const handleDeletePlan = async (planId: number) => {
    try {
      setDeletingPlanId(planId);
      const response = await fetch(
        `http://72.60.28.176:8081/api/plans/${planId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to delete: ${response.status}`);
      }

      setPlans(plans.filter((plan) => plan.id !== planId));
      toast({
        title: "Success",
        description: "Plan deleted successfully",
      });
    } catch (error) {
      console.error("Delete error:", error);
      toast({
        title: "Error",
        description: "Failed to delete plan",
        variant: "destructive",
      });
    } finally {
      setDeletingPlanId(null);
    }
  };

  const handleUpdatePlanStatus = async (planId: number, active: boolean) => {
    try {
      const response = await fetch(
        `http://72.60.28.176:8081/api/plans/${planId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ active }),
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to update: ${response.status}`);
      }

      setPlans(
        plans.map((plan) => (plan.id === planId ? { ...plan, active } : plan))
      );
      
      toast({
        title: "Success",
        description: `Plan ${active ? 'activated' : 'deactivated'} successfully`,
      });
    } catch (error) {
      console.error("Update error:", error);
      toast({
        title: "Error",
        description: "Failed to update plan status",
        variant: "destructive",
      });
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-80 mt-2" />
          </div>
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-[400px]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-8 w-24 mt-2" />
                  </div>
                  <div className="flex gap-1">
                    <Skeleton className="h-8 w-8 rounded-md" />
                    <Skeleton className="h-8 w-8 rounded-md" />
                  </div>
                </div>
                <Skeleton className="h-4 w-40" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Skeleton className="h-5 w-24 mb-2" />
                  {[1, 2, 3].map((j) => (
                    <Skeleton key={j} className="h-4 w-full mb-1" />
                  ))}
                </div>
                <div>
                  <Skeleton className="h-5 w-32 mb-2" />
                  {[1, 2].map((j) => (
                    <Skeleton key={j} className="h-4 w-full mb-1" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 p-6">
          <div className="text-center">
            <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Error Loading Plans</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
          </div>
          <Button variant="outline" onClick={fetchPlans} className="min-w-[120px]">
            Try Again
          </Button>
        </div>

        {/* Include CreatePlanModal in error state */}
        <CreatePlanModal
          open={showCreateModal}
          onOpenChange={setShowCreateModal}
          onPlanCreated={handleCreatePlan}
        />
      </>
    );
  }

  // Show empty state when no plans
  if (!plans || plans.length === 0) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No Payment Plans</h2>
            <p className="text-muted-foreground mb-6">Create your first payment plan to get started</p>
          </div>
          <Button
            className="bg-amber-600 hover:bg-amber-700"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Your First Plan
          </Button>
        </div>

        {/* Include CreatePlanModal in empty state */}
        <CreatePlanModal
          open={showCreateModal}
          onOpenChange={setShowCreateModal}
          onPlanCreated={handleCreatePlan}
        />
      </>
    );
  }

  // Main content with plans
  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payment Plans</h1>
          <p className="text-muted-foreground mt-1">Manage subscription plans and billing configurations</p>
        </div>
        <Button 
          className="bg-amber-600 hover:bg-amber-700 shadow-sm" 
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Create New Plan
        </Button>
      </div>

      {/* Plans Grid - Added safe check for plans.map */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans && plans.map((plan) => (
          <Card 
            key={plan.id} 
            className={`relative transition-all duration-200 hover:shadow-md ${
              !plan.active ? 'opacity-60 bg-muted/30' : 'hover:shadow-lg'
            }`}
          >
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {plan.planName || 'Unnamed Plan'}
                    {plan.monthlyPrice >= 500 && plan.monthlyPrice <= 1000 && (
                      <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                        Popular
                      </Badge>
                    )}
                  </CardTitle>
                  <div className="mt-3">
                    <span className="text-3xl font-bold text-foreground">{plan.monthlyPrice || 0}</span>
                    <span className="text-muted-foreground ml-1">/month</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setEditingPlan(plan)}
                    className="h-8 w-8 p-0 hover:bg-muted"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        disabled={deletingPlanId === plan.id}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Payment Plan</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete the "{plan.planName}" plan? This action cannot be undone and may affect existing subscribers.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeletePlan(plan.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete Plan
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
              <CardDescription className="text-sm">
                Up to {plan.maxBranches === 999 ? 'Unlimited' : plan.maxBranches || 0} branches
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Features with safe check */}
              {plan.features && plan.features.length > 0 && (
                <div>
                  <h4 className="font-medium text-foreground mb-3">Features</h4>
                  <ul className="space-y-2">
                    {plan.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {plan.features.length > 4 && (
                      <li className="text-sm text-muted-foreground pl-6">
                        +{plan.features.length - 4} more features
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Add-ons with safe check */}
              {plan.addons && plan.addons.length > 0 && (
                <div>
                  <h4 className="font-medium text-foreground mb-3">Add-ons Available</h4>
                  <ul className="space-y-2">
                    {plan.addons.slice(0, 2).map((addon, index) => (
                      <li key={index} className="flex items-start text-sm text-muted-foreground">
                        <Zap className="h-4 w-4 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{addon}</span>
                      </li>
                    ))}
                    {plan.addons.length > 2 && (
                      <li className="text-sm text-muted-foreground pl-6">
                        +{plan.addons.length - 2} more add-ons
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Billing Details */}
              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Grace Period:</span>
                    <div className="font-medium text-foreground">{plan.gracePeriod || 7} days</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Late Fee:</span>
                    <div className="font-medium text-foreground">{plan.lateFee || 25}</div>
                  </div>
                </div>
              </div>

              {/* Status Toggle */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm font-medium text-foreground">Active Status</span>
                <Switch 
                  checked={plan.active} 
                  onCheckedChange={(checked) => handleUpdatePlanStatus(plan.id, checked)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Global Settings Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Global Billing Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Global Billing Settings</CardTitle>
            <CardDescription>Configure system-wide billing rules and policies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Default Grace Period</Label>
                <Input defaultValue="7" type="number" />
                <p className="text-xs text-muted-foreground">Days before suspension</p>
              </div>
              <div className="space-y-2">
                <Label>Base Late Fee</Label>
                <Input defaultValue="25" type="number" />
                <p className="text-xs text-muted-foreground">Fixed late fee amount</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Switch id="auto-suspend" />
                <Label htmlFor="auto-suspend" className="text-sm">Auto-suspend after grace period</Label>
              </div>

              <div className="flex items-center space-x-3">
                <Switch id="email-reminders" />
                <Label htmlFor="email-reminders" className="text-sm">Send payment reminder emails</Label>
              </div>

              <div className="flex items-center space-x-3">
                <Switch id="proration" />
                <Label htmlFor="proration" className="text-sm">Enable plan change proration</Label>
              </div>
            </div>

            <Button className="bg-amber-600 hover:bg-amber-700 w-full">
              Save Billing Settings
            </Button>
          </CardContent>
        </Card>

        {/* Usage Pricing */}
        <Card>
          <CardHeader>
            <CardTitle>Usage-Based Pricing</CardTitle>
            <CardDescription>Configure additional charges based on usage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Price per Extra Branch</Label>
                <Input defaultValue="99" type="number" />
                <p className="text-xs text-muted-foreground">Monthly cost for branches over plan limit</p>
              </div>
              <div className="space-y-2">
                <Label>Price per Terminal</Label>
                <Input defaultValue="15" type="number" />
                <p className="text-xs text-muted-foreground">Monthly cost per terminal</p>
              </div>
              <div className="space-y-2">
                <Label>Transaction Fee</Label>
                <Input defaultValue="0.02" type="number" step="0.01" />
                <p className="text-xs text-muted-foreground">Fee per transaction (optional)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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