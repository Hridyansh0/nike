import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { products } from "../src/db/schema";

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set");
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql);

  // Create enum type if it doesn't exist
  await sql`DO $$ BEGIN
    CREATE TYPE gender AS ENUM ('men', 'women', 'unisex');
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;`;

  // Create products table
  await sql`CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    gender gender NOT NULL,
    color TEXT NOT NULL,
    color_hex TEXT NOT NULL,
    sizes TEXT[] NOT NULL,
    image_url TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'running',
    in_stock BOOLEAN NOT NULL DEFAULT true,
    featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
  )`;

  // Clear existing data
  await sql`DELETE FROM products`;

  const nikeProducts = [
    {
      name: "Nike Air Max 90",
      slug: "nike-air-max-90-white",
      description:
        "Nothing as icons should be, the Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.",
      price: "130.00",
      gender: "men" as const,
      color: "White",
      colorHex: "#FFFFFF",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/350e7f3a-979a-402b-9396-a1e02ea7539e/AIR+MAX+90.png",
      category: "lifestyle",
      featured: true,
    },
    {
      name: "Nike Air Max 90",
      slug: "nike-air-max-90-black",
      description:
        "Nothing as icons should be, the Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.",
      price: "130.00",
      gender: "men" as const,
      color: "Black",
      colorHex: "#111111",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/0d6e1aa0-be76-4c8e-8e2b-6b7ee9cb7f6a/AIR+MAX+90.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike Air Force 1 '07",
      slug: "nike-air-force-1-07-white",
      description:
        "The radiance lives on in the Nike Air Force 1 '07. Crossing hardwood comfort with off-court flair, they put a fresh spin on a hoops classic.",
      price: "115.00",
      gender: "unisex" as const,
      color: "White",
      colorHex: "#FFFFFF",
      sizes: ["6", "7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13", "14"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png",
      category: "lifestyle",
      featured: true,
    },
    {
      name: "Nike Dunk Low Retro",
      slug: "nike-dunk-low-retro-panda",
      description:
        "Created for the hardwood but taken to the streets, this '80s basketball icon returns with classic details and throwback hoops style.",
      price: "115.00",
      gender: "men" as const,
      color: "Black/White",
      colorHex: "#1A1A1A",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/af4f4483-e94d-4e87-b2b9-75a9e808f460/DUNK+LOW+RETRO.png",
      category: "lifestyle",
      featured: true,
    },
    {
      name: "Nike Air Jordan 1 Retro High OG",
      slug: "nike-air-jordan-1-retro-high-og",
      description:
        "The Air Jordan 1 Retro High remakes the classic sneaker, building on everything that made the first AJ famous.",
      price: "180.00",
      gender: "men" as const,
      color: "Chicago",
      colorHex: "#CE1126",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2e4b48a2-831f-4da5-99ef-0d7faa498e48/AIR+JORDAN+1+RETRO+HIGH+OG.png",
      category: "jordan",
      featured: true,
    },
    {
      name: "Nike Pegasus 41",
      slug: "nike-pegasus-41-men",
      description:
        "Responsive satisfying running. The Pegasus 41 delivers a smooth ride for any run. Experience the responsive energy of Nike ReactX foam.",
      price: "140.00",
      gender: "men" as const,
      color: "Black/White",
      colorHex: "#1A1A1A",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a27ed085-5765-43fe-84ad-faaed10ea582/PEGASUS+41.png",
      category: "running",
      featured: true,
    },
    {
      name: "Nike Pegasus 41",
      slug: "nike-pegasus-41-women",
      description:
        "Responsive satisfying running. The Pegasus 41 delivers a smooth ride for any run. Experience the responsive energy of Nike ReactX foam.",
      price: "140.00",
      gender: "women" as const,
      color: "Pink/White",
      colorHex: "#FFB6C1",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2eb6e7eb-f691-4082-b946-e6a101a491d7/W+NIKE+PEGASUS+41.png",
      category: "running",
      featured: true,
    },
    {
      name: "Nike Air Max 97",
      slug: "nike-air-max-97-silver",
      description:
        "Push your style full speed ahead. The Air Max 97 inspires with its original ripple design and full-length Max Air unit.",
      price: "175.00",
      gender: "unisex" as const,
      color: "Silver Bullet",
      colorHex: "#C0C0C0",
      sizes: ["6", "7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/248df337-c5b4-4a22-ad0c-e2dbb4e93415/AIR+MAX+97.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike Blazer Mid '77",
      slug: "nike-blazer-mid-77-white",
      description:
        "Styled for the pointed and swooshed. The Blazer Mid '77 Vintage mixes heritage basketball design with modern style.",
      price: "105.00",
      gender: "unisex" as const,
      color: "White/Black",
      colorHex: "#FAFAFA",
      sizes: ["6", "7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/fb7eda3c-5ac8-4d05-a18f-1c2c5e82e36e/BLAZER+MID+%2777+VINTAGE.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike React Infinity Run 4",
      slug: "nike-react-infinity-run-4-women",
      description:
        "More cushion, more distance, more run. The Infinity Run 4 has a wide ZoomX midsole that provides a soft, stable ride.",
      price: "160.00",
      gender: "women" as const,
      color: "Pink Foam",
      colorHex: "#F4C2C2",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/26445e86-3812-4888-8e60-e740d20c39af/REACTX+INFINITY+RUN+4.png",
      category: "running",
      featured: false,
    },
    {
      name: "Nike Vomero 18",
      slug: "nike-vomero-18-men",
      description:
        "Designed for neutral runners, the Vomero 18 delivers a plush feeling of comfort underfoot through durable ZoomX foam.",
      price: "160.00",
      gender: "men" as const,
      color: "Blue/White",
      colorHex: "#4169E1",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/d3ee6e05-a8de-4077-98e8-02d1f7ac5024/VOMERO+18.png",
      category: "running",
      featured: false,
    },
    {
      name: "Nike Air Max Plus",
      slug: "nike-air-max-plus-black",
      description:
        "Let your attitude have its say with the Air Max Plus. Inspired by the tuned air technology, this shoe delivers a bold, unforgettable look.",
      price: "185.00",
      gender: "men" as const,
      color: "Black/Volt",
      colorHex: "#111111",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a3a09d3e-c0e2-4b7b-93b7-cf7f01429c70/AIR+MAX+PLUS.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike Free Metcon 6",
      slug: "nike-free-metcon-6-women",
      description:
        "For exercises that demand stability and flexibility, the Free Metcon 6 combines a wide, flat heel for lifting with a flexible forefoot for sprints.",
      price: "120.00",
      gender: "women" as const,
      color: "White/Pink",
      colorHex: "#FFC0CB",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/7e8e5e3a-4bc2-446d-8fec-22e0d52e6419/FREE+METCON+6.png",
      category: "training",
      featured: false,
    },
    {
      name: "Nike Dunk Low",
      slug: "nike-dunk-low-rose-whisper",
      description:
        "Created for the hardwood but perfected for the streets, this women's Dunk Low brings a soft touch to a timeless silhouette.",
      price: "115.00",
      gender: "women" as const,
      color: "Rose Whisper",
      colorHex: "#D4A5A5",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/3d7bb19c-24c0-400f-b4e7-b0b1b06c9c47/W+NIKE+DUNK+LOW.png",
      category: "lifestyle",
      featured: true,
    },
    {
      name: "Nike Air Max 270",
      slug: "nike-air-max-270-women",
      description:
        "Nike's first lifestyle Air Max brings you style, comfort, and big attitude. The 270 degree Air unit delivers visible cushioning underfoot.",
      price: "160.00",
      gender: "women" as const,
      color: "Barely Rose",
      colorHex: "#E8C4C8",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/8d27b98e-5a2a-4de8-aaf4-d6bed6e5b520/W+AIR+MAX+270.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike ZoomX Vaporfly Next% 3",
      slug: "nike-zoomx-vaporfly-next-3",
      description:
        "Designed to help you chase new goals and records, the Vaporfly 3 builds on the legacy with a lighter design and improved responsiveness.",
      price: "260.00",
      gender: "unisex" as const,
      color: "White/Green",
      colorHex: "#00FF7F",
      sizes: ["6", "7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/7ddbd334-1d62-46e5-80cc-1d6a24ff5152/ZOOMX+VAPORFLY+NEXT%25+3.png",
      category: "running",
      featured: true,
    },
    {
      name: "Nike Air Huarache",
      slug: "nike-air-huarache-men",
      description:
        "With its stretchy neoprene sleeve and visible Air cushioning, the Huarache continues to combine comfort and style in one iconic design.",
      price: "130.00",
      gender: "men" as const,
      color: "White/Scream Green",
      colorHex: "#76FF7A",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a3c9e3e7-7c69-42a6-8cd0-33be7dbb5e05/AIR+HUARACHE.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike P-6000",
      slug: "nike-p-6000-women",
      description:
        "Taking early 2000s running shoes to a new level, the P-6000 draws from the Pegasus archive and adds fresh colorways for a modern touch.",
      price: "110.00",
      gender: "women" as const,
      color: "White/Metallic Silver",
      colorHex: "#E0E0E0",
      sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e7bf8089-76ff-4faf-8bc4-5b5b6c3e6252/W+NIKE+P-6000.png",
      category: "lifestyle",
      featured: false,
    },
    {
      name: "Nike Invincible 3",
      slug: "nike-invincible-3-men",
      description:
        "Running's never felt this soft. ZoomX foam is stacked extra high to give you a super-cushioned ride that's also responsive and bouncy.",
      price: "180.00",
      gender: "men" as const,
      color: "Black/White",
      colorHex: "#222222",
      sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5646eb85-6020-4e5f-8acd-26ee99e4df81/INVINCIBLE+3.png",
      category: "running",
      featured: false,
    },
    {
      name: "Nike Air Max DN",
      slug: "nike-air-max-dn-unisex",
      description:
        "Dynamic Air technology adapts to your every step. The Air Max DN captures the spirit of innovation with a bold new look.",
      price: "160.00",
      gender: "unisex" as const,
      color: "All Day Blue",
      colorHex: "#4682B4",
      sizes: ["6", "7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
      imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2bf2eec2-3ba2-434d-ad6a-9f21b8cb8dfe/AIR+MAX+DN.png",
      category: "lifestyle",
      featured: true,
    },
  ];

  await db.insert(products).values(nikeProducts);

  console.log(`Seeded ${nikeProducts.length} Nike products successfully!`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
