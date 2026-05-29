export interface Student {
  Name: string;
  section: string;
  class10Roll: string | number;
  bloodGroup: string;
  phone: string;
  email: string;
  university: string;
  subject: string;
  passion: string;
  photo: string;
}

export type Section = "all" | "A" | "B" | "C" | "D";

export type BloodGroup =
  | ""
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "O+"
  | "O-"
  | "AB+"
  | "AB-";
