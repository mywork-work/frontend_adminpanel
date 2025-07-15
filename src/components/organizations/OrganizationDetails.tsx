
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Building2, 
  Users, 
  MapPin, 
  Calendar,
  Phone,
  Globe,
  User,
  FileText,
  Settings,
  Activity
} from 'lucide-react';
import { Organization } from '@/types/organization';
import { useToast } from '@/hooks/use-toast';

const OrganizationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data - in real app this would come from API
  const mockOrganizations: Organization[] = [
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
      location: 'New York, NY',
      phone: '+1 (555) 123-4567',
      website: 'https://techcorp.com',
      industry: 'Technology',
      establishedDate: '2015-03-15',
      contactPerson: 'John Smith',
      description: 'Leading technology solutions provider with focus on enterprise software and digital transformation.'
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
      location: 'Los Angeles, CA',
      phone: '+1 (555) 987-6543',
      website: 'https://restaurantchain.com',
      industry: 'Food & Beverage',
      establishedDate: '2018-07-22',
      contactPerson: 'Sarah Johnson',
      description: 'Fast-casual restaurant chain specializing in healthy, fresh meals with multiple locations across California.'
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
      location: 'Chicago, IL',
      phone: '+1 (555) 456-7890',
      website: 'https://retailstore.com',
      industry: 'Retail',
      establishedDate: '2020-11-08',
      contactPerson: 'Mike Davis',
      description: 'Regional retail chain offering clothing, accessories, and lifestyle products.'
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
      location: 'Seattle, WA',
      phone: '+1 (555) 321-0987',
      website: 'https://coffeeshop.com',
      industry: 'Food & Beverage',
      establishedDate: '2019-05-12',
      contactPerson: 'Emily Wilson',
      description: 'Artisanal coffee shop network known for premium coffee and cozy atmosphere.'
    },
  ];

  useEffect(() => {
    // Simulate API call
    const fetchOrganization = async () => {
      setLoading(true);
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const orgId = parseInt(id || '0');
        const foundOrg = mockOrganizations.find(org => org.id === orgId);
        
        if (foundOrg) {
          setOrganization(foundOrg);
        } else {
          toast({
            title: "Organization not found",
            description: "The requested organization could not be found.",
            variant: "destructive",
          });
          navigate('/organizations');
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load organization details.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOrganization();
  }, [id, navigate, toast]);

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

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/organizations')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Organizations
          </Button>
        </div>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading organization details...</p>
        </div>
      </div>
    );
  }

  if (!organization) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/organizations')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Organizations
          </Button>
        </div>
        <div className="text-center py-12">
          <p className="text-slate-600">Organization not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/organizations')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Organizations
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{organization.name}</h1>
            <p className="text-slate-600">Organization Details</p>
          </div>
        </div>
        <div className="flex gap-2">
          {getStatusBadge(organization.status)}
          {getPlanBadge(organization.plan)}
        </div>
      </div>

      {/* Organization Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600">Email</label>
              <p className="text-slate-900">{organization.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Phone</label>
              <p className="text-slate-900">{organization.phone || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Website</label>
              <p className="text-slate-900">
                {organization.website ? (
                  <a href={organization.website} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
                    {organization.website}
                  </a>
                ) : 'Not provided'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Industry</label>
              <p className="text-slate-900">{organization.industry || 'Not specified'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Location & Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location & Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600">Location</label>
              <p className="text-slate-900">{organization.location}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Contact Person</label>
              <p className="text-slate-900">{organization.contactPerson || 'Not assigned'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Established Date</label>
              <p className="text-slate-900">{organization.establishedDate || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Last Login</label>
              <p className="text-slate-900 flex items-center">
                <Calendar className="h-4 w-4 mr-1 text-slate-400" />
                {organization.lastLogin}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Business Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Business Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600">Total Branches</label>
              <p className="text-slate-900 flex items-center">
                <Building2 className="h-4 w-4 mr-1 text-slate-400" />
                {organization.branches}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Active Terminals</label>
              <p className="text-slate-900 flex items-center">
                <Users className="h-4 w-4 mr-1 text-slate-400" />
                {organization.activeTerminals}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Monthly Revenue</label>
              <p className="text-slate-900 font-semibold text-lg">
                ${organization.revenue}/month
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Current Plan</label>
              <div className="mt-1">
                {getPlanBadge(organization.plan)}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Description */}
      {organization.description && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed">{organization.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Manage this organization's settings and status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              Edit Organization
            </Button>
            <Button variant="outline">
              Change Plan
            </Button>
            <Button variant="outline">
              View Usage
            </Button>
            <Button variant="outline">
              Generate Report
            </Button>
            {organization.status === 'active' ? (
              <Button variant="destructive">
                Deactivate Organization
              </Button>
            ) : (
              <Button className="bg-green-600 hover:bg-green-700">
                Activate Organization
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationDetails;
