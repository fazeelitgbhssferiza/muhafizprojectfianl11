"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/react-tabs";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Users, LogIn, Shield } from "lucide-react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function DashboardTabs() {
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  const [userLimit, setUserLimit] = useState(10);
  const [adminLimit, setAdminLimit] = useState(10);

  // ---------------- Fetch data ----------------
  const fetchData = async () => {
    setLoading(true);
    try {
      const userRes = await apiRequest("/users", { method: "GET", includeAuth: true });
      const adminRes = await apiRequest("/admins", { method: "GET", includeAuth: true });

      setUsers(userRes?.users || userRes?.data || userRes || []);
      setAdmins(adminRes?.admins || adminRes?.data || adminRes || []);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const activeUsersCount = users.filter((u) => (u.status || "").toLowerCase() === "active").length;
  const activeAdminsCount = admins.filter((a) => (a.status || "").toLowerCase() === "active").length;

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  // ---------------- Helpers ----------------
  const formatDateTime = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 => 12

    return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
  };

  const renderStatusBadge = (status) => {
    const s = (status || "").toLowerCase();
    const bgColor = s === "active" ? "bg-green-600" : s === "registered" ? "bg-yellow-600" : "bg-red-600";
    return <span className={`px-2 py-1 text-white rounded ${bgColor}`}>{status || "Inactive"}</span>;
  };

  const renderActionButtons = (id, type) => (
    <div className="flex gap-3">
      <Link
        href={type === "user"
          ? `/AdminDashboard/User-Management/EditUserPage/${id}`
          : `/AdminDashboard/User-Management/EditAdminPage/${id}`}
        className="text-blue-600 hover:text-blue-800"
      >
        <FaEdit size={18} />
      </Link>

      <Link
        href={type === "user"
          ? `/AdminDashboard/User-Management/DeleteUserPage/${id}`
          : `/AdminDashboard/User-Management/DeleteAdminPage/${id}`}
        className="text-red-600 hover:text-red-800"
      >
        <FaTrash size={18} />
      </Link>
    </div>
  );

  const renderLoginInfo = (lastLogin, ip, device) => (
    <>
      <TableCell>{formatDateTime(lastLogin)}</TableCell>
      <TableCell>{ip || "-"}</TableCell>
      <TableCell>{device || "-"}</TableCell>
    </>
  );

  // ---------------- Pagination Handlers ----------------
  const handleViewMoreUsers = () => setUserLimit(userLimit + 10);
  const handleViewMoreAdmins = () => setAdminLimit(adminLimit + 10);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6">
      <Tabs defaultValue="user" className="w-full">
        <TabsList className="grid grid-cols-2 w-full sm:w-1/2 mx-auto">
          <TabsTrigger
            value="user"
            className="data-[state=active]:bg-blue-700 data-[state=active]:text-white data-[state=active]:font-bold"
          >
            User
          </TabsTrigger>
          <TabsTrigger
            value="admin"
            className="data-[state=active]:bg-blue-700 data-[state=active]:text-white data-[state=active]:font-bold"
          >
            Admin
          </TabsTrigger>
        </TabsList>

        {/* ================= USER TAB ================= */}
        <TabsContent value="user" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Total Users</CardTitle>
                <Users className="w-8 h-8 text-sky-500" />
              </CardHeader>
              <CardContent><p className="text-3xl font-bold">{users.length}</p></CardContent>
            </Card>
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Active Users</CardTitle>
                <LogIn className="w-8 h-8 text-green-500" />
              </CardHeader>
              <CardContent><p className="text-3xl font-bold">{activeUsersCount}</p></CardContent>
            </Card>
          </div>

          <Card className="shadow-md bg-white">
            <CardHeader><CardTitle>User Report</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <Table className="min-w-[600px] md:min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold text-left px-2 py-2">User Name</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Email</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Status</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Last Login</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">IP</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Device</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.slice(0, userLimit).map((u, i) => (
                    <TableRow key={i}>
                      <TableCell>{u.username}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{renderStatusBadge(u.status)}</TableCell>
                      {renderLoginInfo(u.lastLogin, u.loginIP, u.loginDevice)}
                      <TableCell>{renderActionButtons(u._id, "user")}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {users.length > userLimit && (
                <div className="flex justify-center mt-4">
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={handleViewMoreUsers}
                  >
                    View More
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= ADMIN TAB ================= */}
        <TabsContent value="admin" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Total Admins</CardTitle>
                <Shield className="w-8 h-8 text-orange-500" />
              </CardHeader>
              <CardContent><p className="text-3xl font-bold">{admins.length}</p></CardContent>
            </Card>
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Active Admins</CardTitle>
                <Shield className="w-8 h-8 text-green-500" />
              </CardHeader>
              <CardContent><p className="text-3xl font-bold">{activeAdminsCount}</p></CardContent>
            </Card>
          </div>

          <Card className="shadow-md bg-white">
            <CardHeader><CardTitle>Admin Report</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <Table className="min-w-[600px] md:min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold text-left px-2 py-2">User Name</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Email</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Status</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Last Login</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">IP</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Device</TableHead>
                    <TableHead className="font-bold text-left px-2 py-2">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {admins.slice(0, adminLimit).map((a, i) => (
                    <TableRow key={i}>
                      <TableCell>{a.username}</TableCell>
                      <TableCell>{a.email}</TableCell>
                      <TableCell>{renderStatusBadge(a.status)}</TableCell>
                      {renderLoginInfo(a.lastLogin, a.loginIP, a.loginDevice)}
                      <TableCell>{renderActionButtons(a._id, "admin")}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {admins.length > adminLimit && (
                <div className="flex justify-center mt-4">
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={handleViewMoreAdmins}
                  >
                    View More
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
