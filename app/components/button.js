"use client";

import React from "react";

export default function Button() {
  return (
    <div>
      <button
        className="bg-green-500 rounded-sm px-1 py-1 my-2"
        onClick={() => console.log("I have clicked here")}
      >
        Click Here
      </button>
    </div>
  );
}
