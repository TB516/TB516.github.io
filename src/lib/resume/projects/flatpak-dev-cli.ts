import type { ResumeEntry } from "../schema";

export const flatpakDevCli = {
  name: "flatpak-dev",
  category: "project",
  roles: ["Developer"],
  period: {
    start: "2026-08",
    end: "present",
  },
  summary:
    "A Go CLI that runs commands, terminals, and SSH editors inside a shared Flatpak SDK sandbox for each project. I built it so developing and testing inside the sandbox is part of everyday work, instead of something that happens only when packaging.",
  highlights: [
    "Builds each project's sandbox from its own Flatpak manifest, caching dependency builds and skipping the app module so the live checkout runs with the usual commands.",
    "Connects Zed, VS Code, and other SSH editors through generated host entries that use a local process, with no SSH port to manage.",
    "Runs the sandbox as a systemd user service shared by every command and connection, and stops it shortly after the last one closes.",
    "Keeps a persistent home and build caches per project, so several projects can run side by side.",
    "Publishes Linux x64 and ARM64 binaries through GitHub Actions, installable and version-pinned with mise.",
  ],
  keywords: ["Go", "Flatpak", "Flatpak Builder", "OpenSSH", "systemd", "GitHub Actions"],
  links: [
    {
      label: "GitHub",
      url: "https://github.com/TB516/flatpak-dev-cli",
    },
  ],
} satisfies ResumeEntry;
