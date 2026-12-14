export const TEAM_SIZES = ["1 to 10", "11 to 50", "51 to 200", "More than 200"] as const;
export const CONTACT_NEEDS = ["Book a demo", "Setup help", "Pricing question", "Something else"] as const;

export const CONTACT_FIELDS = [
  "fullName",
  "email",
  "company",
  "phone",
  "teamSize",
  "need",
  "message",
  "consent",
] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];

function trimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string): boolean {
  if (email.length > 254) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (
    local.length === 0 ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)
  ) {
    return false;
  }

  if (domain.length > 253) return false;
  const labels = domain.split(".");
  return (
    labels.length >= 2 &&
    labels.every((label) =>
      label.length <= 63 &&
      /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label)
    ) &&
    labels[labels.length - 1].length >= 2
  );
}

export function validateContactField(field: ContactField, rawValue: unknown): string {
  if (field === "consent") {
    return rawValue === true ? "" : "Please agree before sending your request.";
  }

  const value = trimmedString(rawValue);
  switch (field) {
    case "fullName":
      if (!value) return "Enter your full name.";
      if (value.length < 2 || value.length > 120 || !/^[\p{L}\p{M}][\p{L}\p{M}\p{Zs}'’-]*$/u.test(value)) {
        return "Use 2–120 letters, spaces, apostrophes or hyphens for your name.";
      }
      return "";
    case "email":
      return isValidEmail(value) ? "" : "Enter a valid email address.";
    case "company":
      if (!value) return "Enter your company name.";
      if (value.length > 120 || !/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .,'’&()/#:+-]*$/u.test(value)) {
        return "Use up to 120 characters with letters, numbers or common company-name punctuation.";
      }
      return "";
    case "phone": {
      if (!value) return "Enter your 10-digit phone number.";
      return /^\d{10}$/.test(value)
        ? ""
        : "Enter exactly 10 digits.";
    }
    case "teamSize":
      return TEAM_SIZES.some((size) => size === value)
        ? ""
        : "Choose a valid team size.";
    case "need":
      return CONTACT_NEEDS.some((requestType) => requestType === value)
        ? ""
        : "Choose a valid request type.";
    case "message":
      if (!value) return "Enter a message.";
      return value.length >= 10 && value.length <= 1000
        ? ""
        : "Your message must be between 10 and 1,000 characters.";
  }
}
