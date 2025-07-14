
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Download, RefreshCw, Eye, Send, AlertCircle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const InvoiceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock invoice data
  const invoices = [
    {
      id: 'INV-2024-001',
      organization: 'TechCorp Solutions',
      amount: 2999.00,
      status: 'paid',
      dueDate: '2024-01-15',
      paidDate: '2024-01-10',
      branches: 12,
      terminals: 45,
      plan: 'Enterprise'
    },
    {
      id: 'INV-2024-002',
      organization: 'RestaurantChain Inc',
      amount: 1599.00,
      status: 'paid',
      dueDate: '2024-01-15',
      paidDate: '2024-01-12',
      branches: 8,
      terminals: 32,
      plan: 'Professional'
    },
    {
      id: 'INV-2024-003',
      organization: 'RetailStore Group',
      amount: 299.00,
      status: 'failed',
      dueDate: '2024-01-10',
      paidDate: null,
      branches: 3,
      terminals: 12,
      plan: 'Basic'
    },
    {
      id: 'INV-2024-004',
      organization: 'CoffeeShop Network',
      amount: 799.00,
      status: 'pending',
      dueDate: '2024-01-20',
      paidDate: null,
      branches: 5,
      terminals: 18,
      plan: 'Professional'
    },
    {
      id: 'INV-2024-005',
      organization: 'BookStore Chain',
      amount: 1299.00,
      status: 'overdue',
      dueDate: '2024-01-05',
      paidDate: null,
      branches: 7,
      terminals: 28,
      plan: 'Professional'
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-blue-100 text-blue-800">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      case 'overdue':
        return <Badge className="bg-orange-100 text-orange-800">Overdue</Badge>;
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

  const summary = {
    total: invoices.reduce((sum, inv) => sum + inv.amount, 0),
    paid: invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0),
    pending: invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0),
    failed: invoices.filter(inv => inv.status === 'failed' || inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Invoice Management</h1>
        <p className="text-slate-600">Track and manage all customer invoices</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900">${summary.total.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Collected</p>
              <p className="text-2xl font-bold text-green-600">${summary.paid.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Pending</p>
              <p className="text-2xl font-bold text-blue-600">${summary.pending.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Failed/Overdue</p>
              <p className="text-2xl font-bold text-red-600">${summary.failed.toLocaleString()}</p>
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
              {['all', 'paid', 'pending', 'failed', 'overdue'].map((status) => (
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
              Generate Invoice
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices ({filteredInvoices.length})</CardTitle>
          <CardDescription>Complete invoice history and management</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Paid Date</TableHead>
                <TableHead>Usage</TableHead>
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
                    <span className="font-bold">${invoice.amount.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                  <TableCell>
                    <span className={invoice.status === 'overdue' ? 'text-red-600 font-medium' : ''}>
                      {invoice.dueDate}
                    </span>
                  </TableCell>
                  <TableCell>
                    {invoice.paidDate ? (
                      <span className="text-green-600">{invoice.paidDate}</span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{invoice.branches} branches</div>
                      <div className="text-slate-500">{invoice.terminals} terminals</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      {(invoice.status === 'failed' || invoice.status === 'overdue') && (
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      )}
                      {invoice.status === 'pending' && (
                        <Button variant="ghost" size="sm">
                          <Send className="h-4 w-4" />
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

      {/* Alert for failed payments */}
      {invoices.some(inv => inv.status === 'failed' || inv.status === 'overdue') && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <h3 className="font-medium text-red-800">Action Required</h3>
                <p className="text-sm text-red-700">
                  You have {invoices.filter(inv => inv.status === 'failed' || inv.status === 'overdue').length} failed or overdue invoices requiring attention.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default InvoiceManagement;
