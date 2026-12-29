CREATE TABLE town (uid TEXT PRIMARY KEY, pet TEXT NOT NULL, seen INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX town_seen ON town(seen);
