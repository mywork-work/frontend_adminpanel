
import { useState, useEffect } from 'react';
import { Organization } from '@/types/organization';

export const useRealTimeOrganizations = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([
    {
      id: 1,
      name: 'TechCorp Solutions',
      email: 'admin@techcorp.com',
      branches: 12,
      activeTerminals: 45,
      plan: 'Enterprise',
      status: 'active',
      lastLogin: '2024-01-15',
      revenue: 2999,
      location: 'New York, NY'
    },
    {
      id: 2,
      name: 'RestaurantChain Inc',
      email: 'manager@restaurant.com',
      branches: 8,
      activeTerminals: 32,
      plan: 'Professional',
      status: 'active',
      lastLogin: '2024-01-14',
      revenue: 1599,
      location: 'Los Angeles, CA'
    },
    {
      id: 3,
      name: 'RetailStore Group',
      email: 'contact@retail.com',
      branches: 3,
      activeTerminals: 12,
      plan: 'Basic',
      status: 'expired',
      lastLogin: '2024-01-10',
      revenue: 299,
      location: 'Chicago, IL'
    },
    {
      id: 4,
      name: 'CoffeeShop Network',
      email: 'info@coffee.com',
      branches: 5,
      activeTerminals: 18,
      plan: 'Professional',
      status: 'blocked',
      lastLogin: '2024-01-15',
      revenue: 799,
      location: 'Seattle, WA'
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOrganizations(prev => 
        prev.map(org => ({
          ...org,
          activeTerminals: org.activeTerminals + Math.floor(Math.random() * 3) - 1,
          lastLogin: Math.random() > 0.9 ? new Date().toISOString().split('T')[0] : org.lastLogin
        }))
      );
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const updateOrganization = (orgId: number, updates: Partial<Organization>) => {
    setOrganizations(prev => 
      prev.map(org => 
        org.id === orgId ? { ...org, ...updates } : org
      )
    );
  };

  const refreshData = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  return {
    organizations,
    setOrganizations,
    updateOrganization,
    isLoading,
    refreshData
  };
};
