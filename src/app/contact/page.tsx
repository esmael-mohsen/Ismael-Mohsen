import React from "react";
import { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact — Ismael Mohsen, Flutter Developer",
  description:
    "Get in touch about Flutter roles, freelance work, or remote software engineering contracts.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
    </div>
  );
}
