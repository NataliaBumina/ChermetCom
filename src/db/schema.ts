import {
  pgTable,
  serial,
  varchar,
  text,
  numeric,
  integer,
  boolean,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

// Производители
export const manufacturers = pgTable("manufacturers", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  shortName: varchar("short_name", { length: 100 }),
  city: varchar("city", { length: 150 }),
  region: varchar("region", { length: 200 }),
  website: varchar("website", { length: 300 }),
  phone: varchar("phone", { length: 100 }),
  email: varchar("email", { length: 200 }),
  description: text("description"),
  logoUrl: varchar("logo_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Категории продукции
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull(),
  parentId: integer("parent_id"),
  icon: varchar("icon", { length: 50 }),
});

// Продукция металлопроката
export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    categoryId: integer("category_id").references(() => categories.id),
    name: varchar("name", { length: 500 }).notNull(),
    fullName: text("full_name"),
    gost: varchar("gost", { length: 200 }),
    steelGrade: varchar("steel_grade", { length: 100 }),
    standard: varchar("standard", { length: 200 }),
    dimensions: varchar("dimensions", { length: 300 }),
    weight: numeric("weight", { precision: 12, scale: 4 }),
    unit: varchar("unit", { length: 50 }).default("тонна"),
    characteristics: jsonb("characteristics"),
    searchVector: text("search_vector"),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    index("idx_products_name").on(table.name),
    index("idx_products_gost").on(table.gost),
    index("idx_products_steel_grade").on(table.steelGrade),
    index("idx_products_category").on(table.categoryId),
  ]
);

// Предложения от производителей (цены, наличие)
export const offers = pgTable(
  "offers",
  {
    id: serial("id").primaryKey(),
    productId: integer("product_id")
      .references(() => products.id)
      .notNull(),
    manufacturerId: integer("manufacturer_id")
      .references(() => manufacturers.id)
      .notNull(),
    price: numeric("price", { precision: 14, scale: 2 }),
    priceUnit: varchar("price_unit", { length: 50 }).default("руб/тонна"),
    inStock: boolean("in_stock").default(true),
    quantity: varchar("quantity", { length: 100 }),
    deliveryDays: integer("delivery_days"),
    minOrder: varchar("min_order", { length: 100 }),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [
    index("idx_offers_product").on(table.productId),
    index("idx_offers_manufacturer").on(table.manufacturerId),
  ]
);
