import type { ResumeEntry } from "../schema";

export const personalOS = {
  name: "Personal OS",
  category: "project",
  sections: [
    {
      title: "Adapting Dakota",
      paragraphs: [
        "Personal OS is my variation on Project Bluefin's Dakota, reusing its build recipes, components, and integration work alongside GNOME and freedesktop-sdk. My work focuses on reorganizing that configuration for my desktop, maintaining upstream updates, and resolving integration issues. It uses BuildStream and bootc for image builds and deployment.",
      ],
      bullets: [
        "Adapted upstream application and service recipes for my desktop, including Flatpak applications, Docker, Podman, Distrobox, Tailscale, and QEMU/libvirt.",
        "Added GitHub Actions builds that assemble, validate, split into reusable layers, and publish the image to GHCR.",
      ],
    },
    {
      title: "Builds and updates",
      paragraphs: [
        "Renovate runs as a GitHub App and opens dependency update pull requests for upstream components and tools, merging ones that need no build and requesting my review on the rest. GitHub Actions validates OS changes in pull requests and publishes built images to GHCR with date-based and commit tags.",
      ],
      bullets: [
        "Configured installed systems to check for bootc updates and stage them for the next user-initiated reboot.",
        "Signed published images and configured installed systems to accept only OS updates signed by the project's key.",
        "Enabled Secure Boot using Dakota's signed kernel and boot chain.",
      ],
    },
    {
      title: "Daily use and testing",
      paragraphs: [
        "Personal OS is my daily desktop. Changes that affect the running system are tested on a fresh install in a disposable QEMU/KVM virtual machine, and each pull request records what was checked.",
      ],
      bullets: [
        "Diagnosed and fixed image composition, initramfs boot, background update, Docker and firewalld, and GNOME Shell extension installation issues.",
      ],
    },
  ],
  roles: ["Maintainer"],
  period: { start: "2026-09", end: "present" },
  summary:
    "A personal variation on Project Bluefin's Dakota, reusing upstream components with a different system configuration and application selection.",
  highlights: [
    "Maintain my daily desktop OS, a variation on Project Bluefin's Dakota, with automated dependency updates, validated bootc image builds, and signed, versioned publishing to GHCR.",
    "Enabled Secure Boot and signature-verified OS updates, with each system-level change tested on a fresh virtual machine install.",
  ],
  keywords: [
    "Linux",
    "GNOME",
    "freedesktop-sdk",
    "BuildStream",
    "bootc",
    "OCI",
    "systemd",
    "Btrfs",
    "Secure Boot",
    "Image signing",
    "Podman",
    "QEMU/KVM",
    "Renovate",
    "GitHub Actions",
  ],
  links: [
    {
      label: "GitHub",
      url: "https://github.com/TB516/OS",
    },
    {
      label: "Project Bluefin's Dakota",
      url: "https://github.com/projectbluefin/dakota",
    },
  ],
} satisfies ResumeEntry;
