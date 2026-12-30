CREATE TABLE offers(uid TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, version INTEGER NOT NULL, asset TEXT NOT NULL, kind TEXT NOT NULL, want TEXT NOT NULL, expires INTEGER NOT NULL, lv INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE scores(uid TEXT NOT NULL, day TEXT NOT NULL, game TEXT NOT NULL, score INTEGER NOT NULL, breed INTEGER NOT NULL, PRIMARY KEY(uid,day,game));
--> statement-breakpoint
CREATE INDEX score_order ON scores(day,game,score DESC);
