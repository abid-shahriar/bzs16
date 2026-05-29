import { useState, useEffect, useCallback } from "react";
import { useStudents } from "@/context/StudentsContext";
import type { Student } from "@/types/student";

export default function DetailedInfo() {
  const { selectedStudent, isModalOpen, closeModal } = useStudents();
  const [cached, setCached] = useState<Student | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen && selectedStudent) {
      setCached(selectedStudent);
      requestAnimationFrame(() => setOpen(true));
    } else if (!isModalOpen) {
      setOpen(false);
    }
  }, [isModalOpen, selectedStudent]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setTimeout(() => closeModal(), 300);
  }, [closeModal]);

  if (!isModalOpen && !open) return null;

  const student = selectedStudent || cached;
  if (!student) return null;

  const details = [
    { label: "Section", value: student.section },
    { label: "Roll", value: String(student.class10Roll) },
    { label: "Blood Group", value: student.bloodGroup },
    { label: "Phone", value: student.phone },
    { label: "Email", value: student.email },
    { label: "University", value: student.university },
    { label: "Subject", value: student.subject },
    { label: "Passion", value: student.passion },
  ];

  return (
    <div className="fixed inset-0 z-50">
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      <div
        className={`absolute inset-y-0 right-0 w-full overflow-y-auto border-l border-neutral-600 bg-neutral-800 shadow-2xl shadow-black/60 transition-all duration-300 ease-out sm:w-[30rem] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-700 hover:text-neutral-100"
          aria-label="Close"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="flex min-h-full flex-col px-6 py-14 sm:px-10">
          <h2 className="mb-8 text-center text-lg font-bold text-neutral-100">
            {student.Name}
          </h2>

          <div className="mx-auto w-full max-w-md space-y-2">
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-neutral-700 bg-neutral-700/30 px-4 py-3"
              >
                <span className="text-xs text-neutral-400">{label}</span>
                <span
                  className={`text-right text-sm font-medium text-neutral-100 ${
                    label === "Email" ? "max-w-[180px] break-all" : ""
                  }`}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={handleClose}
            className="mx-auto mt-8 inline-flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-400 transition-all duration-200 hover:border-neutral-600 hover:text-neutral-100"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 17l-5-5m0 0l5-5m-5 5h12"
              />
            </svg>
            Back to Directory
          </button>
        </div>
      </div>
    </div>
  );
}
