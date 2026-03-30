const API_BASE_URL = 'http://72.60.28.176:8081/api';

const getAuthToken = () => localStorage.getItem('authToken');

const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const url = `${API_BASE_URL}${endpoint}`;
  
  console.log('Making API request to:', url);
  console.log('Token present:', !!token);
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('API Error:', response.status, errorText);
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
};

export const authAPI = {
  login: (credentials: { userName: string; password: string }) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (orgData: {
    userName: string;
    password: string;
    email: string;
    businessName: string;
    businessAddress: string;
    planId: number;
    dbName:string,
     domainOrIp:string
  }) =>
    apiRequest('/auth/adminRegister', {
      method: 'POST',
      body: JSON.stringify(orgData),
    }),

  getOverview: () => apiRequest('/auth/overview'),
   getInvoices: () => apiRequest('/auth/invice'),
  
  getSubscriptions: () => apiRequest('/auth/subscription'),
  
  updatePlanStatus: (email: string, planStatus: string) =>
    apiRequest('/auth/updatePlanStatus', {
      method: 'PATCH',
      body: JSON.stringify({ email, planStatus }),
    }),
      updateInvoiceStatus: (invoiceId: number, status: string) =>
    apiRequest('/auth/updateInvoiceStatus', {
      method: 'PATCH',
      body: JSON.stringify({ invoiceId, status }),
    }),
      downloadInvoicePDF: async (invoiceId: number) => {
    const token = getAuthToken();
    const url = `${API_BASE_URL}/auth/invoice/${invoiceId}/pdf`;
    
    const response = await fetch(url, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.blob();
  },
};


export const plansAPI = {
  getAll: () => apiRequest('/plans'),
};

export const organizationsAPI = {
  getAll: () => authAPI.getOverview(),
  
  updateStatus: (orgId: number, status: string) =>
    apiRequest(`/organizations/${orgId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  updatePlan: (orgId: number, planId: number) =>
    apiRequest(`/organizations/${orgId}/plan`, {
      method: 'PATCH',
      body: JSON.stringify({ planId }),
    }),
    blockUser: (orgId: number) =>
    fetch(`http://72.60.28.176:8081/api/auth/block-user/${orgId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(getAuthToken() && { Authorization: `Bearer ${getAuthToken()}` }),
      },
      
      
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
      console.log(orgId);
    }),

  unblockUser: (orgId: number) =>
    fetch(`http://72.60.28.176:8081/api/auth/unblock-user/${orgId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(getAuthToken() && { Authorization: `Bearer ${getAuthToken()}` }),
      },
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    }),
};



