
import { ObjectType, CelestialObject } from './types';

// Normalized gravitational constant
export const G = 0.0002959; 

export const COLORS = {
  SUN: '#FFD700',
  MERCURY: '#A5A5A5',
  VENUS: '#E3BB76',
  EARTH: '#2271B3',
  MARS: '#E27B58',
  JUPITER: '#D39C7E',
  SATURN: '#C5AB6E',
  URANO: '#B5E3E3',
  NEPTUNO: '#6081FF',
  PLUTO: '#9CA4B1',
  MOON: '#E0E0E0',
  STAR_GENERIC: '#FFFFFF',
  WASP12B: '#FF4500',
  J1407B: '#DEB887',
  CANCR55E: '#00FFFF',
  EXO_RED: '#FF5252',
  EXO_BLUE: '#448AFF',
  EXO_GREEN: '#69F0AE',
  EXO_PURPLE: '#E040FB',
  EXO_HOT: '#FF8A65'
};

export const INITIAL_BODIES: Partial<CelestialObject>[] = [
  // THE SUN
  {
    id: 'sun',
    name: 'Sol',
    type: ObjectType.STAR,
    pos: { x: 0, y: 0 },
    vel: { x: 0, y: 0 },
    mass: 1.0,
    radius: 0.0046,
    color: COLORS.SUN,
    isStatic: true
  },
  // SOLAR SYSTEM PLANETS
  { id: 'mercury', name: 'Mercurio', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 0.39, y: 0 }, color: COLORS.MERCURY, mass: 1.66e-7, radius: 0.000016 },
  { id: 'venus', name: 'Venus', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 0.72, y: 0 }, color: COLORS.VENUS, mass: 2.44e-6, radius: 0.000040 },
  { id: 'earth', name: 'Tierra', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 1.00, y: 0 }, color: COLORS.EARTH, mass: 3.0e-6, radius: 0.000042 },
  { id: 'mars', name: 'Marte', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 1.52, y: 0 }, color: COLORS.MARS, mass: 3.22e-7, radius: 0.000022 },
  { id: 'jupiter', name: 'Júpiter', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 5.20, y: 0 }, color: COLORS.JUPITER, mass: 0.00095, radius: 0.00047 },
  { id: 'saturn', name: 'Saturno', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 9.58, y: 0 }, color: COLORS.SATURN, mass: 0.00028, radius: 0.00040, hasRings: true, ringRadius: 0.001 },
  { id: 'uranus', name: 'Urano', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 19.2, y: 0 }, color: COLORS.URANO, mass: 0.00004, radius: 0.00017 },
  { id: 'neptune', name: 'Neptuno', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 30.1, y: 0 }, color: COLORS.NEPTUNO, mass: 0.00005, radius: 0.00016 },
  
  // MOONS
  { id: 'moon', name: 'Luna', type: ObjectType.MOON, parentId: 'earth', pos: { x: 1.0026, y: 0 }, color: COLORS.MOON, mass: 3.7e-8, radius: 0.000011 },
  { id: 'io', name: 'Io', type: ObjectType.MOON, parentId: 'jupiter', pos: { x: 5.2028, y: 0 }, color: '#FFF59D', mass: 4.5e-8, radius: 0.000012 },
  { id: 'europa', name: 'Europa', type: ObjectType.MOON, parentId: 'jupiter', pos: { x: 5.2045, y: 0 }, color: '#B0BEC5', mass: 2.4e-8, radius: 0.00001 },
  { id: 'ganymede', name: 'Ganímedes', type: ObjectType.MOON, parentId: 'jupiter', pos: { x: 5.2071, y: 0 }, color: '#90A4AE', mass: 7.4e-8, radius: 0.000017 },
  { id: 'titan', name: 'Titán', type: ObjectType.MOON, parentId: 'saturn', pos: { x: 9.5882, y: 0 }, color: '#FFB300', mass: 6.7e-8, radius: 0.000017 },

  // DWARF PLANETS & BELT
  { id: 'ceres', name: 'Ceres', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 2.77, y: 0 }, color: '#D7CCC8', mass: 4.7e-10, radius: 0.000003 },
  { id: 'pluto', name: 'Plutón', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 39.5, y: 0 }, color: COLORS.PLUTO, mass: 6.5e-9, radius: 0.000007 },
  { id: 'haumea', name: 'Haumea', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 43.1, y: 0 }, color: '#E0E0E0', mass: 2e-9, radius: 0.000005 },
  { id: 'makemake', name: 'Makemake', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 45.7, y: 0 }, color: '#FFAB91', mass: 1.5e-9, radius: 0.000005 },
  { id: 'eris', name: 'Eris', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 67.7, y: 0 }, color: '#ECEFF1', mass: 8.3e-9, radius: 0.000007 },
  { id: 'sedna', name: 'Sedna', type: ObjectType.DWARF_PLANET, parentId: 'sun', pos: { x: 76, y: 20 }, color: '#BF360C', mass: 1.0e-9, radius: 0.000006 }, 

  // --- NEARBY STARS ---
  { id: 'alpha_a', name: 'Alpha Centauri A', type: ObjectType.STAR, pos: { x: 268500, y: 3000 }, color: '#FFF9C4', mass: 1.1, radius: 0.005, isStatic: true },
  { id: 'alpha_b', name: 'Alpha Centauri B', type: ObjectType.STAR, pos: { x: 268500, y: -3000 }, color: '#FFD180', mass: 0.9, radius: 0.004, isStatic: true },
  { id: 'barnard', name: 'Barnard', type: ObjectType.STAR, pos: { x: -600000, y: 100000 }, color: '#FF7043', mass: 0.14, radius: 0.002, isStatic: true },
  { id: 'sirius', name: 'Sirius', type: ObjectType.STAR, pos: { x: 1600000, y: -300000 }, color: '#81D4FA', mass: 2.0, radius: 0.008, isStatic: true },

  // --- EXOPLANET SYSTEMS (EXTREME DISTANCE) ---

  // TOI-700
  { id: 'toi700', name: 'TOI-700', type: ObjectType.STAR, pos: { x: 1100000, y: 300000 }, color: '#FF5722', mass: 0.4, radius: 0.002, isStatic: true },
  { id: 'toi700b', name: 'TOI-700 b', type: ObjectType.EXOPLANET, parentId: 'toi700', pos: { x: 1100000.039, y: 300000 }, color: COLORS.EXO_RED, mass: 1e-6, radius: 0.00003 },
  { id: 'toi700c', name: 'TOI-700 c', type: ObjectType.EXOPLANET, parentId: 'toi700', pos: { x: 1100000.063, y: 300000 }, color: COLORS.EXO_BLUE, mass: 7e-6, radius: 0.00006 },
  { id: 'toi700d', name: 'TOI-700 d', type: ObjectType.EXOPLANET, parentId: 'toi700', pos: { x: 1100000.163, y: 300000 }, color: COLORS.EXO_GREEN, mass: 1.5e-6, radius: 0.000035 },
  { id: 'toi700e', name: 'TOI-700 e', type: ObjectType.EXOPLANET, parentId: 'toi700', pos: { x: 1100000.101, y: 300000 }, color: COLORS.EXO_PURPLE, mass: 1e-6, radius: 0.000032 },

  // LHS 1140
  { id: 'lhs1140', name: 'LHS 1140', type: ObjectType.STAR, pos: { x: 1120000, y: 320000 }, color: '#EF5350', mass: 0.18, radius: 0.001, isStatic: true },
  { id: 'lhs1140b', name: 'LHS 1140 b', type: ObjectType.EXOPLANET, parentId: 'lhs1140', pos: { x: 1120000.093, y: 320000 }, color: COLORS.EXO_BLUE, mass: 6e-6, radius: 0.000042 },
  { id: 'lhs1140c', name: 'LHS 1140 c', type: ObjectType.EXOPLANET, parentId: 'lhs1140', pos: { x: 1120000.026, y: 320000 }, color: COLORS.EXO_HOT, mass: 2e-6, radius: 0.00003 },

  // K2-18
  { id: 'k218', name: 'K2-18', type: ObjectType.STAR, pos: { x: 1140000, y: 340000 }, color: '#FF8A65', mass: 0.5, radius: 0.002, isStatic: true },
  { id: 'k218b', name: 'K2-18 b', type: ObjectType.EXOPLANET, parentId: 'k218', pos: { x: 1140000.159, y: 340000 }, color: '#4FC3F7', mass: 8e-6, radius: 0.00006 },
  { id: 'k218c', name: 'K2-18 c', type: ObjectType.EXOPLANET, parentId: 'k218', pos: { x: 1140000.045, y: 340000 }, color: '#FFB74D', mass: 5e-6, radius: 0.00005 },

  // Kepler-452
  { id: 'kepler452', name: 'Kepler-452', type: ObjectType.STAR, pos: { x: 1160000, y: 360000 }, color: '#FFF176', mass: 1.04, radius: 0.005, isStatic: true },
  { id: 'kepler452b', name: 'Kepler-452 b', type: ObjectType.EXOPLANET, parentId: 'kepler452', pos: { x: 1160001.046, y: 360000 }, color: '#81C784', mass: 5e-6, radius: 0.000045 },

  // HD 209458 (Osiris)
  { id: 'hd209458', name: 'HD 209458', type: ObjectType.STAR, pos: { x: 1180000, y: 380000 }, color: '#FFF59D', mass: 1.1, radius: 0.006, isStatic: true },
  { id: 'hd209458b', name: 'HD 209458 b', type: ObjectType.EXOPLANET, parentId: 'hd209458', pos: { x: 1180000.047, y: 380000 }, color: '#FFD54F', mass: 0.0007, radius: 0.0006, hasTail: true },

  // HD 189733 (Glass Rain)
  { id: 'hd189733', name: 'HD 189733', type: ObjectType.STAR, pos: { x: 1200000, y: 400000 }, color: '#FFB74D', mass: 0.8, radius: 0.004, isStatic: true },
  { id: 'hd189733b', name: 'HD 189733 b', type: ObjectType.EXOPLANET, parentId: 'hd189733', pos: { x: 1200000.031, y: 400000 }, color: '#0288D1', mass: 0.001, radius: 0.0007 },

  // GJ 1214
  { id: 'gj1214', name: 'GJ 1214', type: ObjectType.STAR, pos: { x: 1220000, y: 420000 }, color: '#EF5350', mass: 0.15, radius: 0.001, isStatic: true },
  { id: 'gj1214b', name: 'GJ 1214 b', type: ObjectType.EXOPLANET, parentId: 'gj1214', pos: { x: 1220000.014, y: 420000 }, color: '#90A4AE', mass: 6e-6, radius: 0.00005 },

  // Wolf 1061
  { id: 'wolf1061', name: 'Wolf 1061', type: ObjectType.STAR, pos: { x: 1240000, y: 440000 }, color: '#FF7043', mass: 0.25, radius: 0.001, isStatic: true },
  { id: 'wolf1061b', name: 'Wolf 1061 b', type: ObjectType.EXOPLANET, parentId: 'wolf1061', pos: { x: 1240000.035, y: 440000 }, color: COLORS.EXO_RED, mass: 1e-6, radius: 0.00003 },
  { id: 'wolf1061c', name: 'Wolf 1061 c', type: ObjectType.EXOPLANET, parentId: 'wolf1061', pos: { x: 1240000.084, y: 440000 }, color: COLORS.EXO_BLUE, mass: 4e-6, radius: 0.000045 },
  { id: 'wolf1061d', name: 'Wolf 1061 d', type: ObjectType.EXOPLANET, parentId: 'wolf1061', pos: { x: 1240000.203, y: 440000 }, color: COLORS.EXO_PURPLE, mass: 7e-6, radius: 0.00006 },

  // Kepler-22
  { id: 'kepler22', name: 'Kepler-22', type: ObjectType.STAR, pos: { x: 1260000, y: 460000 }, color: '#FFEE58', mass: 0.97, radius: 0.005, isStatic: true },
  { id: 'kepler22b', name: 'Kepler-22 b', type: ObjectType.EXOPLANET, parentId: 'kepler22', pos: { x: 1260000.849, y: 460000 }, color: '#4CAF50', mass: 3e-5, radius: 0.00008 },

  // New Proxima System (Extended)
  { id: 'proxima_sys', name: 'Proxima Centauri II', type: ObjectType.STAR, pos: { x: 1280000, y: 480000 }, color: '#FF5722', mass: 0.12, radius: 0.001, isStatic: true },
  { id: 'proxima_b', name: 'Proxima b', type: ObjectType.EXOPLANET, parentId: 'proxima_sys', pos: { x: 1280000.0485, y: 480000 }, color: '#8D6E63', mass: 1.3e-6, radius: 0.000035 },
  { id: 'proxima_c', name: 'Proxima c', type: ObjectType.EXOPLANET, parentId: 'proxima_sys', pos: { x: 1280001.489, y: 480000 }, color: '#B0BEC5', mass: 7e-6, radius: 0.00006 },
  { id: 'proxima_d', name: 'Proxima d', type: ObjectType.EXOPLANET, parentId: 'proxima_sys', pos: { x: 1280000.029, y: 480000 }, color: '#FFCC80', mass: 3e-7, radius: 0.00002 },

  // ADDITIONAL FAMOUS EXOPLANETS
  { id: 'hatp7', name: 'HAT-P-7', type: ObjectType.STAR, pos: { x: 1300000, y: 500000 }, color: '#FFF9C4', mass: 1.4, radius: 0.006, isStatic: true },
  { id: 'hatp7b', name: 'HAT-P-7 b', type: ObjectType.EXOPLANET, parentId: 'hatp7', pos: { x: 1300000.038, y: 500000 }, color: '#7E57C2', mass: 0.001, radius: 0.0008 },
  
  { id: 'wasp18', name: 'WASP-18', type: ObjectType.STAR, pos: { x: 1320000, y: 520000 }, color: '#FFF59D', mass: 1.2, radius: 0.005, isStatic: true },
  { id: 'wasp18b', name: 'WASP-18 b', type: ObjectType.EXOPLANET, parentId: 'wasp18', pos: { x: 1320000.020, y: 520000 }, color: '#F06292', mass: 0.01, radius: 0.0009 },

  { id: 'psrb1257', name: 'PSR B1257+12', type: ObjectType.STAR, pos: { x: 1520000, y: 720000 }, color: '#E1F5FE', mass: 1.4, radius: 0.0001, isStatic: true },
  { id: 'psrb1257c', name: 'Poltergeist', type: ObjectType.EXOPLANET, parentId: 'psrb1257', pos: { x: 1520000.360, y: 720000 }, color: '#B39DDB', mass: 1e-5, radius: 0.00005 },
  { id: 'psrb1257d', name: 'Phobetor', type: ObjectType.EXOPLANET, parentId: 'psrb1257', pos: { x: 1520000.460, y: 720000 }, color: '#9575CD', mass: 1e-5, radius: 0.00005 },

  // RE-ADD PREVIOUSLY EXISTING FOR COMPLETENESS (ENSURING NO LOSS)
  { id: 'trappist1', name: 'TRAPPIST-1', type: ObjectType.STAR, pos: { x: 900000, y: 100000 }, color: '#FF3D00', mass: 0.08, radius: 0.001, isStatic: true },
  { id: 'trappist1b', name: 'TRAPPIST-1b', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.011, y: 100000 }, color: COLORS.EXO_RED, mass: 3e-6, radius: 0.00004 },
  { id: 'kepler90', name: 'Kepler-90', type: ObjectType.STAR, pos: { x: 940000, y: 140000 }, color: '#FFEB3B', mass: 1.2, radius: 0.005, isStatic: true },
  { id: 'kepler90h', name: 'Kepler-90h', type: ObjectType.EXOPLANET, parentId: 'kepler90', pos: { x: 940001.010, y: 140000 }, color: '#8BC34A', mass: 0.001, radius: 0.0004 },
  
  { id: 'wasp12', name: 'WASP-12', type: ObjectType.STAR, pos: { x: 15000000, y: 5000000 }, color: '#FFF59D', mass: 1.35, radius: 0.007 },
  { id: 'wasp12b', name: 'WASP-12b', type: ObjectType.EXOPLANET, parentId: 'wasp12', pos: { x: 15000000.023, y: 5000000 }, color: COLORS.WASP12B, mass: 0.0014, radius: 0.0008, isDeformed: true, hasTail: true },
  
  { id: 'j1407', name: 'J1407', type: ObjectType.STAR, pos: { x: -30000000, y: -20000000 }, color: '#FFCC80', mass: 0.9, radius: 0.004 },
  { id: 'j1407b', name: 'J1407b', type: ObjectType.EXOPLANET, parentId: 'j1407', pos: { x: -30000005.0, y: -20000000 }, color: COLORS.J1407B, mass: 0.02, radius: 0.001, hasRings: true, ringRadius: 0.8 },

  { id: 'cancri55', name: '55 Cancri', type: ObjectType.STAR, pos: { x: 45000000, y: -65000000 }, color: '#FFB74D', mass: 0.9, radius: 0.004 },
  { id: 'cancri55e', name: '55 Cancri e', type: ObjectType.EXOPLANET, parentId: 'cancri55', pos: { x: 45000000.0156, y: -65000000 }, color: COLORS.CANCR55E, mass: 2.5e-5, radius: 0.00008, isDiamond: true },
];
