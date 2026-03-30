import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Building2, RefreshCw } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useToast } from "@/hooks/use-toast";
import { OrganizationCard } from "./OrganizationCard";
import { organizationsAPI, plansAPI } from "@/services/api";

interface APIOrganization {
  organization: number;
  organizationName: string;
  email: string;
  address: string;
  plan: string;
  branches: number;
  revenue: string;
  status: string;
}

interface Organization {
  id: number;
  name: string;
  email: string;
  branches: number;
  activeTerminals: number;
  plan: string;
  status: "active" | "expired" | "blocked" | "expiring";
  lastLogin: string;
  revenue: number;
  location: string;
}

const OrganizationsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [availablePlans, setAvailablePlans] = useState<
    Array<{ id: string; name: string; price: number }>
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingPlanId, setUpdatingPlanId] = useState<number | null>(null);
  const itemsPerPage = 10;
  const { toast } = useToast();
  const navigate = useNavigate();

  const fetchOrganizations = async () => {
    try {
      setIsLoading(true);
      const apiData: APIOrganization[] = await organizationsAPI.getAll();

      // Transform API data to match our interface
      const transformedOrgs: Organization[] = apiData.map((org, index) => ({
        id: org.organization,
        name: org.organizationName,
        email: org.email,
        branches: org.branches,
        activeTerminals: Math.floor(Math.random() * 50) + 1,
        plan: org.plan,
        status:
          (org.status as "active" | "expired" | "blocked" | "expiring") ||
          "active",
        lastLogin: new Date().toISOString().split("T")[0],
        revenue: parseFloat(org.revenue) || 0,
        location: org.address,
      }));

      setOrganizations(transformedOrgs);
    } catch (error) {
      console.error("Failed to fetch organizations:", error);
      toast({
        title: "Error",
        description: "Failed to load organizations",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const plans = await plansAPI.getAll();
      setAvailablePlans(
        plans.map((plan: any) => ({
          id: plan.id.toString(),
          name: plan.planName || plan.name,
          price: plan.monthlyPrice || plan.price || 0,
        }))
      );
    } catch (error) {
      console.error("Failed to fetch plans:", error);
      // Set default plans if API fails
      setAvailablePlans([
        { id: "1", name: "Basic", price: 299 },
        { id: "2", name: "Professional", price: 799 },
        { id: "3", name: "Enterprise", price: 1999 },
      ]);
    }
  };

  useEffect(() => {
    fetchOrganizations();
    fetchPlans();
  }, []);

  const handleStatusChange = async (
    orgId: number,
    newStatus: string,
    actionName: string
  ) => {
    try {
      let apiResponse;

      // Handle block/unblock operations with the specific API
      if (actionName === "Blocked") {
        apiResponse = await organizationsAPI.blockUser(orgId);
        console.log("Block user response:", apiResponse);
      } else if (actionName === "Unblocked") {
        apiResponse = await organizationsAPI.unblockUser(orgId);
        console.log("Unblock user response:", apiResponse);
      }

      setOrganizations((prev) =>
        prev.map((org) =>
          org.id === orgId
            ? {
                ...org,
                status: newStatus as
                  | "active"
                  | "expired"
                  | "blocked"
                  | "expiring",
              }
            : org
        )
      );

      const org = organizations.find((o) => o.id === orgId);
      console.log("Calling blockUser for orgId:", orgId);

      toast({
        title: `Organization ${actionName}`,
        description: `${
          org?.name
        } has been ${actionName.toLowerCase()} successfully.`,
      });
    } catch (error) {
      console.error(
        `Failed to ${actionName.toLowerCase()} organization:`,
        error
      );
      toast({
        title: "Error",
        description: `Failed to ${actionName.toLowerCase()} organization`,
        variant: "destructive",
      });
    }
  };

  // Upgrade plan API call
  const upgradePlan = async (userId: number, newPlanId: number) => {
    try {
      const response = await fetch("http://72.60.28.176:8081/api/plans/upgrade-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: userId,
          newPlanId: newPlanId
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to upgrade plan: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Plan upgrade error:", error);
      throw error;
    }
  };

  const handlePlanChange = async (orgId: number, newPlan: string) => {
    try {
      setUpdatingPlanId(orgId);
      
      const planDetails = availablePlans.find((p) => p.id === newPlan);
      if (!planDetails) return;

      // Call the upgrade plan API
      await upgradePlan(orgId, parseInt(newPlan));

      // Update local state
      setOrganizations((prev) =>
        prev.map((org) =>
          org.id === orgId
            ? { ...org, plan: planDetails.name, revenue: planDetails.price }
            : org
        )
      );

      const org = organizations.find((o) => o.id === orgId);
      toast({
        title: "Plan Updated Successfully",
        description: `${org?.name} has been upgraded to ${planDetails.name} plan (${planDetails.price}/month).`,
      });
    } catch (error) {
      console.error("Failed to upgrade plan:", error);
      toast({
        title: "Error",
        description: "Failed to update plan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUpdatingPlanId(null);
    }
  };

  const handleViewDetails = (orgId: number) => {
    navigate(`/organizations/${orgId}`);
  };

  const handleAddOrganization = () => {
    navigate("/organizations/create");
  };

  const refreshData = async () => {
    await fetchOrganizations();
  };

  const filteredOrgs = organizations.filter((org) => {
    const matchesSearch =
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || org.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredOrgs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrgs = filteredOrgs.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Organizations</h1>
            <p className="text-slate-600">Loading organizations...</p>
          </div>
        </div>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading organizations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Organizations</h1>
          <p className="text-slate-600">
            Manage all organizations using your ePOS system
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshData} disabled={isLoading}>
            <RefreshCw
              className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Button
            className="bg-amber-600 hover:bg-amber-700"
            onClick={handleAddOrganization}
          >
            <Building2 className="mr-2 h-4 w-4" />
            Add Organization
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search organizations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {["all", "active", "expired", "blocked", "expiring"].map(
                (status) => (
                  <Button
                    key={status}
                    variant={filterStatus === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterStatus(status)}
                    className={
                      filterStatus === status
                        ? "bg-amber-600 hover:bg-amber-700"
                        : ""
                    }
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                )
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Organizations Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Organizations ({filteredOrgs.length})</span>
          </CardTitle>
          <CardDescription>
            Complete list of registered organizations with real-time updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Terminals</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentOrgs.map((org) => (
                <OrganizationCard
                  key={org.id}
                  org={org}
                  availablePlans={availablePlans}
                  onStatusChange={handleStatusChange}
                  onPlanChange={handlePlanChange}
                  onViewDetails={handleViewDetails}
                  isUpdatingPlan={updatingPlanId === org.id}
                />
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage > 1) handlePageChange(currentPage - 1);
                      }}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : ""
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(page);
                          }}
                          isActive={currentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage < totalPages)
                          handlePageChange(currentPage + 1);
                      }}
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-50"
                          : ""
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationsList;