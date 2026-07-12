import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router.jsx";
import Auth from "./Context/AuthContext.jsx";
import Cart from "./Context/CartContext.jsx";
import Theme from "./Context/ThemeContext.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // ← fixes dropdown/carousel

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Auth>
      <Cart>
          <Theme>
      <RouterProvider router={router} />
      </Theme>
        </Cart>
    </Auth>
  </StrictMode>
);