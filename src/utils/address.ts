/* Address utilities */

export function formatAddress(address: any): string {
  const { street, city, state, zip } = address;
  return `${street}, ${city}, ${state}, ${zip}`;
}

export function validateZipCode(zipCode: string): boolean {
  const usZipRegex = /(^\d{5}$)|(^\d{5}-\d{4}$)/;
  return usZipRegex.test(zipCode);
}