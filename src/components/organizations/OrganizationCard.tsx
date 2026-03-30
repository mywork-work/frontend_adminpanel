import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  MapPin, 
  Calendar,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Settings,
  Loader2
} from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { Organization } from '@/types/organization';

interface OrganizationCardProps {
  org: Organization;
  availablePlans: Array<{ id: string; name: string; price: number }>;
  onStatusChange: (orgId: number, newStatus: string, actionName: string) => void;
  onPlanChange: (orgId: number, newPlan: string) => void;
  onViewDetails: (orgId: number) => void;
  isUpdatingPlan?: boolean;
}

export const OrganizationCard = ({ 
  org, 
  availablePlans, 
  onStatusChange, 
  onPlanChange, 
  onViewDetails,
  isUpdatingPlan = false
}: OrganizationCardProps) => {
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

  const handleActivate = () => onStatusChange(org.id, 'active', 'Activated');
  const handleDeactivate = () => onStatusChange(org.id, 'expired', 'Deactivated');
  const handleBlock = () => onStatusChange(org.id, 'blocked', 'Blocked');
  const handleUnblock = () => onStatusChange(org.id, 'active', 'Unblocked');

  return (
    <tr key={org.id}>
      <td className="p-4 align-middle">
        <div>
          <div className="font-medium text-slate-900">{org.name}</div>
          <div className="text-sm text-slate-500">{org.email}</div>
          <div className="text-xs text-slate-400 flex items-center mt-1">
            <MapPin className="h-3 w-3 mr-1" />
            {org.location}
          </div>
        </div>
      </td>
      <td className="p-4 align-middle">
        <div className="flex items-center gap-2">
          {getPlanBadge(org.plan)}
          {isUpdatingPlan && (
            <Loader2 className="h-3 w-3 animate-spin text-amber-600" />
          )}
        </div>
      </td>
      <td className="p-4 align-middle">
        <div className="flex items-center">
          <Building2 className="h-4 w-4 mr-1 text-slate-400" />
          {org.branches}
        </div>
      </td>
      <td className="p-4 align-middle">
        <div className="flex items-center">
          <Users className="h-4 w-4 mr-1 text-slate-400" />
          {org.activeTerminals}
        </div>
      </td>
      <td className="p-4 align-middle">
        <span className="font-medium">${org.revenue}</span>
        <span className="text-sm text-slate-500">/mo</span>
      </td>
      <td className="p-4 align-middle">{getStatusBadge(org.status)}</td>
      <td className="p-4 align-middle">
        <div className="flex items-center text-sm text-slate-500">
          <Calendar className="h-3 w-3 mr-1" />
          {org.lastLogin}
        </div>
      </td>
      <td className="p-4 align-middle w-12">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" disabled={isUpdatingPlan}>
              {isUpdatingPlan ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MoreHorizontal className="h-4 w-4" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white">
            <DropdownMenuItem onClick={() => onViewDetails(org.id)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            <DropdownMenuSub>
              <DropdownMenuSubTrigger disabled={isUpdatingPlan}>
                <Settings className="mr-2 h-4 w-4" />
                Change Plan
                {isUpdatingPlan && (
                  <Loader2 className="ml-2 h-3 w-3 animate-spin" />
                )}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="bg-white">
                {availablePlans.map((plan) => (
                  <DropdownMenuItem
                    key={plan.id}
                    onClick={() => onPlanChange(org.id, plan.id)}
                    disabled={plan.name === org.plan || isUpdatingPlan}
                  >
                    <div className="flex flex-col">
                      <span className={plan.name === org.plan ? 'font-medium' : ''}>
                        {plan.name}
                        {plan.name === org.plan && ' (Current)'}
                      </span>
                      <span className="text-xs text-slate-500">
                        {plan.price}/month
                      </span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSeparator />

            {org.status === 'active' && (
              <DropdownMenuItem onClick={handleDeactivate} disabled={isUpdatingPlan}>
                <Ban className="mr-2 h-4 w-4" />
                Deactivate
              </DropdownMenuItem>
            )}
            {(org.status === 'expired' || org.status === 'expiring') && (
              <DropdownMenuItem onClick={handleActivate} disabled={isUpdatingPlan}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Activate
              </DropdownMenuItem>
            )}
            {org.status !== 'blocked' && (
              <DropdownMenuItem 
                onClick={handleBlock}
                className="text-red-600"
                disabled={isUpdatingPlan}
              >
                <XCircle className="mr-2 h-4 w-4" />
                Block Access
              </DropdownMenuItem>
            )}
            {org.status === 'blocked' && (
              <DropdownMenuItem onClick={handleUnblock} disabled={isUpdatingPlan}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Unblock Access
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
};