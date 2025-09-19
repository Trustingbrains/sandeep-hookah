import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./Laptop/context/AuthContext.tsx";    // 👈 apna AuthProvider import karo
 

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <AuthProvider>   {/* 👈 App ko wrap kar diya */}
      <App />
      <Toaster position="top-center" reverseOrder={false} />
    </AuthProvider>
  </BrowserRouter>
);
