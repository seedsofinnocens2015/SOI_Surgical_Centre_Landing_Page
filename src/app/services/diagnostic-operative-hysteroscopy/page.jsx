import SpecialtyPageView from '@/app/Components/SpecialtyPageView';
import { SURGICAL_SPECIALTIES } from '@/app/data/surgicalConstants';

const specialty = SURGICAL_SPECIALTIES.find(
  (item) => item.slug === 'diagnostic-operative-hysteroscopy'
);

export const metadata = {
  title: `${specialty.title} | Seeds of Innocence Surgical Centre`,
  description: specialty.intro,
  alternates: {
    canonical: `https://soisurgicalcentre.seedsofinnocens.com${specialty.href}`,
  },
};

export default function DiagnosticOperativeHysteroscopyPage() {
  return <SpecialtyPageView specialty={specialty} />;
}
