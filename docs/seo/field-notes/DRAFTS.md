# Checkout price and discount regression testing

Synthetic demonstration. The fixture uses fictional prices in integer minor units. Run the companion file with Node's test runner.

Reprice after each cart mutation. With a unit price of 2999 and a fixed voucher of 500, one unit costs 2499. Adding a second unit costs 5498. Removing the voucher costs 5998. An assertion against each intermediate total catches a UI that keeps an old discounted quote after a change.

A fixed credit larger than the subtotal floors the total at zero. Fractional minor units fail validation rather than silently introducing floating-point rounding. In a real system, separately verify voucher eligibility, tax and shipping order, and the amount confirmed by checkout.

[Related Grosido case study](/projects/grosido-qa-case-study)

# Concurrent API seat reservation testing

Synthetic demonstration. Two asynchronous reservation attempts share one in-memory seat. The expected result is one HTTP-style 201 and one 409, in either order. A subsequent request must still receive 409.

The example deliberately keeps the availability check and update in one synchronous segment. Adding an asynchronous boundary between those operations can let both calls observe availability. In a real multi-process service, test against the actual transactional or uniqueness constraint, assert one persisted row, and separately exercise idempotent retries. This fixture exercises the expected response contract within a single process.

[Related Ride Sharing case study](/projects/ride-sharing-testing-case-study)

Run both demonstrations with node --test docs/seo/field-notes/demonstrations.test.mjs.
