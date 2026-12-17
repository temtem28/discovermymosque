export interface ComingSoonMosque {
  slug: string;
  name: string;
  city: string;
  state: string;
}

// Scanned in Matterport, not yet published. To publish one: add its full entry to mosques.ts and delete it here.
export const comingSoon: ComingSoonMosque[] = [
  { slug: 'masjid-jamek-kuala-lumpur', name: 'Masjid Jamek Sultan Abdul Samad', city: 'Kuala Lumpur', state: 'Kuala Lumpur' },
  { slug: 'masjid-al-azim-melaka', name: 'Masjid Al-Azim', city: 'Melaka', state: 'Melaka' },
  { slug: 'masjid-alwi-perlis', name: 'Masjid Alwi', city: 'Kangar', state: 'Perlis' },
]
