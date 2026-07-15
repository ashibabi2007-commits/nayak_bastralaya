import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

export async function POST(request) {
  try {
    const body = await request.json();
    const order = {
      customer_name: String(body.customer_name || '').trim(),
      phone: String(body.phone || '').trim(),
      address: String(body.address || '').trim(),
      transaction_id: String(body.transaction_id || '').trim(),
      total: Number(body.total || 0),
      items: body.items || []
    };

    if (!order.customer_name || !order.phone || !order.address || order.total <= 0) {
      return NextResponse.json({ error: 'Name, phone, address and cart total are required' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from('orders').insert(order).select().single();
    if (error) throw error;
    return NextResponse.json({ order: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
