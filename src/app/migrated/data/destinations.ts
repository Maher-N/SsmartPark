export interface Destination {
  id: string;
  name: string;
  location: string;
  distance: number;
  walkingTime: number;
  category: string;
  description: string;
  image: string;
  highlights: { label: string; icon: string }[];
}

export const destinations: Destination[] = [
  {
    id: 'riyadh-garden-oasis',
    name: 'Riyadh Garden Oasis',
    location: 'King Abdullah Financial District',
    distance: 500,
    walkingTime: 7,
    category: 'Nature',
    description:
      'A serene urban retreat featuring lush native flora, shaded walkways, and tranquil water elements. Designed as a sanctuary within the bustling city, it offers a perfect escape for a brief walk or an afternoon of reading.',
    image:
      'https://images.unsplash.com/photo-1760503850510-a8f3cc8eefe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    highlights: [
      { label: 'Gardens', icon: 'leaf' },
      { label: 'Seating', icon: 'armchair' },
      { label: 'Water Fountain', icon: 'droplets' },
      { label: 'Cafe Nearby', icon: 'coffee' },
    ],
  },
  {
    id: 'media-library',
    name: 'Media Library',
    location: 'Smart Park — Zone D',
    distance: 800,
    walkingTime: 7,
    category: 'Culture',
    description:
      'A modern cultural library featuring digital collections, reading rooms, and interactive media exhibits for all visitors.',
    image:
      'https://images.unsplash.com/photo-1717349737350-03d9d0572b93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    highlights: [
      { label: 'Reading Rooms', icon: 'leaf' },
      { label: 'Seating', icon: 'armchair' },
      { label: 'Water Station', icon: 'droplets' },
      { label: 'Cafe Nearby', icon: 'coffee' },
    ],
  },
  {
    id: 'botanical-trail',
    name: 'Botanical Trail',
    location: 'Smart Park — Zone B',
    distance: 400,
    walkingTime: 4,
    category: 'Nature',
    description:
      'A winding botanical trail lined with native plants and calm shaded paths for a short, refreshing walk.',
    image:
      'https://images.unsplash.com/photo-1632037892604-81308bebba3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    highlights: [
      { label: 'Gardens', icon: 'leaf' },
      { label: 'Seating', icon: 'armchair' },
      { label: 'Water Fountain', icon: 'droplets' },
      { label: 'Photo Spots', icon: 'camera' },
    ],
  },
  {
    id: 'heritage-garden',
    name: 'Heritage Garden',
    location: 'Central Park District',
    distance: 320,
    walkingTime: 5,
    category: 'Culture',
    description:
      'Experience traditional landscaping with historic pathways and cultural plant collections.',
    image:
      'https://images.unsplash.com/photo-1766867053902-fcd1ae0d5efc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    highlights: [
      { label: 'Gardens', icon: 'leaf' },
      { label: 'Seating', icon: 'armchair' },
      { label: 'Water Fountain', icon: 'droplets' },
      { label: 'Cafe Nearby', icon: 'coffee' },
    ],
  },
  {
    id: 'sunset-pavilion',
    name: 'Sunset Pavilion',
    location: 'West Wing, Smart Park',
    distance: 450,
    walkingTime: 6,
    category: 'Leisure',
    description:
      'Beautiful covered pavilion surrounded by blooming gardens, ideal for evening relaxation.',
    image:
      'https://images.unsplash.com/photo-1767018696540-dd4c0a39ce5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    highlights: [
      { label: 'Gardens', icon: 'leaf' },
      { label: 'Seating', icon: 'armchair' },
      { label: 'Photo Spots', icon: 'camera' },
      { label: 'Cafe Nearby', icon: 'coffee' },
    ],
  },
];

export function getDestinationById(id?: string) {
  if (!id) return null;
  return destinations.find((destination) => destination.id === id) ?? null;
}
