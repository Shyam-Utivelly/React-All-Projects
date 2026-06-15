import { Routes, Route } from "react-router-dom";
import "./App.css"
import { AuthProvider } from "./assets/context/AuthContext";

import Navbar from "./assets/components/Navbar";
import RequireAuth from "./assets/components/RequireAuth";

import Home from "./assets/pages/Home";
import Login from "./assets/pages/Login";
import Dashboard from "./assets/pages/Dashboard";
import NotFound from "./assets/pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;