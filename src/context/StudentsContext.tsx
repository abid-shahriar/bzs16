import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import type { Student, Section, BloodGroup } from "@/types/student";

const STUDENTS_URL =
  "https://abid-shahriar.github.io/JSON-files/data/bzs-16-student-info.json";

async function fetchStudents(): Promise<Student[]> {
  const res = await fetch(STUDENTS_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

interface StudentsContextValue {
  filteredStudents: Student[];
  isLoading: boolean;
  error: string | null;
  searchInput: string;
  selectedSection: Section;
  selectedBloodGroup: BloodGroup;
  selectedStudent: Student | null;
  isModalOpen: boolean;
  setSearchInput: (value: string) => void;
  setSelectedSection: (value: Section) => void;
  setSelectedBloodGroup: (value: BloodGroup) => void;
  openModal: (student: Student) => void;
  closeModal: () => void;
}

const StudentsContext = createContext<StudentsContextValue | null>(null);

export function useStudents() {
  const context = useContext(StudentsContext);
  if (!context)
    throw new Error("useStudents must be used within StudentsProvider");
  return context;
}

export function StudentsProvider({ children }: { children: ReactNode }) {
  const {
    data: allStudents = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents,
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const [searchInput, setSearchInput] = useState("");
  const [selectedSection, setSelectedSection] = useState<Section>("all");
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<BloodGroup>("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStudents = useMemo(() => {
    let result = allStudents;

    if (selectedSection !== "all") {
      result = result.filter((s) => s.section === selectedSection);
    }

    if (selectedBloodGroup) {
      result = result.filter(
        (s) => s.bloodGroup.toUpperCase() === selectedBloodGroup,
      );
    }

    if (searchInput.trim()) {
      const query = searchInput.toLowerCase();
      result = result.filter((s) => s.Name.toLowerCase().includes(query));
    }

    return result;
  }, [allStudents, selectedSection, selectedBloodGroup, searchInput]);

  const openModal = useCallback((student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedStudent(null);
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen, closeModal]);

  return (
    <StudentsContext.Provider
      value={{
        filteredStudents,
        isLoading,
        error: error ? error.message : null,
        searchInput,
        selectedSection,
        selectedBloodGroup,
        selectedStudent,
        isModalOpen,
        setSearchInput,
        setSelectedSection,
        setSelectedBloodGroup,
        openModal,
        closeModal,
      }}
    >
      {children}
    </StudentsContext.Provider>
  );
}
