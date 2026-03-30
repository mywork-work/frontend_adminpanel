import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import LoginPage from '@/components/auth/LoginPage';
import AdminLayout from '@/components/layout/AdminLayout';
import Dashboard from '@/components/dashboard/Dashboard';
import OrganizationsList from '@/components/organizations/OrganizationsList';
import OrganizationDetails from '@/components/organizations/OrganizationDetails';
import CreateOrganization from '@/components/organizations/CreateOrganization';
import UsageDashboard from '@/components/usage/UsageDashboard';
import InvoiceManagement from '@/components/billing/InvoiceManagement';
import PaymentPlans from '@/components/billing/PaymentPlans';
import SubscriptionTracker from '@/components/subscriptions/SubscriptionTracker';
import UserManagement from '@/components/admin/UserManagement';

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null); // null means loading
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData)); // store in localStorage
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('user');
  };

  // 💡 Show loading spinner while checking auth
  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <AdminLayout user={user} onLogout={handleLogout}>
      <Routes>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="organizations" element={<OrganizationsList />} />
        <Route path="organizations/:id" element={<OrganizationDetails />} />
        <Route path="organizations/create" element={<CreateOrganization />} />
        <Route path="usage" element={<UsageDashboard />} />
        <Route path="invoices" element={<InvoiceManagement />} />
        <Route path="payment-plans" element={<PaymentPlans />} />
        <Route path="subscriptions" element={<SubscriptionTracker />} />
        <Route path="admin-users" element={<UserManagement />} />
      </Routes>
    </AdminLayout>
  );
};

export default Index;
