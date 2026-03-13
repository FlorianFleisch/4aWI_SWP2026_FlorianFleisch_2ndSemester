import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { School, SchoolValues } from '../models/school.model';
import { Student, CreateStudentDto } from '../models/student.model';
import { Classroom, CreateClassroomDto } from '../models/classroom.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  // --- Schools ---
  getSchools(): Observable<School[]> {
    return this.http.get<School[]>(`${this.baseUrl}/schools`);
  }

  createSchool(name: string): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.baseUrl}/schools`, { name });
  }

  getSchoolValues(schoolId: number): Observable<SchoolValues> {
    return this.http.get<SchoolValues>(`${this.baseUrl}/schools/${schoolId}/values`);
  }

  addStudentToSchool(schoolId: number, studentId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/schools/${schoolId}/students/${studentId}`, {});
  }

  addClassroomToSchool(schoolId: number, classroomId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/schools/${schoolId}/classrooms/${classroomId}`, {});
  }

  getFemalePercentageInSchoolClass(schoolId: number, className: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/schools/${schoolId}/classes/${className}/female-percentage`);
  }

  canClassFitInSchoolRoom(schoolId: number, roomId: number, className: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/schools/${schoolId}/classrooms/${roomId}/can-fit/${className}`);
  }

  // --- Students ---
  getStudentCount(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/students/count`);
  }

  getGenderCount(): Observable<{ male: number; female: number }> {
    return this.http.get<{ male: number; female: number }>(`${this.baseUrl}/students/gender-count`);
  }

  getAverageAge(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/students/average-age`);
  }

  createStudent(dto: CreateStudentDto): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.baseUrl}/students`, dto);
  }

  // --- Classrooms ---
  getClassroomCount(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/classrooms/count`);
  }

  getClassroomsWithCynap(): Observable<Classroom[]> {
    return this.http.get<Classroom[]>(`${this.baseUrl}/classrooms/with-cynap`);
  }

  createClassroom(dto: CreateClassroomDto): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.baseUrl}/classrooms`, dto);
  }

  addStudentToClassroom(classroomId: number, studentId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/classrooms/${classroomId}/students/${studentId}`, {});
  }

  // --- Classes ---
  getClassCount(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/classes/count`);
  }

  getClassStudentCounts(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/classes/student-counts`);
  }

  getFemalePercentageInClass(className: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/classes/${className}/female-percentage`);
  }

  canClassFitInRoom(className: string, roomId: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/classes/${className}/can-fit/${roomId}`);
  }
}
