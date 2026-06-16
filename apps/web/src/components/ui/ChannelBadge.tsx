import { Globe2, MessageCircle, Phone, Send, Smartphone, TestTube2 } from "lucide-react";

import type { SupportedChannel } from "@ekjaga/shared";

const channelLabels: Record<SupportedChannel, string> = {
  website: "Website",
  telegram: "Telegram",
  whatsapp: "WhatsApp",
  messenger: "Messenger",
  call: "Call",
  simulator: "Simulator"
};

const channelIcons = {
  website: Globe2,
  telegram: Send,
  whatsapp: Smartphone,
  messenger: MessageCircle,
  call: Phone,
  simulator: TestTube2
} satisfies Record<SupportedChannel, typeof Globe2>;

type ChannelBadgeProps = {
  channel: SupportedChannel;
};

export function ChannelBadge({ channel }: ChannelBadgeProps) {
  const Icon = channelIcons[channel];

  return (
    <span className="channel-badge" data-channel={channel}>
      <span className="channel-badge__dot" aria-hidden="true" />
      <Icon aria-hidden="true" size={14} />
      <span>{channelLabels[channel]}</span>
    </span>
  );
}
