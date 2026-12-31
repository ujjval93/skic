"use server";

import { allocateUsernames } from "./studentIdentity";
import * as schemas from "./formValidationSchemas";
import {
  AnnouncementSchema,
  ClassSchema,
  ExamSchema,
  StudentSchema,
  SubjectSchema,
  TeacherSchema,
} from "./formValidationSchemas";
import prisma from "./prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";

type CurrentState = { success: boolean; error: boolean; message?: string };

const denied = { success: false, error: true, message: "Permission denied." };
const invalid = { success: false, error: true, message: "Check the form fields." };

async function actor() {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  return { userId, role: userId ? role : undefined };
}

export const createSubject = async (
  currentState: CurrentState,
  data: SubjectSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.subjectSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  try {
    await prisma.subject.create({
      data: {
        name: data.name,
        teachers: {
          connect: data.teachers.map((teacherId) => ({ id: teacherId })),
        },
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const updateSubject = async (
  currentState: CurrentState,
  data: SubjectSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.subjectSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  try {
    await prisma.subject.update({
      where: {
        id: data.id,
      },
      data: {
        name: data.name,
        teachers: {
          set: data.teachers.map((teacherId) => ({ id: teacherId })),
        },
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const deleteSubject = async (
  currentState: CurrentState,
  data: FormData
) => {
  if ((await actor()).role !== "admin") return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!/^[1-9]\d*$/.test(id)) return invalid;
  try {
    await prisma.subject.delete({
      where: {
        id: parseInt(id),
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const createClass = async (
  currentState: CurrentState,
  data: ClassSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.classSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  try {
    await prisma.class.create({
      data,
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const updateClass = async (
  currentState: CurrentState,
  data: ClassSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.classSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  try {
    await prisma.class.update({
      where: {
        id: data.id,
      },
      data,
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const deleteClass = async (
  currentState: CurrentState,
  data: FormData
) => {
  if ((await actor()).role !== "admin") return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!/^[1-9]\d*$/.test(id)) return invalid;
  try {
    await prisma.class.delete({
      where: {
        id: parseInt(id),
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const createTeacher = async (
  currentState: CurrentState,
  data: TeacherSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.teacherSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.password) return invalid;
  try {
    const client = await clerkClient();
    const user = await client.users.createUser({
      username: data.username,
      password: data.password,
      firstName: data.name,
      lastName: data.surname,
      ...(data.email && { emailAddress: [data.email] }),
      publicMetadata: { role: "teacher" },
    });

    try {
      await prisma.teacher.create({
        data: {
          id: user.id,
          username: data.username,
          name: data.name,
          surname: data.surname,
          email: data.email || null,
          phone: data.phone || null,
          address: data.address,
          img: data.img || null,
          showOnHomepage: data.showOnHomepage,
          qualification: data.qualification || null,
          designation: data.designation || null,
          bloodType: data.bloodType,
          sex: data.sex,
          birthday: data.birthday,
          subjects: {
            connect: data.subjects?.map((subjectId: string) => ({
              id: parseInt(subjectId),
            })),
          },
        },
      });
    } catch (error) {
      await client.users.deleteUser(user.id);
      throw error;
    }

    return { success: true, error: false };
  } catch {
    return { success: false, error: true, message: "Unable to save. Check account and school details." };
  }
};

export const updateTeacher = async (
  currentState: CurrentState,
  data: TeacherSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.teacherSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  if (!(await prisma.teacher.findUnique({ where: { id: data.id } }))) return invalid;
  try {
    const client = await clerkClient();
    await client.users.updateUser(data.id, {
      username: data.username,
      ...(data.password !== "" && { password: data.password }),
      firstName: data.name,
      lastName: data.surname,
    });

    await prisma.teacher.update({
      where: {
        id: data.id,
      },
      data: {
        username: data.username,
        name: data.name,
        surname: data.surname,
        email: data.email || null,
        phone: data.phone || null,
        address: data.address,
        img: data.img || null,
        showOnHomepage: data.showOnHomepage,
        qualification: data.qualification || null,
        designation: data.designation || null,
        bloodType: data.bloodType,
        sex: data.sex,
        birthday: data.birthday,
        subjects: {
          set: data.subjects?.map((subjectId: string) => ({
            id: parseInt(subjectId),
          })),
        },
      },
    });
    return { success: true, error: false };
  } catch {
    return { success: false, error: true, message: "Unable to save. Check account and school details." };
  }
};

export const deleteTeacher = async (
  currentState: CurrentState,
  data: FormData
) => {
  if ((await actor()).role !== "admin") return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!(await prisma.teacher.findUnique({ where: { id: id } }))) return invalid;
  try {
    const client = await clerkClient();
    // Check foreign keys before touching Clerk. Roll back the database
    // deletion if the identity provider rejects the request.
    await prisma.$transaction(async tx => {
      await tx.teacher.delete({ where: { id } });
      await client.users.deleteUser(id);
    }, { timeout: 15000 });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const createStudent = async (
  currentState: CurrentState,
  data: StudentSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.studentSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.password) return invalid;
  try {
    const classItem = await prisma.class.findUnique({
      where: { id: data.classId },
      include: { _count: { select: { students: true } } },
    });

    if (!classItem || classItem.capacity <= classItem._count.students) {
      return { success: false, error: true, message: "Class is full." };
    }

    const [username] = await allocateUsernames(prisma, 1);
    const client = await clerkClient();
    const user = await client.users.createUser({
      username,
      password: data.password,
      firstName: data.name,
      lastName: data.surname,
      ...(data.email && { emailAddress: [data.email] }),
      publicMetadata: { role: "student" },
    });

    try {
      await prisma.student.create({
        data: {
          id: user.id,
          username,
          rollNumber: data.rollNumber || null,
          academicYear: data.academicYear || null,
          name: data.name,
          surname: data.surname,
          email: data.email || null,
          phone: data.phone || null,
          address: data.address,
          img: data.img || null,
          bloodType: data.bloodType,
          sex: data.sex,
          birthday: data.birthday,
          gradeId: classItem.gradeId,
          classId: data.classId,
          parentId: data.parentId,
        },
      });
    } catch (error) {
      await client.users.deleteUser(user.id);
      throw error;
    }

    return { success: true, error: false };
  } catch {
    return { success: false, error: true, message: "Unable to save. Check account and school details." };
  }
};

export const updateStudent = async (
  currentState: CurrentState,
  data: StudentSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.studentSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  const current = await prisma.student.findUnique({
    where: { id: data.id }, select: { registerKey: true },
  });
  if (!current || (current.registerKey && data.password)) return invalid;
  try {
    const target = await prisma.class.findUniqueOrThrow({
      where: { id: data.classId }, select: { gradeId: true },
    });
    if (!current.registerKey) await (await clerkClient()).users.updateUser(data.id, {
      ...(data.password !== "" && { password: data.password }),
      firstName: data.name,
      lastName: data.surname,
    });

    await prisma.student.update({
      where: {
        id: data.id,
      },
      data: {
        rollNumber: data.rollNumber === undefined ? undefined : data.rollNumber || null,
        academicYear: data.academicYear === undefined ? undefined : data.academicYear || null,
        name: data.name,
        surname: data.surname,
        email: data.email || null,
        phone: data.phone || null,
        address: data.address,
        img: data.img || null,
        bloodType: data.bloodType,
        sex: data.sex,
        birthday: data.birthday,
        gradeId: target.gradeId,
        classId: data.classId,
        parentId: data.parentId,
      },
    });
    return { success: true, error: false };
  } catch {
    return { success: false, error: true, message: "Unable to save. Check the roll number, class, session and account details." };
  }
};

export const deleteStudent = async (
  currentState: CurrentState,
  data: FormData
) => {
  if ((await actor()).role !== "admin") return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!(await prisma.student.findUnique({ where: { id: id } }))) return invalid;
  try {
    const client = id.startsWith("register_") ? null : await clerkClient();
    // Check foreign keys before touching Clerk. Roll back the database
    // deletion if the identity provider rejects the request.
    await prisma.$transaction(async tx => {
      await tx.student.delete({ where: { id } });
      await client?.users.deleteUser(id);
    }, { timeout: 15000 });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const createExam = async (
  currentState: CurrentState,
  data: ExamSchema
) => {
  const { role, userId } = await actor();
  if (!userId || (role !== "admin" && role !== "teacher")) return denied;
  const parsed = schemas.examSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (data.endTime <= data.startTime) return invalid;
  if (role === "teacher" && !(await prisma.lesson.findFirst({
    where: { id: data.lessonId, teacherId: userId }, select: { id: true },
  }))) return denied;
  try {
    await prisma.exam.create({
      data: {
        title: data.title,
        startTime: data.startTime,
        endTime: data.endTime,
        lessonId: data.lessonId,
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const updateExam = async (
  currentState: CurrentState,
  data: ExamSchema
) => {
  const { role, userId } = await actor();
  if (!userId || (role !== "admin" && role !== "teacher")) return denied;
  const parsed = schemas.examSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  if (data.endTime <= data.startTime) return invalid;
  if (role === "teacher" && !(await prisma.lesson.findFirst({
    where: { id: data.lessonId, teacherId: userId }, select: { id: true },
  }))) return denied;
  try {
    await prisma.exam.update({
      where: {
        ...(role === "teacher" ? { lesson: { teacherId: userId } } : {}),
        id: data.id,
      },
      data: {
        title: data.title,
        startTime: data.startTime,
        endTime: data.endTime,
        lessonId: data.lessonId,
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const deleteExam = async (
  currentState: CurrentState,
  data: FormData
) => {
  const { role, userId } = await actor();
  if (!userId || (role !== "admin" && role !== "teacher")) return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!/^[1-9]\d*$/.test(id)) return invalid;
  try {
    await prisma.exam.delete({
      where: {
        ...(role === "teacher" ? { lesson: { teacherId: userId } } : {}),
        id: parseInt(id),
      },
    });

    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const createAnnouncement = async (
  currentState: CurrentState,
  data: AnnouncementSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.announcementSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  try {
    await prisma.announcement.create({
      data: {
        title: data.title,
        description: data.description,
        date: data.date,
        classId: data.classId ?? null,
      },
    });
    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const updateAnnouncement = async (
  currentState: CurrentState,
  data: AnnouncementSchema
) => {
  if ((await actor()).role !== "admin") return denied;
  const parsed = schemas.announcementSchema.safeParse(data);
  if (!parsed.success) return invalid;
  data = parsed.data;
  if (!data.id) return invalid;
  try {
    await prisma.announcement.update({
      where: { id: data.id },
      data: {
        title: data.title,
        description: data.description,
        date: data.date,
        classId: data.classId ?? null,
      },
    });
    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};

export const deleteAnnouncement = async (
  currentState: CurrentState,
  data: FormData
) => {
  if ((await actor()).role !== "admin") return denied;
  const id = data.get("id");
  if (typeof id !== "string" || !id) return invalid;
  if (!/^[1-9]\d*$/.test(id)) return invalid;
  try {
    await prisma.announcement.delete({ where: { id: parseInt(id) } });
    return { success: true, error: false };
  } catch {
    return { success: false, error: true };
  }
};