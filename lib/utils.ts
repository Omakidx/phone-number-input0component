import { AsYouType, type CountryCode } from "libphonenumber-js";

export function formatPhoneNumber(value: string, countryCode: string): string {
  // Allow digits and plus sign (for international prefix if typed manually, though we usually separate it)
  // For input field behavior, we usually just want digits.
  // However, libphonenumber can handle raw input.
  
  // We'll strip non-digits to be safe for the "raw" value we might want to store,
  // but for formatting 'AsYouType', we feed it what the user types.
  // BUT the previous requirement was "only allow number input". 
  // So we strip non-digits first to respect that, then format.
  
  const rawInput = value.replace(/\D/g, "");
  const truncatedDetails = rawInput.slice(0, 15);

  const asYouType = new AsYouType(countryCode as CountryCode);
  return asYouType.input(truncatedDetails);
}
