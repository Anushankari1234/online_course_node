import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Check,
  Unique,
} from "typeorm";
import { Courses } from "./Courses";
import { User } from "./User";

@Entity()
@Check(`rating >= 1 AND rating <= 5`)
@Unique(["user", "course"])
export class Reviews {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  review_description!: string;

  @Column({ nullable: false })
  rating!: number;

  @ManyToOne(() => User, (user) => user.reviews, { nullable: false })
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Courses, (course) => course.reviews, { nullable: false })
  @JoinColumn()
  course!: Courses;
}
