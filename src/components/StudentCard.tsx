import { useStudents } from "@/context/StudentsContext";
import DetailedInfo from "./DetailedInfo";
import type { Section, BloodGroup } from "@/types/student";

const SECTIONS: { label: string; value: Section }[] = [
  { label: "All", value: "all" },
  { label: "A", value: "A" },
  { label: "B", value: "B" },
  { label: "C", value: "C" },
  { label: "D", value: "D" },
];

const BLOOD_GROUPS: BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
];

function StudentCardItem({
  name,
  section,
  class10Roll,
  bloodGroup,
  onShowDetails,
}: {
  name: string;
  section: string;
  class10Roll: string | number;
  bloodGroup: string;
  onShowDetails: () => void;
}) {
  return (
    <div className="group rounded-xl border border-neutral-600 bg-neutral-700/60 p-4 transition-all duration-200 hover:border-cyan-600/50 hover:shadow-lg hover:shadow-cyan-900/20">
      <h3 className="mb-2.5 text-base font-bold capitalize text-neutral-100">
        {name}
      </h3>

      <div className="mb-3.5 space-y-1.5">
        <div className="flex items-center gap-3">
          <span className="w-14 text-xs text-neutral-400">Section</span>
          <span className="text-sm font-medium text-neutral-100">{section}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-14 text-xs text-neutral-400">Roll</span>
          <span className="text-sm font-medium text-neutral-100">
            {String(class10Roll)}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-14 text-xs text-neutral-400">Blood</span>
          <span className="text-sm font-medium text-neutral-100">
            {bloodGroup}
          </span>
        </div>
      </div>

      <button
        onClick={onShowDetails}
        className="w-full rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-400 transition-all duration-200 hover:bg-cyan-500 hover:text-white"
      >
        View Details
      </button>
    </div>
  );
}

export default function StudentCard() {
  const {
    filteredStudents,
    isLoading,
    error,
    selectedSection,
    selectedBloodGroup,
    setSearchInput,
    setSelectedSection,
    setSelectedBloodGroup,
    openModal,
  } = useStudents();

  if (error) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center px-4">
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-8 py-8 text-center">
          <p className="text-sm font-semibold text-rose-400">
            Failed to load student data
          </p>
          <p className="mt-2 text-xs text-neutral-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-1 font-display text-xl font-bold text-neutral-100 sm:text-2xl">
          Student Directory
        </h1>
        <p className="text-xs text-neutral-400">
          Browse and search through batch members
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {SECTIONS.map(({ label, value }) => {
            const isActive = value === selectedSection;
            return (
              <button
                key={value}
                onClick={() => setSelectedSection(value)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/25"
                    : "border border-neutral-600 bg-neutral-700 text-neutral-400 hover:border-neutral-500 hover:bg-neutral-600 hover:text-neutral-100"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              placeholder="Search by name..."
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-lg border border-neutral-600 bg-neutral-700 px-3.5 py-2 pl-9 text-xs text-neutral-100 placeholder-neutral-500 transition-all duration-200 focus:border-cyan-500 focus:bg-neutral-600 focus:outline-none focus:ring-0"
            />
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <select
            value={selectedBloodGroup}
            onChange={(e) =>
              setSelectedBloodGroup(e.target.value as BloodGroup)
            }
            className="w-full max-w-[160px] rounded-lg border border-neutral-600 bg-neutral-700 px-3.5 py-2 text-xs text-neutral-100 transition-all duration-200 focus:border-cyan-500 focus:bg-neutral-600 focus:outline-none focus:ring-0"
          >
            <option value="">All Blood Groups</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!isLoading && (
        <p className="mb-6 text-center text-xs text-neutral-400">
          Showing{" "}
          <span className="font-medium text-neutral-200">
            {filteredStudents.length}
          </span>{" "}
          student{filteredStudents.length !== 1 ? "s" : ""}
        </p>
      )}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-xl border border-neutral-600 bg-neutral-700"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStudents.map((student) => (
            <StudentCardItem
              key={student.Name}
              name={student.Name}
              section={student.section}
              class10Roll={student.class10Roll}
              bloodGroup={student.bloodGroup}
              onShowDetails={() => openModal(student)}
            />
          ))}
        </div>
      )}

      {!isLoading && filteredStudents.length === 0 && (
        <div className="flex min-h-[20vh] flex-col items-center justify-center gap-2">
          <p className="text-sm font-medium text-neutral-400">
            No students found
          </p>
          <p className="text-xs text-neutral-500">Try adjusting your filters</p>
        </div>
      )}

      <DetailedInfo />
    </div>
  );
}
