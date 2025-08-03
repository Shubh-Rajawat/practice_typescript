import Accordion from "@/components/accordion";
import "./styles.css";
import { Fade } from "react-awesome-reveal";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Heading } from "rsuite";

function FAQ() {
  const { translation } = useContext(LanguageContext);

  const list = [
    {
      id: 1,
      title: "What types of documents can I get notarized using this platform?",
      description:
        "This platform handles all common notarial services including document authentication, signature verification, and certification of true copies. Whether you need personal documents notarized or business papers certified, this platform can process any document that requires notarization under Rwandan law.",
    },
    {
      id: 2,
      title: "Is it safe to get my documents notarized online?",
      description:
        "Yes, this platform is completely secure. It uses advanced security measures to protect your information and verify your identity, similar to those used in online banking. Every online session is protected, and all signatures are legally valid under Rwandan law.",
    },
    {
      id: 3,
      title: "What do I need to start a remote notarization session?",
      description:
        "You'll need three things: a device (computer, tablet, or smartphone) with a camera and internet connection, your valid ID card or passport, and the documents you want to notarize in digital form (such as PDF files). The platform will walk you through each step of the process.",
    },

    {
      id: 4,
      title: "What if I need to change my notary appointment?",
      description:
        "This platform makes it easy to change your appointment to a different notary if needed. You can transfer your booking to another available notary in your area with just a few clicks.",
    },

    {
      id: 5,
      title: "How long will my notarized documents be saved?",
      description:
        "Your documents are safely stored for 100 years, as required by Rwandan law. You can access your notarized documents whenever you need them, and only authorized people can view them, keeping your information private and secure.",
    },
  ];
  return (
    <div className=" faq" data-testid="faq-section">
      <div className="col-md-8 mx-auto">
        <Fade direction="up">
          <Heading className="mb-5" level={4}>
            FAQs
          </Heading>
        </Fade>

        <Accordion list={list} />
      </div>
    </div>
  );
}

export default FAQ;
