import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const output = new URL("../dist/", import.meta.url);
const page = await readFile(new URL("index.html", output), "utf8");

test("publishes the full navigation and a 100–150 word introduction", () => {
  const nav = page.match(/<nav id="navigation"[\s\S]*?<\/nav>/)[0];
  const targets = [...nav.matchAll(/href="#([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(targets, [
    "home",
    "projects",
    "about",
    "skills",
    "experience",
    "achievements",
    "contact",
  ]);
  assert.deepEqual(
    [
      ...page.matchAll(
        /id="(home|projects|about|skills|experience|achievements|contact)"/g,
      ),
    ].map((match) => match[1]),
    targets,
  );
  for (const target of targets)
    assert.equal(
      [...page.matchAll(new RegExp(`id="${target}"`, "g"))].length,
      1,
    );
  const intro = page.match(/<p class="intro">([^<]+)/)[1];
  const wordCount = intro.trim().split(/\s+/).length;
  assert.ok(
    wordCount >= 100 && wordCount <= 150,
    `Introduction has ${wordCount} words`,
  );
  assert.equal([...page.matchAll(/<h1[ >]/g)].length, 1);
  const summary = page
    .match(/<p class="summary">([^<]+)/)[1]
    .trim()
    .split(/\s+/).length;
  assert.ok(
    summary >= 30 && summary <= 50,
    `Hero summary has ${summary} words`,
  );
  assert.match(page, /href="mailto:daguiso\.ian@gmail\.com"/);
});

test("all local assets resolve and private material is excluded", async () => {
  for (const [, href] of page.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
    await access(new URL(href, output));
  }
  const paths = await readdir(output, { recursive: true });
  assert.ok(
    paths.every(
      (path) =>
        !/(?:\.env|\.git|\.zip|euthenics|download|checklist)/i.test(path),
    ),
  );
  assert.doesNotMatch(page, /TODO|mongodb\+srv:|\b09\d{9}\b|\bBuyo\b/);
  assert.doesNotMatch(page, /rent-a-ride-albay/);
});
