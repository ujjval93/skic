"use client";

import {
  deleteAnnouncement,
  deleteClass,
  deleteExam,
  deleteStudent,
  deleteSubject,
  deleteTeacher,
} from "@/lib/actions";
import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
  useActionState,
} from "react";
import { toast } from "react-toastify";
import type { FormContainerProps, RelatedData } from "./FormContainer";

const deleteActionMap: Partial<Record<FormContainerProps["table"], typeof deleteSubject>> = {
  subject: deleteSubject,
  class: deleteClass,
  teacher: deleteTeacher,
  student: deleteStudent,
  exam: deleteExam,

  // Announcement
  announcement: deleteAnnouncement,
};

// USE LAZY LOADING

const TeacherForm = dynamic(() => import("./forms/TeacherForm"), {
  loading: () => <h1>Loading...</h1>,
});

const StudentForm = dynamic(() => import("./forms/StudentForm"), {
  loading: () => <h1>Loading...</h1>,
});

const SubjectForm = dynamic(() => import("./forms/SubjectForm"), {
  loading: () => <h1>Loading...</h1>,
});

const ClassForm = dynamic(() => import("./forms/ClassForm"), {
  loading: () => <h1>Loading...</h1>,
});

const ExamForm = dynamic(() => import("./forms/ExamForm"), {
  loading: () => <h1>Loading...</h1>,
});

// Announcement Form
const AnnouncementForm = dynamic(
  () => import("./forms/AnnouncementForm"),
  {
    loading: () => <h1>Loading...</h1>,
  }
);

const forms: {
  [key: string]: (
    setOpen: Dispatch<SetStateAction<boolean>>,
    type: "create" | "update",
    data?: object,
    relatedData?: RelatedData
  ) => React.JSX.Element;
} = {
  subject: (setOpen, type, data, relatedData) => (
    <SubjectForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),

  class: (setOpen, type, data, relatedData) => (
    <ClassForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),

  teacher: (setOpen, type, data, relatedData) => (
    <TeacherForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),

  student: (setOpen, type, data, relatedData) => (
    <StudentForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),

  exam: (setOpen, type, data, relatedData) => (
    <ExamForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),

  // Announcement
  announcement: (setOpen, type, data, relatedData) => (
    <AnnouncementForm
      type={type}
      data={data}
      setOpen={setOpen}
      relatedData={relatedData}
    />
  ),
};

function ModalContent({ table, type, data, id, relatedData, setOpen, deleteAction }:
  FormContainerProps & {
    relatedData?: RelatedData;
    setOpen: Dispatch<SetStateAction<boolean>>;
    deleteAction: typeof deleteSubject;
  }) {
    const [state, formAction] = useActionState(deleteAction, {
      success: false,
      error: false,
    });

    const router = useRouter();

    useEffect(() => {
      if (state.error) toast.error("Could not delete this record.");
      if (state.success) {
        toast(`${table} has been deleted!`);
        setOpen(false);
        router.refresh();
      }
    }, [state, router, table, setOpen]);

    return type === "delete" && id ? (
      <form action={formAction} className="p-4 flex flex-col gap-4">
        <input type="hidden" name="id" value={id} hidden />

        <span className="text-center font-medium">
          All data will be lost. Are you sure you want to delete this {table}?
        </span>

        <button className="w-max self-center rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200">
          Delete
        </button>
      </form>
    ) : type === "create" || type === "update" ? (
      forms[table] ? (
        forms[table](setOpen, type, data, relatedData)
      ) : (
        <p className="text-center p-4">
          Form for &quot;{table}&quot; is not built yet.
        </p>
      )
    ) : (
      "Form not found!"
    );
}

const FormModal = ({
  table,
  type,
  data,
  id,
  relatedData,
}: FormContainerProps & { relatedData?: RelatedData }) => {
  const size = "h-8 w-8";

  const bgColor =
    type === "create"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : type === "update"
      ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
      : "bg-red-50 text-red-700 hover:bg-red-100";

  const [open, setOpen] = useState(false);

  const deleteAction = deleteActionMap[table];
  if (!deleteAction) return null;

  return (
    <>
      <button
        aria-label={`${type} ${table}`}
        className={`${size} flex items-center justify-center rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 ${bgColor}`}
        onClick={() => setOpen(true)}
      >
        <Image
          src={`/${type}.png`}
          alt=""
          width={16}
          height={16}
        />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/30 p-3 sm:p-5">
          <div
            className="
              relative
              w-full
              max-h-[90vh]
              max-w-5xl
              overflow-y-auto
              rounded-lg
              border
              border-[#E7E5E4]
              bg-white
              shadow-lg
            "
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="
                absolute
                right-3
                top-3
                z-20
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-md
                bg-[#F7F6F2]
                text-slate-600
                transition-colors
                duration-200
                hover:bg-[#E7E5E4]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-200
              "
              aria-label="Close dialog"
            >
              <Image
                src="/close.png"
                alt="Close"
                width={14}
                height={14}
              />
            </button>

            <div className="p-4 sm:p-6 lg:p-7">
              <ModalContent table={table} type={type} id={id} data={data}
                relatedData={relatedData} setOpen={setOpen} deleteAction={deleteAction} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FormModal;