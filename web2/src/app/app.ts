import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, JsonPipe } from '@angular/common';
import { ApiService } from './services/api.service';
import { School, SchoolValues } from './models/school.model';
import { CreateStudentDto, Student } from './models/student.model';
import { Classroom, CreateClassroomDto } from './models/classroom.model';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgFor, NgIf, JsonPipe],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  schools: School[] = [];
  students: Student[] = [];
  classrooms: Classroom[] = [];

  schoolName = '';
  classroomForm: CreateClassroomDto = {
    name: '',
    size: '',
    seats: 25,
    cynap: false,
  };
  studentForm: CreateStudentDto = {
    firstname: '',
    lastname: '',
    gender: 0,
    birthdate: '',
    schoolClass: 0,
    track: 0,
  };

  selectedSchoolIdForValues: number | null = null;
  selectedSchoolIdForStudentAssign: number | null = null;
  selectedStudentIdForSchoolAssign: number | null = null;
  selectedSchoolIdForClassroomAssign: number | null = null;
  selectedClassroomIdForSchoolAssign: number | null = null;
  selectedClassroomIdForStudentAssign: number | null = null;
  selectedStudentIdForClassroomAssign: number | null = null;

  schoolValues: SchoolValues | null = null;
  status = 'Bereit';

  readonly classOptions = [
    { label: 'Class1a', value: 0 },
    { label: 'Class1b', value: 1 },
    { label: 'Class2a', value: 2 },
    { label: 'Class2b', value: 3 },
    { label: 'Class3a', value: 4 },
    { label: 'Class3b', value: 5 },
    { label: 'Class4a', value: 6 },
    { label: 'Class4b', value: 7 },
    { label: 'Class5a', value: 8 },
    { label: 'Class5b', value: 9 },
  ];

  readonly trackOptions = [
    { label: 'WI', value: 0 },
    { label: 'WL', value: 1 },
    { label: 'WM', value: 2 },
    { label: 'WP', value: 3 },
    { label: 'CI', value: 4 },
    { label: 'CB', value: 5 },
    { label: 'CT', value: 6 },
    { label: 'MD', value: 7 },
    { label: 'MP', value: 8 },
  ];

  constructor(private api: ApiService) {
    this.loadSchools();
  }

  loadSchools(): void {
    this.api.getSchools().subscribe({
      next: (schools) => {
        this.schools = schools;
      },
      error: () => {
        this.status = 'Fehler beim Laden der Schools';
      },
    });
  }

  createSchool(): void {
    if (!this.schoolName.trim()) {
      return;
    }

    this.api.createSchool(this.schoolName.trim()).subscribe({
      next: (created) => {
        this.schools = [...this.schools, { id: created.id, name: this.schoolName.trim() }];
        this.status = `School erstellt (ID: ${created.id})`;
        this.schoolName = '';
      },
      error: () => {
        this.status = 'Fehler beim Erstellen der School';
      },
    });
  }

  createClassroom(): void {
    this.api.createClassroom(this.classroomForm).subscribe({
      next: (created) => {
        this.classrooms = [
          ...this.classrooms,
          {
            id: created.id,
            name: this.classroomForm.name,
            size: this.classroomForm.size,
            seats: this.classroomForm.seats,
            cynap: this.classroomForm.cynap,
          },
        ];
        this.status = `Classroom erstellt (ID: ${created.id})`;
        this.classroomForm = { name: '', size: '', seats: 25, cynap: false };
      },
      error: () => {
        this.status = 'Fehler beim Erstellen des Classrooms';
      },
    });
  }

  createStudent(): void {
    this.api.createStudent(this.studentForm).subscribe({
      next: (created) => {
        this.students = [
          ...this.students,
          {
            id: created.id,
            firstname: this.studentForm.firstname,
            lastname: this.studentForm.lastname,
            gender: this.studentForm.gender,
            birthdate: this.studentForm.birthdate,
            age: 0,
            schoolClass: this.studentForm.schoolClass,
            track: this.studentForm.track,
          },
        ];
        this.status = `Student erstellt (ID: ${created.id})`;
        this.studentForm = {
          firstname: '',
          lastname: '',
          gender: 0,
          birthdate: '',
          schoolClass: 0,
          track: 0,
        };
      },
      error: () => {
        this.status = 'Fehler beim Erstellen des Students';
      },
    });
  }

  loadSchoolValues(): void {
    if (this.selectedSchoolIdForValues == null) {
      return;
    }

    this.api.getSchoolValues(this.selectedSchoolIdForValues).subscribe({
      next: (values) => {
        this.schoolValues = values;
        this.status = 'School Values geladen';
      },
      error: () => {
        this.status = 'Fehler beim Laden der School Values';
      },
    });
  }

  addStudentToSchool(): void {
    if (this.selectedSchoolIdForStudentAssign == null || this.selectedStudentIdForSchoolAssign == null) {
      return;
    }

    this.api.addStudentToSchool(this.selectedSchoolIdForStudentAssign, this.selectedStudentIdForSchoolAssign).subscribe({
      next: () => {
        this.status = 'Student wurde zur School hinzugefuegt';
      },
      error: () => {
        this.status = 'Fehler bei Student -> School';
      },
    });
  }

  addClassroomToSchool(): void {
    if (this.selectedSchoolIdForClassroomAssign == null || this.selectedClassroomIdForSchoolAssign == null) {
      return;
    }

    this.api.addClassroomToSchool(this.selectedSchoolIdForClassroomAssign, this.selectedClassroomIdForSchoolAssign).subscribe({
      next: () => {
        this.status = 'Classroom wurde zur School hinzugefuegt';
      },
      error: () => {
        this.status = 'Fehler bei Classroom -> School';
      },
    });
  }

  addStudentToClassroom(): void {
    if (this.selectedClassroomIdForStudentAssign == null || this.selectedStudentIdForClassroomAssign == null) {
      return;
    }

    this.api.addStudentToClassroom(this.selectedClassroomIdForStudentAssign, this.selectedStudentIdForClassroomAssign).subscribe({
      next: () => {
        this.status = 'Student wurde zum Classroom hinzugefuegt';
      },
      error: () => {
        this.status = 'Fehler bei Student -> Classroom';
      },
    });
  }
}
