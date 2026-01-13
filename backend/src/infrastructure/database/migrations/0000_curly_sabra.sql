CREATE TABLE `folders` (
	`id` bigint AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`parent_id` bigint,
	`created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `folders_id` PRIMARY KEY(`id`),
	CONSTRAINT `fk_parent_folder`
		FOREIGN KEY (`parent_id`)
		REFERENCES `folders`(`id`)
		ON DELETE CASCADE
);
--> statement-breakpoint
CREATE INDEX `idx_parent_id` ON `folders` (`parent_id`);--> statement-breakpoint
CREATE INDEX `idx_folder_name` ON `folders` (`name`);