
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Search, Edit, Trash2, Shield, UserCheck, UserX } from 'lucide-react';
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
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { toast } = useToast();

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    permissions: {
      viewOnly: false,
      billingAccess: false,
      organizationManagement: false,
      userManagement: false,
      systemSettings: false,
    },
    active: true,
  });

  // Mock admin users data
  const [adminUsers] = useState([
    {
      id: 1,
      name: 'Super Admin',
      email: 'admin@epos.com',
      role: 'super_admin',
      status: 'active',
      lastLogin: '2024-01-15 10:30 AM',
      permissions: ['All Access'],
      createdAt: '2023-06-01',
    },
    {
      id: 2,
      name: 'John Smith',
      email: 'john@epos.com',
      role: 'billing_admin',
      status: 'active',
      lastLogin: '2024-01-14 03:45 PM',
      permissions: ['Billing', 'Invoices', 'Payment Plans'],
      createdAt: '2023-08-15',
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      email: 'sarah@epos.com',
      role: 'support_admin',
      status: 'active',
      lastLogin: '2024-01-15 09:15 AM',
      permissions: ['Organizations', 'View Only'],
      createdAt: '2023-09-20',
    },
    {
      id: 4,
      name: 'Mike Wilson',
      email: 'mike@epos.com',
      role: 'analyst',
      status: 'inactive',
      lastLogin: '2024-01-10 02:20 PM',
      permissions: ['Usage Analytics', 'Reports'],
      createdAt: '2023-11-05',
    },
  ]);

  const roles = [
    { id: 'super_admin', name: 'Super Admin', description: 'Full system access' },
    { id: 'billing_admin', name: 'Billing Admin', description: 'Billing and payment management' },
    { id: 'support_admin', name: 'Support Admin', description: 'Organization support and management' },
    { id: 'analyst', name: 'Analyst', description: 'Analytics and reporting access' },
    { id: 'viewer', name: 'Viewer', description: 'Read-only access' },
  ];

  const getStatusBadge = (status: string) => {
    return status === 'active' ? (
      <Badge className="bg-green-100 text-green-800">Active</Badge>
    ) : (
      <Badge className="bg-slate-100 text-slate-800">Inactive</Badge>
    );
  };

  const getRoleBadge = (role: string) => {
    const colors = {
      super_admin: 'bg-purple-100 text-purple-800',
      billing_admin: 'bg-blue-100 text-blue-800',
      support_admin: 'bg-green-100 text-green-800',
      analyst: 'bg-amber-100 text-amber-800',
      viewer: 'bg-slate-100 text-slate-800',
    };
    
    const roleObj = roles.find(r => r.id === role);
    return (
      <Badge className={colors[role as keyof typeof colors] || 'bg-slate-100 text-slate-800'}>
        {roleObj?.name || role}
      </Badge>
    );
  };

  const handleCreateUser = () => {
    // Mock API call
    toast({
      title: "User Created",
      description: `${newUser.name} has been successfully created with ${roles.find(r => r.id === newUser.role)?.name} role.`,
    });
    
    // Reset form
    setNewUser({
      name: '',
      email: '',
      role: '',
      permissions: {
        viewOnly: false,
        billingAccess: false,
        organizationManagement: false,
        userManagement: false,
        systemSettings: false,
      },
      active: true,
    });
    setIsCreateDialogOpen(false);
  };

  const filteredUsers = adminUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin User Management</h1>
          <p className="text-slate-600">Manage super admin users and their permissions</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Admin User
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Admin User</DialogTitle>
              <DialogDescription>
                Add a new administrator with specific role and permissions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        <div>
                          <div className="font-medium">{role.name}</div>
                          <div className="text-sm text-slate-500">{role.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Permissions</Label>
                <div className="space-y-2">
                  {Object.entries({
                    viewOnly: 'View Only Access',
                    billingAccess: 'Billing Management',
                    organizationManagement: 'Organization Management',
                    userManagement: 'User Management',
                    systemSettings: 'System Settings',
                  }).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-2">
                      <Switch
                        id={key}
                        checked={newUser.permissions[key as keyof typeof newUser.permissions]}
                        onCheckedChange={(checked) => 
                          setNewUser({
                            ...newUser, 
                            permissions: {...newUser.permissions, [key]: checked}
                          })
                        }
                      />
                      <Label htmlFor={key}>{label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="active"
                  checked={newUser.active}
                  onCheckedChange={(checked) => setNewUser({...newUser, active: checked})}
                />
                <Label htmlFor="active">Active User</Label>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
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

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            Admin Users ({filteredUsers.length})
          </CardTitle>
          <CardDescription>Manage administrator accounts and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Permissions</TableHead>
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
                  <TableCell>
                    {getRoleBadge(user.role)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(user.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {user.permissions.slice(0, 2).map((permission, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                      {user.permissions.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{user.permissions.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-600">{user.lastLogin}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-600">{user.createdAt}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {user.status === 'active' ? (
                        <Button variant="ghost" size="sm">
                          <UserX className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm">
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      )}
                      {user.role !== 'super_admin' && (
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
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
    </div>
  );
};

export default UserManagement;
