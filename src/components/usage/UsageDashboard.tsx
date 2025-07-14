
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Activity, Clock, TrendingUp, MapPin } from 'lucide-react';

const UsageDashboard = () => {
  // Mock data
  const hourlyData = [
    { hour: '00:00', terminals: 120, transactions: 890 },
    { hour: '06:00', terminals: 450, transactions: 2100 },
    { hour: '12:00', terminals: 820, transactions: 4500 },
    { hour: '18:00', terminals: 650, transactions: 3200 },
    { hour: '23:00', terminals: 200, transactions: 1100 },
  ];

  const regionData = [
    { region: 'North America', organizations: 456, terminals: 2100, growth: 12.5 },
    { region: 'Europe', organizations: 234, terminals: 1200, growth: 8.3 },
    { region: 'Asia Pacific', organizations: 345, terminals: 1800, growth: 15.2 },
    { region: 'South America', organizations: 123, terminals: 600, growth: 6.7 },
    { region: 'Africa', organizations: 76, terminals: 300, growth: 18.9 },
  ];

  const weeklyTrendData = [
    { day: 'Mon', active: 4200, peak: 4800 },
    { day: 'Tue', active: 4500, peak: 5200 },
    { day: 'Wed', active: 4300, peak: 4900 },
    { day: 'Thu', active: 4700, peak: 5400 },
    { day: 'Fri', active: 5200, peak: 6100 },
    { day: 'Sat', active: 5800, peak: 6800 },
    { day: 'Sun', active: 4900, peak: 5600 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Usage Analytics</h1>
        <p className="text-slate-600">Monitor system usage and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Terminals</p>
                <p className="text-2xl font-bold text-slate-900">5,678</p>
                <p className="text-sm text-green-600">+8.2% from yesterday</p>
              </div>
              <Activity className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Peak Usage</p>
                <p className="text-2xl font-bold text-slate-900">6,845</p>
                <p className="text-sm text-slate-500">at 2:30 PM today</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Avg Session Time</p>
                <p className="text-2xl font-bold text-slate-900">8.4h</p>
                <p className="text-sm text-amber-600">+1.2h from avg</p>
              </div>
              <Clock className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Global Reach</p>
                <p className="text-2xl font-bold text-slate-900">67</p>
                <p className="text-sm text-purple-600">countries served</p>
              </div>
              <MapPin className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Usage Trends</CardTitle>
            <CardDescription>Active terminals and peak usage by day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="active" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="peak" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hourly Activity */}
        <Card>
          <CardHeader>
            <CardTitle>24-Hour Activity Pattern</CardTitle>
            <CardDescription>Terminal usage throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="terminals" stroke="#3b82f6" strokeWidth={3} />
                <Line type="monotone" dataKey="transactions" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Regional Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Usage by Region</CardTitle>
          <CardDescription>Terminal distribution and growth across different regions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regionData.map((region, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <div>
                    <p className="font-medium text-slate-900">{region.region}</p>
                    <p className="text-sm text-slate-500">{region.organizations} organizations</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{region.terminals.toLocaleString()}</p>
                  <p className="text-sm text-slate-500">terminals</p>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${region.growth > 10 ? 'text-green-600' : 'text-slate-600'}`}>
                    +{region.growth}%
                  </p>
                  <p className="text-sm text-slate-500">growth</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UsageDashboard;
