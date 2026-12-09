import { High, Low } from '@civ-clone/core-rule/Priorities';
import Captured from '@civ-clone/core-city/Rules/Captured';
import City from '@civ-clone/core-city/City';
import CityImprovementRegistry from '@civ-clone/core-city-improvement/CityImprovementRegistry';
import Effect from '@civ-clone/core-rule/Effect';
import Engine from '@civ-clone/core-engine/Engine';
import { Palace } from '../CityImprovements';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import captured from '../Rules/City/captured';
import cityDestroyed from '../Rules/City/destroyed';
import cityLost from '../Rules/City/lost';
import { expect } from 'chai';
import { generateTile } from '@civ-clone/core-world/tests/lib/buildWorld';
import improvementCreated from '../Rules/CityImprovement/created';
import improvementDestroyed from '../Rules/CityImprovement/destroyed';

// Compared by id: a failing deep comparison of a `City` would walk its whole world.
const ids = (...objects: ({ id(): string } | null)[]): (string | null)[] =>
  objects.map((object) => object?.id() ?? null);

// civ-clone/web-renderer#460: `palace:changed (player, from, to)`, once for each change of a civilization's capital,
//  through civ2's own rules: a new Palace moves the capital, a capture takes it, a destroyed city's improvements go.
describe('palace:changed', (): void => {
  const setUp = async ({ razeFirst }: { razeFirst?: boolean } = {}) => {
    const ruleRegistry = new RuleRegistry(),
      cityImprovementRegistry = new CityImprovementRegistry(),
      engine = new Engine(),
      told: (string | null)[][] = [],
      player = new Player(ruleRegistry),
      cityOf = async (owner: Player): Promise<City> =>
        new City(owner, await generateTile(ruleRegistry), 'city', ruleRegistry);

    engine.on(
      'palace:changed',
      (who: Player, from: City | null, to: City | null): void => {
        told.push(ids(who, from, to));
      }
    );

    ruleRegistry.register(
      ...improvementCreated(cityImprovementRegistry, engine),
      ...improvementDestroyed(cityImprovementRegistry, engine),
      // Only the rule that takes the Palace: the escape and the other losses ask about the world.
      ...captured({ cityImprovementRegistry }).filter(
        (rule) => rule.id() === 'civ2-city-improvement:city/captured/palace'
      ),
      ...cityDestroyed(cityImprovementRegistry),
      ...cityLost(cityImprovementRegistry, engine)
    );

    if (razeFirst !== undefined) {
      ruleRegistry.register(
        new Captured(
          razeFirst ? new High() : new Low(),
          new Effect((city: City): void => city.destroy())
        )
      );
    }

    const capital = await cityOf(player),
      other = await cityOf(player);

    new Palace(capital, ruleRegistry);

    return {
      capital,
      cityImprovementRegistry,
      other,
      player,
      ruleRegistry,
      told,
    };
  };

  it('is told when a first Palace is built, and once, old to new, when one is built elsewhere', async (): Promise<void> => {
    const { capital, other, player, ruleRegistry, told } = await setUp();

    new Palace(other, ruleRegistry);

    expect(told).to.deep.equal([
      ids(player, null, capital),
      ids(player, capital, other),
    ]);
  });

  it('is told once when the Palace is sold or sabotaged', async (): Promise<void> => {
    const { capital, cityImprovementRegistry, player, told } = await setUp(),
      [palace] = cityImprovementRegistry.getByType(Palace);

    told.length = 0;
    palace.destroy();
    palace.destroy();

    expect(told).to.deep.equal([ids(player, capital, null)]);
  });

  it('is told for the old owner, never the capturer, when the capital is captured', async (): Promise<void> => {
    const { capital, player, ruleRegistry, told } = await setUp();

    told.length = 0;
    capital.capture(new Player(ruleRegistry));

    expect(told).to.deep.equal([ids(player, capital, null)]);
  });

  [true, false].forEach((razeFirst: boolean): void => {
    it(`is told once, for the old owner, when the capital is razed in its capture ${
      razeFirst ? 'before' : 'after'
    } its Palace is taken`, async (): Promise<void> => {
      const { capital, player, ruleRegistry, told } = await setUp({
        razeFirst,
      });

      told.length = 0;
      capital.capture(new Player(ruleRegistry));

      expect(capital.destroyed()).true;
      expect(told).to.deep.equal([ids(player, capital, null)]);
    });
  });

  it('is told when the capital is destroyed, starved or razed, by nobody', async (): Promise<void> => {
    const { capital, player, told } = await setUp();

    told.length = 0;
    capital.destroy();

    expect(told).to.deep.equal([ids(player, capital, null)]);
  });
});
