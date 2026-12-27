import test from "node:test";
import assert from "node:assert/strict";
import worker, { lintText, ANTI_SLOP_RULES } from "./worker.js";

test("detects heavy AI slop with exact character offsets", () => {
  const sample = "In today's fast-paced digital landscape, let's dive in and delve into this game-changer. It's not just a tool, it's a seamless tapestry!";
  const res = lintText(sample);
  assert.ok(res.slop_score >= 60, `expected high slop_score, got ${res.slop_score}`);
  assert.ok(res.finding_count >= 5, `expected >=5 findings, got ${res.finding_count}`);
  assert.equal(res.zero_slop_badge, false);

  for (const f of res.findings) {
    assert.equal(sample.slice(f.start, f.end), f.match, `offset mismatch for ${f.rule_id}`);
  }
});

test("gives clean human prose a zero_slop_badge", () => {
  const human = "We fixed the webhook timeout bug by adding an exponential backoff queue and a 5-second socket deadline.";
  const res = lintText(human);
  assert.equal(res.slop_score, 0);
  assert.equal(res.grade, "human");
  assert.equal(res.zero_slop_badge, true);
  assert.equal(res.finding_count, 0);
});

test("Worker HTTP routes & bounds checks", async () => {
  const healthRes = await worker.fetch(new Request("https://example.com/health"));
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.ok, true);
  assert.equal(healthJson.rules_count, ANTI_SLOP_RULES.length);

  const lintRes = await worker.fetch(new Request("https://example.com/lint", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: "We shipped a seamless game-changer to delve into synergy." })
  }));
  assert.equal(lintRes.status, 200);
  const lintJson = await lintRes.json();
  assert.equal(lintJson.ok, true);
  assert.ok(lintJson.finding_count >= 4);

  const badRes = await worker.fetch(new Request("https://example.com/lint", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: 123 })
  }));
  assert.equal(badRes.status, 400);

  const bigRes = await worker.fetch(new Request("https://example.com/lint", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: "a".repeat(50001) })
  }));
  assert.equal(bigRes.status, 413);
});

test("CLI --strict --json exits 1 on slop and 0 on clean prose", async () => {
  const { execFileSync } = await import("node:child_process");
  let slopExit = 0;
  try {
    execFileSync(process.execPath, ["cli.mjs", "--strict", "--json"], {
      input: "Let's delve into this seamless game-changer.",
      encoding: "utf8"
    });
  } catch (err) {
    slopExit = err.status;
    const parsed = JSON.parse(err.stdout);
    assert.ok(parsed.finding_count >= 3);
  }
  assert.equal(slopExit, 1);

  const cleanOut = execFileSync(process.execPath, ["cli.mjs", "--strict", "--json"], {
    input: "We reduced p99 latency from 4.2s to 180ms.",
    encoding: "utf8"
  });
  const cleanJson = JSON.parse(cleanOut);
  assert.equal(cleanJson.finding_count, 0);
});
