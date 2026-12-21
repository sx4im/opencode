import { expect, test } from "bun:test"
import { Schema } from "effect"
import { Form } from "../src/form.js"

test("integer fields reject fractional bounds and defaults", () => {
  const decode = Schema.decodeUnknownSync(Form.IntegerField)
  expect(decode({ key: "n", type: "integer", minimum: -5, maximum: 5, default: -1 })).toEqual({
    key: "n",
    type: "integer",
    minimum: -5,
    maximum: 5,
    default: -1,
  })
  expect(() => decode({ key: "n", type: "integer", minimum: 0.5 })).toThrow()
  expect(() => decode({ key: "n", type: "integer", maximum: 2.5 })).toThrow()
  expect(() => decode({ key: "n", type: "integer", default: 0.5 })).toThrow()
})
