DROP INDEX `moments_listing_idx`;--> statement-breakpoint
CREATE INDEX `moments_listing_idx` ON `moments` (`is_published`,`taken_on`);--> statement-breakpoint
ALTER TABLE `moments` DROP COLUMN `kind`;