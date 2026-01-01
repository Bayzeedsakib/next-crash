"use client";

import React from "react";

export default function Button() {
  return (
    <div>
      <button
        className="bg-green-500 rounded-sm px-2 py-1"
        onClick={() => console.log("I have clicked here")}
      >
        Click Here
      </button>
    </div>
  );
}
