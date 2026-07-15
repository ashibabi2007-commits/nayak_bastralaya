import { NextResponse } from 'next/server';
import { getSupabaseAdmin, checkAdminPassword } from '@/lib/supabaseAdmin';

const demoProducts = [
  {
    id: 'demo-1',
    name: 'Sambalpuri Silk Saree',
    description: 'Elegant Sambalpuri silk saree with traditional woven patterns. Add real products from admin panel after Supabase setup.',
    price: 3499,
    category: 'Silk Saree',
    material: 'Silk',
    color: 'Maroon',
    stock: 5,
    featured: true,
    image_url: ''
  },
  {
    id: 'demo-2',
    name: 'Sambalpuri Cotton Saree',
    description: 'Comfortable cotton saree manufactured with authentic Sambalpuri design.',
    price: 1499,
    category: 'Cotton Saree',
    material: 'Cotton',
    color: 'Blue',
    stock: 8,
    featured: true,
    image_url: ''
  }
];

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ products: data || [] });
  } catch (error) {
    return NextResponse.json({ products: demoProducts, demo: true, message: error.message });
  }
}

export async function POST(request) {
  if (!checkAdminPassword(request)) {
    return NextResponse.json({ error: 'Wrong admin password' }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const form = await request.formData();
    const image = form.get('image');
    let imageUrl = form.get('image_url') || '';

    if (image && typeof image === 'object' && image.size > 0) {
      const ext = image.name?.split('.').pop() || 'jpg';
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const bytes = await image.arrayBuffer();
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, bytes, { contentType: image.type || 'image/jpeg', upsert: false });
      if (uploadError) throw uploadError;
      const { data: publicData } = supabase.storage.from('product-images').getPublicUrl(fileName);
      imageUrl = publicData.publicUrl;
    }

    const product = {
      name: String(form.get('name') || '').trim(),
      description: String(form.get('description') || '').trim(),
      price: Number(form.get('price') || 0),
      category: String(form.get('category') || 'Saree').trim(),
      material: String(form.get('material') || '').trim(),
      color: String(form.get('color') || '').trim(),
      stock: Number(form.get('stock') || 1),
      featured: form.get('featured') === 'true',
      image_url: imageUrl
    };

    if (!product.name || product.price <= 0) {
      return NextResponse.json({ error: 'Product name and valid price are required' }, { status: 400 });
    }

    const { data, error } = await supabase.from('products').insert(product).select().single();
    if (error) throw error;
    return NextResponse.json({ product: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
