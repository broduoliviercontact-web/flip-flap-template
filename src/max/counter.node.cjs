const maxApi = require("max-api");

function formatCounter(value, options = {}) {
  const minDigits = Number(options.minDigits || 0);
  const separator = options.separator === undefined ? " " : String(options.separator);
  const suffix = options.suffix || "";
  const prefix = options.prefix || "";

  const numericValue = Number(value);
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0;
  const integer = Math.floor(Math.abs(safeValue)).toString().padStart(minDigits, "0");
  const sign = safeValue < 0 ? "-" : "";
  const grouped = separator ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : integer;
  const text = `${prefix}${sign}${grouped}${suffix}`;

  return {
    value: safeValue,
    text,
    chars: text.split(""),
    digits: integer.split("")
  };
}

let config = {
  minDigits: 0,
  separator: " ",
  prefix: "",
  suffix: ""
};

maxApi.addHandler("config", (...args) => {
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i];
    const value = args[i + 1];
    if (key !== undefined && value !== undefined) {
      config[key] = value;
    }
  }
  maxApi.outlet("config", JSON.stringify(config));
});

maxApi.addHandler("set", (value) => {
  const result = formatCounter(value, config);
  maxApi.outlet("text", result.text);
  maxApi.outlet("chars", result.chars.join(" "));
  maxApi.outlet("digits", result.digits.join(" "));
});

maxApi.addHandler("bang", () => {
  maxApi.outlet("ready", "flip-flap-counter");
});

maxApi.post("flip-flap-counter Node for Max script loaded");
