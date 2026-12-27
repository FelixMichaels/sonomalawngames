import Link from "next/link";
import { cardHold, formatUsd, pricing } from "@/config/pricing";

const deposit = `${formatUsd(pricing.damageDeposit)} refundable deposit`;

export function DepositLink() {
  return <Link href="/faq#deposit" className="deposit-link">{deposit}</Link>;
}

export function RentalCost({ rental, linkToPolicy = false }: { rental: number | null; linkToPolicy?: boolean }) {
  return (
    <div className="rental-cost" aria-live="polite" aria-atomic="true">
      {rental === null ? (
        <>
          <p className="cost-total"><strong>Custom quote</strong></p>
          <p>We’ll confirm the card hold, including the {deposit}, by email.</p>
        </>
      ) : (
        <>
          <p>
            {formatUsd(rental)} weekend rental{" "}
            <span>+ {linkToPolicy ? <DepositLink /> : deposit}</span>
          </p>
          <p className="cost-total">
            <strong>{formatUsd(cardHold(rental))}</strong> held on your card at booking
          </p>
        </>
      )}
    </div>
  );
}
