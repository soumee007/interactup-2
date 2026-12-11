import InnerPage from "@/components/inner-page";
import ContactForm from "@/components/contact-form";

export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="LET'S COLLABORATE"
      title="Have an idea? Let's make it happen."
      description="Connect with InteractUp to explore institutional collaborations, partnerships, initiatives and community engagement."
    >
      <ContactForm />
    </InnerPage>
  );
}
