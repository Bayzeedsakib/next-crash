import { notFound } from "next/navigation";
import React from "react";

export default async function BlogPage({ params }) {
  const { id } = await params;

  if (id > 2) {
    notFound();
  }

  return <div className="mt-6">The blog id is: {id}</div>;
}
