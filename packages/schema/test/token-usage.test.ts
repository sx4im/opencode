import { expect, test } from "bun:test"
import { Schema } from "effect"
import { TokenUsage } from "../src/token-usage.js"

test("totals every token category", () => {
  expect(TokenUsage.total({ input: 1, output: 2, reasoning: 4, cache: { read: 8, write: 16 } })).toBe(31)
})

test("supports zero and large usage totals without rounding", () => {
  expect(TokenUsage.total({ input: 0, output: 0, reasoning: 0, cache: { read: 0, write: 0 } })).toBe(0)
  expect(
    TokenUsage.total({
      input: 1_000_000_000,
      output: 2_000_000_000,
      reasoning: 3,
      cache: { read: 4_000_000_000, write: 5 },
    }),
  ).toBe(7_000_000_008)
})

test("rejects negative and fractional token counts", () => {
  const decode = Schema.decodeUnknownSync(TokenUsage.Info)
  const valid = { input: 1, output: 2, reasoning: 0, cache: { read: 0, write: 0 } }
  expect(decode(valid)).toEqual(valid)
  expect(() => decode({ ...valid, input: -5 })).toThrow()
  expect(() => decode({ ...valid, output: 1.5 })).toThrow()
  expect(() => decode({ ...valid, cache: { read: -1, write: 0 } })).toThrow()
})
