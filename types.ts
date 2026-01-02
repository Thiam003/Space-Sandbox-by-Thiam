
export type Vector2 = {
  x: number;
  y: number;
};

export enum ObjectType {
  STAR = 'STAR',
  PLANET = 'PLANET',
  MOON = 'MOON',
  DWARF_PLANET = 'DWARF_PLANET',
  EXOPLANET = 'EXOPLANET',
  BELT_PARTICLE = 'BELT_PARTICLE',
  SATELLITE = 'SATELLITE',
  PROBE = 'PROBE'
}

export interface CelestialObject {
  id: string;
  name: string;
  type: ObjectType;
  pos: Vector2; // In AU
  vel: Vector2; // In AU/year
  mass: number; // In solar masses (M☉)
  radius: number; // In AU
  color: string;
  parentId?: string;
  orbitTrail: Vector2[];
  isStatic?: boolean;
  
  // Custom Visual properties
  hasRings?: boolean;
  ringRadius?: number;
  hasTail?: boolean;
  isDiamond?: boolean;
  isDeformed?: boolean;

  // Destruction & Evolution State
  isCracked?: boolean;
  isDestroyed?: boolean;
  explosionTime?: number; // 0 to 1
  isSupernova?: boolean;
  isBlackHole?: boolean;
  isWhiteDwarf?: boolean;

  // Life & Civilization
  lifeProgress?: number; // 0 to 1
  isHabitable?: boolean;
}

export interface CameraState {
  x: number;
  y: number;
  zoom: number; // Pixels per AU
}

export interface SimSettings {
  timeScale: number;
  showOrbits: boolean;
  showLabels: boolean;
  gravityEnabled: boolean;
  collisionsEnabled: boolean;
}
