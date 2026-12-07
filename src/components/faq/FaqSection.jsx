import { useState } from "react";
import { FAQS } from "@/data/community";
import { SectionHeader } from "@/components/common/SectionHeader";

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section section-faq" id="faq">
      <div className="container faq-container">
        <SectionHeader
          eyebrow="Frequently Asked Questions"
          title="Everything You Need to Know Before Trading"
          description="Answers on bulk purchasing, selling farm produce, quality inspections, minimum lot sizes, and corporate credentials."
          centered
        />

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.id}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={`answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-q-left">
                    <span className="faq-num">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item.question}</span>
                  </span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer" id={`answer-${item.id}`}>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
