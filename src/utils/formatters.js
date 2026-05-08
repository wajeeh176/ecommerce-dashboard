export function formatCurrency(value) {
  const amount = Number(value ?? 0);
  return `Rs ${new Intl.NumberFormat("en-IN").format(amount)}`;
}

export function formatDate(value) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date(value));
}

export function capitalize(value) {
  if (!value) {
    return "-";
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}
