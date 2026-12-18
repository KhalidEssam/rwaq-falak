import { strict as assert } from "node:assert";
import { test } from "node:test";
import redirect from "./index.mjs";

for (const origin of ["http://rwaq.app", "http://www.rwaq.app", "https://www.rwaq.app"]) {
  test(`permanent HTTPS redirect from ${origin}`, () => {
    for (const path of ["/", "/products?a=1&a=a%2Fb", "//example.com/path", "/brand/falak-lockup.svg"]) {
      const response = redirect.fetch(new Request(origin + path));
      assert.equal(response.status, 308);
      assert.equal(response.headers.get("location"), "https://rwaq.app" + path);
    }
  });
}
