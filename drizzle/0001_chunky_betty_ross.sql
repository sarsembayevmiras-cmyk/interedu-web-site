CREATE TABLE `applications` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`city` text NOT NULL,
	`education` text NOT NULL,
	`country` text NOT NULL,
	`product` text NOT NULL,
	`specialty` text NOT NULL,
	`year` text NOT NULL,
	`comment` text NOT NULL,
	`created_at` text NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`student_id` text,
	`consent_at` text NOT NULL
);
