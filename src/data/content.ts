export type Listing = {
  id: string;
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  tag: string;
};

export type Agent = {
  id: string;
  name: string;
  title: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
};

export type Stat = {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
};

export const listings: Listing[] = [
  {
    id: 'villa-aurelia',
    name: 'Villa Aurelia',
    location: 'Bel Air, Los Angeles',
    price: '$18,500,000',
    beds: 6,
    baths: 9,
    area: '12,400 sq ft',
    image:
      'https://images.pexels.com/photos/8082322/pexels-photo-8082322.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Exclusive',
  },
  {
    id: 'the-meridian',
    name: 'The Meridian Penthouse',
    location: 'Tribeca, New York',
    price: '$24,000,000',
    beds: 5,
    baths: 6,
    area: '8,900 sq ft',
    image:
      'https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'New Release',
  },
  {
    id: 'casa-del-sol',
    name: 'Casa del Sol',
    location: 'Malibu, California',
    price: '$31,000,000',
    beds: 7,
    baths: 10,
    area: '15,200 sq ft',
    image:
      'https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Oceanfront',
  },
  {
    id: 'maison-clairefontaine',
    name: 'Maison Clairefontaine',
    location: 'Palm Beach, Florida',
    price: '$16,750,000',
    beds: 6,
    baths: 8,
    area: '11,000 sq ft',
    image:
      'https://images.pexels.com/photos/8143671/pexels-photo-8143671.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Waterfront',
  },
];

export const lifestyleImages = [
  'https://images.pexels.com/photos/7031607/pexels-photo-7031607.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/7045919/pexels-photo-7045919.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/6970051/pexels-photo-6970051.jpeg?auto=compress&cs=tinysrgb&w=900',
];

export const agents: Agent[] = [
  {
    id: 'a1',
    name: 'Alexander Whitmore',
    title: 'Principal Broker',
    image:
      'https://images.pexels.com/photos/34299170/pexels-photo-34299170.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'a2',
    name: 'Isabella Laurent',
    title: 'Director of Private Sales',
    image:
      'https://images.pexels.com/photos/31647492/pexels-photo-31647492.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'a3',
    name: 'Charles Deveraux',
    title: 'Head of International Estates',
    image:
      'https://images.pexels.com/photos/17049771/pexels-photo-17049771.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'They understood before we did what we were looking for. Every detail was handled with a discretion and precision we have rarely experienced.',
    name: 'The Harrington Family',
    context: 'Estate acquisition, Bel Air',
  },
  {
    quote:
      'From the first private viewing to the final signature, the process felt effortless. An extraordinary team in every sense.',
    name: 'M. & C. Laurent',
    context: 'Penthouse purchase, Tribeca',
  },
  {
    quote:
      'Sold above asking within three weeks, quietly and without ever appearing on the open market. Exactly as promised.',
    name: 'The Ashcombe Trust',
    context: 'Off-market sale, Palm Beach',
  },
];

export const stats: Stat[] = [
  { value: 4.2, prefix: '$', suffix: 'B', label: 'In lifetime sales' },
  { value: 38, prefix: '', suffix: '', label: 'Years of counsel' },
  { value: 620, prefix: '', suffix: '+', label: 'Estates represented' },
  { value: 27, prefix: '', suffix: '', label: 'Countries served' },
];

export const locations = [
  'Beverly Hills',
  'Manhattan',
  'Aspen',
  'Malibu',
  'Palm Beach',
  'Monaco',
  'Lake Como',
  'London',
  'Monte Carlo',
  'Dubai',
];
