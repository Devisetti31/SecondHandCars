export function formatPrice(price) {
  if (typeof price !== 'number' || Number.isNaN(price)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatPriceShort(price) {
  if (typeof price !== 'number' || Number.isNaN(price)) return '₹0';
  if (price >= 10000000) {
    const cr = price / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2)} Cr`;
  }
  const lakhs = price / 100000;
  return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(2)} Lakh`;
}

export function formatKilometers(km) {
  if (typeof km !== 'number' || Number.isNaN(km)) return '0 km';
  return `${new Intl.NumberFormat('en-IN').format(km)} km`;
}

export function formatOwnerLabel(count) {
  if (count === 1) return '1st Owner';
  if (count === 2) return '2nd Owner';
  if (count === 3) return '3rd Owner';
  return `${count}th Owner`;
}
