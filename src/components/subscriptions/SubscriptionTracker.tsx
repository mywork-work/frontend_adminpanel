import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, Send, Pause, Play, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { authAPI } from '@/services/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface SubscriptionData {
  organization: string;
  organizationId: number;
  email: string;
  address: string;
  plan: string;
  branches: number;
  revenue: string;
  planStatus: string;
  expireDate: string;
  status: string;
}

interface SubscriptionResponse {
  summary: {
    totalUsers: number;
    usersWithPlan: number;
    activePlans: number;
    expiredPlans: number;
    expiringPlans: number;
  };
  subscriptions: SubscriptionData[];
}

const SubscriptionTracker = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateStatusMutation = useMutation({
    mutationFn: ({ email, planStatus }: { email: string; planStatus: string }) =>
      authAPI.updatePlanStatus(email, planStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
      toast({
        title: "Success",
        description: "Plan status updated successfully",
      });
    },
    onError: (error) => {
      console.error('Update status error:', error);
      toast({
        title: "Error",
        description: "Failed to update plan status",
        variant: "destructive",
      });
    },
  });

  const handleStatusUpdate = (email: string, newStatus: string) => {
    updateStatusMutation.mutate({ email, planStatus: newStatus });
  };

  const { data: subscriptionData, isLoading, error, refetch } = useQuery({
    queryKey: ['subscriptions'],
    queryFn: authAPI.getSubscriptions,
  });

  console.log('Subscription data:', subscriptionData);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Failed to load subscriptions</h3>
          <p className="text-slate-600 mb-4">There was an error loading the subscription data.</p>
          <Button onClick={() => refetch()}>Try Again</Button>
        </div>
      </div>
    );
  }

  const subscriptions = subscriptionData?.subscriptions || [];
  const summary = subscriptionData?.summary || {
    totalUsers: 0,
    usersWithPlan: 0,
    activePlans: 0,
    expiredPlans: 0,
    expiringPlans: 0
  };

  const getDaysUntilExpiry = (expireDate: string) => {
    if (expireDate === 'N/A' || !expireDate) return null;
    
    const today = new Date();
    const expiry = new Date(expireDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  const getStatusBadge = (planStatus: string, daysUntilExpiry: number | null) => {
    if (planStatus === 'expired' || (daysUntilExpiry !== null && daysUntilExpiry < 0)) {
      return <Badge className="bg-red-100 text-red-800">Expired</Badge>;
    }
    if (planStatus === 'expiring' || (daysUntilExpiry !== null && daysUntilExpiry <= 30)) {
      return <Badge className="bg-amber-100 text-amber-800">Expiring Soon</Badge>;
    }
    return <Badge className="bg-green-100 text-green-800">Active</Badge>;
  };

  const getExpiryText = (expireDate: string) => {
    if (expireDate === 'N/A' || !expireDate) {
      return 'No expiry date';
    }
    
    const daysUntilExpiry = getDaysUntilExpiry(expireDate);
    if (daysUntilExpiry === null) return 'No expiry date';
    
    if (daysUntilExpiry < 0) {
      return `Expired ${Math.abs(daysUntilExpiry)} days ago`;
    }
    if (daysUntilExpiry === 0) {
      return 'Expires today';
    }
    if (daysUntilExpiry === 1) {
      return 'Expires tomorrow';
    }
    return `${daysUntilExpiry} days remaining`;
  };

  const formatCurrency = (amount: string) => {
    const numAmount = parseFloat(amount);
    return `PKR ${numAmount.toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = sub.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const daysUntilExpiry = getDaysUntilExpiry(sub.expireDate);
    
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'expiring' && (sub.planStatus === 'expiring' || (daysUntilExpiry !== null && daysUntilExpiry <= 30))) ||
                         (filterStatus === 'expired' && (sub.planStatus === 'expired' || (daysUntilExpiry !== null && daysUntilExpiry < 0))) ||
                         (filterStatus === 'active' && sub.planStatus === 'active' && (daysUntilExpiry === null || daysUntilExpiry > 30));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Subscription Tracker</h1>
        <p className="text-slate-600">Monitor subscription status and manage renewals</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Total Subscriptions</p>
              <p className="text-2xl font-bold text-slate-900">{summary.totalUsers}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Active</p>
              <p className="text-2xl font-bold text-green-600">{summary.activePlans}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Expiring Soon</p>
              <p className="text-2xl font-bold text-amber-600">{summary.expiringPlans}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Expired</p>
              <p className="text-2xl font-bold text-red-600">{summary.expiredPlans}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search subscriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'expiring', 'expired'].map((status) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                  className={filterStatus === status ? 'bg-amber-600 hover:bg-amber-700' : ''}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Send className="mr-2 h-4 w-4" />
              Send Reminders
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subscriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Subscriptions ({filteredSubscriptions.length})</CardTitle>
          <CardDescription>Monitor all subscription status and expiry dates</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Days Remaining</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscriptions.map((subscription) => {
                const daysUntilExpiry = getDaysUntilExpiry(subscription.expireDate);
                
                return (
                  <TableRow key={subscription.organizationId}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{subscription.organization}</div>
                        <div className="text-sm text-slate-500">{subscription.branches} branches</div>
                        <div className="text-xs text-slate-400">{subscription.address}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{subscription.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(subscription.planStatus, daysUntilExpiry)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-slate-400" />
                        {subscription.expireDate === 'N/A' ? 'No expiry' : subscription.expireDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={
                        daysUntilExpiry !== null && daysUntilExpiry < 0 ? 'text-red-600 font-medium' :
                        daysUntilExpiry !== null && daysUntilExpiry <= 7 ? 'text-amber-600 font-medium' :
                        daysUntilExpiry !== null && daysUntilExpiry <= 30 ? 'text-amber-500' :
                        'text-slate-600'
                      }>
                        {getExpiryText(subscription.expireDate)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{formatCurrency(subscription.revenue)}</span>
                      <span className="text-sm text-slate-500">/mo</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600">{subscription.email}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        {subscription.planStatus === 'active' && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleStatusUpdate(subscription.email, 'suspended')}
                            disabled={updateStatusMutation.isPending}
                          >
                            <Pause className="h-4 w-4" />
                          </Button>
                        )}
                        {subscription.planStatus === 'suspended' && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleStatusUpdate(subscription.email, 'active')}
                            disabled={updateStatusMutation.isPending}
                          >
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        {daysUntilExpiry !== null && daysUntilExpiry <= 7 && daysUntilExpiry >= 0 && (
                          <Button variant="ghost" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alerts */}
      {summary.expiringPlans > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <div>
                <h3 className="font-medium text-amber-800">Subscriptions Expiring Soon</h3>
                <p className="text-sm text-amber-700">
                  {summary.expiringPlans} subscriptions will expire within the next 30 days. Consider sending renewal reminders.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {summary.expiredPlans > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <h3 className="font-medium text-red-800">Expired Subscriptions</h3>
                <p className="text-sm text-red-700">
                  {summary.expiredPlans} organizations have expired subscriptions and may have suspended access.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SubscriptionTracker;
