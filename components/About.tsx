import { Github, Linkedin, Mail,Link } from "lucide-react";
import { site } from "@/lib/site";

const link = "inline-flex items-center gap-1.5 hover:underline";

export default function About() {
  return (
    <div className="space-y-4">
      <p>Hello I am human. My name is Roshan Bhatta, and I write about how minds, machines, and mathematics shape one another. The notes here follow questions across science, philosophy, and technology, wherever they lead.</p>
      <p className="text-muted"> The thoughts here are my own and do not necessarily reflect the views of any organization I am affiliated with.And content written here is fully human written, so there may be errors or biases present.Kindly let me know if you have any feedback email with improvements , different perspectives, and different opinions. </p>
      <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm text-accent">
        <a className={link} href={site.email}>
          <Mail size={15} strokeWidth={1.5} aria-hidden /> Email
        </a>
        <a className={link} href={site.website}>
          <Link size={15} strokeWidth={1.5} aria-hidden /> Website
        </a>
      </p>
    </div>
  );
}