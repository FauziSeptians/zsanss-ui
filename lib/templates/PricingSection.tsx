import * as React from "react";
import { cn } from "@/utils/cn";
import { Accordion } from "@/components/Accordion";
import { Typography } from "@/components/Typography";
import { PricingCard, type PricingCardProps } from "@/molecules/PricingCard";

/** FAQ entry rendered below the pricing grid in {@link PricingSection}. */
export interface PricingFaqItem {
  id: string;
  question: React.ReactNode;
  answer: React.ReactNode;
}

/** Props for {@link PricingSection}. */
export interface PricingSectionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section heading. */
  title: React.ReactNode;
  /** Optional subtitle below the heading. */
  description?: React.ReactNode;
  /** Pricing plans rendered via {@link PricingCard}. */
  plans: PricingCardProps[];
  /** Optional FAQ items rendered via {@link Accordion}. */
  faqs?: PricingFaqItem[];
}

/**
 * Landing page Pricing + FAQ template composed from
 * {@link Typography}, {@link PricingCard}, and {@link Accordion}.
 */
export function PricingSection({
  className,
  title,
  description,
  plans,
  faqs,
  ...props
}: PricingSectionProps) {
  return (
    <section
      data-slot="pricing-section"
      className={cn("grid w-full gap-10 py-6", className)}
      {...props}
    >
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <Typography.Title level={2}>{title}</Typography.Title>
        {description && (
          <Typography.Text variant="muted" size="base">
            {description}
          </Typography.Text>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.title} {...plan} />
        ))}
      </div>

      {faqs && faqs.length > 0 && (
        <div className="mx-auto w-full max-w-2xl space-y-3">
          <Typography.Title level={4} className="text-center">
            Frequently Asked Questions
          </Typography.Title>
          <Accordion>
            {faqs.map((faq) => (
              <Accordion.Item key={faq.id} value={faq.id} title={faq.question}>
                {faq.answer}
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      )}
    </section>
  );
}
PricingSection.displayName = "PricingSection";
