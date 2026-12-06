import {
  Briefcase,
  Building,
  Building2,
  Car,
  Coins,
  CreditCard,
  FileText,
  Gavel,
  Globe,
  Handshake,
  HeartHandshake,
  House,
  IdCard,
  KeyRound,
  Landmark,
  Laptop,
  Lightbulb,
  MessagesSquare,
  Scale,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  Umbrella,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Icon choices offered in the panel for practice areas. Keys are stored in the DB. */
export const PRACTICE_AREA_ICONS: Record<string, { label: string; Icon: LucideIcon }> = {
  scale: { label: 'Terazi (genel)', Icon: Scale },
  family: { label: 'Aile', Icon: Users },
  heart: { label: 'Kalp / el sıkışma (sosyal güvenlik)', Icon: HeartHandshake },
  briefcase: { label: 'Çanta (iş)', Icon: Briefcase },
  gavel: { label: 'Tokmak (ceza)', Icon: Gavel },
  house: { label: 'Ev (gayrimenkul)', Icon: House },
  landmark: { label: 'Kamu binası (idare)', Icon: Landmark },
  company: { label: 'Şirket binası (ticaret)', Icon: Building2 },
  apartment: { label: 'Apartman (kat mülkiyeti)', Icon: Building },
  scroll: { label: 'Belge rulosu (miras)', Icon: ScrollText },
  handshake: { label: 'El sıkışma (sözleşme)', Icon: Handshake },
  shield: { label: 'Kalkan (tüketici)', Icon: ShieldCheck },
  umbrella: { label: 'Şemsiye (sigorta)', Icon: Umbrella },
  person: { label: 'Kimlik kartı (kişiler hukuku)', Icon: IdCard },
  file: { label: 'Dosya (icra, idari işlemler)', Icon: FileText },
  coins: { label: 'Para (alacak, vergi)', Icon: Coins },
  car: { label: 'Araç (trafik kazası)', Icon: Car },
  health: { label: 'Sağlık (malpraktis)', Icon: Stethoscope },
  globe: { label: 'Dünya (yabancılar hukuku)', Icon: Globe },
  key: { label: 'Anahtar (kira)', Icon: KeyRound },
  laptop: { label: 'Bilgisayar (bilişim, KVKK)', Icon: Laptop },
  lightbulb: { label: 'Ampul (marka, patent, telif)', Icon: Lightbulb },
  card: { label: 'Banka kartı (bankacılık)', Icon: CreditCard },
}

export const practiceAreaIcon = (key?: string | null): LucideIcon =>
  (key && PRACTICE_AREA_ICONS[key]?.Icon) || Scale

/** Icon of an FAQ group: the practice area's icon, or a speech bubble for general questions. */
export const faqGroupIcon = (key?: string | null): LucideIcon =>
  key === 'general' ? MessagesSquare : practiceAreaIcon(key)
