import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Projects } from "./pages/Projects";
import { Skills } from "./pages/Skills";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        {
          index: true,
          Component: About,
        },
        {
          path: "projects",
          Component: Projects,
        },
        {
          path: "skills",
          Component: Skills,
        },
        {
          path: "contact",
          Component: Contact,
        },
      ],
    },
  ],
  // Em produção o app fica em /portfolio-neovim/ (GitHub Pages).
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || undefined },
);
