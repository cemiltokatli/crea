import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1768901297106 implements MigrationInterface {
    name = 'InitialSchema1768901297106'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`users\` (\`id\` bigint UNSIGNED NOT NULL AUTO_INCREMENT, \`username\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`age\` tinyint NOT NULL, \`role\` enum ('manager', 'customer') NOT NULL DEFAULT 'customer', \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_users_username\` (\`username\`), INDEX \`IDX_users_role\` (\`role\`), UNIQUE INDEX \`IDX_fe0bb3f6520ee0469504521e71\` (\`username\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`movies\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`ageRestriction\` tinyint NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_movies_name\` (\`name\`), INDEX \`IDX_movies_age_restriction\` (\`ageRestriction\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`sessions\` (\`id\` bigint UNSIGNED NOT NULL AUTO_INCREMENT, \`movieId\` int UNSIGNED NOT NULL, \`date\` date NOT NULL, \`timeSlot\` enum ('10:00-12:00', '12:00-14:00', '14:00-16:00', '16:00-18:00', '18:00-20:00', '20:00-22:00', '22:00-00:00') NOT NULL, \`roomNumber\` int UNSIGNED NOT NULL, \`createdAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_sessions_movie\` (\`movieId\`), INDEX \`IDX_sessions_date\` (\`date\`), UNIQUE INDEX \`IDX_sessions_unique\` (\`movieId\`, \`date\`, \`timeSlot\`, \`roomNumber\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`tickets\` (\`id\` bigint UNSIGNED NOT NULL AUTO_INCREMENT, \`userId\` bigint UNSIGNED NOT NULL, \`sessionId\` bigint UNSIGNED NOT NULL, \`purchaseDate\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`isUsed\` tinyint(1) NOT NULL DEFAULT '0', \`usedAt\` timestamp NULL, INDEX \`IDX_tickets_is_used\` (\`isUsed\`), INDEX \`IDX_tickets_session\` (\`sessionId\`), INDEX \`IDX_tickets_user\` (\`userId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`watch_history\` (\`id\` bigint UNSIGNED NOT NULL AUTO_INCREMENT, \`userId\` bigint UNSIGNED NOT NULL, \`movieId\` int UNSIGNED NOT NULL, \`sessionId\` bigint UNSIGNED NOT NULL, \`ticketId\` bigint UNSIGNED NOT NULL, \`watchedAt\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX \`IDX_watch_history_watched_at\` (\`watchedAt\`), INDEX \`IDX_watch_history_movie\` (\`movieId\`), INDEX \`IDX_watch_history_user\` (\`userId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`sessions\` ADD CONSTRAINT \`FK_634b9dee3787a14c1d7b6e893f2\` FOREIGN KEY (\`movieId\`) REFERENCES \`movies\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`tickets\` ADD CONSTRAINT \`FK_4bb45e096f521845765f657f5c8\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`tickets\` ADD CONSTRAINT \`FK_d175b024857bfa9676f6a06368f\` FOREIGN KEY (\`sessionId\`) REFERENCES \`sessions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`watch_history\` ADD CONSTRAINT \`FK_f287ef6180d95d3bdae3916c968\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`watch_history\` ADD CONSTRAINT \`FK_50f9bc27a453ba820d5f81e6224\` FOREIGN KEY (\`movieId\`) REFERENCES \`movies\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`watch_history\` ADD CONSTRAINT \`FK_1e7a71ebc02ab2116a45663f563\` FOREIGN KEY (\`sessionId\`) REFERENCES \`sessions\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`watch_history\` ADD CONSTRAINT \`FK_3dbe442e6d4c8779d574433a96c\` FOREIGN KEY (\`ticketId\`) REFERENCES \`tickets\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`watch_history\` DROP FOREIGN KEY \`FK_3dbe442e6d4c8779d574433a96c\``);
        await queryRunner.query(`ALTER TABLE \`watch_history\` DROP FOREIGN KEY \`FK_1e7a71ebc02ab2116a45663f563\``);
        await queryRunner.query(`ALTER TABLE \`watch_history\` DROP FOREIGN KEY \`FK_50f9bc27a453ba820d5f81e6224\``);
        await queryRunner.query(`ALTER TABLE \`watch_history\` DROP FOREIGN KEY \`FK_f287ef6180d95d3bdae3916c968\``);
        await queryRunner.query(`ALTER TABLE \`tickets\` DROP FOREIGN KEY \`FK_d175b024857bfa9676f6a06368f\``);
        await queryRunner.query(`ALTER TABLE \`tickets\` DROP FOREIGN KEY \`FK_4bb45e096f521845765f657f5c8\``);
        await queryRunner.query(`ALTER TABLE \`sessions\` DROP FOREIGN KEY \`FK_634b9dee3787a14c1d7b6e893f2\``);
        await queryRunner.query(`DROP INDEX \`IDX_watch_history_user\` ON \`watch_history\``);
        await queryRunner.query(`DROP INDEX \`IDX_watch_history_movie\` ON \`watch_history\``);
        await queryRunner.query(`DROP INDEX \`IDX_watch_history_watched_at\` ON \`watch_history\``);
        await queryRunner.query(`DROP TABLE \`watch_history\``);
        await queryRunner.query(`DROP INDEX \`IDX_tickets_user\` ON \`tickets\``);
        await queryRunner.query(`DROP INDEX \`IDX_tickets_session\` ON \`tickets\``);
        await queryRunner.query(`DROP INDEX \`IDX_tickets_is_used\` ON \`tickets\``);
        await queryRunner.query(`DROP TABLE \`tickets\``);
        await queryRunner.query(`DROP INDEX \`IDX_sessions_unique\` ON \`sessions\``);
        await queryRunner.query(`DROP INDEX \`IDX_sessions_date\` ON \`sessions\``);
        await queryRunner.query(`DROP INDEX \`IDX_sessions_movie\` ON \`sessions\``);
        await queryRunner.query(`DROP TABLE \`sessions\``);
        await queryRunner.query(`DROP INDEX \`IDX_movies_age_restriction\` ON \`movies\``);
        await queryRunner.query(`DROP INDEX \`IDX_movies_name\` ON \`movies\``);
        await queryRunner.query(`DROP TABLE \`movies\``);
        await queryRunner.query(`DROP INDEX \`IDX_fe0bb3f6520ee0469504521e71\` ON \`users\``);
        await queryRunner.query(`DROP INDEX \`IDX_users_role\` ON \`users\``);
        await queryRunner.query(`DROP INDEX \`IDX_users_username\` ON \`users\``);
        await queryRunner.query(`DROP TABLE \`users\``);
    }

}
