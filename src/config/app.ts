export const app = {
  editorLineCount: 60,
  labels: {
    explorer: "Explorer",
    socials: "Socials",
    viewProject: "view-project",
  },
  statusline: {
    mode: "NORMAL",
    shell: "neovim",
    encoding: "UTF-8",
    zoom: "100% ☰",
    defaultFiletype: "projeto",
  },
  filetypes: {
    md: "markdown",
    json: "json",
    sh: "shell",
  } as Record<string, string>,
};
