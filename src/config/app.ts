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
    mode: "NORMAL",
    shell: "neovim",
    encoding: "UTF-8",
    zoom: "100% ☰",
    defaultFiletype: "projeto",
  },
  filetypes,
};
