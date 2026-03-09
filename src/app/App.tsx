import { router } from "./routes";
import "../styles/fonts.css";
import { RouterProvider } from "react-router-dom";

export default function App() {
  return <RouterProvider router={router} />;
}
