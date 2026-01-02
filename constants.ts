
import { ObjectType, CelestialObject } from './types';

// Constante gravitacional normalizada para la escala del simulador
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
  EXO_HOT: '#FF8A65',
  TECH: '#00E5FF',
  STARLINK: '#AAFFFF'
};

// Generador de sistemas procedimentales
const generateKeplerSystem = (idBase: string, nameBase: string, startX: number, startY: number, count: number): Partial<CelestialObject>[] => {
  const bodies: Partial<CelestialObject>[] = [];
  const starId = `star_${idBase}`;
  bodies.push({
    id: starId,
    name: nameBase,
    type: ObjectType.STAR,
    pos: { x: startX, y: startY },
    mass: 0.4 + Math.random() * 1.6,
    radius: 0.002 + Math.random() * 0.006,
    color: ['#FFF9C4', '#FFE082', '#FFCC80', '#B3E5FC', '#FFAB91', '#EF9A9A'][Math.floor(Math.random() * 6)],
    isStatic: true
  });

  for (let i = 0; i < count; i++) {
    const pId = `p_${idBase}_${i}`;
    const dist = 0.04 + (i * 0.12) + Math.random() * 0.08;
    bodies.push({
      id: pId,
      name: `${nameBase} ${String.fromCharCode(98 + i)}`,
      type: ObjectType.EXOPLANET,
      parentId: starId,
      pos: { x: startX + dist, y: startY },
      color: [COLORS.EXO_BLUE, COLORS.EXO_RED, COLORS.EXO_PURPLE, COLORS.EXO_GREEN, COLORS.EXO_HOT, '#90A4AE', '#B0BEC5', '#01579B'][Math.floor(Math.random() * 8)],
      mass: 8e-7 + Math.random() * 2e-4,
      radius: 0.000015 + Math.random() * 0.00015
    });
  }
  return bodies;
};

// Generación de 200 exoplanetas adicionales (+ sus estrellas)
const EXTRA_MASSIVE_SYSTEMS: Partial<CelestialObject>[] = [];
for (let j = 0; j < 80; j++) {
    const angle = (j / 80) * Math.PI * 2 + Math.random() * 0.2;
    const dist = 80000000 + Math.random() * 150000000 + (j * 1000000);
    const x = Math.cos(angle) * dist;
    const y = Math.sin(angle) * dist;
    const planetCount = 2 + Math.floor(Math.random() * 3); // Entre 2 y 4 planetas por sistema
    EXTRA_MASSIVE_SYSTEMS.push(...generateKeplerSystem(`massive_${j}`, `HD ${200000 + j}`, x, y, planetCount));
}

// Generación de flota Starlink (50 satélites en órbita terrestre para efecto visual)
const STARLINK_FLEET: Partial<CelestialObject>[] = [];
for (let s = 0; s < 50; s++) {
  const angle = (s / 50) * Math.PI * 2;
  const dist = 0.00008 + (Math.random() * 0.00002);
  STARLINK_FLEET.push({
    id: `starlink_${s}`,
    name: `Starlink-${s}`,
    type: ObjectType.SATELLITE,
    parentId: 'earth',
    pos: { x: 1.0 + Math.cos(angle) * dist, y: Math.sin(angle) * dist },
    color: COLORS.STARLINK,
    mass: 1e-18,
    radius: 0.0000001
  });
}

