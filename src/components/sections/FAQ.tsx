import { useEffect, useState, type CSSProperties } from "react";
import BG from "../../assets/final_background.jpeg";
import bottomBackgroundMobile from "../../assets/bottom_background_mobile.webp";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Who can attend WiTCON?",
    answer:
      "WiTCON is open to students and anyone interested in technology, networking, and professional development. While the conference celebrates and supports women in technology, everyone interested in being part of the community is welcome.",
  },
  {
    question: "Do I need experience in technology to attend?",
    answer:
      "Not at all! You do not need prior experience or a specific technology major to participate. WiTCON is designed to provide opportunities for people at different stages of their academic and professional journeys.",
  },
  {
    question: "When and where will WiTCON 2027 take place?",
    answer:
      "WiTCON 2027 will take place on March 26, 2027, at Florida International University's (FIU) Graham Center. Stay tuned for more details about the event schedule and programming.",
  },
  {
    question: "How much does it cost to attend?",
    answer:
      "WiTCON 2027 is completely free to attend! Simply register and submit a resume to secure your spot.",
  },
  {
    question: "What can I expect at WiTCON?",
    answer:
      "WiTCON brings together students, professionals, and members of the technology community through opportunities for learning, networking, mentorship, and career development.",
  },
  {
    question: "Who organizes WiTCON?",
    answer:
      "WiTCON is organized by Women in Computer Science at Florida International University.",
  },
  {
    question: "How can I stay updated about WiTCON?",
    answer:
      "Follow WiCS FIU on social media and check the WiTCON website for announcements, registration information, event details, and other updates.",
  },
];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => setIsDesktop(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isDesktop;
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isDesktop = useIsDesktop();
  const activeBg = isDesktop ? BG : bottomBackgroundMobile;

  const sectionStyle: CSSProperties = {
    backgroundImage: `url("${activeBg}")`,
    backgroundSize: isDesktop ? "100% auto" : "cover",
    backgroundPosition: isDesktop ? "center" : "bottom center",
    backgroundRepeat: "no-repeat",
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      className="mx-auto w-full px-3 py-12 sm:px-6 md:px-0 md:py-16"
      style={sectionStyle}
    >
      {/* Section heading */}
      <div className="mx-auto max-w-4xl px-3 py-4 sm:p-6 md:px-0 md:py-0">
        <div className="mb-8 text-center">
          <h2 className="font-the-seasons text-3xl font-bold text-burgundy sm:text-5xl">
            FAQ
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-arima text-sm leading-snug text-[#013D32] sm:text-base">
            Find answers to some of the most common questions about WiTCON 2027.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-3 sm:space-y-4 sm:px-4 md:px-0">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border backdrop-blur-xs transition-all duration-300 ${
                  isOpen
                    ? "border-burgundy bg-cream/95 shadow-sm"
                    : "border-dark-green/30 bg-cream/55 hover:border-pink hover:bg-cream/85"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left sm:gap-6 sm:px-6 sm:py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-arima text-sm font-bold leading-snug text-burgundy sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-arima text-lg font-bold transition-transform duration-300 sm:h-8 sm:w-8 ${
                      isOpen
                        ? "bg-burgundy text-cream"
                        : "bg-pink/20 text-burgundy"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 font-arima text-xs leading-5 text-[#013D32] sm:px-6 sm:pb-5 sm:text-sm sm:leading-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}