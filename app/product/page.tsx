import Link from "next/link";

export const dynamic = "force-static";

export default async function ProductsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache",
  });

  const products: { id: number; title: string }[] = await res.json();

  return (
    <div style={{ width: "700px", margin: "40px auto" }}>
      <h1>Product Listing</h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((item) => (
          <li
            key={item.id}
            style={{
              background: "#f3f3f3",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <Link href={`/products/${item.id}`}>
              <b>{item.title}</b>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
