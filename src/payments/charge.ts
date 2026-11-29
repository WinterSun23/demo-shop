export interface ChargeRequest {
  userId: string;
  amountCents: number;
}

export async function charge(request: ChargeRequest) {
  if (request.amountCents <= 0) throw new Error("amount must be positive");
  return { ok: true, reference: "ch_" + request.userId };
}

export async function refund(reference: string, amountCents: number) {
  return { ok: true, reference, refunded: amountCents };
}
export const processingFee = (cents: number) => Math.round(cents * 0.03);
