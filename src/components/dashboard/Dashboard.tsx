
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, DollarSign, Activity, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  // Mock data
  const stats = [
    {
      title: 'Total Organizations',
      value: '1,234',
      change: '+12.5%',
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Terminals Today',
      value: '5,678',
      change: '+8.2%',
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Monthly Revenue',
      value: '$89,456',
      change: '+15.3%',
      icon: DollarSign,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      title: 'Failed Invoices',
      value: '23',
      change: '-5.4%',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 65000, orgs: 980 },
    { month: 'Feb', revenue: 72000, orgs: 1050 },
    { month: 'Mar', revenue: 78000, orgs: 1120 },
    { month: 'Apr', revenue: 83000, orgs: 1180 },
    { month: 'May', revenue: 89000, orgs: 1234 },
  ];

  const subscriptionData = [
    { name: 'Active', value: 1156, color: '#10b981' },
    { name: 'Expiring Soon', value: 45, color: '#f59e0b' },
    { name: 'Expired', value: 33, color: '#ef4444' },
  ];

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
            <CardTitle>Revenue & Growth Trend</CardTitle>
            <CardDescription>Monthly revenue and organization count</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value, name) => [
                  name === 'revenue' ? `$${value.toLocaleString()}` : value,
                  name === 'revenue' ? 'Revenue' : 'Organizations'
                ]} />
                <Bar dataKey="revenue" fill="#3b82f6" />
                <Bar dataKey="orgs" fill="#10b981" />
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
            {[
              { type: 'New Organization', message: 'TechCorp registered with 5 branches', time: '2 minutes ago', color: 'bg-green-100 text-green-800' },
              { type: 'Payment Received', message: 'RestaurantChain paid $1,299 for monthly subscription', time: '15 minutes ago', color: 'bg-blue-100 text-blue-800' },
              { type: 'Invoice Failed', message: 'RetailStore payment failed - card declined', time: '1 hour ago', color: 'bg-red-100 text-red-800' },
              { type: 'Subscription Expiring', message: 'CoffeeShop subscription expires in 3 days', time: '2 hours ago', color: 'bg-amber-100 text-amber-800' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${activity.color}`}>
                  {activity.type}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900">{activity.message}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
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
