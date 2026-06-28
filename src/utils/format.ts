export const formatCurrency = (value: number, currencySymbol: string): string => {
  return `${currencySymbol}${value.toFixed(2)}`;
};

export const formatDate = (value: string): string => {
  return new Date(value).toLocaleString();
};
