import {
  CityImprovementRegistry,
  instance as cityImprovementRegistryInstance,
} from '@civ-clone/core-city-improvement/CityImprovementRegistry';
import {
  Engine,
  instance as engineInstance,
} from '@civ-clone/core-engine/Engine';
import Destroyed from '@civ-clone/core-city-improvement/Rules/Destroyed';
import { Palace } from '../../CityImprovements';
import { capitalDestroyedRules } from '@civ-clone/base-city-improvement-rules/lib/capitalChanged';

// A Palace sold or sabotaged moves its player's capital (civ-clone/web-renderer#460).
export const getRules = (
  cityImprovementRegistry: CityImprovementRegistry = cityImprovementRegistryInstance,
  engine: Engine = engineInstance
): Destroyed[] =>
  capitalDestroyedRules(
    { cityImprovementRegistry, engine },
    { Capital: Palace, idPrefix: 'civ2-city-improvement' }
  );

export default getRules;
