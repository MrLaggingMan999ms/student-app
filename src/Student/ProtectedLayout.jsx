import StudentProvider from "../context/StudentProvider";
import ProtectedRoute from "./ProtectedRoute";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout() {
  return (
    <StudentProvider>
      <ProtectedRoute>
        <Outlet />
      </ProtectedRoute>
    </StudentProvider>
  );
}
