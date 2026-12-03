import { Github, Linkedin, Mail,Link } from "lucide-react";
import { site } from "@/lib/site";

const link = "inline-flex items-center gap-1.5 hover:underline";

export default function About() {
  return (
    <div className="space-y-4">
      <p>Human. Curious about minds, machines, and mathematics.</p>
      <p className="text-muted">Personal thoughts. Human-written. Open to criticism, feedback, and new perspectives.</p>
    </div>
  );
}