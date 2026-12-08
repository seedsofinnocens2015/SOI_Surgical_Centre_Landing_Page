import doctorsData from './doctors-data.json';
import surgicalCenterData from './surgicalCenterData.json';

const LEAD_SURGICAL_SLUGS = ['dr-gauri-agarwal', 'dr-pratik-kakani'];

const SURGICAL_SPECIALIST_SLUGS = [
  'dr-sunita-jamwal',
  'dr-ayushi-agarwal',
  'dr-adrija-ghosal',
  'dr-vinod-kumar-b',
  'dr-beena-upadhyay',
  'dr-debilina-roy',
  'dr-julie-chhawchharia',
];

function sanitizeBioParagraphs(rawList = []) {
  return (Array.isArray(rawList) ? rawList : [])
    .map((item) => String(item || '').trim())
    .filter(Boolean);
}

function mapDoctorProfile(doc, { isLead = false } = {}) {
  const surgicalLeader = (surgicalCenterData?.leadershipTeam?.leaders || []).find(
    (leader) => leader.name?.toLowerCase().trim() === doc.name?.toLowerCase().trim()
  );

  return {
    slug: doc.slug,
    name: String(doc.name || '').trim(),
    role: surgicalLeader?.role || String(doc.subtitle || '').trim(),
    qualification: String(doc.qualification || surgicalLeader?.degrees || '').trim(),
    specialization: String(doc.specialization || '').trim(),
    experience: String(doc.experience || surgicalLeader?.experience || '').trim(),
    location: String(doc.location || surgicalLeader?.location || '').trim(),
    image: doc.image || surgicalLeader?.image || '',
    bio: surgicalLeader?.bio
      ? [surgicalLeader.bio]
      : sanitizeBioParagraphs(doc.description).slice(0, 2),
    education: sanitizeBioParagraphs(doc.education),
    workExperience: sanitizeBioParagraphs(doc.workExperience),
    isLead,
  };
}

export function getSurgicalDoctorsData() {
  const leadDoctors = LEAD_SURGICAL_SLUGS.map((slug) =>
    doctorsData.find((doc) => doc.slug === slug)
  )
    .filter(Boolean)
    .map((doc) => mapDoctorProfile(doc, { isLead: true }));

  const surgicalTeamDoctors = SURGICAL_SPECIALIST_SLUGS.map((slug) =>
    doctorsData.find((doc) => doc.slug === slug)
  )
    .filter(Boolean)
    .map((doc) => mapDoctorProfile(doc, { isLead: false }));

  const includedSlugs = new Set([...LEAD_SURGICAL_SLUGS, ...SURGICAL_SPECIALIST_SLUGS]);
  const networkDoctors = doctorsData
    .filter((doc) => !includedSlugs.has(doc.slug))
    .map((doc) => mapDoctorProfile(doc, { isLead: false }));

  return {
    leadDoctors,
    surgicalTeamDoctors,
    networkDoctors,
  };
}
