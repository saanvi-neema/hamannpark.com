// Add new events at the top. `start` uses Pacific time (-07:00 summer, -08:00 winter).
// Events move from "Upcoming" to "Past" on their own once the date has passed.
export interface HpnaEvent {
  title: string;
  start: string;          // ISO date-time
  timeLabel?: string;     // shown instead of a time when the time isn't set yet
  location: string;
  address?: string;
  description?: string;
  link?: string;          // a related Updates post
}

export const events: HpnaEvent[] = [
  {
    title: 'National Night Out',
    start: '2026-08-04T17:00:00-07:00',
    timeLabel: '',
    location: 'Hamann Park',
    description: 'Our National Night Out in the park. Everyone is welcome to stop by!',
    link: '/2026/07/06/save-the-date-national-night-out/',
  },
  {
    title: 'Pizza Night',
    start: '2026-03-28T16:00:00-07:00',
    location: 'Mountain Mike’s Pizza',
    address: '301 E Hamilton Ave, Campbell, CA 95008',
  },
  {
    title: 'Fall Driveway Gathering',
    start: '2025-10-25T15:00:00-07:00',
    location: '915 Harrison Ave',
    address: '915 Harrison Ave, Campbell, CA 95008',
    description: 'Networking and snacks with neighbors. Bring any drinks or snacks you want.',
    link: '/2025/10/13/driveway-gathering/',
  },
  {
    title: 'National Night Out',
    start: '2025-08-05T17:00:00-07:00',
    timeLabel: '',
    location: 'Hamann Park',
    description: 'Come join us to build relationships and have fun!',
    link: '/2025/07/21/hello-world/',
  },
];
