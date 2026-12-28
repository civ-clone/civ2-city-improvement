import { ClientRegistry } from '@civ-clone/core-client/ClientRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Player from '@civ-clone/core-player/Player';
/** Whether `player` is charged upkeep: a person, or anyone a `PaysUpkeep` rule says is. */
export declare const isCharged: (
  player: Player,
  clientRegistry?: ClientRegistry,
  ruleRegistry?: RuleRegistry
) => boolean;
/** Whether `player`'s cities pollute: a person's, or anyone's a `Pollutes` rule says do. */
export declare const pollutes: (
  player: Player,
  clientRegistry?: ClientRegistry,
  ruleRegistry?: RuleRegistry
) => boolean;
