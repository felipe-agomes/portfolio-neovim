import type { JSX } from "react";
import { router } from "./routes";
import { RouterProvider } from "react-router";

export default function App(): JSX.Element {
  return <RouterProvider router={router} />;
}
