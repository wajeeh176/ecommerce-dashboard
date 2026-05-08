import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import Users from "../pages/dashboard/Users";
import CreateUser from "../pages/dashboard/CreateUser";
import Products from "../pages/dashboard/Products";
import AuthGuard from "./AuthGuard";
import Orders from "../pages/dashboard/Orders";
import Shipments from "../pages/dashboard/Shipments";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route
                    path="/dashboard"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <Dashboard />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />
                <Route
                    path="/users"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <Users />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />
                <Route
                    path="/users/create"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <CreateUser />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />

                <Route
                    path="/products"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <Products />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <Orders />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />
                <Route
                    path="/shipments"
                    element={
                        <AuthGuard>
                            <DashboardLayout>
                                <Shipments />
                            </DashboardLayout>
                        </AuthGuard>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}