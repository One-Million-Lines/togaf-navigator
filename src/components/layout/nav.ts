export interface NavItem {
  to: string;
  label: string;
  icon: string;
  /** Short number/letter shown in the sidebar to reinforce structure. */
  index: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

// Left-sidebar navigation grouped to mirror the TOGAF learning journey.
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Start here",
    items: [
      { to: "/", label: "Home & Learning Path", icon: "Compass", index: "0" },
      { to: "/map", label: "TOGAF Map", icon: "Map", index: "1" },
      { to: "/concepts", label: "Core Concepts", icon: "Boxes", index: "2" },
    ],
  },
  {
    label: "The Method",
    items: [
      { to: "/adm", label: "ADM Explorer", icon: "Workflow", index: "3" },
      { to: "/domains", label: "BDAT Domains", icon: "Layers", index: "4" },
      { to: "/techniques", label: "Techniques", icon: "Wrench", index: "5" },
      { to: "/applying", label: "Applying the ADM", icon: "SlidersHorizontal", index: "6" },
    ],
  },
  {
    label: "Content & Governance",
    items: [
      { to: "/content", label: "Architecture Content", icon: "Package", index: "7" },
      { to: "/governance", label: "EA Capability & Governance", icon: "Landmark", index: "8" },
    ],
  },
  {
    label: "Apply & Practice",
    items: [
      { to: "/scenarios", label: "Real Scenarios", icon: "Route", index: "9" },
      { to: "/comparisons", label: "Comparisons", icon: "GitCompare", index: "10" },
      { to: "/templates", label: "Templates", icon: "LayoutTemplate", index: "11" },
      { to: "/tricks", label: "Tricks & Memory Aids", icon: "Lightbulb", index: "12" },
      { to: "/quiz", label: "Quiz / Interview Mode", icon: "GraduationCap", index: "13" },
    ],
  },
  {
    label: "Your workspace",
    items: [{ to: "/bookmarks", label: "Bookmarks", icon: "Bookmark", index: "★" }],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);
