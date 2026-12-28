"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaysUpkeep = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
/**
 * Whether a player who isn't a person pays its city improvements' upkeep: any rule that says yes is enough
 *  (`lib/everyone`). Civilization II charges only a person, so this package registers none; `civ2-enhanced` does.
 */
class PaysUpkeep extends Rule_1.default {
}
exports.PaysUpkeep = PaysUpkeep;
exports.default = PaysUpkeep;
//# sourceMappingURL=PaysUpkeep.js.map