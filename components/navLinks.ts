import { siteConfig } from "@/config";

// Sections hide themselves (and their nav links) when their data is empty.
export const navLinks = [
  { href: "#about", label: "About", show: true },
  { href: "#projects", label: "Projects", show: siteConfig.projects?.length > 0 },
  { href: "#experience", label: "Experience", show: siteConfig.experience?.length > 0 },
  { href: "#education", label: "Education", show: siteConfig.education?.length > 0 },
].filter((link) => link.show);
