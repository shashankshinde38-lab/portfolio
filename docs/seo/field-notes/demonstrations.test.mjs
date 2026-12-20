import test from "node:test";
import assert from "node:assert/strict";

function quote(subtotal, discount) {
  if (!Number.isSafeInteger(subtotal) || subtotal < 0 ||
      !Number.isSafeInteger(discount) || discount < 0) throw new RangeError("Invalid minor units");
  return subtotal - Math.min(subtotal, discount);
}

test("changing quantity and removing a discount produces a fresh quote", () => {
  assert.equal(quote(2999, 500), 2499);
  assert.equal(quote(5998, 500), 5498);
  assert.equal(quote(5998, 0), 5998);
});
test("credit cannot make totals negative and fractional minor units are rejected", () => {
  assert.equal(quote(199, 500), 0);
  assert.throws(() => quote(1.25, 0), RangeError);
});

function seatFixture() {
  let booked = false;
  return async function reserve() {
    await Promise.resolve();
    if (booked) return 409;
    booked = true;
    return 201;
  };
}
test("two concurrent attempts produce one reservation and one conflict", async () => {
  const reserve = seatFixture();
  const firstPair = await Promise.all([reserve(), reserve()]);
  assert.deepEqual(firstPair.sort((a,b) => a-b), [201, 409]);
  assert.equal(await reserve(), 409);
});
