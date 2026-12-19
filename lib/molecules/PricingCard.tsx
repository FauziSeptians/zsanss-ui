import * as React from "react";
import { cn } from "@/utils/cn";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";

/** Props for {@link PricingCard}. */
export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tier name (e.g. `Starter`, `Pro`). */
  title: string;
  /** Short subtitle describing who the plan is for. */
  description?: string;
  /** Formatted price label (e.g. `Rp 5jt`). */
  price: string;
  /** Billing period suffix (e.g. `/project`). */
  period?: string;
  /** List of included features. */
  features: string[];
  /** Optional highlight badge (e.g. `Popular`). */
  badge?: string;
  /** Visually emphasizes the recommended card. @default false */
  highlighted?: boolean;
  /** CTA button label. @default "Choose Plan" */
  ctaLabel?: string;
  /** Callback fired when CTA button is clicked. */
  onSelectPlan?: () => void;
}

/**
 * Molecule composing {@link Card}, {@link Badge}, feature checklist, and {@link Button}
 * for landing page pricing sections.
 */
export function PricingCard({
  className,
  title,
  description,
  price,
  period,
  features,
  badge,
  highlighted = false,
  ctaLabel = "Choose Plan",
  onSelectPlan,
  ...props
}: PricingCardProps) {
  return (
    <Card
      data-slot="pricing-card"
      className={cn(
        "relative flex flex-col justify-between",
        highlighted && "border-primary shadow-md ring-1 ring-primary/20",
        className
      )}
      {...props}
    >
      <Card.Header>
        <div className="flex items-center justify-between gap-2">
          <Card.Title>{title}</Card.Title>
          {badge && <Badge variant={highlighted ? "default" : "secondary"}>{badge}</Badge>}
        </div>
        {description && <Card.Description>{description}</Card.Description>}
      </Card.Header>

      <Card.Content className="space-y-4">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight">{price}</span>
          {period && (
            <span className="text-xs text-muted-foreground">{period}</span>
          )}
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {features.map((feat) => (
            <li key={feat} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-success font-bold">
                ✓
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </Card.Content>

      <Card.Footer>
        <Button
          className="w-full"
          variant={highlighted ? "default" : "outline"}
          onClick={onSelectPlan}
        >
          {ctaLabel}
        </Button>
      </Card.Footer>
    </Card>
  );
}
PricingCard.displayName = "PricingCard";

export default PricingCard;
