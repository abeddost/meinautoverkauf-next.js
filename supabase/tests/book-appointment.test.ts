// deno test --node-modules-dir=none --allow-env supabase/tests/book-appointment.test.ts
// The handler runs in-process. No database or email traffic is allowed.
import { strict as assert } from "node:assert";

Deno.test("booking handles partial prices, retries and conflicting or inactive appointments", async () => {
  const originalServe = Deno.serve;
  const originalFetch = globalThis.fetch;
  const env = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "RESEND_API_KEY"].map((key) =>
    [key, Deno.env.get(key)] as const
  );
  try {
    let run!: (req: Request) => Promise<Response>;
    Deno.serve = ((h: typeof run) => {
      run = h;
    }) as unknown as typeof Deno.serve;
    Deno.env.set("SUPABASE_URL", "https://fake.invalid");
    Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "fake");
    Deno.env.set("RESEND_API_KEY", "fake");
    const mails: string[] = [];
    const appointments = new Map();
    let updates = 0, logs = 0, rateHits = 0;
    globalThis.fetch = async (req, opts) => {
      const uri = new URL(req instanceof Request ? req.url : req);
      const path = uri.pathname.split("/").pop();
      const method = opts?.method || "GET";
      const respond = (data: unknown, status = 200) => Response.json(data, { status });
      if (path === "rate_limit_events") {
        if (method === "HEAD") {
          return new Response(null, { status: 200, headers: { "content-range": "*/0" } });
        }
        if (method === "POST") rateHits++;
        return respond([]);
      }
      if (path === "estimations") {
        if (method === "PATCH") {
          updates++;
          return respond([]);
        }
        const id = uri.searchParams.get("id")?.slice(3);
        return respond({
          id,
          brand: "BMW",
          model: "3er",
          estimated_price: id === "partial" ? null : 15000,
          price_min: id === "partial" ? null : 13900,
          price_max: id === "partial" ? null : 16000,
          first_name: "Test",
          last_name: "Test",
          email: "fake@example.com",
          explanation: null,
          market_trend: null,
        });
      }
      if (path === "appointments") {
        if (method === "POST") {
          const payload = JSON.parse(String(opts?.body));
          if (appointments.has(payload.estimation_id)) return respond({ code: "23505" }, 409);
          const row = { ...payload, id: "appointment-" + payload.estimation_id };
          appointments.set(payload.estimation_id, row);
          return respond({ id: row.id }, 201);
        }
        const row = appointments.get(uri.searchParams.get("estimation_id")?.slice(3));
        return respond(row ? [row] : []);
      }
      if (path === "estimation_photos") return respond([]);
      if (path === "emails") {
        mails.push(JSON.parse(String(opts?.body)).html);
        return respond({ id: "fake" });
      }
      if (path === "email_log") {
        logs++;
        return respond([]);
      }
      throw Error("Unexpected mocked request " + path);
    };
    await import("../functions/book-appointment/index.ts");
    const base = {
      estimationId: "partial",
      preferredDate: "2027-01-21",
      preferredTime: "11:00",
      deliveryType: "bring_car",
      bringLocation: "wiesbaden",
    };
    const book = async (patch = {}) => {
      const r = await run(
        new Request("https://fake.invalid/", {
          method: "POST",
          body: JSON.stringify({ ...base, ...patch }),
        }),
      );
      return [r.status, await r.json()] as const;
    };
    const first = await book();
    assert.equal(first[0], 200);
    assert.equal(first[1].appointmentId, "appointment-partial");
    assert.equal(mails.length, 2);
    assert.ok(mails.every((m) => !m.includes("null") && !m.includes("0 EUR")));
    assert.deepEqual(await book(), first);
    for (
      const patch of [{ preferredTime: "10:00" }, { preferredDate: "2027-02-01" }, {
        bringLocation: "bodenheim",
      }, { deliveryType: "pickup", bringLocation: undefined }]
    ) {
      const [status, data] = await book(patch);
      assert.equal(status, 409);
      assert.equal(data.code, "appointment_already_exists");
    }
    appointments.get("partial").archived_at = "now";
    assert.equal((await book())[0], 409);
    appointments.get("partial").archived_at = null;
    appointments.get("partial").deleted_at = "now";
    assert.equal((await book())[0], 409);
    assert.equal(updates, 1);
    assert.equal(mails.length, 2);
    assert.equal(logs, 2);
    assert.equal(rateHits, 1);
    const double = await Promise.all([book({ estimationId: "full" }), book({ estimationId: "full" })]);
    assert.deepEqual(double[0], double[1]);
    assert.equal(double[0][0], 200);
    assert.equal(appointments.size, 2);
    assert.equal(mails.length, 4);
    assert.equal(logs, 4);
    assert.equal(updates, 2);
    assert.equal(rateHits, 2);
    assert.ok(mails[3].includes("15.000 EUR"));
  } finally {
    globalThis.fetch = originalFetch;
    Deno.serve = originalServe;
    for (const [key, value] of env) {
      if (value === undefined) Deno.env.delete(key);
      else Deno.env.set(key, value);
    }
  }
});
