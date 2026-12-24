CREATE TABLE `experiences` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`kind` text NOT NULL,
	`role` text NOT NULL,
	`role_id` text,
	`organization` text NOT NULL,
	`url` text,
	`description` text,
	`description_id` text,
	`start_on` text NOT NULL,
	`end_on` text,
	`is_published` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `moments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`kind` text NOT NULL,
	`title` text NOT NULL,
	`title_id` text,
	`caption` text,
	`caption_id` text,
	`place` text,
	`url` text,
	`image` text NOT NULL,
	`taken_on` text,
	`is_published` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `moments_listing_idx` ON `moments` (`kind`,`is_published`);--> statement-breakpoint
ALTER TABLE `profiles` ADD `title_id` text;--> statement-breakpoint
ALTER TABLE `profiles` ADD `description_id` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `title_id` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `summary_id` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `details_id` text;