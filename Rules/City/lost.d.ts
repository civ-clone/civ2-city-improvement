import { CityImprovementRegistry } from '@civ-clone/core-city-improvement/CityImprovementRegistry';
import { Engine } from '@civ-clone/core-engine/Engine';
import Lost from '@civ-clone/core-city/Rules/Lost';
export declare const getRules: (
  cityImprovementRegistry?: CityImprovementRegistry,
  engine?: Engine
) => Lost[];
export default getRules;
