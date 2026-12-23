import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";
import { resetStore } from "../src/data/bugsStore.js";

describe("Bug Tracker REST API", () => {
  beforeEach(() => {
    resetStore();
  });

  it("GET /api/health returns 200 ok", async () => {
    const res = await request(app).get("/api/health");
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "ok");
  });

  it("GET /api/bugs filters by status, severity, and title query q", async () => {
    const res = await request(app).get("/api/bugs?status=open&severity=critical&q=safari");
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 1);
    assert.equal(res.body[0].id, 1);
  });

  it("POST /api/bugs creates a bug and returns 201", async () => {
    const res = await request(app)
      .post("/api/bugs")
      .send({
        title: "Search input clears on blur",
        description: "Clicking outside search resets input value.",
        severity: "medium",
        status: "open",
        assignee: "Hamza Ali",
        sprint: 1
      });

    assert.equal(res.status, 201);
    assert.equal(res.body.id, 5);
    assert.equal(res.body.title, "Search input clears on blur");
  });

  it("POST /api/bugs returns 400 with field errors for invalid data", async () => {
    const res = await request(app)
      .post("/api/bugs")
      .send({
        title: "Bad",
        severity: "extreme",
        status: "pending",
        sprint: 99
      });

    assert.equal(res.status, 400);
    assert.ok(res.body.errors.title);
    assert.ok(res.body.errors.severity);
    assert.ok(res.body.errors.status);
    assert.ok(res.body.errors.sprint);
  });

  it("GET /api/bugs/:id returns 404 JSON for unknown id", async () => {
    const res = await request(app).get("/api/bugs/999");
    assert.equal(res.status, 404);
    assert.match(res.body.message, /not found/i);
  });

  it("PATCH /api/bugs/:id updates status and returns 200", async () => {
    const res = await request(app)
      .patch("/api/bugs/1")
      .send({ status: "in-progress" });

    assert.equal(res.status, 200);
    assert.equal(res.body.status, "in-progress");
  });

  it("DELETE /api/bugs/:id removes bug and returns 204", async () => {
    const delRes = await request(app).delete("/api/bugs/1");
    assert.equal(delRes.status, 204);

    const getRes = await request(app).get("/api/bugs/1");
    assert.equal(getRes.status, 404);
  });

  it("Unknown route returns 404 JSON instead of HTML", async () => {
    const res = await request(app).get("/api/unknown-endpoint");
    assert.equal(res.status, 404);
    assert.equal(res.type, "application/json");
  });
});
