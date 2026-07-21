import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";

  if (query.length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  try {
    const queryStr = query.toLowerCase();
    const results = await db.execute(sql`
      SELECT DISTINCT ON (p.name, p.gost)
        p.id,
        p.name,
        p.full_name as "fullName",
        p.gost,
        p.steel_grade as "steelGrade",
        p.dimensions,
        c.name as "categoryName",
        c.icon as "categoryIcon"
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE
        p.name ILIKE ${'%' + queryStr + '%'}
        OR p.full_name ILIKE ${'%' + queryStr + '%'}
        OR p.gost ILIKE ${'%' + queryStr + '%'}
        OR p.steel_grade ILIKE ${'%' + queryStr + '%'}
        OR p.search_vector ILIKE ${'%' + queryStr + '%'}
      ORDER BY p.name, p.gost
      LIMIT 10
    `);

    return NextResponse.json({ suggestions: results.rows });
  } catch (error) {
    console.error("Suggest error:", error);
    return NextResponse.json({ suggestions: [] }, { status: 500 });
  }
}
