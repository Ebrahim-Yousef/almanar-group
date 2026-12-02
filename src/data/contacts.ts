export type ContactRole = "manager" | "employee";
export type ContactCapabilityKey = "callsOnly" | "callsAndWhatsApp";

export interface ContactPerson {
  readonly id: string;
  readonly phone: string;
  readonly role: ContactRole;
  readonly roleLabel: string;
  readonly supportsCall: boolean;
  readonly supportsWhatsApp: boolean;
  readonly capabilityKey: ContactCapabilityKey;
  readonly capabilityLabel: string;
}

export const OFFICE_IDENTITY = {
  arabicName: "المنار جروب",
  englishName: "Almanar Group",
  monogram: "FM",
  defaultWhatsAppNumber: "01004024044",
} as const;

export const MANAGER_CONTACTS: readonly ContactPerson[] = [
  {
    id: "manager-calls-only",
    phone: "01015960158",
    role: "manager",
    roleLabel: "مدير المكتب",
    supportsCall: true,
    supportsWhatsApp: false,
    capabilityKey: "callsOnly",
    capabilityLabel: "مكالمات فقط",
  },
  {
    id: "manager-default-whatsapp",
    phone: "01004024044",
    role: "manager",
    roleLabel: "مدير المكتب",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
  {
    id: "manager-whatsapp-2",
    phone: "01096739795",
    role: "manager",
    roleLabel: "مدير المكتب",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
] as const;

export const EMPLOYEE_CONTACTS: readonly ContactPerson[] = [
  {
    id: "employee-1",
    phone: "01039401202",
    role: "employee",
    roleLabel: "فريق المبيعات",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
  {
    id: "employee-2",
    phone: "01039402401",
    role: "employee",
    roleLabel: "فريق المبيعات",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
  {
    id: "employee-3",
    phone: "01090484717",
    role: "employee",
    roleLabel: "فريق المبيعات",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
  {
    id: "employee-4",
    phone: "01127353667",
    role: "employee",
    roleLabel: "فريق المبيعات",
    supportsCall: true,
    supportsWhatsApp: true,
    capabilityKey: "callsAndWhatsApp",
    capabilityLabel: "مكالمات وواتساب",
  },
] as const;

export const ALL_CONTACTS: readonly ContactPerson[] = [
  ...MANAGER_CONTACTS,
  ...EMPLOYEE_CONTACTS,
] as const;

/**
 * Normalizes an Egyptian local mobile number (e.g. 01004024044)
 * into international digits without leading '+' (201004024044).
 */
export function toEgyptInternationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("20") && digits.length === 12) {
    return digits;
  }

  if (digits.startsWith("0") && digits.length === 11) {
    return `20${digits.slice(1)}`;
  }

  return digits;
}

export function getTelHref(phone: string): string {
  return `tel:+${toEgyptInternationalDigits(phone)}`;
}

/**
 * Generates a WhatsApp URL only when the contact is permitted for WhatsApp.
 * Explicitly blocks WhatsApp links for call-only numbers such as 01015960158.
 */
export function getWhatsAppHref(
  contact: Pick<ContactPerson, "phone" | "supportsWhatsApp">,
  prefilledMessage?: string
): string | null {
  if (!contact.supportsWhatsApp) {
    return null;
  }

  const international = toEgyptInternationalDigits(contact.phone);
  const baseUrl = `https://wa.me/${international}`;

  if (!prefilledMessage) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(prefilledMessage)}`;
}

export const CALL_ONLY_BLOCKED_WHATSAPP_NUMBERS = new Set<string>(["01015960158"]);

/**
 * Future property scalability helper:
 * Resolves the WhatsApp contact for a property listing.
 * Falls back to the office default WhatsApp contact (01004024044)
 * when no number is assigned or when the number is not allowed for WhatsApp
 * (e.g. 01015960158 is strictly calls-only).
 */
export function resolvePropertyWhatsAppNumber(
  assignedWhatsAppNumber?: string | null
): string {
  const fallback = OFFICE_IDENTITY.defaultWhatsAppNumber;

  if (!assignedWhatsAppNumber) {
    return fallback;
  }

  const normalized = assignedWhatsAppNumber.replace(/\D/g, "");
  if (!normalized || CALL_ONLY_BLOCKED_WHATSAPP_NUMBERS.has(normalized)) {
    return fallback;
  }

  const knownContact = ALL_CONTACTS.find(
    (contact) => contact.phone === normalized
  );
  if (knownContact) {
    return knownContact.supportsWhatsApp ? knownContact.phone : fallback;
  }

  // Allow future valid Egyptian mobile numbers assigned from a database
  if (/^01[0125]\d{8}$/.test(normalized)) {
    return normalized;
  }

  return fallback;
}

export function resolvePropertyWhatsAppContact(
  assignedEmployeePhone?: string | null
): ContactPerson {
  const defaultContact = MANAGER_CONTACTS.find(
    (contact) => contact.phone === OFFICE_IDENTITY.defaultWhatsAppNumber
  )!;

  const resolvedPhone = resolvePropertyWhatsAppNumber(assignedEmployeePhone);
  const matched = ALL_CONTACTS.find(
    (contact) => contact.phone === resolvedPhone && contact.supportsWhatsApp
  );

  return matched ?? defaultContact;
}

export function getPropertyWhatsAppHref(
  assignedEmployeePhone?: string | null,
  prefilledMessage?: string
): string {
  const resolvedPhone = resolvePropertyWhatsAppNumber(assignedEmployeePhone);
  const baseUrl = `https://wa.me/${toEgyptInternationalDigits(resolvedPhone)}`;

  if (!prefilledMessage) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(prefilledMessage)}`;
}
