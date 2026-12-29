import { expect, test } from "@jest/globals";
import PRNG from "./PRNG";
import Perlin from "./Perlin";

// Draw noise and then a few random values, the way a render consumes the PRNG.
function sample(): number[] {
    const values: number[] = [];
    for (let i = 0; i < 5; i++) {
        values.push(Perlin.noise(i * 0.37, i * 0.11, 0.5));
    }
    for (let i = 0; i < 5; i++) {
        values.push(PRNG.random());
    }
    return values;
}

test("reseeding reproduces the sequence of a fresh load of that seed", () => {
    // Fresh load of seed "222": the Perlin table is built from this seed.
    PRNG.seed = "222";
    const fresh = sample();

    // Session that started with another seed and was then reloaded into "222".
    PRNG.seed = "111";
    sample();
    PRNG.seed = "222";
    const afterReload = sample();

    expect(afterReload).toEqual(fresh);
});
