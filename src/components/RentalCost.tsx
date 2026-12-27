import { cardHold, formatUsd, pricing } from "@/config/pricing";

export function RentalCost({ rental }: { rental: number | null }) {
  return (
    <div className="rental-cost" aria-live="polite" aria-atomic="true">
      {rental === null ? (
        <>
          <p><strong>Custom quote</strong></p>
          <p>We’ll confirm the card hold, including the {formatUsd(pricing.damageDeposit)} refundable deposit, by email.</p>
        </>
      ) : (
        <>
          <p><strong>{formatUsd(cardHold(rental))}</strong> held on your card at booking</p>
          <p>{formatUsd(rental)} weekend rental + {formatUsd(pricing.damageDeposit)} refundable deposit</p>
        </>
      )}
    </div>
  );
}