export const INITIAL_BODIES: Partial<CelestialObject>[] = [
  // --- SISTEMA SOLAR ---
  { id: 'sun', name: 'Sol', type: ObjectType.STAR, pos: { x: 0, y: 0 }, vel: { x: 0, y: 0 }, mass: 1.0, radius: 0.0046, color: COLORS.SUN, isStatic: true },
  { id: 'mercury', name: 'Mercurio', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 0.39, y: 0 }, color: COLORS.MERCURY, mass: 1.66e-7, radius: 0.000016 },
  { id: 'venus', name: 'Venus', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 0.72, y: 0 }, color: COLORS.VENUS, mass: 2.44e-6, radius: 0.000040 },
  { id: 'earth', name: 'Tierra', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 1.00, y: 0 }, color: COLORS.EARTH, mass: 3.0e-6, radius: 0.000042, lifeProgress: 1.0 },
  { id: 'mars', name: 'Marte', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 1.52, y: 0 }, color: COLORS.MARS, mass: 3.22e-7, radius: 0.000022 },
  { id: 'jupiter', name: 'Júpiter', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 5.20, y: 0 }, color: COLORS.JUPITER, mass: 0.00095, radius: 0.00047 },
  { id: 'saturn', name: 'Saturno', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 9.58, y: 0 }, color: COLORS.SATURN, mass: 0.00028, radius: 0.00040, hasRings: true, ringRadius: 0.001 },
  { id: 'uranus', name: 'Urano', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 19.2, y: 0 }, color: COLORS.URANO, mass: 0.00004, radius: 0.00017 },
  { id: 'neptune', name: 'Neptuno', type: ObjectType.PLANET, parentId: 'sun', pos: { x: 30.1, y: 0 }, color: COLORS.NEPTUNO, mass: 0.00005, radius: 0.00016 },
  { id: 'moon', name: 'Luna', type: ObjectType.MOON, parentId: 'earth', pos: { x: 1.0026, y: 0 }, color: COLORS.MOON, mass: 3.7e-8, radius: 0.000011 },
  
  // --- TECNOLOGÍA HUMANA (OBJETOS EN EL ESPACIO) ---
  { id: 'iss', name: 'EEI (ISS)', type: ObjectType.SATELLITE, parentId: 'earth', pos: { x: 1.0003, y: 0 }, color: COLORS.TECH, mass: 1e-12, radius: 0.000002 },
  { id: 'hubble', name: 'Hubble', type: ObjectType.SATELLITE, parentId: 'earth', pos: { x: 1.0005, y: 0.0002 }, color: '#FFFFFF', mass: 1e-13, radius: 0.000001 },
  { id: 'jwst', name: 'James Webb (JWST)', type: ObjectType.SATELLITE, parentId: 'sun', pos: { x: 1.011, y: 0 }, color: '#FFD54F', mass: 1e-13, radius: 0.0000015 },
  { id: 'parker', name: 'Parker Solar Probe', type: ObjectType.PROBE, parentId: 'sun', pos: { x: 0.04, y: 0.02 }, vel: { x: 0, y: 0.15 }, color: '#B0BEC5', mass: 1e-14, radius: 0.000001 },
  { id: 'voyager1', name: 'Voyager 1', type: ObjectType.PROBE, parentId: 'sun', pos: { x: 163.0, y: 40.0 }, vel: { x: 0.0035, y: 0.0008 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'voyager2', name: 'Voyager 2', type: ObjectType.PROBE, parentId: 'sun', pos: { x: -140.0, y: -90.0 }, vel: { x: -0.0031, y: -0.0012 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'newhorizons', name: 'New Horizons', type: ObjectType.PROBE, parentId: 'sun', pos: { x: 58.0, y: 5.0 }, vel: { x: 0.0029, y: 0.0002 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'pioneer10', name: 'Pioneer 10', type: ObjectType.PROBE, parentId: 'sun', pos: { x: -130.0, y: 20.0 }, vel: { x: -0.0025, y: 0.0004 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'pioneer11', name: 'Pioneer 11', type: ObjectType.PROBE, parentId: 'sun', pos: { x: 110.0, y: -60.0 }, vel: { x: 0.0024, y: -0.0003 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'juno', name: 'Juno', type: ObjectType.SATELLITE, parentId: 'jupiter', pos: { x: 5.203, y: 0 }, color: COLORS.TECH, mass: 1e-15, radius: 0.000001 },
  { id: 'mro', name: 'MRO (Marte)', type: ObjectType.SATELLITE, parentId: 'mars', pos: { x: 1.5202, y: 0 }, color: COLORS.TECH, mass: 1e-16, radius: 0.0000008 },
  { id: 'tess', name: 'TESS', type: ObjectType.SATELLITE, parentId: 'earth', pos: { x: 1.002, y: 0.001 }, color: COLORS.TECH, mass: 1e-16, radius: 0.0000008 },
  
  // Flota Starlink (añadida vía spread abajo)
  ...STARLINK_FLEET,

  // --- ALPHA CENTAURI & PROXIMA ---
  { id: 'alpha_a', name: 'Alpha Centauri A', type: ObjectType.STAR, pos: { x: 268500, y: 3000 }, color: '#FFF9C4', mass: 1.1, radius: 0.005, isStatic: true },
  { id: 'proxima', name: 'Proxima Centauri', type: ObjectType.STAR, pos: { x: 268400, y: -5000 }, color: '#FF5252', mass: 0.12, radius: 0.001, isStatic: true },
  { id: 'proxima_b', name: 'Proxima b', type: ObjectType.EXOPLANET, parentId: 'proxima', pos: { x: 268400.048, y: -5000 }, color: COLORS.EXO_BLUE, mass: 3.8e-6, radius: 0.000035, lifeProgress: 0.1 },

  // --- TRAPPIST-1 ---
  { id: 'trappist1', name: 'TRAPPIST-1', type: ObjectType.STAR, pos: { x: 900000, y: 100000 }, color: '#FF3D00', mass: 0.08, radius: 0.001, isStatic: true },
  { id: 'trappist1b', name: 'TRAPPIST-1b', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.011, y: 100000 }, color: COLORS.EXO_RED, mass: 3e-6, radius: 0.00004 },
  { id: 'trappist1c', name: 'TRAPPIST-1c', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.015, y: 100000 }, color: COLORS.EXO_HOT, mass: 4e-6, radius: 0.000042 },
  { id: 'trappist1d', name: 'TRAPPIST-1d', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.022, y: 100000 }, color: COLORS.EXO_PURPLE, mass: 1.2e-6, radius: 0.00003 },
  { id: 'trappist1e', name: 'TRAPPIST-1e', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.029, y: 100000 }, color: COLORS.EXO_BLUE, mass: 2.3e-6, radius: 0.00003, lifeProgress: 0.4 },
  { id: 'trappist1f', name: 'TRAPPIST-1f', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.038, y: 100000 }, color: COLORS.EXO_GREEN, mass: 3.1e-6, radius: 0.000038, lifeProgress: 0.2 },
  { id: 'trappist1g', name: 'TRAPPIST-1g', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.047, y: 100000 }, color: '#90A4AE', mass: 4e-6, radius: 0.00004 },
  { id: 'trappist1h', name: 'TRAPPIST-1h', type: ObjectType.EXOPLANET, parentId: 'trappist1', pos: { x: 900000.062, y: 100000 }, color: '#B0BEC5', mass: 1e-6, radius: 0.000028 },

  // --- SISTEMAS ESPECÍFICOS ---
  { id: 'wasp12', name: 'WASP-12', type: ObjectType.STAR, pos: { x: 15000000, y: 5000000 }, color: '#FFF59D', mass: 1.35, radius: 0.007, isStatic: true },
  { id: 'wasp12b', name: 'WASP-12b', type: ObjectType.EXOPLANET, parentId: 'wasp12', pos: { x: 15000000.023, y: 5000000 }, color: COLORS.WASP12B, mass: 0.0014, radius: 0.0008, isDeformed: true, hasTail: true },
  { id: 'j1407', name: 'J1407', type: ObjectType.STAR, pos: { x: -30000000, y: 10000000 }, color: '#FFB74D', mass: 0.9, radius: 0.004, isStatic: true },
  { id: 'j1407b', name: 'J1407b (Super Saturno)', type: ObjectType.EXOPLANET, parentId: 'j1407', pos: { x: -30000000.3, y: 10000000 }, color: COLORS.J1407B, mass: 0.02, radius: 0.001, hasRings: true, ringRadius: 0.008 },
  { id: 'cancri55', name: '55 Cancri A', type: ObjectType.STAR, pos: { x: 50000000, y: -20000000 }, color: '#FFF176', mass: 0.95, radius: 0.004, isStatic: true },
  { id: 'cancri55e', name: '55 Cancri e (Diamante)', type: ObjectType.EXOPLANET, parentId: 'cancri55', pos: { x: 50000000.015, y: -20000000 }, color: COLORS.CANCR55E, mass: 8.6e-6, radius: 0.00006, isDiamond: true },
  { id: 'kepler186', name: 'Kepler-186', type: ObjectType.STAR, pos: { x: 2000000, y: 2000000 }, color: '#FFAB91', mass: 0.5, radius: 0.002, isStatic: true },
  { id: 'kepler186f', name: 'Kepler-186f', type: ObjectType.EXOPLANET, parentId: 'kepler186', pos: { x: 2000000.4, y: 2000000 }, color: COLORS.EXO_GREEN, mass: 2e-6, radius: 0.00004, lifeProgress: 0.1 },
  { id: 'gliese581', name: 'Gliese 581', type: ObjectType.STAR, pos: { x: -500000, y: 800000 }, color: '#EF9A9A', mass: 0.3, radius: 0.0015, isStatic: true },
  { id: 'gliese581c', name: 'Gliese 581c', type: ObjectType.EXOPLANET, parentId: 'gliese581', pos: { x: -500000.07, y: 800000 }, color: COLORS.EXO_BLUE, mass: 5e-6, radius: 0.00005 },
  { id: 'gliese581e', name: 'Gliese 581e', type: ObjectType.EXOPLANET, parentId: 'gliese581', pos: { x: -500000.03, y: 800000 }, color: COLORS.EXO_RED, mass: 1.9e-6, radius: 0.00003 },
  { id: 'hd189733', name: 'HD 189733', type: ObjectType.STAR, pos: { x: 3000000, y: -4000000 }, color: '#FFE082', mass: 0.8, radius: 0.0035, isStatic: true },
  { id: 'hd189733b', name: 'HD 189733b', type: ObjectType.EXOPLANET, parentId: 'hd189733', pos: { x: 3000000.03, y: -4000000 }, color: '#01579B', mass: 0.0011, radius: 0.0005, isDeformed: true },

  // --- MÁS SISTEMAS PROCEDIMENTALES REALES ---
  ...generateKeplerSystem('k10', 'Kepler-10', 4000000, 2000000, 4),
  ...generateKeplerSystem('k20', 'Kepler-20', -6000000, -1000000, 6),
  ...generateKeplerSystem('k33', 'Kepler-33', 8000000, 5000000, 5),
  ...generateKeplerSystem('k62', 'Kepler-62', -10000000, 2000000, 5),
  ...generateKeplerSystem('k80', 'Kepler-80', 12000000, -3000000, 6),
  ...generateKeplerSystem('k90', 'Kepler-90', 15000000, 8000000, 8),
  ...generateKeplerSystem('k186_ext', 'Kepler-186', 2000000, 2000000, 4),
  ...generateKeplerSystem('k22', 'Kepler-22', -18000000, -12000000, 2),
  ...generateKeplerSystem('k442', 'Kepler-442', 25000000, 0, 1),
  ...generateKeplerSystem('k452', 'Kepler-452', 0, 30000000, 1),
  ...generateKeplerSystem('k1649', 'Kepler-1649', -25000000, 15000000, 2),
  ...generateKeplerSystem('lhs1140', 'LHS 1140', 10000000, 10000000, 2),
  ...generateKeplerSystem('ross128', 'Ross 128', -400000, -400000, 1),
  ...generateKeplerSystem('wolf1061', 'Wolf 1061', 600000, 900000, 3),
  ...generateKeplerSystem('teegarden', 'Estrella de Teegarden', -2000000, 4000000, 2),
  ...generateKeplerSystem('gj667c', 'Gliese 667C', 5000000, -8000000, 5),

  // --- EXPANSIÓN MASIVA (200+ EXOPLANETAS ADICIONALES) ---
  ...EXTRA_MASSIVE_SYSTEMS
];
