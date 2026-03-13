export interface Classroom {
  id: number;
  name: string;
  size: string;
  seats: number;
  cynap: boolean;
}

export interface CreateClassroomDto {
  name: string;
  size: string;
  seats: number;
  cynap: boolean;
}
