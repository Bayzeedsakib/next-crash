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
            {blog.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
