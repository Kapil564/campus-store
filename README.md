# campusstore-mobile (CampusStore)

**CampusStore** is a mobile campus-essentials browsing app built with Expo, React Native, TypeScript, and Expo Router. Students can browse stationery, study snacks, hydration bottles, study gear, dorm essentials, and lab/exam kits. This project is a browsing interface (no backend, auth, or checkout).

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) — Bottom Tabs (src/app/(tabs)/_layout.tsx)
│   ├── Home (src/app/(tabs)/index.tsx)
│   │   ├── Controlled search bar + Clear button + "Searching for: ..." preview
│   │   └── 2-column CategoryCard grid -> router.push({ pathname: '/category/[id]', params: { id } })
│   └── Explore (src/app/(tabs)/explore.tsx)
│       └── Store hours & available campus aisles overview
└── category/[id] (src/app/category/[id].tsx)
    ├── Valid ID -> Stack title = category.name, 2-column FlatList of ProductCard + ADD Alert
    ├── Valid ID with 0 products -> ListEmptyComponent ("No items in this aisle yet")
    └── Unknown ID (e.g. /category/999) -> "Category not found" fallback + Back button
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript Models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

1. **Home & Controlled Search (A1/A2):** Open Home tab; verify header, tagline, campus location, and "Shop by Category" intro. Type `"notebook"` into search; verify Clear button and `"Searching for: notebook"` preview appear without filtering categories. Tap Clear to reset.
2. **Tab Navigation (A3):** Switch between **Home** and **Explore** tabs and verify both render cleanly.
3. **Category Navigation & Product Grid (A3/A4/A5):** Tap any of the 6 categories (e.g., *Lecture Stationery*). Verify the Stack header shows the category name, `FlatList` renders a 2-column grid of matching `ProductCard` items with `₹` prices, and tapping **ADD** shows a product-specific `"Cart Coming Soon"` alert.
4. **Empty Category vs. Invalid Category (A5):**
   - **Valid empty category:** Temporarily filter `categoryProducts` to `[]` for a valid category ID to verify `ListEmptyComponent` renders `"No items in this aisle yet"` while keeping the category header.
   - **Invalid category:** Navigate to `/category/999` and verify `"Category not found"` renders with a **Back to Home** button without crashing.

## Screenshots

- Add emulator/device captures under `docs/screenshots/` for Home, Explore, Category Detail (2-column `FlatList`), Empty Category, and Category Not Found states.

## How to Run & Verify

```bash
npm install
npx expo start
npx expo lint
npx tsc --noEmit
```
