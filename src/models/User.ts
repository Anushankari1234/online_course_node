import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { UserRole } from "../shared/utils/userRole";
import { Courses } from "./Courses";
import { Enrollments } from "./Enrollments";
import { Reviews } from "./Reviews";
import { LessonProgress } from "./LessonProgress";
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  rollnum!: number;

  @Column({ nullable: false })
  name!: string;

  @Column({ unique: true, nullable: false })
  email!: string;

  @Column()
  dob!: Date;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role!: UserRole;

  @OneToMany(() => Courses, (course) => course.instructor)
  courses!: Courses[];

  @OneToMany(() => Enrollments, (enrollment) => enrollment.user)
  enrollments!: Enrollments[];

  @OneToMany(() => Reviews, (review) => review.user)
  reviews!: Reviews[];

  @OneToMany(() => LessonProgress, (progress) => progress.user)
  lessonProgress!: LessonProgress[];
}
