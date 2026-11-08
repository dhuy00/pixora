/**
 * Dexie.js IndexedDB Guest Workspace Store (`pixaura_local`)
 */
export interface LocalProjectRecord {
  id: string;
  title: string;
  width: number;
  height: number;
  fps: number;
  paletteColors: string[];
  isGuestDraft: boolean;
  updatedAt: number;
}
