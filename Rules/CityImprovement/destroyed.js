"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const CityImprovementRegistry_1 = require("@civ-clone/core-city-improvement/CityImprovementRegistry");
const Engine_1 = require("@civ-clone/core-engine/Engine");
const CityImprovements_1 = require("../../CityImprovements");
const capitalChanged_1 = require("@civ-clone/base-city-improvement-rules/lib/capitalChanged");
// A Palace sold or sabotaged moves its player's capital (civ-clone/web-renderer#460).
const getRules = (cityImprovementRegistry = CityImprovementRegistry_1.instance, engine = Engine_1.instance) => (0, capitalChanged_1.capitalDestroyedRules)({ cityImprovementRegistry, engine }, { Capital: CityImprovements_1.Palace, idPrefix: 'civ2-city-improvement' });
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=destroyed.js.map