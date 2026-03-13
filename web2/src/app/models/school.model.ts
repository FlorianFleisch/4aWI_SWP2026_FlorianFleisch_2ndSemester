export interface School {
  id: number;
  name: string;
}

export interface SchoolValues {
  numberOfStudents: number;
  numberOfMaleStudents: number;
  numberOfFemaleStudents: number;
  averageAgeOfStudents: number;
  numberOfClassrooms: number;
  classroomsWithCynap: string[];
  classroomsWithNumberOfStudents: { [key: string]: number };
}
