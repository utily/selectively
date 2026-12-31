const assert = require("node:assert/strict")
const test = require("node:test")

function check({ selectively }) {
	assert.equal(selectively.is({ class: "test" }, { class: "test" }), true)
	assert.equal(selectively.is({ class: "test" }, { class: "other" }), false)
}

test("CommonJS entry point", () => check(require("selectively")))
test("ES module entry point", async () => check(await import("selectively")))
