import test from "node:test";
import assert from "node:assert/strict";
import { errorHandler } from "./error-handler";

const run = (error: object) => {
  const out = { status: 0, message: "" };
  const res = {
    status(code: number) {
      out.status = code;
      return this;
    },
    json(body: { message: string }) {
      out.message = body.message;
      return this;
    },
  };

  errorHandler(error as Error, {} as never, res as never, () => {});
  return out;
};

test("server errors do not leak internal details", () => {
  assert.deepEqual(run(new Error("password=123 at db.internal")), {
    status: 500,
    message: "Internal server error",
  });
  assert.equal(run(new SyntaxError("internal")).status, 500);
});

test("bad JSON is still reported to the client", () => {
  assert.deepEqual(run({ type: "entity.parse.failed", status: 400 }), {
    status: 400,
    message: "Invalid JSON body",
  });
});
