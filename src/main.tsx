import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Register2 from "./pages/Register2";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { authLoader } from "./loaders/authLoader";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BlogDetail from "./pages/BlogDetail";
import RootLayout from "./layouts/RootLayout";
import CreateBlog from "./pages/CreateBlog";
import toast, { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/register",
                element: <Register />,
            },
            {
                path: "/register2",
                element: <Register2 />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/dashboard",
                element: <Dashboard />,
                loader: authLoader,
            },
            {
                path: "/blogs/:objectId",
                element: <BlogDetail />,
            },
            {
                path: "/write",
                element: <CreateBlog />,
                loader: authLoader,
            },
        ],
    },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>

        <Toaster />
    </StrictMode>,
);
