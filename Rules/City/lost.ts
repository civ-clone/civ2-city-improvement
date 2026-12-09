import {
  CityImprovementRegistry,
  instance as cityImprovementRegistryInstance,
} from '@civ-clone/core-city-improvement/CityImprovementRegistry';
import {
  Engine,
  instance as engineInstance,
} from '@civ-clone/core-engine/Engine';
import Lost from '@civ-clone/core-city/Rules/Lost';
import { Palace } from '../../CityImprovements';
import { capitalLostRules } from '@civ-clone/base-city-improvement-rules/lib/capitalChanged';

// A capital lost with its city, captured or destroyed, is told for its old owner (civ-clone/web-renderer#460).
export const getRules = (
  cityImprovementRegistry: CityImprovementRegistry = cityImprovementRegistryInstance,
  engine: Engine = engineInstance
): Lost[] =>
  capitalLostRules(
    { cityImprovementRegistry, engine },
    { Capital: Palace, idPrefix: 'civ2-city-improvement' }
  );

export default getRules;
