export const SUPPORTED_CHANNELS = [
  "website",
  "telegram",
  "whatsapp",
  "messenger",
  "call",
  "simulator"
] as const;

export type SupportedChannel = (typeof SUPPORTED_CHANNELS)[number];

export const APP_NAME = "EkJaga AI";
