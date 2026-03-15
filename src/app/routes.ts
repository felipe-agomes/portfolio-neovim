import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "lucide-react";
import { Projects } from "./pages/Projects";
import { Skills } from "./pages/Skills";
import { Dev } from "./components/Dev";

export const router = createBrowserRouter([
  // {
  //   path: "/",
  //   Component: Layout,
  //   children: [
  //     {
  //       index: true,
  //       Component: About,
  //     },
  //     {
  //       path: "projects",
  //       Component: Projects,
  //     },
  //     {
  //       path: "skills",
  //       Component: Skills,
  //     },
  //     {
  //       path: "contact",
  //       Component: Contact,
  //     },
  //   ],
  // },
  {
    path: "/",
    Component: Dev,
  },
  {
    path: "/",
    Component: Layout,
  },
]);
