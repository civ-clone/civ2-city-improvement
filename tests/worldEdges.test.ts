// Global warming's count of the ocean round a tile on a world with edges, one that doesn't wrap
//  (civ-clone/web-renderer#2354), and that a world that wraps is counted as it always was.
import Generator from '@civ-clone/core-world-generator/Generator';
import { Grassland, Ocean } from '@civ-clone/civ2-world/Terrains';
import LandMassRegistry from '@civ-clone/core-world/LandMassRegistry';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Terrain from '@civ-clone/core-terrain/Terrain';
import World from '@civ-clone/core-world/World';
import { expect } from 'chai';
import { oceansAround } from '../lib/globalWarming';

class DrawnGenerator extends Generator {
  #rows: string[];
  #ruleRegistry: RuleRegistry;

  constructor(
    rows: string[],
    ruleRegistry: RuleRegistry,
    options: { [key: string]: any }
  ) {
    super(rows.length, rows[0].length, options);

    this.#rows = rows;
    this.#ruleRegistry = ruleRegistry;
  }

  async generate(): Promise<Terrain[]> {
    return this.#rows
      .join('')
      .split('')
      .map(
        (letter: string): Terrain =>
          new (letter === '~' ? Ocean : Grassland)(this.#ruleRegistry)
      );
  }
}

// A world drawn row by row: `~` is Ocean, anything else Grassland.
const drawWorld = (
  rows: string[],
  options: { [key: string]: any },
  ruleRegistry: RuleRegistry = new RuleRegistry()
): Promise<World> =>
  new World(
    new DrawnGenerator(rows, ruleRegistry, options),
    ruleRegistry,
    new LandMassRegistry()
  ).build();

// Ocean down the east side, land everywhere else.
const rows = ['ggg~', 'ggg~', 'ggg~', 'ggg~', 'ggg~', 'ggg~'];

describe('global warming: the ocean round a tile at the edge of a world', (): void => {
  it("doesn't count off an east or west edge as ocean, on the square grid", async (): Promise<void> => {
    const world = await drawWorld(rows, {
      topologyId: 'square',
      wrapX: false,
      wrapY: false,
    });

    expect(world.wrapsX()).to.be.false;
    expect(world.tileAt(-1, 2)).to.be.null;

    // (0, 2)'s west side is off the map, and the ocean is 3 columns east of it.
    expect(oceansAround(world.get(0, 2))).to.equal(0);
    // (2, 2) has it to the north-east, east and south-east: east and south-east count twice.
    expect(oceansAround(world.get(2, 2))).to.equal(5);
    // (3, 2) is in it: north (once) and south (twice) are ocean, and east of it is off the map.
    expect(oceansAround(world.get(3, 2))).to.equal(3);
    // In the corners, with the top or bottom off the map as well.
    expect(oceansAround(world.get(0, 0))).to.equal(0);
    expect(oceansAround(world.get(3, 5))).to.equal(1);
  });

  it("doesn't count off an east or west edge as ocean, on the staggered isometric grid", async (): Promise<void> => {
    const world = await drawWorld(rows, {
      topologyId: 'staggered-iso',
      wrapX: false,
      wrapY: false,
    });

    expect(world.wrapsX()).to.be.false;
    expect(world.tileAt(-1, 2)).to.be.null;

    // As round the world that wraps (`GOLDEN_ISO`), but for the west column: its west side is off the map, not the
    //  ocean over the seam.
    expect(world.entries().map((tile): number => oceansAround(tile))).to.eql([
      0, 0, 2, 4, 0, 0, 5, 5, 0, 0, 2, 6, 0, 0, 5, 6, 0, 0, 2, 4, 0, 0, 3, 2,
    ]);
  });

  let wrapping: World;

  before(async (): Promise<void> => {
    wrapping = await drawWorld(rows, { topologyId: 'staggered-iso' });
  });

  it('counts round a world that wraps as ever: over the seam east to west, and not past the top or bottom', async (): Promise<void> => {
    const world = await drawWorld(rows, { topologyId: 'square' });

    expect(world.wrapsX()).to.be.true;

    // (0, 2) has the ocean to its north-west, west and south-west, over the seam: south-west counts twice.
    expect(oceansAround(world.get(0, 2))).to.equal(4);
    expect(oceansAround(world.get(2, 2))).to.equal(5);
    expect(oceansAround(world.get(3, 2))).to.equal(3);
    // The top row's north side isn't counted, though the world wraps north to south.
    expect(oceansAround(world.get(0, 0))).to.equal(3);
    expect(oceansAround(world.get(3, 5))).to.equal(1);
    // Every tile, as the release before a world could have edges (0.1.9) counted it.
    expect(world.entries().map((tile): number => oceansAround(tile))).to.eql(
      GOLDEN_SQUARE
    );
    expect(wrapping.entries().map((tile): number => oceansAround(tile))).to.eql(
      GOLDEN_ISO
    );
  });

  it("asks get of a world from a copy of core-world that can't have edges", async (): Promise<void> => {
    const world = await drawWorld(rows, { topologyId: 'square' }),
      tile = world.get(0, 2),
      old = Object.create(world, { tileAt: { value: undefined } }) as World;

    expect(
      oceansAround(Object.create(tile, { map: { value: () => old } }))
    ).to.equal(4);
  });
});

const GOLDEN_SQUARE: number[] = [
    3, 0, 4, 2, 4, 0, 5, 3, 4, 0, 5, 3, 4, 0, 5, 3, 4, 0, 5, 3, 2, 0, 3, 1,
  ],
  GOLDEN_ISO: number[] = [
    3, 0, 2, 4, 1, 0, 5, 5, 4, 0, 2, 6, 1, 0, 5, 6, 4, 0, 2, 4, 1, 0, 3, 2,
  ];
