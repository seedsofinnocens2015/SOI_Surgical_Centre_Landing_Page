import centresAllData from './centres-data.json';

const ALL_CENTRES = centresAllData.centres || [];

/**
 * Surgical Centre directory configuration.
 * Verified centre details are pulled strictly from centres-data.json.
 * To add a new centre, add its config entry below (and its verified record in centres-data.json if available).
 */
const SURGICAL_CENTRE_DIRECTORY_CONFIG = [
  {
    id: 'delhi',
    city: 'Delhi',
    displayName: 'Delhi (Malviya Nagar)',
    bookingCentreValue: 'Delhi',
    sourceSlug: 'malviya-nagar-delhi',
  },
  {
    id: 'gurgaon',
    city: 'Gurgaon',
    displayName: 'Gurugram (Gurgaon)',
    bookingCentreValue: 'Gurgaon',
    sourceSlug: 'gurugram-haryana',
  },
  {
    id: 'ghaziabad',
    city: 'Ghaziabad',
    displayName: 'Ghaziabad',
    bookingCentreValue: 'Ghaziabad',
    sourceSlug: 'ghaziabad-uttar-pradesh',
  },
  {
    id: 'lucknow',
    city: 'Lucknow',
    displayName: 'Lucknow',
    bookingCentreValue: 'Lucknow',
    sourceSlug: 'lucknow-uttar-pradesh',
  },
  {
    id: 'meerut',
    city: 'Meerut',
    displayName: 'Meerut',
    bookingCentreValue: 'Meerut',
    sourceSlug: 'meerut-uttar-pradesh',
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    displayName: 'Kolkata',
    bookingCentreValue: 'Kolkata',
    sourceSlug: 'kolkata',
  },
  {
    id: 'noida',
    city: 'Noida',
    displayName: 'Noida',
    bookingCentreValue: 'Noida',
    sourceSlug: null,
  },
];

export function getSurgicalCentresList() {
  return SURGICAL_CENTRE_DIRECTORY_CONFIG.map((entry) => {
    const matched = entry.sourceSlug
      ? ALL_CENTRES.find((centre) => centre.slug === entry.sourceSlug)
      : null;

    if (!matched) {
      return {
        id: entry.id,
        city: entry.city,
        displayName: entry.displayName,
        bookingCentreValue: entry.bookingCentreValue,
        isVerified: false,
        address: '',
        phone: '',
        timings: '',
        openDays: '',
        image: '',
        mapUrl: '',
        directionUrl: '',
      };
    }

    const rawPhone = matched.contactInfo?.phone || matched.phone || '';
    return {
      id: entry.id,
      city: entry.city,
      displayName: entry.displayName,
      bookingCentreValue: entry.bookingCentreValue,
      isVerified: true,
      address: matched.contactInfo?.address || matched.location || '',
      phone: rawPhone,
      timings: matched.contactInfo?.timings || matched.timing || '',
      openDays: matched.contactInfo?.openDays || '',
      image: matched.image || '',
      mapUrl: matched.contactInfo?.mapUrl || '',
      directionUrl: matched.contactInfo?.direction || '',
    };
  });
}
