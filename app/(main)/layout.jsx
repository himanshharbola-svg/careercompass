import React from "react";
import Chatbot from "@/components/chatbot"; // 👈 Import your chatbot component

export default async function MainLayout({ children }) {
  return (
    <div className="container mx-auto mt-24 mb-20">
      {children}
      <Chatbot /> {/* 👈 Add chatbot here so it appears on every main page */}
    </div>
  );
}
