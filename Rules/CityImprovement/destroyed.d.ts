import { CityImprovementRegistry } from '@civ-clone/core-city-improvement/CityImprovementRegistry';
import { Engine } from '@civ-clone/core-engine/Engine';
import Destroyed from '@civ-clone/core-city-improvement/Rules/Destroyed';
export declare const getRules: (
  cityImprovementRegistry?: CityImprovementRegistry,
  engine?: Engine
) => Destroyed[];
export default getRules;
