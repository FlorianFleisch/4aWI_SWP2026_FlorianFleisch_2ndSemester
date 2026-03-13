import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  studentCount = signal(0);
  maleCount = signal(0);
  femaleCount = signal(0);
  averageAge = signal(0);
  classroomCount = signal(0);
  classCount = signal(0);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.api.getStudentCount().subscribe((c) => this.studentCount.set(c));
    this.api.getGenderCount().subscribe((g) => {
      this.maleCount.set(g.male);
      this.femaleCount.set(g.female);
    });
    this.api.getAverageAge().subscribe((a) => this.averageAge.set(Math.round(a * 10) / 10));
    this.api.getClassroomCount().subscribe((c) => this.classroomCount.set(c));
    this.api.getClassCount().subscribe((c) => this.classCount.set(c));
  }
}
