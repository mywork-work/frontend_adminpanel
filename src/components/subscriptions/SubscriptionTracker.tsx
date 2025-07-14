
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, Send, Pause, Play, AlertTriangle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const SubscriptionTracker = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock subscription data
  const subscriptions = [
    {
      id: 1,
      organization: 'TechCorp Solutions',
      plan: 'Enterprise',
      startDate: '2023-06-15',
      endDate: '2024-06-15',
      status: 'active',
      daysUntilExpiry: 156,
      autoRenew: true,
      amount: 2999,
      branches: 12,
      lastPayment: '2024-01-15'
    },
    {
      id: 2,
      organization: 'RestaurantChain Inc',
      plan: 'Professional',
      startDate: '2023-08-01',
      endDate: '2024-08-01',
      status: 'active',
      daysUntilExpiry: 202,
      autoRenew: true,
      amount: 1599,
      branches: 8,
      lastPayment: '2024-01-14'
    },
    {
      id: 3,
      organization: 'RetailStore Group',
      plan: 'Basic',
      startDate: '2023-09-10',
      endDate: '2024-01-10',
      status: 'expired',
      daysUntilExpiry: -5,
      autoRenew: false,
      amount: 299,
      branches: 3,
      lastPayment: '2023-12-10'
    },
    {
      id: 4,
      organization: 'CoffeeShop Network',
      plan: 'Professional',
      startDate: '2023-10-20',
      endDate: '2024-01-20',
      status: 'expiring',
      daysUntilExpiry: 3,
      autoRenew: true,
      amount: 799,
      branches: 5,
      lastPayment: '2023-12-20'
    },
    {
      id: 5,
      organization: 'BookStore Chain',
      plan: 'Professional',
      startDate: '2023-05-15',
      endDate: '2024-01-25',
      status: 'expiring',
      daysUntilExpiry: 8,
      autoRenew: false,
      amount: 1299,
      branches: 7,
      lastPayment: '2023-12-15'
    },
  ];

  const getStatusBadge = (status: string, daysUntilExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-800">Expired</Badge>;
    }
    if (status === 'expiring' || daysUntilExpiry <= 30) {
      return <Badge className="bg-amber-100 text-amber-800">Expiring Soon</Badge>;
    }
    return <Badge className="bg-green-100 text-green-800">Active</Badge>;
  };

  const getExpiryText = (daysUntilExpiry: number) => {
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

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = sub.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'expiring' && (sub.status === 'expiring' || sub.daysUntilExpiry <= 30)) ||
                         sub.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: subscriptions.length,
    active: subscriptions.filter(sub => sub.status === 'active' && sub.daysUntilExpiry > 30).length,
    expiring: subscriptions.filter(sub => sub.daysUntilExpiry <= 30 && sub.daysUntilExpiry >= 0).length,
    expired: subscriptions.filter(sub => sub.status === 'expired' || sub.daysUntilExpiry < 0).length,
  };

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
              <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Active</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Expiring Soon</p>
              <p className="text-2xl font-bold text-amber-600">{stats.expiring}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Expired</p>
              <p className="text-2xl font-bold text-red-600">{stats.expired}</p>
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
                <TableHead>Auto Renew</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{subscription.organization}</div>
                      <div className="text-sm text-slate-500">{subscription.branches} branches</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{subscription.plan}</Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(subscription.status, subscription.daysUntilExpiry)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-slate-400" />
                      {subscription.endDate}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={
                      subscription.daysUntilExpiry < 0 ? 'text-red-600 font-medium' :
                      subscription.daysUntilExpiry <= 7 ? 'text-amber-600 font-medium' :
                      subscription.daysUntilExpiry <= 30 ? 'text-amber-500' :
                      'text-slate-600'
                    }>
                      {getExpiryText(subscription.daysUntilExpiry)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {subscription.autoRenew ? (
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      ) : (
                        <Badge className="bg-slate-100 text-slate-800">Disabled</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">${subscription.amount}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      {subscription.daysUntilExpiry <= 7 && subscription.daysUntilExpiry >= 0 && (
                        <Button variant="ghost" size="sm">
                          <Send className="h-4 w-4" />
                        </Button>
                      )}
                      {subscription.status === 'expired' && (
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                      {subscription.status === 'active' && (
                        <Button variant="ghost" size="sm">
                          <Pause className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alerts */}
      {stats.expiring > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <div>
                <h3 className="font-medium text-amber-800">Subscriptions Expiring Soon</h3>
                <p className="text-sm text-amber-700">
                  {stats.expiring} subscriptions will expire within the next 30 days. Consider sending renewal reminders.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {stats.expired > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <h3 className="font-medium text-red-800">Expired Subscriptions</h3>
                <p className="text-sm text-red-700">
                  {stats.expired} organizations have expired subscriptions and may have suspended access.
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
