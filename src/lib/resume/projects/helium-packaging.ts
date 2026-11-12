import type { ResumeEntry } from "../schema";

export const heliumPackaging = {
  name: "Helium Linux packaging",
  category: "project",
  roles: ["Maintainer"],
  period: { start: "2026-04", end: "present" },
  summary:
    "I maintain a Flatpak of the Helium browser for x86_64 and aarch64, and previously maintained a Homebrew cask for Linux.",
  sections: [
    {
      title: "Helium Flatpak",
      paragraphs: [
        "The package uses Helium's official Linux tarballs for x86_64 and aarch64. Flatpak handles installation and updates, while the browser runs on the host with its Chromium sandbox intact.",
      ],
      bullets: [
        "Kept the browser profile and cache in the Flatpak's application directories while using the host's user folders like a native install.",
        "Made installed web apps and the default-browser setting work through Flatpak's exported launcher, so shortcuts appear in the app menu and keep working across updates.",
        "Reused Helium's upstream desktop entry, adjusted its launcher and icon for Flatpak, and added AppStream metadata for software stores.",
      ],
    },
    {
      title: "Distribution and updates",
      bullets: [
        "Published a signed Flatpak repository on GitHub Pages with AppStream metadata and rollback history.",
        "Added daily release checks that open update pull requests, validate packages with native builds for x86_64 and aarch64, and merge them once validated.",
      ],
    },
    {
      title: "Homebrew (April–October 2026)",
      bullets: [
        "Maintained the Helium Linux cask, including release updates, installation definitions, and desktop integration.",
        "Built GitHub Actions automation for upstream releases and fixed upgrade issues involving staged install paths and desktop integration.",
        "Retired the cask with a deprecation notice and removal instructions once I moved to the Flatpak.",
      ],
    },
  ],
  highlights: [
    "Built a Helium Flatpak for x86_64 and aarch64 with host execution, separate browser data, and working web app shortcuts.",
    "Published a signed Flatpak repository with automated, validated release updates, AppStream metadata, and rollback history.",
  ],
  keywords: ["Flatpak", "Homebrew", "Linux", "Shell", "Ruby", "GitHub Actions", "AppStream"],
  links: [
    {
      label: "GitHub",
      url: "https://github.com/TB516/helium-flatpak",
    },
    {
      label: "Helium Flatpak repository",
      url: "https://helium.thomasberrios.com/",
    },
    {
      label: "Helium Homebrew cask (archived)",
      url: "https://github.com/TB516/homebrew-helium-browser-linux",
    },
  ],
} satisfies ResumeEntry;
