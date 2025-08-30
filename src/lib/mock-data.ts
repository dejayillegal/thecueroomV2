export type User = {
  id: string;
  name: string;
  email: string;
  status: 'Approved' | 'Pending' | 'Needs Info';
  socialLinks: string;
};

export const mockUsers: User[] = [
  { id: '1', name: 'Nina Kraviz', email: 'nina@kraviz.com', status: 'Approved', socialLinks: 'https://soundcloud.com/nina-kraviz' },
  { id: '2', name: 'Amelie Lens', email: 'amelie@lens.com', status: 'Approved', socialLinks: 'https://soundcloud.com/amelielens' },
  { id: '3', name: 'DJ Wannabe', email: 'dj@wannabe.com', status: 'Pending', socialLinks: 'https://instagram.com/djwannabe' },
  { id: '4', name: 'Sama Abdulhadi', email: 'sama@abdulhadi.com', status: 'Approved', socialLinks: 'https://soundcloud.com/samaabdulhadi' },
  { id: '5', name: 'Info Needed', email: 'info@needed.com', status: 'Needs Info', socialLinks: 'https://twitter.com/inforequired' },
];

export type NewsItem = {
    id: string;
    title: string;
    source: string;
    category: 'Electronic' | 'Techno' | 'House' | 'Industry';
    region?: 'India' | 'Asia' | 'Europe' | 'USA';
    url: string;
    timestamp: string;
}

export const mockNews: NewsItem[] = [
    {
        id: '1',
        title: 'Bangalore-based producer releases new EP on German label',
        source: 'Resident Advisor',
        category: 'Techno',
        region: 'India',
        url: '#',
        timestamp: '2 hours ago',
    },
    {
        id: '2',
        title: 'The Rise of House Music in Mumbai\'s Underground Scene',
        source: 'Mixmag',
        category: 'House',
        region: 'India',
        url: '#',
        timestamp: '1 day ago',
    },
    {
        id: '3',
        title: 'Ableton announces new Push controller',
        source: 'MusicTech',
        category: 'Industry',
        region: 'Europe',
        url: '#',
        timestamp: '3 days ago',
    },
    {
        id: '4',
        title: 'A Guide to Asia\'s Best Electronic Music Festivals',
        source: 'DJ Mag',
        category: 'Electronic',
        region: 'Asia',
        url: '#',
        timestamp: '4 days ago',
    },
    {
        id: '5',
        title: 'Detroit Techno: The Oral History',
        source: 'Bandcamp Daily',
        category: 'Techno',
        region: 'USA',
        url: '#',
        timestamp: '1 week ago',
    },
];
