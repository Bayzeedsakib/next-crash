import Link from "next/link";
import React from "react";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "blog 1",
      description: "Blog 1 description",
    },
    {
      id: 2,
      title: "blog 2",
      description: "Blog 2 description",
    },
  ];

  return (
    <main className="mt-10">
      <ul>
        {blogs.map((blog) => (
          <li className="mb-5" key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
        {/* <li className="mb-5" key={blogs[0].id}>
          <Link href={`/blogs/${blogs[0].id}`}>{blogs[0].title}</Link>
        </li>
        <li className="mb-5" key={blogs[1].id}>
          <Link href={`/blogs/${blogs[1].id}`}>{blogs[1].title}</Link>
        </li> */}
      </ul>
    </main>
  );
}
