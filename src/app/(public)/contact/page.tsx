import Contact from "@/components/modules/contact/Contact";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Page",
  description: "Get in touch with the owner of this portfolio. Use the contact form to send messages, inquiries, or project collaborations. Responsive, accessible, and user-friendly interface for smooth communication.",
};

const ContactPage = () => {
  return <div>
    <Contact/>
  </div>;
};

export default ContactPage;
