CREATE TABLE `pedidos` (
	`id` text PRIMARY KEY NOT NULL,
	`nome` text NOT NULL,
	`email` text NOT NULL,
	`tipo` text NOT NULL,
	`mensagem` text NOT NULL,
	`data` integer NOT NULL
);
