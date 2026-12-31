import { z } from "zod";

export const subjectSchema = z.object({
  id: z.coerce.number().optional(),
  name: z.string().min(1, { message: "Subject name is required!" }),
  teachers: z.array(z.string()), //teacher ids
});

export type SubjectSchema = z.infer<typeof subjectSchema>;

export const classSchema = z.object({
  id: z.coerce.number().optional(),
  name: z.string().min(1, { message: "Subject name is required!" }),
  capacity: z.coerce.number().min(1, { message: "Capacity name is required!" }),
  gradeId: z.coerce.number().min(1, { message: "Grade name is required!" }),
  supervisorId: z.coerce.string().optional(),
});

export type ClassSchema = z.infer<typeof classSchema>;

export const teacherSchema = z.object({
  id: z.string().optional(),

  username: z
    .string()
    .min(1, { message: "Username is required!" })
    .min(3, {
      message: "Username must be at least 3 characters long!",
    })
    .max(20, {
      message: "Username must be at most 20 characters long!",
    }),

  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long!",
    }).or(z.literal("")),

  name: z
    .string()
    .min(1, { message: "First name is required!" }),

  surname: z
    .string()
    .min(1, { message: "Last name is required!" }),

  email: z
    .string()
    .min(1, { message: "Email is required!" })
    .email({ message: "Invalid email address!" }),

  phone: z
    .string()
    .min(10, {
      message: "Phone number must be at least 10 digits!",
    })
    .max(15, {
      message: "Phone number must be at most 15 digits!",
    }),

  address: z
    .string()
    .min(1, { message: "Address is required!" }),

  img: z.string().optional(),
  qualification: z.string().trim().max(120).optional(),
  designation: z.string().trim().max(80).optional(),
  showOnHomepage: z.boolean().optional(),

  bloodType: z
    .string()
    .min(1, { message: "Blood Type is required!" }),

  birthday: z.coerce.date({
    message: "Birthday is required!",
  }),

  sex: z.enum(["MALE", "FEMALE"], {
    message: "Sex is required!",
  }),

  subjects: z
    .array(z.string())
    .min(1, {
      message: "Please select at least one subject!",
    }),
});

export type TeacherSchema = z.infer<typeof teacherSchema>;

export const studentSchema = z.object({
  id: z.string().optional(),
  rollNumber: z.string().trim().regex(/^\d{0,12}$/, "Use up to 12 digits").nullish(),
  academicYear: z.string().trim().refine(v => !v || (/^\d{4}-\d{4}$/.test(v) &&
    Number(v.slice(5)) === Number(v.slice(0, 4)) + 1), "Use a session like 2026-2027").nullish(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long!" })
    .optional()
    .or(z.literal("")),
  name: z.string().min(1, { message: "First name is required!" }),
  surname: z.string(),
  email: z
    .string()
    .email({ message: "Invalid email address!" })
    .optional()
    .or(z.literal("")),
  phone: z.string().optional(),
  address: z.string(),
  img: z.string().optional(),
  bloodType: z.string().transform(v => v || null).nullable(),
  birthday: z.union([z.literal("").transform(() => null), z.coerce.date()]).nullable(),
  sex: z.enum(["MALE", "FEMALE", ""]).transform(v => v || null).nullable(),
  classId: z.coerce.number().min(1, { message: "Class is required!" }),
  parentId: z.string().transform(v => v || null).nullable(),
});

export type StudentSchema = z.infer<typeof studentSchema>;

export const examSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().min(1, { message: "Title name is required!" }),
  startTime: z.coerce.date({ message: "Start time is required!" }),
  endTime: z.coerce.date({ message: "End time is required!" }),
  lessonId: z.coerce.number({ message: "Lesson is required!" }),
});

export type ExamSchema = z.infer<typeof examSchema>;


export const announcementSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().min(1, { message: "Title is required!" }),
  description: z.string().min(1, { message: "Description is required!" }),
  date: z.coerce.date({ message: "Valid date is required!" }),
  classId: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.coerce.number().optional().nullable()
  ),
});

export type AnnouncementSchema = z.infer<typeof announcementSchema>;