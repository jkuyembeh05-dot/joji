import { Globe, LucideIcon, Mail, MapPin, Phone } from 'lucide-react';
import { PersonalInfo } from '../types';

export interface DateRangeOptions {
  separator?: string;
  presentLabel?: string;
}

export const formatDateRange = (
  startDate: string,
  endDate: string,
  current: boolean,
  { separator = '-', presentLabel = 'Present' }: DateRangeOptions = {}
): string => `${startDate} ${separator} ${current ? presentLabel : endDate}`;

/** Bar width used by templates that render skill level as a progress bar. */
export const skillLevelWidth = (level: string): string =>
  level === 'Expert' ? '100%' : level === 'Intermediate' ? '65%' : '35%';

/** Proficiency score (0-100) used by templates that show a numeric skill level. */
export const skillLevelScore = (level: string): number => {
  switch (level) {
    case 'Expert':
      return 95;
    case 'Intermediate':
      return 70;
    case 'Beginner':
      return 40;
    default:
      return 50;
  }
};

export type ContactFieldKey = 'email' | 'phone' | 'location' | 'website';

export interface ContactItem {
  key: ContactFieldKey;
  value: string;
  icon: LucideIcon;
  href?: string;
}

const CONTACT_ICONS: Record<ContactFieldKey, LucideIcon> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  website: Globe,
};

const DEFAULT_CONTACT_ORDER: ContactFieldKey[] = ['email', 'phone', 'location', 'website'];

const contactHref = (key: ContactFieldKey, value: string): string | undefined => {
  if (key === 'email') return `mailto:${value}`;
  if (key === 'website') return value;
  return undefined;
};

/** Non-empty contact entries of `personalInfo`, in the requested order. */
export const getContactItems = (
  personalInfo: PersonalInfo,
  keys: ContactFieldKey[] = DEFAULT_CONTACT_ORDER
): ContactItem[] =>
  keys
    .filter((key) => Boolean(personalInfo[key]))
    .map((key) => ({
      key,
      value: personalInfo[key],
      icon: CONTACT_ICONS[key],
      href: contactHref(key, personalInfo[key]),
    }));
