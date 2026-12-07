import { useState } from "react";
import { WORKFLOWS } from "@/data/commodities";
import { SectionHeader } from "@/components/common/SectionHeader";

export function HowItWorks() {
  const [role, setRole] = useState("buyers");
  const steps = WORKFLOWS[role];

  return (
    <section className="section section-tinted" id="how-it-works">
      <div className="container">
        <SectionHeader
          eyebrow="Dual-Sided Marketplace"
          title="Simple Trading Process for Buyers & Suppliers"
          description="Whether you are procuring bulk raw materials or selling harvest lots, our trade desk keeps pricing, testing, and dispatch straightforward."
          centered
        />

        <div className="workflow-switcher" role="tablist" aria-label="Workflow role">
          <button
            type="button"
            className={`workflow-tab ${role === "buyers" ? "active" : ""}`}
            role="tab"
            aria-selected={role === "buyers"}
            onClick={() => setRole("buyers")}
          >
            For Bulk Buyers
          </button>
          <button
            type="button"
            className={`workflow-tab ${role === "sellers" ? "active" : ""}`}
            role="tab"
            aria-selected={role === "sellers"}
            onClick={() => setRole("sellers")}
          >
            For Farmers &amp; Sellers
          </button>
        </div>

        <div className="workflow-panel">
          {steps.map((item) => (
            <article className="step-card" key={item.step}>
              <span className="step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
