import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(req: NextRequest) {
  const token = req.headers.get('x-revalidate-token');
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret || token !== secret) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { slug?: string };
  const { slug } = body;

  if (!slug) {
    return NextResponse.json({ error: 'slug obrigatório' }, { status: 400 });
  }

  revalidatePath('/');

  return NextResponse.json({ revalidated: true, slug });
}
