import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";
import { Lessons } from "./Lessons";
import { Reviews } from "./Reviews";
import { Enrollments } from "./Enrollments";

@Entity()
export class Courses {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ nullable: false })
    course_name!: string;

    @Column()
    description!: string;

    @ManyToOne(() => User, (user) => user.courses, { nullable: false })
    @JoinColumn()
    instructor!: User;


    @OneToMany(() => Lessons, (lesson) => lesson.course)
    lessons!: Lessons[];


    @OneToMany(() => Enrollments, (enrollment) => enrollment.course)
    enrollments!: Enrollments[];

    @OneToMany(() => Reviews, (review) => review.course)
    reviews!: Reviews[];


}