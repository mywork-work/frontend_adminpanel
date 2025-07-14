
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search, Edit, Trash2, Shield, Eye, EyeOff } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const { toast } = useToast();

  // Mock admin users data
  const [adminUsers, setAdminUsers] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john@epos.com',
      role: 'super_admin',
      permissions: ['full_access'],
      status: 'active',
      lastLogin: '2024-01-15 14:30',
      createdAt: '2023-06-15'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@epos.com',
      role: 'billing_admin',
      permissions: ['view_invoices', 'manage_billing', 'view_organizations'],
      status: 'active',
      lastLogin: '2024-01-14 09:15',
      createdAt: '2023-08-20'
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike@epos.com',
      role: 'support_admin',
      permissions: ['view_organizations', 'view_usage', 'manage_subscriptions'],
      status: 'active',
      lastLogin: '2024-01-13 16:45',
      createdAt: '2023-09-10'
    },
    {
      id: 4,
      name: 'Lisa Wang',
      email: 'lisa@epos.com',
      role: 'view_only',
      permissions: ['view_dashboard', 'view_organizations', 'view_usage'],
      status: 'inactive',
      lastLogin: '2024-01-05 11:20',
      createdAt: '2023-11-15'
    },
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    permissions: []
  });

  const roles = [
    { 
      value: 'super_admin', 
      label: 'Super Admin', 
      permissions: ['full_access'],
      description: 'Complete system access'
    },
    { 
      value: 'billing_admin', 
      label: 'Billing Admin', 
      permissions: ['view_invoices', 'manage_billing', 'view_organizations', 'manage_payment_plans'],
      description: 'Billing and payment management'
    },
    { 
      value: 'support_admin', 
      label: 'Support Admin', 
      permissions: ['view_organizations', 'view_usage', 'manage_subscriptions', 'view_invoices'],
      description: 'Customer support functions'
    },
    { 
      value: 'view_only', 
      label: 'View Only', 
      permissions: ['view_dashboard', 'view_organizations', 'view_usage'],
      description: 'Read-only access'
    }
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'super_admin':
        return <Badge className="bg-red-100 text-red-800">Super Admin</Badge>;
      case 'billing_admin':
        return <Badge className="bg-blue-100 text-blue-800">Billing Admin</Badge>;
      case 'support_admin':
        return <Badge className="bg-green-100 text-green-800">Support Admin</Badge>;
      case 'view_only':
        return <Badge className="bg-slate-100 text-slate-800">View Only</Badge>;
      default:
        return <Badge className="bg-slate-100 text-slate-800">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' ? 
      <Badge className="bg-green-100 text-green-800">Active</Badge> :
      <Badge className="bg-slate-100 text-slate-800">Inactive</Badge>;
  };

  const handleCreateUser = () => {
    const selectedRole = roles.find(r => r.value === newUser.role);
    if (!selectedRole) return;

    const user = {
      id: Date.now(),
      ...newUser,
      permissions: selectedRole.permissions,
      status: 'active',
      lastLogin: 'Never',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAdminUsers([...adminUsers, user]);
    setNewUser({ name: '', email: '', role: '', permissions: [] });
    setIsDialogOpen(false);
    
    toast({
      title: "Admin User Created",
      description: `${user.name} has been added as ${selectedRole.label}`,
    });
  };

  const handleToggleStatus = (userId: number) => {
    setAdminUsers(users => 
      users.map(user => 
        user.id === userId 
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user
      )
    );
    
    toast({
      title: "User Status Updated",
      description: "Admin user status has been changed",
    });
  };

  const filteredUsers = adminUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Super Admin User Management</h1>
          <p className="text-slate-600">Manage admin users and their permissions</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Admin User
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Admin User</DialogTitle>
              <DialogDescription>Add a new administrator with specific permissions</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  placeholder="admin@epos.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        <div>
                          <div className="font-medium">{role.label}</div>
                          <div className="text-sm text-slate-500">{role.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {newUser.role && (
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm font-medium text-slate-700 mb-2">Permissions:</p>
                  <div className="space-y-1">
                    {roles.find(r => r.value === newUser.role)?.permissions.map((permission, index) => (
                      <div key={index} className="flex items-center text-sm text-slate-600">
                        <Shield className="h-3 w-3 mr-2 text-green-600" />
                        {permission.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateUser}
                  className="bg-amber-600 hover:bg-amber-700"
                  disabled={!newUser.name || !newUser.email || !newUser.role}
                >
                  Create User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Search admin users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Admin Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Admin Users ({filteredUsers.length})</CardTitle>
          <CardDescription>Manage super admin accounts and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{user.name}</div>
                      <div className="text-sm text-slate-500">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>
                    <div className="max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {user.permissions.slice(0, 2).map((permission, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {permission.replace(/_/g, ' ')}
                          </Badge>
                        ))}
                        {user.permissions.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{user.permissions.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-500">{user.lastLogin}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-500">{user.createdAt}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleToggleStatus(user.id)}
                      >
                        {user.status === 'active' ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      {user.role !== 'super_admin' && (
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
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

      {/* Role Permissions Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions Reference</CardTitle>
          <CardDescription>Overview of permissions for each admin role</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role) => (
              <div key={role.value} className="p-4 border rounded-lg">
                <div className="mb-2">{getRoleBadge(role.value)}</div>
                <p className="text-sm text-slate-600 mb-3">{role.description}</p>
                <div className="space-y-1">
                  {role.permissions.map((permission, index) => (
                    <div key={index} className="flex items-center text-xs text-slate-500">
                      <Shield className="h-3 w-3 mr-1 text-green-600" />
                      {permission.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserManagement;
