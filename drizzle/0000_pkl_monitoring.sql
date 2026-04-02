-- Current time: 2026-04-02T12:00:00.000Z
DROP TABLE IF EXISTS "users";
DROP TABLE IF EXISTS "jurnals";
DROP TABLE IF EXISTS "absensis";
DROP TABLE IF EXISTS "posts";

CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`nama` text NOT NULL,
	`username` text NOT NULL,
	`password` text NOT NULL,
	`role` text NOT NULL,
	`tempat_pkl` text,
	`kelas` text,
	`jurusan` text,
	`created_at` text DEFAULT 'CURRENT_TIMESTAMP' NOT NULL
);

CREATE TABLE `jurnals` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`tanggal` text NOT NULL,
	`divisi` text NOT NULL,
	`deskripsi` text NOT NULL,
	`kendala` text NOT NULL,
	`solusi` text NOT NULL,
	`foto` text,
	`validasi_guru` text DEFAULT 'pending' NOT NULL,
	`komentar_guru` text,
	`created_at` text DEFAULT 'CURRENT_TIMESTAMP' NOT NULL,
	`updated_at` text DEFAULT 'CURRENT_TIMESTAMP' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);

CREATE TABLE `absensis` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`tanggal` text NOT NULL,
	`status` text NOT NULL,
	`jam_masuk` text,
	`jam_pulang` text,
	`keterangan` text,
	`created_at` text DEFAULT 'CURRENT_TIMESTAMP' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);

CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);
