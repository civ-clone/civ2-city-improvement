"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pollutes = exports.isCharged = void 0;
const ClientRegistry_1 = require("@civ-clone/core-client/ClientRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const PaysUpkeep_1 = require("../Rules/PaysUpkeep");
const Pollutes_1 = require("../Rules/Pollutes");
const isHuman_1 = require("@civ-clone/civ2-difficulty/isHuman");
const personOr = (RuleType) => (player, clientRegistry = ClientRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance) => (0, isHuman_1.default)(player, clientRegistry) ||
    ruleRegistry.process(RuleType, player).some(Boolean);
/** Whether `player` is charged upkeep: a person, or anyone a `PaysUpkeep` rule says is. */
exports.isCharged = personOr(PaysUpkeep_1.default);
/** Whether `player`'s cities pollute: a person's, or anyone's a `Pollutes` rule says do. */
exports.pollutes = personOr(Pollutes_1.default);
//# sourceMappingURL=everyone.js.map