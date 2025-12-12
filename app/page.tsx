import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome</h1>
      <Link href="/products">
        <button style={{ padding: "10px 20px", fontSize: "16px" }}>
          View Products
        </button>
      </Link>
    </div>
  );
}
