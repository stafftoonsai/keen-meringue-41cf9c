CREATE TABLE "audit_logs" (
	"id" serial PRIMARY KEY,
	"action" text NOT NULL,
	"actor" text DEFAULT 'system' NOT NULL,
	"target_id" integer,
	"ip" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"platform" text NOT NULL,
	"issue_type" text NOT NULL,
	"country" text NOT NULL,
	"account_type" text DEFAULT '' NOT NULL,
	"followers" text NOT NULL,
	"urgency" text NOT NULL,
	"status" text DEFAULT 'new' NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
