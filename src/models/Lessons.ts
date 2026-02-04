import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Courses } from "./Courses";
import { LessonProgress } from "./LessonProgress";

@Entity()
export class Lessons {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  lesson_title!: string;

  @Column()
  lesson_description!: string;

  @ManyToOne(() => Courses, (course) => course.lessons, { nullable: false })
  @JoinColumn()
  course!: Courses;

  @OneToMany(() => LessonProgress, (progress) => progress.lesson)
  progress!: LessonProgress[];
}
