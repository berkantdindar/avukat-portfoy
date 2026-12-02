import {
  Briefcase,
  Car,
  Coins,
  FileText,
  Gavel,
  Globe,
  Handshake,
  HeartHandshake,
  House,
  Landmark,
  Scale,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Icon choices offered in the panel for practice areas. Keys are stored in the DB. */
export const PRACTICE_AREA_ICONS: Record<string, { label: string; Icon: LucideIcon }> = {
  scale: { label: 'Terazi (genel)', Icon: Scale },
  family: { label: 'Aile', Icon: Users },
  heart: { label: 'Kalp / el sıkışma', Icon: HeartHandshake },
  briefcase: { label: 'Çanta (iş)', Icon: Briefcase },
  gavel: { label: 'Tokmak (ceza)', Icon: Gavel },
  house: { label: 'Ev (kira, gayrimenkul)', Icon: House },
  landmark: { label: 'Bina (ticaret, idare)', Icon: Landmark },
  scroll: { label: 'Belge rulosu (miras)', Icon: ScrollText },
  handshake: { label: 'El sıkışma (sözleşme)', Icon: Handshake },
  shield: { label: 'Kalkan (tüketici, sigorta)', Icon: ShieldCheck },
  file: { label: 'Dosya (icra, idari işlemler)', Icon: FileText },
  coins: { label: 'Para (alacak, vergi)', Icon: Coins },
  car: { label: 'Araç (trafik kazası)', Icon: Car },
  health: { label: 'Sağlık (malpraktis)', Icon: Stethoscope },
  globe: { label: 'Dünya (yabancılar hukuku)', Icon: Globe },
}

export const practiceAreaIcon = (key?: string | null): LucideIcon =>
  (key && PRACTICE_AREA_ICONS[key]?.Icon) || Scale
