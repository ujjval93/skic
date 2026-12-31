import assert from "node:assert/strict";
import { test } from "node:test";
import { facultyCard, facultyQuery } from "../src/lib/homeFaculty";
import { teacherSchema } from "../src/lib/formValidationSchemas";

const row = {
  name: "Test", surname: "Teacher", qualification: "B.Sc.", designation: "Teacher",
  img: "https://res.cloudinary.com/school/image/upload/v123/photo.jpg",
  subjects: [{ name: "English" }, { name: "Hindi" }],
};

test("only published records and public profile fields reach the faculty directory", () => {
  assert.deepEqual(facultyQuery.where, { showOnHomepage: true });
  assert.deepEqual(Object.keys(facultyQuery.select).sort(),
    ["designation", "img", "name", "qualification", "subjects", "surname"]);
  const privateRecord = { ...row, email: "private@example.com", phone: "private" };
  assert.deepEqual(facultyCard(privateRecord), {
    name: "Test Teacher", photo: row.img, subject: "English, Hindi",
    qualification: row.qualification, designation: row.designation,
  });
  assert.equal(facultyCard({ ...row, img: null }).photo, undefined);
  assert.equal(facultyCard({ ...row, img: "https://example.com/private" }).photo, undefined);
});

test("admin can explicitly publish and hide a teacher profile", () => {
  const fields = teacherSchema.pick({ showOnHomepage: true, qualification: true, designation: true });
  for (const showOnHomepage of [true, false]) {
    const input = { showOnHomepage, qualification: "M.A.", designation: "Teacher" };
    assert.deepEqual(fields.parse(input), input);
  }
  assert.equal(fields.safeParse({showOnHomepage:"false"}).success, false);
});
