import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { School, SchoolValues } from '../../models/school.model';

@Component({
  selector: 'app-schools',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './schools.html',
  styleUrl: './schools.css',
})
export class Schools implements OnInit {
  schools = signal<School[]>([]);
  newSchoolName = '';
  selectedSchool = signal<School | null>(null);
  schoolValues = signal<SchoolValues | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadSchools();
  }

  loadSchools(): void {
    this.api.getSchools().subscribe((s) => this.schools.set(s));
  }

  createSchool(): void {
    if (!this.newSchoolName.trim()) return;
    this.api.createSchool(this.newSchoolName.trim()).subscribe(() => {
      this.newSchoolName = '';
      this.loadSchools();
    });
  }

  selectSchool(school: School): void {
    this.selectedSchool.set(school);
    this.api.getSchoolValues(school.id).subscribe({
      next: (v) => this.schoolValues.set(v),
      error: () => this.schoolValues.set(null),
    });
  }

  getClassEntries(): { key: string; value: number }[] {
    const vals = this.schoolValues();
    if (!vals?.classroomsWithNumberOfStudents) return [];
    return Object.entries(vals.classroomsWithNumberOfStudents).map(([key, value]) => ({
      key,
      value,
    }));
  }
}
