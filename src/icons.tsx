import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import Calendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon";
import Airplane01Icon from "@hugeicons/core-free-icons/Airplane01Icon";
import Ticket01Icon from "@hugeicons/core-free-icons/Ticket01Icon";
import IdCardIcon from "@hugeicons/core-free-icons/IdCardIcon";
import NewspaperIcon from "@hugeicons/core-free-icons/NewspaperIcon";
import Clock01Icon from "@hugeicons/core-free-icons/Clock01Icon";
import MoneyBag01Icon from "@hugeicons/core-free-icons/MoneyBag01Icon";
import PoliceBadgeIcon from "@hugeicons/core-free-icons/PoliceBadgeIcon";
import Archive01Icon from "@hugeicons/core-free-icons/Archive01Icon";
import MicroscopeIcon from "@hugeicons/core-free-icons/MicroscopeIcon";
import Building02Icon from "@hugeicons/core-free-icons/Building02Icon";
import JusticeScale01Icon from "@hugeicons/core-free-icons/JusticeScale01Icon";
import FolderArchiveIcon from "@hugeicons/core-free-icons/FolderArchiveIcon";
import UserIcon from "@hugeicons/core-free-icons/UserIcon";
import File01Icon from "@hugeicons/core-free-icons/File01Icon";

export const ICONS = {
  calendar: Calendar03Icon,
  plane: Airplane01Icon,
  ticket: Ticket01Icon,
  id: IdCardIcon,
  news: NewspaperIcon,
  clock: Clock01Icon,
  money: MoneyBag01Icon,
  police: PoliceBadgeIcon,
  archive: Archive01Icon,
  microscope: MicroscopeIcon,
  industry: Building02Icon,
  law: JusticeScale01Icon,
  files: FolderArchiveIcon,
  person: UserIcon,
  file: File01Icon,
} as const;

export type IconName = keyof typeof ICONS;

export const TabIcon: React.FC<{ name: IconName; size?: number }> = ({ name, size = 26 }) => (
  <HugeiconsIcon icon={ICONS[name]} size={size} strokeWidth={1.6} color="currentColor" />
);
