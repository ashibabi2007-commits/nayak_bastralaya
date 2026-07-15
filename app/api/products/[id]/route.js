import { NextResponse } from 'next/server';
import { getSupabaseAdmin, checkAdminPassword } from '@/lib/supabaseAdmin';

export async function PUT(request, { params }) {
  if (!checkAdminPassword(request)) {
    return NextResponse.json({ error: 'Wrong admin password' }, { status: 401 });
  }
  try {
    const supabase = getSupabaseAdmin();
    const body = await request.json();
    const updates = {
      name: body.name,
      description: body.description || '',
      price: Number(body.price || 0),
      category: body.category || 'Saree',
      material: body.material || '',
      color: body.color || '',
      stock: Number(body.stock || 0),
      featured: Boolean(body.featured),
      image_url: body.image_url || ''
    };
    const { data, error } = await supabase.from('products').update(updates).eq('id', params.id).select().single();
    if (error) throw error;
    return NextResponse.json({ product: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  if (!checkAdminPassword(request)) {
    return NextResponse.json({ error: 'Wrong admin password' }, { status: 401 });
  }
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('products').delete().eq('id', params.id);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
