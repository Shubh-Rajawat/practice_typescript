export const eNotaryServices = [
  {
    name: "Authentication of deeds",
    description:
      "This involves the notary verifying and confirming that a legal document (deed) is genuine and properly executed. The notary reviews the document, confirms the identity of the signers, and attests that the document was signed in their presence.",
    requirements: [
      "Presence of the person who must sign",
      "At 2 Original documents",
      "Photocopy of ID or passport",
      "Receipt of payment",
    ],
    price: [
      {
        amount: 10000,
        type: "Ambassador and First Secretary of Embassy",
      },
      {
        amount: 1950,
        type: "Private notary",
      },
      {
        amount: 1500,
        type: "Everyone else",
      },
    ],
  },
  {
    name: "Authentication of signatures",
    description:
      "The notary verifies that a signature on a document is genuine. They require identification to confirm the signer's identity and watch the person sign the document",
    requirements: [
      "Presence of the person who must sign",
      "At 2 Original documents",
      "Photocopy of ID or passport",
      "Receipt of payment",
      "Notary remains with passport/id copy, 1 of the deeds notarized, receipt",
    ],
    price: [
      {
        amount: 10000,
        type: "Ambassador and First Secretary of Embassy",
      },
      {
        amount: 1950,
        type: "Private notary",
      },
      {
        amount: 1500,
        type: "Everyone else",
      },
    ],
  },
  {
    name: "Certification of document authenticity;",
    description:
      "The notary examines a document and certifies that it is a genuine, original document. This is often used for important papers like birth certificates or academic transcripts",
    requirements: [
      "Presence of the person who must sign",
      "At 2 Original documents",
      "Photocopy of ID or passport",
      "Receipt of payment",
      "Notary remains with passport/id copy, 1 of the deeds notarized, receipt",
    ],
    price: [
      {
        amount: 10000,
        type: "Ambassador and First Secretary of Embassy",
      },
      {
        amount: 1950,
        type: "Private notary",
      },
      {
        amount: 1500,
        type: "Everyone else",
      },
    ],
  },
];
