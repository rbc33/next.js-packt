import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import getProducts from "../../database/products";
import { db } from "@/db";

// export const dynamic = 'force-dynamic';
// export const revalidate = 0;
// export const revalidate = 5;  // page will keep the cache 5sec

export default async function Products() {
  const products = await db.products.findMany()
  // const users = await (await fetch("https://jsonplaceholder.typicode.com/users", 
  //   { next: { revalidate: 0 } }
  // )).json()

  return (
    <>
    {/* <div>
      {JSON.stringify(users)}
    </div> */}
      <div className="grid grid-cols-4 gap-y-12 gap-x-14 mx-24 my-12">
        {products.map((prod) => {
          return <ProductCard key={prod.id} product={prod} />;
        })}
      </div>
    </>
  );
}
