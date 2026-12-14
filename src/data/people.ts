export interface Person {
  name: string;
  role: string;
  photo?: string;
}

export const people: Person[] = [
  { name: 'Vince Navarra', role: 'President' },
  { name: 'Glen Lynch', role: 'Vice President' },
  { name: 'Saanvi Neema', role: 'Webmaster', photo: '/images/people-saanvi.jpg' },
  { name: 'Jeanne Navarra', role: 'Bank Signer', photo: '/images/people-jeanne.jpg' },
  { name: 'Trudy Carney', role: 'Secretary' },
  { name: 'Elaine Nolan', role: 'Treasurer' },
  { name: 'Tom Morman', role: 'Business Manager' },
  { name: 'Chris Shaheen', role: 'Advisor/Supporter' },
  { name: 'Ramona Synder', role: 'Activities' },
  { name: 'Supriya Makineni', role: 'Education/Safety Advisor', photo: '/images/people-supriya.jpg' },
  { name: 'Nick Garcia', role: 'Acting Advice Agent' },
  { name: 'Tom Weldon', role: 'Acting Advice Agent' },
];
