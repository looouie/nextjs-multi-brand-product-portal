import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    products: [
      {
        id: 10099,
        title: "Experimental Product A",
        price: 100,
        thumbnail: "/fallback.png",
        category: "experimental",
      },
      {
        id: 10098,
        title: "Experimental Product B",
        price: 200,
        thumbnail: "/fallback.png",
        category: "experimental",
      },
      {
        id: 10097,
        title: "Experimental Product C",
        price: 300,
        thumbnail: "/fallback.png",
        category: "experimental",
      },
    ],
  });
}
