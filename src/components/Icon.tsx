import {
  Bed, Building2, ChartLine, ClipboardCheck, Factory, FileText, Gem, IndianRupee, Link2, PenLine,
  Search, ShieldCheck, Ship, ShoppingCart, Sparkles, Stethoscope, Store, UserCheck, Wrench,
  type LucideProps,
} from "lucide-react";

const icons = {
  Bed, Building2, ChartLine, ClipboardCheck, Factory, FileText, Gem, IndianRupee, Link2, PenLine,
  Search, ShieldCheck, Ship, ShoppingCart, Sparkles, Stethoscope, Store, UserCheck, Wrench,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" {...props} />;
}
