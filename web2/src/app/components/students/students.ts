import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { CreateStudentDto, GenderLabels, SchoolClassLabels, TrackLabels } from '../../models/student.model';

@Component({
  selector: 'app-students',
  imports: [FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  genderLabels = GenderLabels;
  classLabels = SchoolClassLabels;
  trackLabels = TrackLabels;

  genderOptions = Object.entries(GenderLabels).map(([k, v]) => ({ value: +k, label: v }));
  classOptions = Object.entries(SchoolClassLabels).map(([k, v]) => ({ value: +k, label: v }));
  trackOptions = Object.entries(TrackLabels).map(([k, v]) => ({ value: +k, label: v }));

  firstname = '';
  lastname = '';
  gender = 0;
  birthdate = '';
  schoolClass = 0;
  track = 0;

  message = signal('');
  lastCreatedId = signal<number | null>(null);

  constructor(private api: ApiService) {}

  createStudent(): void {
    if (!this.firstname.trim() || !this.lastname.trim() || !this.birthdate) {
      this.message.set('Bitte alle Pflichtfelder ausfüllen.');
      return;
    }

    const dto: CreateStudentDto = {
      firstname: this.firstname.trim(),
      lastname: this.lastname.trim(),
      gender: this.gender,
      birthdate: this.birthdate,
      schoolClass: this.schoolClass,
      track: this.track,
    };

    this.api.createStudent(dto).subscribe({
      next: (res) => {
        this.lastCreatedId.set(res.id);
        this.message.set(`Schüler "${dto.firstname} ${dto.lastname}" erstellt (ID: ${res.id})`);
        this.resetForm();
      },
      error: () => this.message.set('Fehler beim Erstellen des Schülers.'),
    });
  }

  resetForm(): void {
    this.firstname = '';
    this.lastname = '';
    this.gender = 0;
    this.birthdate = '';
    this.schoolClass = 0;
    this.track = 0;
  }
}
