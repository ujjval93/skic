import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRows } from "../src/lib/register";

test("map columns by header, ignore unrelated fields, prefer explicit English class", () => {
  const rows = [
    ["Title"],
    ["Aadhaar", "Class", "Student Name", "Roll No. (Selected Topic)", "Father's Name", "D.O.B", "Remarks"],
    ["Class 1"],
    ["ignored", "1E", "Test", "001", "Parent", "2-3-16", "ignored"],
    ["Class U.K.G"],
    ["ignored", "U.K.G", "Other", "", "Parent"],
  ];
  const result = parseRows(rows);
  assert.equal(result.entries.length, 1);
  const [s] = result.entries;
  assert.equal(s.label, "1E");
  assert.equal(s.roll, "001");
  assert.equal(s.father, "Parent");
  assert.equal(s.birthday?.toISOString().slice(0,10), "2016-03-02");
  assert.ok(!JSON.stringify(result).includes("ignored"));
  assert.equal(parseRows(rows,true).entries[1].label, "UKG");
});

test("legacy bilingual heading, duplicate rolls and ambiguous headers", () => {
  const header = ["SR", "Roll No.", "Name"];
  const rows = [["Class 10B - Girls (English transcription)"], header, [1,2,"Test"]];
  assert.equal(parseRows(rows).entries[0].label, "10B");
  assert.equal(parseRows([...rows,[2,2,"Other"]]).entries.length, 0);
  assert.throws(() => parseRows([[...header, "Student Name"]]));
});
