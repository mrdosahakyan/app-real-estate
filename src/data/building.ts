export type ApartmentStatus = 'available' | 'reserved' | 'sold';

export interface Apartment {
  id: string;
  floor: number;
  rooms: number;
  area: number;
  status: ApartmentStatus;
  price: number;
  position: [number, number, number];
}

export interface Floor {
  id: number;
  name: string;
  apartments: Apartment[];
}

export interface Building {
  name: string;
  address: string;
  totalFloors: number;
  totalApartments: number;
  floors: Floor[];
}

export const buildingData: Building = {
  name: "Skyline Residences",
  address: "123 Modern Avenue, Downtown",
  totalFloors: 2,
  totalApartments: 5,
  floors: [
    {
      id: 1,
      name: "First Floor",
      apartments: [
        {
          id: "apt-1-1",
          floor: 1,
          rooms: 2,
          area: 65,
          status: "available",
          price: 185000,
          position: [-1.5, 0.5, 0],
        },
        {
          id: "apt-1-2",
          floor: 1,
          rooms: 3,
          area: 85,
          status: "reserved",
          price: 245000,
          position: [0, 0.5, 0],
        },
        {
          id: "apt-1-3",
          floor: 1,
          rooms: 1,
          area: 45,
          status: "sold",
          price: 125000,
          position: [1.5, 0.5, 0],
        },
      ],
    },
    {
      id: 2,
      name: "Second Floor",
      apartments: [
        {
          id: "apt-2-1",
          floor: 2,
          rooms: 3,
          area: 95,
          status: "available",
          price: 295000,
          position: [-1, 1.75, 0],
        },
        {
          id: "apt-2-2",
          floor: 2,
          rooms: 4,
          area: 120,
          status: "available",
          price: 385000,
          position: [1, 1.75, 0],
        },
      ],
    },
  ],
};

export const getStatusColor = (status: ApartmentStatus): string => {
  switch (status) {
    case 'available':
      return '#4ade80'; // green
    case 'reserved':
      return '#facc15'; // yellow
    case 'sold':
      return '#f87171'; // red
    default:
      return '#94a3b8'; // gray
  }
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
};
