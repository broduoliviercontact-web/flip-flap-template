export function formatCounter(value, options = {}) {
  const {
    minDigits = 0,
    separator = " ",
    prefix = "",
    suffix = "",
    decimals = 0,
    allowNegative = true,
    locale = null
  } = options;

  const numericValue = Number(value);
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0;
  const sign = safeValue < 0 && allowNegative ? "-" : "";
  const absoluteValue = Math.abs(safeValue);

  const fixed = decimals > 0 ? absoluteValue.toFixed(decimals) : Math.floor(absoluteValue).toString();
  const [integerPart, decimalPart] = fixed.split(".");
  const paddedInteger = integerPart.padStart(minDigits, "0");

  let groupedInteger = paddedInteger;
  if (separator) {
    groupedInteger = paddedInteger.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  }

  const decimalText = decimalPart ? `.${decimalPart}` : "";
  const numberText = `${sign}${groupedInteger}${decimalText}`;
  const displayText = `${prefix}${numberText}${suffix}`;

  const parts = displayText.split("").map((char, index) => ({
    char,
    index,
    type: /[0-9]/.test(char) ? "digit" : "symbol"
  }));

  return {
    raw: value,
    value: safeValue,
    sign,
    integer: paddedInteger,
    groupedInteger,
    decimal: decimalPart || "",
    numberText,
    displayText,
    chars: displayText.split(""),
    parts,
    locale
  };
}
