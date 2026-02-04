import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { User } from "./User";
import { Courses } from "./Courses";

@Entity()
@Unique(["user", "course"])
export class Enrollments {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.enrollments, { nullable: false })
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Courses, (course) => course.enrollments, { nullable: false })
  @JoinColumn()
  course!: Courses;

  @Column()
  enrolled_at!: Date;
}
