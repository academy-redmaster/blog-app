import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router/dom";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router";
import Layout from "./Layout";
import HomePage from "./pages/home.page";
import UserAuthForm from "./pages/userAuthForm.page";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="signin" element={<UserAuthForm type="sign-in" />} />
      <Route path="signup" element={<UserAuthForm type="sign-up" />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
