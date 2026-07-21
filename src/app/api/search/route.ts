import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, categories, manufacturers, offers } from "@/db/schema";
import { sql, ilike, or, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";
  const categoryId = searchParams.get("category");
  const sortBy = searchParams.get("sort") || "relevance";

  if (!query && !categoryId) {
    return NextResponse.json({ products: [], total: 0 });
  }

  try {
    // Build WHERE conditions
    const conditions: ReturnType<typeof ilike>[] = [];

    if (query) {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      for (const term of terms) {
        const pattern = `%${term}%`;
        conditions.push(
          or(
            ilike(products.name, pattern),
            ilike(products.fullName, pattern),
            ilike(products.gost, pattern),
            ilike(products.steelGrade, pattern),
            ilike(products.dimensions, pattern),
            ilike(products.searchVector, pattern),
            ilike(products.standard, pattern)
          )!
        );
      }
    }

    if (categoryId) {
      conditions.push(eq(products.categoryId, Number(categoryId)));
    }

    // Build the combined where clause
    const whereClause =
      conditions.length > 0
        ? conditions.length === 1
          ? conditions[0]
          : sql`${conditions.map((c, i) => (i === 0 ? sql`${c}` : sql` AND ${c}`))}`
        : sql`TRUE`;

    // Use raw SQL for the complex query with joins
    const queryStr = query.toLowerCase();
    const results = await db.execute(sql`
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
        c.slug as "categorySlug",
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
      WHERE
        (${query ? sql`(
          p.name ILIKE ${'%' + queryStr + '%'}
          OR p.full_name ILIKE ${'%' + queryStr + '%'}
          OR p.gost ILIKE ${'%' + queryStr + '%'}
          OR p.steel_grade ILIKE ${'%' + queryStr + '%'}
          OR p.dimensions ILIKE ${'%' + queryStr + '%'}
          OR p.search_vector ILIKE ${'%' + queryStr + '%'}
          OR p.standard ILIKE ${'%' + queryStr + '%'}
        )` : sql`TRUE`})
        ${categoryId ? sql`AND p.category_id = ${Number(categoryId)}` : sql``}
      GROUP BY p.id, p.name, p.full_name, p.gost, p.steel_grade, p.dimensions,
               p.weight, p.unit, p.characteristics, c.name, c.icon, c.slug
      ORDER BY
        CASE WHEN ${sortBy} = 'price_asc' THEN MIN(o.price::numeric) END ASC NULLS LAST,
        CASE WHEN ${sortBy} = 'price_desc' THEN MIN(o.price::numeric) END DESC NULLS LAST,
        p.name ASC
      LIMIT 50
    `);

    return NextResponse.json({
      products: results.rows,
      total: results.rows.length,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Ошибка поиска", products: [], total: 0 },
      { status: 500 }
    );
  }
}
