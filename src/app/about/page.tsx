import Link from "next/link";
import { ArrowUpRight, Compass, Lightbulb, Network, Users } from "lucide-react";
import InnerPage from "@/components/inner-page";

export default function AboutPage() {
  return (
    <InnerPage
      eyebrow="OUR PURPOSE"
      title="Empowering people to move ideas forward."
      description="InteractUp brings young people, professionals, institutions and organizations together through opportunities, leadership, innovation and collaboration."
    >
      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {[
          { icon: Compass, title: "Discover", text: "Make learning, challenges and opportunities easier to explore." },
          { icon: Lightbulb, title: "Develop", text: "Turn curiosity into practical skills and clear next steps." },
          { icon: Users, title: "Connect", text: "Bring people, campuses and organizations closer together." },
          { icon: Network, title: "Create impact", text: "Help teams move from shared ideas to community action." },
        ].map(({ icon: Icon, title, text }) => (
          <article key={title} className="glass rounded-2xl p-7 transition hover:-translate-y-1 hover:border-cyan-300/40">
            <Icon className="text-cyan-300" size={27} />
            <h2 className="mt-5 text-xl font-bold">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
          </article>
        ))}
      </div>
      <div className="project-credit-card mt-10">
        <span>PROJECT IDEA & LEAD</span>
        <strong>Soumee Maity</strong>
        <p>Her concept for InteractUp NEXUS is a connected youth ecosystem where opportunities, learning, community and innovation come together in one explorable experience.</p>
        <Link href="/nexus">Explore the 3D NEXUS <ArrowUpRight size={15} /></Link>
      </div>
    </InnerPage>
  );
}
