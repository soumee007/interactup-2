import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ArrowRight, Sparkles } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function InnerPage({ eyebrow, title, description, children }: Props) {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="grid-pattern relative min-h-[65vh] pt-40">
        <div className="glow-orb absolute right-0 top-0 h-96 w-96" />
        <div className="site-container relative z-10 py-20">
          <div className="eyebrow mb-6"><Sparkles size={14} /> {eyebrow}</div>
          <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-7xl">{title}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400">{description}</p>
          {children ?? (
            <Link href="/contact" className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-4 text-sm font-bold hover:bg-blue-500">
              Connect with us <ArrowRight size={17} />
            </Link>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
