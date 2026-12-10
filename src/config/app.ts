const filetypes: Record<string, string> = {
  md: "markdown",
  json: "json",
  sh: "shell",
};

export const app = {
  editorLineCount: 60,
  projectPath: "~/portfolio",
  workspaceName: "portifolio",
  labels: {
    explorer: "Explorer",
    socials: "Socials",
  },
  statusline: {
    shell: "neovim",
    encoding: "UTF-8",
    defaultFiletype: "projeto",
    diagnostics: {
      errors: 0,
      warnings: 0,
    },
  },
  links: {
    repo: "https://github.com/felipe-agomes/portfolio-neovim",
    neovim: "https://neovim.io",
  },
  filetypes,
};
