import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * Whether the cities of a player who isn't a person pollute as a person's do, and their pollution counts in full toward
 *  global warming: any rule that says yes is enough (`lib/everyone`). In Civilization II only a person's cities
 *  pollute, so this package registers none; `civ2-enhanced` does.
 */
export declare class Pollutes extends Rule<[Player], boolean> {}
export default Pollutes;
