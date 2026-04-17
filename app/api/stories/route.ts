import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { stories } from '@/lib/schema';
import { auth } from '@clerk/nextjs/server';
import { eq, desc } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { mood, userText, title, shloka, story, situationMirror, howToHandle, moral } = body;

    const [newStory] = await db.insert(stories).values({
      userId,
      mood,
      userText: userText || null,
      title: title || null,
      shloka: shloka || null,
      story,
      situationMirror: situationMirror || null,
      howToHandle: typeof howToHandle === 'string' ? howToHandle : JSON.stringify(howToHandle),
      moral: moral || null,
    }).returning();

    return NextResponse.json(newStory, { status: 201 });
  } catch (error) {
    console.error('Error saving story:', error);
    return NextResponse.json({ error: 'Failed to save story' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userStories = await db
      .select()
      .from(stories)
      .where(eq(stories.userId, userId))
      .orderBy(desc(stories.createdAt));

    return NextResponse.json(userStories);
  } catch (error) {
    console.error('Error fetching stories:', error);
    return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
  }
}
