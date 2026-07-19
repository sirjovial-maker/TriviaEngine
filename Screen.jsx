import React from "react";

export default function Screen({ children }) {
  return (
    <div className="w-full h-full flex flex-col animate-fadeIn">
      {children}
    </div>
  );
}
