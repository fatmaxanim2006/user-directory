import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers } from "../js/filter.js";

const users = [
  { name: "Aysel Mammadova", email: "aysel@example.com", city: "Baku" },
  { name: "Elvin Hasanov", email: "elvin@example.com", city: "Ganja" },
  { name: "Rashad Guliyev", email: "rashad@example.com", city: "Baku" },
];

test("returns all users when the query is empty", () => {
  assert.equal(filterUsers(users, "").length, 3);
  assert.equal(filterUsers(users, "   ").length, 3);
});

test("filters by name and ignores letter case", () => {
  const result = filterUsers(users, "AYSEL");
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Aysel Mammadova");
});

test("filters by city", () => {
  const result = filterUsers(users, "baku");
  assert.equal(result.length, 2);
});

test("returns an empty array when nothing matches", () => {
  assert.deepEqual(filterUsers(users, "xyz"), []);
});
