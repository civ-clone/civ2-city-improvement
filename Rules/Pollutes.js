"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pollutes = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
/**
 * Whether the cities of a player who isn't a person pollute as a person's do, and their pollution counts in full toward
 *  global warming: any rule that says yes is enough (`lib/everyone`). In Civilization II only a person's cities
 *  pollute, so this package registers none; `civ2-enhanced` does.
 */
class Pollutes extends Rule_1.default {
}
exports.Pollutes = Pollutes;
exports.default = Pollutes;
//# sourceMappingURL=Pollutes.js.map