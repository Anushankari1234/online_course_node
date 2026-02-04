import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1770120990994 implements MigrationInterface {
    name = 'InitSchema1770120990994'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" ADD "coursesId" integer`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD "coursesId" integer`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "UQ_7ed5659e7139fc8bc039198cc1f" UNIQUE ("userId")`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD CONSTRAINT "FK_2cf62be3d2b9c86cbc623cafbe3" FOREIGN KEY ("coursesId") REFERENCES "courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_678e530240c211e167ab1910a97" FOREIGN KEY ("coursesId") REFERENCES "courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_7ed5659e7139fc8bc039198cc1f" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_7ed5659e7139fc8bc039198cc1f"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_678e530240c211e167ab1910a97"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP CONSTRAINT "FK_2cf62be3d2b9c86cbc623cafbe3"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "UQ_7ed5659e7139fc8bc039198cc1f"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP COLUMN "userId"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP COLUMN "coursesId"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN "coursesId"`);
    }

}
