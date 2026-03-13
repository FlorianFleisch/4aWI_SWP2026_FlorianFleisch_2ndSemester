import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Classroom, CreateClassroomDto } from '../../models/classroom.model';

@Component({
  selector: 'app-classrooms',
  imports: [FormsModule],
  templateUrl: './classrooms.html',
  styleUrl: './classrooms.css',
})
export class Classrooms {
  name = '';
  size = '';
  seats = 0;
  cynap = false;

  cynapRooms = signal<Classroom[]>([]);
  message = signal('');

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCynapRooms();
  }

  loadCynapRooms(): void {
    this.api.getClassroomsWithCynap().subscribe((rooms) => this.cynapRooms.set(rooms));
  }

  createClassroom(): void {
    if (!this.name.trim() || !this.size.trim() || this.seats <= 0) {
      this.message.set('Bitte alle Felder korrekt ausfüllen.');
      return;
    }

    const dto: CreateClassroomDto = {
      name: this.name.trim(),
      size: this.size.trim(),
      seats: this.seats,
      cynap: this.cynap,
    };

    this.api.createClassroom(dto).subscribe({
      next: (res) => {
        this.message.set(`Klassenraum "${dto.name}" erstellt (ID: ${res.id})`);
        this.resetForm();
        this.loadCynapRooms();
      },
      error: () => this.message.set('Fehler beim Erstellen des Klassenraums.'),
    });
  }

  resetForm(): void {
    this.name = '';
    this.size = '';
    this.seats = 0;
    this.cynap = false;
  }
}
