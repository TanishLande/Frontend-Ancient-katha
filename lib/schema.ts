import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const stories = pgTable('stories', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull(),
  mood: text('mood').notNull(),
  userText: text('user_text'),
  title: text('title'),
  shloka: text('shloka'),
  story: text('story').notNull(),
  situationMirror: text('situation_mirror'),
  howToHandle: text('how_to_handle').notNull(),
  moral: text('moral'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
