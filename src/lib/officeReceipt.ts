/** Save an existing receipt even if the original payment method is unknown.
 *  Email still requires a recorded method, as enforced by the server.
 */
export function receiptPaymentError(date: string | undefined, method: string | undefined, total: number, emailing: boolean): string {
  if (!date?.trim()) return "Choose the payment date for the receipt.";
  if (!Number.isFinite(total) || total <= 0) return "A receipt needs a payment amount greater than $0.";
  if (emailing && !method?.trim()) return "Choose the actual payment method before emailing this receipt.";
  return "";
}
