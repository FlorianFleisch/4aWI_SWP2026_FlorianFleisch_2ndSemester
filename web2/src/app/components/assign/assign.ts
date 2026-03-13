import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { School } from '../../models/school.model';

@Component({
  selector: 'app-assign',
  imports: [FormsModule],
  templateUrl: './assign.html',
  styleUrl: './assign.css',
})
export class Assign implements OnInit {
  schools = signal<School[]>([]);
  message = signal('');

  selectedSchoolId = 0;
  studentId = 0;
  classroomId = 0;

  classroomForStudentId = 0;
  studentForClassroomId = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getSchools().subscribe((s) => this.schools.set(s));
  }

  addStudentToSchool(): void {
    if (!this.selectedSchoolId || !this.studentId) {
      this.message.set('Bitte Schule und Schüler-ID angeben.');
      return;
    }
    this.api.addStudentToSchool(this.selectedSchoolId, this.studentId).subscribe({
      next: () => this.message.set(`Schüler ${this.studentId} zu Schule ${this.selectedSchoolId} hinzugefügt.`),
      error: () => this.message.set('Fehler – Schüler oder Schule nicht gefunden.'),
    });
  }

  addClassroomToSchool(): void {
    if (!this.selectedSchoolId || !this.classroomId) {
      this.message.set('Bitte Schule und Klassenraum-ID angeben.');
      return;
    }
    this.api.addClassroomToSchool(this.selectedSchoolId, this.classroomId).subscribe({
      next: () => this.message.set(`Klassenraum ${this.classroomId} zu Schule ${this.selectedSchoolId} hinzugefügt.`),
      error: () => this.message.set('Fehler – Klassenraum oder Schule nicht gefunden.'),
    });
  }

  addStudentToClassroom(): void {
    if (!this.classroomForStudentId || !this.studentForClassroomId) {
      this.message.set('Bitte Klassenraum-ID und Schüler-ID angeben.');
      return;
    }
    this.api.addStudentToClassroom(this.classroomForStudentId, this.studentForClassroomId).subscribe({
      next: () => this.message.set(`Schüler ${this.studentForClassroomId} zu Klassenraum ${this.classroomForStudentId} hinzugefügt.`),
      error: () => this.message.set('Fehler – Schüler oder Klassenraum nicht gefunden.'),
    });
  }
}
