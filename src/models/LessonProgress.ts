import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { User } from "./User";
import { Lessons } from "./Lessons";

@Entity()
@Unique(["user", "lesson"])
export class LessonProgress {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.lessonProgress, { nullable: false })
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Lessons, (lesson) => lesson.progress, { nullable: false })
  @JoinColumn()
  lesson!: Lessons;

  @Column({ default: false })
  completed!: boolean;

  @Column()
  completed_at!: Date;
}
