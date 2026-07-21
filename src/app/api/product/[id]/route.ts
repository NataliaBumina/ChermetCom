import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);

  if (isNaN(productId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const result = await db.execute(sql`
      SELECT
        p.id,
        p.name,
        p.full_name as "fullName",
        p.gost,
        p.steel_grade as "steelGrade",
        p.dimensions,
        p.weight,
        p.unit,
        p.characteristics,
        c.name as "categoryName",
        c.icon as "categoryIcon",
        json_agg(
          json_build_object(
            'offerId', o.id,
            'manufacturerId', m.id,
            'manufacturerName', m.name,
            'shortName', m.short_name,
            'city', m.city,
            'region', m.region,
            'website', m.website,
            'phone', m.phone,
            'email', m.email,
            'description', m.description,
            'price', o.price,
            'priceUnit', o.price_unit,
            'inStock', o.in_stock,
            'quantity', o.quantity,
            'deliveryDays', o.delivery_days,
            'minOrder', o.min_order
          ) ORDER BY o.price ASC NULLS LAST
        ) as offers
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      LEFT JOIN offers o ON o.product_id = p.id
      LEFT JOIN manufacturers m ON m.id = o.manufacturer_id
      WHERE p.id = ${productId}
      GROUP BY p.id, p.name, p.full_name, p.gost, p.steel_grade, p.dimensions,
               p.weight, p.unit, p.characteristics, c.name, c.icon
    `);

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Продукт не найден" }, { status: 404 });
    }

    return NextResponse.json({ product: result.rows[0] });
  } catch (error) {
    console.error("Product error:", error);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
