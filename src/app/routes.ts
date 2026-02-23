import { createBrowserRouter } from "react-router";
import { Test } from "./components/Test";
import { Layout } from "./components/Layout";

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
  // {
  //   path: "/",
  //   Component: Test,
  // },
  {
    path: "/",
    Component: Layout,
  }
]);
