import { lazy } from "react";
import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { RouteError } from "./components/RouteError";
import { paths } from "./config/paths";

interface PageModule {
  default: ComponentType;
}

const About = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/About")).About,
}));

const Experience = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/Experience")).Experience,
}));

const Projects = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/Projects")).Projects,
}));

const ProjectDetail = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/ProjectDetail")).ProjectDetail,
}));

const Skills = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/Skills")).Skills,
}));

const Contact = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/Contact")).Contact,
}));

const NotFound = lazy(async (): Promise<PageModule> => ({
  default: (await import("./pages/NotFound")).NotFound,
}));

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      ErrorBoundary: RouteError,
      children: [
        { index: true, Component: About },
        { path: paths.experience, Component: Experience },
        { path: paths.projects, Component: Projects },
        { path: `${paths.projects}/:projectId`, Component: ProjectDetail },
        { path: paths.skills, Component: Skills },
        { path: paths.contact, Component: Contact },
        { path: "*", Component: NotFound },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || undefined },
);
