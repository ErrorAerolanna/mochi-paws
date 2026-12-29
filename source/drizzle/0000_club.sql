CREATE TABLE players (uid TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, card TEXT, room INTEGER, data TEXT, version INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE requests (src TEXT NOT NULL, dst TEXT NOT NULL, PRIMARY KEY(src,dst));
--> statement-breakpoint
CREATE TABLE notes (src TEXT NOT NULL,dst TEXT NOT NULL, kind TEXT NOT NULL, sent TEXT NOT NULL, PRIMARY KEY(src,dst,kind,sent));
