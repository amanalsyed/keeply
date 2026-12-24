const siteUrl = "https://www.trykeeply.live";

// FAQ text must match the visible FAQ on the homepage (app/page.tsx) word for word.
const faq: { question: string; answer: string }[] = [
  {
    question: "Does the app upload my photos?",
    answer:
      "No. Photo previews and file actions stay on your Windows PC. License activation sends the key and a random installation name to the licensing service; it does not send folder paths or image data.",
  },
  {
    question: "What happens when I press Trash?",
    answer:
      "The selected photo is sent to the Windows Recycle Bin, where Windows can restore it. The app’s Undo can restore its latest trash action when the item is still available.",
  },
  {
    question: "Can I use my license without internet?",
    answer:
      "Internet is needed for initial activation and online deactivation. After activation, that PC stays unlocked while offline.",
  },
  {
    question: "How do I move my license to another PC?",
    answer:
      "Deactivate a PC while online, then activate on the new PC. Creem enforces the three-PC activation limit.",
  },
  {
    question: "Does Keeply have a money-back guarantee?",
    answer:
      "Yes. Request a full refund within 14 calendar days of purchase by emailing our support team. See the refund policy for details.",
  },
  {
    question: "Can Keeply compress and convert images?",
    answer:
      "Yes. Bulk Compress creates smaller copies in another folder. Convert Images creates WebP, JPEG, or PNG copies. Your originals are not changed; animated GIFs and multi-page TIFFs are skipped when a tool cannot safely preserve all frames or pages.",
  },
  {
    question: "How does duplicate finding work?",
    answer:
      "Keeply groups exact copies and visually similar shots so you can compare them. You select what to move to the Windows Recycle Bin; nothing is removed automatically.",
  },
  {
    question: "How does Organize Library group my photos?",
    answer:
      "It scans locally and groups photos using details already available in the files, such as capture date, camera metadata, GPS, likely screenshots, format, dimensions, and duplicate or similar-photo matches. You choose which groups to save and where; it never deletes or moves originals.",
  },
  {
    question: "Does Keeply remember previous scans?",
    answer:
      "Yes. It keeps a local index of file details and duplicate fingerprints, then reuses that work for files that have not changed. Bulk Compress and Convert can also reuse a completed copy when the file, settings, destination, and output are still the same. You can choose to recheck all files in Organize Library.",
  },
  {
    question: "What image types are supported?",
    answer:
      "JPG, JPEG, PNG, WebP, BMP, GIF, and TIFF. WebP preview support depends on the Windows WebP Image Extension. Animated GIFs and multi-page TIFFs preview their first frame or page.",
  },
];

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: "Keeply",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/keeply-logo.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Keeply",
      publisher: { "@id": `${siteUrl}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#app`,
      name: "Keeply",
      alternateName: "Keeply Photo Sorter",
      description:
        "A Windows photo sorter and organizer that finds duplicates, compresses and converts images, all locally on your PC with nothing uploaded.",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows",
      url: `${siteUrl}/`,
      image: `${siteUrl}/og-image.png`,
      downloadUrl: "https://apps.microsoft.com/store/detail/9PL19QH8CKJ0",
      publisher: { "@id": `${siteUrl}/#org` },
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Lifetime", price: "6", priceCurrency: "USD", url: `${siteUrl}/#pricing` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export function HomeStructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }}
    />
  );
}
