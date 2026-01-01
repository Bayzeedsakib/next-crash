import React from "react";

export default async function BlogPage({ params }) {
  const { id } = await params;
  return <div className="mt-6">The blog id is: {id}</div>;
}
