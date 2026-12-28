import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * Whether a player who isn't a person pays its city improvements' upkeep: any rule that says yes is enough
 *  (`lib/everyone`). Civilization II charges only a person, so this package registers none; `civ2-enhanced` does.
 */
export declare class PaysUpkeep extends Rule<[Player], boolean> {}
export default PaysUpkeep;
