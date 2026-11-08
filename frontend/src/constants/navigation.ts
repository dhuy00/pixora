export const NAV_TAB = {
  HOME: 0,
  STUDIO: 1,
  COMMUNITY: 2,
} as const;

export const DEFAULT_ACTIVE_TAB = NAV_TAB.STUDIO;

export const navItems = [
  {
    id: NAV_TAB.HOME,
    text: "HOME",
  },
  {
    id: NAV_TAB.STUDIO,
    text: "STUDIO",
  },
  {
    id: NAV_TAB.COMMUNITY,
    text: "COMMUNITY",
  },
];
