DROP INDEX `categories_owner`;--> statement-breakpoint
DROP INDEX `tasks_owner`;--> statement-breakpoint
ALTER TABLE `categories` DROP COLUMN `user_id`;--> statement-breakpoint
ALTER TABLE `tasks` DROP COLUMN `user_id`;
