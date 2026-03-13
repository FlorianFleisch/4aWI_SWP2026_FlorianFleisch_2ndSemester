export interface Student {
  id: number;
  firstname: string;
  lastname: string;
  gender: number;
  birthdate: string;
  age: number;
  schoolClass: number;
  track: number;
}

export interface CreateStudentDto {
  firstname: string;
  lastname: string;
  gender: number;
  birthdate: string;
  schoolClass: number;
  track: number;
}

export const GenderLabels: { [key: number]: string } = {
  0: 'Männlich',
  1: 'Weiblich',
  2: 'Divers',
};

export const SchoolClassLabels: { [key: number]: string } = {
  0: '1a', 1: '1b',
  2: '2a', 3: '2b',
  4: '3a', 5: '3b',
  6: '4a', 7: '4b',
  8: '5a', 9: '5b',
};

export const TrackLabels: { [key: number]: string } = {
  0: 'WI', 1: 'WL', 2: 'WM', 3: 'WP',
  4: 'CI', 5: 'CB', 6: 'CT',
  7: 'MD', 8: 'MP',
};
