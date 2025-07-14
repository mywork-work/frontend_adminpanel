
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Download, Send, Eye, MoreHorizontal, RefreshCw } from 'lucide-react';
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
} from '@/components/ui/dropdown-menu';

const InvoiceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock invoice data
  const invoices = [
    {
      id: 'INV-2024-001',
      organization: 'TechCorp Solutions',
      amount: 2999,
      status: 'paid',
      issueDate: '2024-01-15',
      dueDate: '2024-02-15',
      paidDate: '2024-01-16',
      plan: 'Enterprise',
      branches: 12,
      terminals: 45,
    },
    {
      id: 'INV-2024-002',
      organization: 'RestaurantChain Inc',
      amount: 1599,
      status: 'paid',
      issueDate: '2024-01-14',
      dueDate: '2024-02-14',
      paidDate: '2024-01-14',
      plan: 'Professional',
      branches: 8,
      terminals: 32,
    },
    {
      id: 'INV-2024-003',
      organization: 'RetailStore Group',
      amount: 299,
      status: 'overdue',
      issueDate: '2023-12-10',
      dueDate: '2024-01-10',
      paidDate: null,
      plan: 'Basic',
      branches: 3,
      terminals: 12,
    },
    {
      id: 'INV-2024-004',
      organization: 'CoffeeShop Network',
      amount: 799,
      status: 'pending',
      issueDate: '2024-01-20',
      dueDate: '2024-02-20',
      paidDate: null,
      plan: 'Professional',
      branches: 5,
      terminals: 18,
    },
    {
      id: 'INV-2024-005',
      organization: 'BookStore Chain',
      amount: 1299,
      status: 'failed',
      issueDate: '2024-01-18',
      dueDate: '2024-02-18',
      paidDate: null,
      plan: 'Professional',
      branches: 7,
      terminals: 25,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-blue-100 text-blue-800">Pending</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800">Overdue</Badge>;
      case 'failed':
        return <Badge className="bg-orange-100 text-orange-800">Failed</Badge>;
      default:
        return <Badge className="bg-slate-100 text-slate-800">{status}</Badge>;
    }
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || invoice.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: invoices.reduce((sum, inv) => sum + inv.amount, 0),
    paid: invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0),
    pending: invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0),
    overdue: invoices.filter(inv => inv.status === 'overdue').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Invoice Management</h1>
        <p className="text-slate-600">Manage invoices and payment tracking</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900">${stats.total.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Paid</p>
              <p className="text-2xl font-bold text-green-600">${stats.paid.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Pending</p>
              <p className="text-2xl font-bold text-blue-600">${stats.pending.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Overdue</p>
              <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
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
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {['all', 'paid', 'pending', 'overdue', 'failed'].map((status) => (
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

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices ({filteredInvoices.length})</CardTitle>
          <CardDescription>Manage all invoice records and payments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Plan Details</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <span className="font-mono text-sm">{invoice.id}</span>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{invoice.organization}</div>
                      <div className="text-sm text-slate-500">{invoice.plan} Plan</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">${invoice.amount.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(invoice.status)}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{invoice.issueDate}</span>
                  </TableCell>
                  <TableCell>
                    <span className={`text-sm ${
                      invoice.status === 'overdue' ? 'text-red-600 font-medium' : ''
                    }`}>
                      {invoice.dueDate}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-slate-600">
                      <div>{invoice.branches} branches</div>
                      <div>{invoice.terminals} terminals</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </DropdownMenuItem>
                        {invoice.status === 'pending' && (
                          <DropdownMenuItem>
                            <Send className="mr-2 h-4 w-4" />
                            Send Reminder
                          </DropdownMenuItem>
                        )}
                        {(invoice.status === 'failed' || invoice.status === 'overdue') && (
                          <DropdownMenuItem>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Retry Payment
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

export default InvoiceManagement;
