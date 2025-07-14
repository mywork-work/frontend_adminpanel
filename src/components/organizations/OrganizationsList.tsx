import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Building2, 
  Users, 
  MapPin, 
  Calendar, 
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Settings
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

const OrganizationsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const { toast } = useToast();

  const availablePlans = [
    { id: 'basic', name: 'Basic', price: 299 },
    { id: 'professional', name: 'Professional', price: 799 },
    { id: 'enterprise', name: 'Enterprise', price: 1999 }
  ];

  // Mock data with state management
  const [organizations, setOrganizations] = useState([
    {
      id: 1,
      name: 'TechCorp Solutions',
      email: 'admin@techcorp.com',
      branches: 12,
      activeTerminals: 45,
      plan: 'Enterprise',
      status: 'active',
      lastLogin: '2024-01-15',
      revenue: 2999,
      location: 'New York, NY'
    },
    {
      id: 2,
      name: 'RestaurantChain Inc',
      email: 'manager@restaurant.com',
      branches: 8,
      activeTerminals: 32,
      plan: 'Professional',
      status: 'active',
      lastLogin: '2024-01-14',
      revenue: 1599,
      location: 'Los Angeles, CA'
    },
    {
      id: 3,
      name: 'RetailStore Group',
      email: 'contact@retail.com',
      branches: 3,
      activeTerminals: 12,
      plan: 'Basic',
      status: 'expired',
      lastLogin: '2024-01-10',
      revenue: 299,
      location: 'Chicago, IL'
    },
    {
      id: 4,
      name: 'CoffeeShop Network',
      email: 'info@coffee.com',
      branches: 5,
      activeTerminals: 18,
      plan: 'Professional',
      status: 'blocked',
      lastLogin: '2024-01-15',
      revenue: 799,
      location: 'Seattle, WA'
    },
  ]);

  const handleStatusChange = (orgId: number, newStatus: string, actionName: string) => {
    setOrganizations(prev => 
      prev.map(org => 
        org.id === orgId ? { ...org, status: newStatus } : org
      )
    );

    const org = organizations.find(o => o.id === orgId);
    toast({
      title: `Organization ${actionName}`,
      description: `${org?.name} has been ${actionName.toLowerCase()} successfully.`,
    });
  };

  const handlePlanChange = (orgId: number, newPlan: string) => {
    const planDetails = availablePlans.find(p => p.id === newPlan);
    if (!planDetails) return;

    setOrganizations(prev => 
      prev.map(org => 
        org.id === orgId ? { 
          ...org, 
          plan: planDetails.name,
          revenue: planDetails.price
        } : org
      )
    );

    const org = organizations.find(o => o.id === orgId);
    toast({
      title: "Plan Updated",
      description: `${org?.name} has been upgraded to ${planDetails.name} plan ($${planDetails.price}/month).`,
    });
  };

  const handleActivate = (orgId: number) => {
    handleStatusChange(orgId, 'active', 'Activated');
  };

  const handleDeactivate = (orgId: number) => {
    handleStatusChange(orgId, 'expired', 'Deactivated');
  };

  const handleBlock = (orgId: number) => {
    handleStatusChange(orgId, 'blocked', 'Blocked');
  };

  const handleUnblock = (orgId: number) => {
    handleStatusChange(orgId, 'active', 'Unblocked');
  };

  const handleViewDetails = (orgId: number) => {
    const org = organizations.find(o => o.id === orgId);
    toast({
      title: "Organization Details",
      description: `Viewing details for ${org?.name}`,
    });
  };

  const filteredOrgs = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || org.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'expired':
        return <Badge className="bg-red-100 text-red-800">Expired</Badge>;
      case 'blocked':
        return <Badge className="bg-gray-100 text-gray-800">Blocked</Badge>;
      case 'expiring':
        return <Badge className="bg-amber-100 text-amber-800">Expiring Soon</Badge>;
      default:
        return <Badge className="bg-slate-100 text-slate-800">{status}</Badge>;
    }
  };

  const getPlanBadge = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'basic':
        return <Badge variant="outline" className="border-blue-200 text-blue-800">Basic</Badge>;
      case 'professional':
        return <Badge variant="outline" className="border-purple-200 text-purple-800">Professional</Badge>;
      case 'enterprise':
        return <Badge variant="outline" className="border-amber-200 text-amber-800">Enterprise</Badge>;
      default:
        return <Badge variant="outline">{plan}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Organizations</h1>
          <p className="text-slate-600">Manage all organizations using your ePOS system</p>
        </div>
        <Button className="bg-amber-600 hover:bg-amber-700">
          <Building2 className="mr-2 h-4 w-4" />
          Add Organization
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search organizations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'expired', 'blocked', 'expiring'].map((status) => (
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
          </div>
        </CardContent>
      </Card>

      {/* Organizations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Organizations ({filteredOrgs.length})</CardTitle>
          <CardDescription>Complete list of registered organizations</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Terminals</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrgs.map((org) => (
                <TableRow key={org.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{org.name}</div>
                      <div className="text-sm text-slate-500">{org.email}</div>
                      <div className="text-xs text-slate-400 flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {org.location}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getPlanBadge(org.plan)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Building2 className="h-4 w-4 mr-1 text-slate-400" />
                      {org.branches}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-slate-400" />
                      {org.activeTerminals}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">${org.revenue}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                  </TableCell>
                  <TableCell>{getStatusBadge(org.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm text-slate-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {org.lastLogin}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-white">
                        <DropdownMenuItem onClick={() => handleViewDetails(org.id)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        
                        <DropdownMenuSeparator />
                        
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <Settings className="mr-2 h-4 w-4" />
                            Change Plan
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent className="bg-white">
                            {availablePlans.map((plan) => (
                              <DropdownMenuItem
                                key={plan.id}
                                onClick={() => handlePlanChange(org.id, plan.id)}
                                disabled={plan.name === org.plan}
                              >
                                <div className="flex flex-col">
                                  <span className={plan.name === org.plan ? 'font-medium' : ''}>
                                    {plan.name}
                                  </span>
                                  <span className="text-xs text-slate-500">
                                    ${plan.price}/month
                                  </span>
                                </div>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>

                        <DropdownMenuSeparator />

                        {org.status === 'active' && (
                          <DropdownMenuItem onClick={() => handleDeactivate(org.id)}>
                            <Ban className="mr-2 h-4 w-4" />
                            Deactivate
                          </DropdownMenuItem>
                        )}
                        {(org.status === 'expired' || org.status === 'expiring') && (
                          <DropdownMenuItem onClick={() => handleActivate(org.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Activate
                          </DropdownMenuItem>
                        )}
                        {org.status !== 'blocked' && (
                          <DropdownMenuItem 
                            onClick={() => handleBlock(org.id)}
                            className="text-red-600"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Block Access
                          </DropdownMenuItem>
                        )}
                        {org.status === 'blocked' && (
                          <DropdownMenuItem onClick={() => handleUnblock(org.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Unblock Access
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationsList;
