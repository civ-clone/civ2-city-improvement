import {
  ClientRegistry,
  instance as clientRegistryInstance,
} from '@civ-clone/core-client/ClientRegistry';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import PaysUpkeep from '../Rules/PaysUpkeep';
import Player from '@civ-clone/core-player/Player';
import Pollutes from '../Rules/Pollutes';
import isHuman from '@civ-clone/civ2-difficulty/isHuman';

const personOr =
  (RuleType: typeof PaysUpkeep | typeof Pollutes) =>
  (
    player: Player,
    clientRegistry: ClientRegistry = clientRegistryInstance,
    ruleRegistry: RuleRegistry = ruleRegistryInstance
  ): boolean =>
    isHuman(player, clientRegistry) ||
    ruleRegistry.process(RuleType, player).some(Boolean);

/** Whether `player` is charged upkeep: a person, or anyone a `PaysUpkeep` rule says is. */
export const isCharged = personOr(PaysUpkeep);

/** Whether `player`'s cities pollute: a person's, or anyone's a `Pollutes` rule says do. */
export const pollutes = personOr(Pollutes);
