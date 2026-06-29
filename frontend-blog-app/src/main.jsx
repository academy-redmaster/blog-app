import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import Layout from "./Layout";
import HomePage from "./pages/home.page";

const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<Layout />}>
    <Route path="/" element={<HomePage />} />
  </Route>
))

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
