import type { Metadata } from "next";
import About from "@/components/About";
export const metadata: Metadata = { title: "About" };
export default function Page() {
  return <><h1 className="mt-6 text-4xl">About</h1><div className="mt-8"><About /></div></>;
}
