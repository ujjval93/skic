import { test } from "node:test";
import assert from "node:assert/strict";
import { announcementWhere } from "../src/lib/announcementFilter";
import { markableClassesWhere } from "../src/lib/classAccess";
import { todayIST, validSchoolDate } from "../src/lib/today";
import { routeAccessMap } from "../src/lib/settings";

test("the school day rolls over at midnight in India", () => {
  assert.equal(todayIST(new Date("2026-01-01T18:29:59Z")), "2026-01-01");
  assert.equal(todayIST(new Date("2026-01-01T18:30:00Z")), "2026-01-02");
});

test("reject impossible dates and future registers", () => {
  assert.equal(validSchoolDate("2024-02-29"), true);
  for (const d of ["2025-02-29", "2025-13-10", "2999-01-01", null, ""]) {
    assert.equal(validSchoolDate(d), false);
  }
});

test("only staff can mark attendance and open student details", () => {
  for (const route of ["/list/attendance/mark", "/list/students/(.*)", "/list/teachers/(.*)", "/list/lessons"]) {
    assert.deepEqual(routeAccessMap[route], ["admin", "teacher"]);
  }
  assert.deepEqual(markableClassesWhere("teacher", "T"), {
    OR: [{ supervisorId: "T" }, { lessons: { some: { teacherId: "T" } } }],
  });
});

test("announcement audience is scoped to the signed-in family", () => {
  assert.deepEqual(announcementWhere("parent", "P"), {
    OR: [{ classId: null }, { class: { students: { some: { parentId: "P" } } } }],
  });
  assert.deepEqual(announcementWhere("student", "S"), {
    OR: [{ classId: null }, { class: { students: { some: { id: "S" } } } }],
  });
  assert.deepEqual(announcementWhere(undefined, "S"), { OR: [] });
  assert.deepEqual(announcementWhere("admin", ""), { OR: [] });
});
