export const fieldNotes = {
  "checkout-price-discount-regression": {
    title: "Checkout Price and Discount Regression Testing",
    description: "A runnable synthetic checkout exercise for detecting stale totals after quantity changes and discount removal.",
    project: "/projects/grosido-qa-case-study",
    projectLabel: "Grosido checkout QA case study",
    date: "2026-12-20",
    setup: "Use integer minor units. Start with a unit price of 2999 and a fixed credit of 500. One unit costs 2499. Increasing quantity to two yields 5498. Removing the credit yields 5998.",
    lesson: "Assert the total after each mutation so stale pricing cannot pass a test that checks only the final screen. Also test a credit larger than the subtotal and reject fractional minor units. In a real checkout, verify tax and shipping ordering and compare the server-confirmed amount with the displayed amount.",
    first: "function quote",
    last: "function seatFixture",
  },
  "concurrent-api-seat-reservation": {
    title: "Concurrent API Seat Reservation Testing",
    description: "A runnable synthetic API exercise that checks for one successful seat reservation and one conflict when requests compete.",
    project: "/projects/ride-sharing-testing-case-study",
    projectLabel: "Ride Sharing reservation QA case study",
    date: "2026-12-20",
    setup: "Start with one in-memory seat and send two asynchronous attempts together. The order can vary. The expected response set is one 201 and one 409, with subsequent attempts also receiving 409.",
    lesson: "The availability read and update occur in a single synchronous segment. Moving a wait between them can allow two callers to see an available seat. In a real multi-process service, run the test against the actual transaction or uniqueness constraint and assert that exactly one reservation row persists.",
    first: "function seatFixture",
    last: null,
  },
} as const;

export type FieldNoteSlug = keyof typeof fieldNotes;
export const noteSlugs = Object.keys(fieldNotes) as FieldNoteSlug[];
export const notePath = <Slug extends FieldNoteSlug>(slug: Slug) => `/field-notes/${slug}` as const;
