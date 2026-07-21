import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    const results = await db.execute(sql`
      SELECT
        c.id,
        c.name,
        c.slug,
        c.icon,
        COUNT(p.id)::int as "productCount"
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id, c.name, c.slug, c.icon
      ORDER BY c.name
    `);

    return NextResponse.json({ categories: results.rows });
  } catch (error) {
    console.error("Categories error:", error);
    return NextResponse.json({ categories: [] }, { status: 500 });
  }
}
