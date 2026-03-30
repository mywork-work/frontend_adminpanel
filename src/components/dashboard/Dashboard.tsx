import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, DollarSign, Activity, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useQuery } from '@tanstack/react-query';

const fetchDashboardData = async () => {
  const response = await fetch('http://72.60.28.176:8081/api/auth/deshbord');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const Dashboard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardData
  });

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">Error: {error.message}</div>;
  }

  // Stats data from API
  const stats = [
    {
      title: 'Total Organizations',
      value: data?.totals?.totalOrganizations || 0,
      change: '+0%', // You might want to calculate this from previous data
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Paid Invoices',
      value: data?.totals?.totalPaidInvoices || 0,
      change: '+0%',
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Monthly Revenue',
      value: `PKR${data?.totals?.totalRevenue?.toFixed(2) || '0.00'}`,
      change: '+0%',
      icon: DollarSign,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      title: 'Overdue Invoices',
      value: data?.totals?.totalOverdueInvoices || 0,
      change: '+0%',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  // Format monthly revenue data for chart
  const monthlyData = data?.monthlyRevenue?.map(item => ({
    month: item.month.split('-')[1], // Just show the month part (e.g., "07")
    revenue: parseFloat(item.totalRevenue),
    orgs: 0 // This data isn't in the API response, you might need to add it
  })) || [];

  // Subscription data from API
  const subscriptionData = [
    { name: 'Active', value: data?.subscriptionStatus?.totalActive || 0, color: '#10b981' },
    { name: 'Expiring Soon', value: data?.subscriptionStatus?.totalExpiringSoon || 0, color: '#f59e0b' },
    { name: 'Expired', value: data?.subscriptionStatus?.totalExpired || 0, color: '#ef4444' },
  ];

  // Format recent activity data
  const recentActivities = [
    ...(data?.recentActivity?.recentPaidInvoices?.map(invoice => ({
      type: 'Payment Received',
      message: `Invoice #${invoice.invoiceNumber} paid $${invoice.amount}`,
      time: 'Recently', // You might want to format the actual date
      color: 'bg-blue-100 text-blue-800'
    })) || []),
    ...(data?.recentActivity?.recentOverdueInvoices?.map(invoice => ({
      type: 'Invoice Failed',
      message: `Invoice #${invoice.invoiceNumber} overdue - $${invoice.amount}`,
      time: 'Recently',
      color: 'bg-red-100 text-red-800'
    })) || []),
    ...(data?.recentActivity?.recentExpiringUsers?.map(user => ({
      type: 'Subscription Expiring',
      message: `${user.businessName}'s subscription expires soon`,
      time: 'Recently',
      color: 'bg-amber-100 text-amber-800'
    })) || [])
  ];

  // If no recent activities, show a default message
  if (recentActivities.length === 0) {
    recentActivities.push({
      type: 'No Recent Activity',
      message: 'There has been no recent activity to display',
      time: '',
      color: 'bg-slate-100 text-slate-800'
    });
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subscription Status */}
        <Card>
          <CardHeader>
            <CardTitle>Subscription Status</CardTitle>
            <CardDescription>Current subscription distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={subscriptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subscriptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {subscriptionData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest system events and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${activity.color}`}>
                  {activity.type}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900">{activity.message}</p>
                  {activity.time && <p className="text-xs text-slate-500">{activity.time}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;