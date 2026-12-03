import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../src/app.js";
import { reset, tasks } from "../src/store.js";

beforeEach(() => reset());

describe("Bug 1 – page 1 must start at the first task", () => {
  it("includes 'Write PRD draft' as the first item on page 1", async () => {
    const res = await request(app).get("/api/tasks?page=1&limit=3");

    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(3);
    expect(res.body.items[0].title).toBe("Write PRD draft");
  });

  it("does not overlap pages", async () => {
    const first = await request(app).get("/api/tasks?page=1&limit=3");
    const second = await request(app).get("/api/tasks?page=2&limit=3");

    expect(second.body.items[0].title).toBe("Buy snacks for meeting");
    expect(first.body.items.map((t) => t.id)).not.toContain(second.body.items[0].id);
  });
});

describe("Bug 2 – search must be case-insensitive", () => {
  it("finds both tasks containing 'write'", async () => {
    const res = await request(app).get("/api/tasks?q=write&limit=20");

    expect(res.body.total).toBe(2);
    expect(res.body.items.map((t) => t.title).sort()).toEqual(["Write PRD draft", "write test plan"]);
  });
});

describe("Bug 3 – the done filter must respect false", () => {
  it("returns only unfinished tasks for ?done=false", async () => {
    const res = await request(app).get("/api/tasks?done=false&limit=20");

    expect(res.body.items.every((t) => t.done === false)).toBe(true);
    expect(res.body.total).toBe(tasks.length);
  });

  it("returns a finished task for ?done=true after it is completed", async () => {
    await request(app).patch("/api/tasks/1").set("x-user-id", "1").send({ done: true });

    const res = await request(app).get("/api/tasks?done=true&limit=20");

    expect(res.body.total).toBe(1);
    expect(res.body.items[0].id).toBe(1);
  });
});

describe("Bug 4 – only the owner can delete", () => {
  it("rejects another user with 403 and keeps the task", async () => {
    const res = await request(app).delete("/api/tasks/1").set("x-user-id", "2");

    expect(res.status).toBe(403);
    expect(tasks.some((t) => t.id === 1)).toBe(true);
  });

  it("allows the owner to delete", async () => {
    const res = await request(app).delete("/api/tasks/1").set("x-user-id", "1");

    expect(res.status).toBe(204);
    expect(tasks.some((t) => t.id === 1)).toBe(false);
  });
});

describe("Bug 5 – tags must not be shared between tasks", () => {
  it("gives a task with no tags an empty list", async () => {
    const withTag = await request(app)
      .post("/api/tasks")
      .set("x-user-id", "1")
      .send({ title: "urgent thing", tags: ["urgent"] });
    const withoutTag = await request(app)
      .post("/api/tasks")
      .set("x-user-id", "1")
      .send({ title: "plain thing" });

    expect(withTag.body.tags).toEqual(["urgent"]);
    expect(withoutTag.body.tags).toEqual([]);
  });

  it("keeps the seed tasks free of tags", async () => {
    await request(app).post("/api/tasks").set("x-user-id", "1").send({ title: "x", tags: ["a"] });

    expect(tasks[0].tags).toEqual([]);
  });
});
