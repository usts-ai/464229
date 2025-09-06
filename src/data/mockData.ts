import { EventType, SponsorType, UserType, LicenseType, TicketType, NotificationType } from '../types/types';

// Données mockées pour les événements
export const events: EventType[] = [
  {
    id: 1,
    title: 'Tournoi de football régional',
    date: '2025-10-12',
    time: '14:00',
    location: 'Stade Municipal',
    description: 'Tournoi annuel regroupant les meilleures équipes de la région.',
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    price: 10,
    ticketsAvailable: 200,
    ticketsSold: 75,
  },
  {
    id: 2,
    title: 'Match de gala',
    date: '2025-11-05',
    time: '19:30',
    location: 'Complexe Sportif Central',
    description: 'Match de gala avec participation d\'anciennes gloires du club.',
    image: 'https://images.unsplash.com/photo-1550881111-7cfeb34578dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    price: 15,
    ticketsAvailable: 150,
    ticketsSold: 120,
  },
  {
    id: 3,
    title: 'Tournoi juniors',
    date: '2025-09-20',
    time: '10:00',
    location: 'Terrain d\'entraînement',
    description: 'Tournoi dédié aux équipes de jeunes de moins de 15 ans.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    price: 5,
    ticketsAvailable: 100,
    ticketsSold: 40,
  },
];

// Données mockées pour les sponsors
export const sponsors: SponsorType[] = [
  {
    id: 1,
    name: 'SportEquip Pro',
    logo: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    contribution: 5000,
    since: '2023-01-15',
    until: '2026-01-15',
    category: 'Platine',
  },
  {
    id: 2,
    name: 'NutriSport',
    logo: 'https://images.unsplash.com/photo-1587053154445-aba4f50ceb80?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    contribution: 3000,
    since: '2024-03-10',
    until: '2025-03-10',
    category: 'Or',
  },
  {
    id: 3,
    name: 'FitCity',
    logo: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    contribution: 1500,
    since: '2024-06-22',
    until: '2025-06-22',
    category: 'Argent',
  },
];

// Données mockées pour l'utilisateur connecté
export const currentUser: UserType = {
  id: 1,
  name: 'Thomas Martin',
  email: 'thomas.martin@email.fr',
  avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  role: 'member',
  memberSince: '2022-09-15',
  licenseId: 1,
};

// Données mockées pour les licences
export const licenses: LicenseType[] = [
  {
    id: 1,
    userId: 1,
    type: 'Senior',
    expiryDate: '2025-12-31',
    isValid: true,
    price: 120,
    paymentStatus: 'Payé',
    category: 'Compétition',
  },
  {
    id: 2,
    userId: 2,
    type: 'Junior',
    expiryDate: '2025-08-15',
    isValid: true,
    price: 80,
    paymentStatus: 'Payé',
    category: 'Loisir',
  },
  {
    id: 3,
    userId: 3,
    type: 'Senior',
    expiryDate: '2025-10-20',
    isValid: false,
    price: 120,
    paymentStatus: 'En attente',
    category: 'Compétition',
  },
];

// Données mockées pour les billets
export const tickets: TicketType[] = [
  {
    id: 1,
    eventId: 1,
    userId: 1,
    purchaseDate: '2025-09-05',
    price: 10,
    status: 'Valide',
    qrCode: 'https://images.unsplash.com/photo-1563905457603-47dc0810cad9?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    eventId: 2,
    userId: 1,
    purchaseDate: '2025-10-20',
    price: 15,
    status: 'Valide',
    qrCode: 'https://images.unsplash.com/photo-1563905457603-47dc0810cad9?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
];

// Données mockées pour les statistiques
export const clubStats = {
  members: 245,
  revenue: 28500,
  eventsThisYear: 12,
  sponsorships: 8,
  ticketsSold: 1250,
  activeProjects: 3,
};

// Données mockées pour les projets de cagnotte
export const fundProjects = [
  {
    id: 1,
    title: 'Rénovation des vestiaires',
    description: 'Projet de modernisation des installations sanitaires du club.',
    target: 5000,
    current: 3200,
    deadline: '2025-12-01',
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    contributors: 48,
  },
  {
    id: 2,
    title: 'Équipement jeunes',
    description: 'Achat de nouveaux équipements pour l\'école de sport du club.',
    target: 3000,
    current: 1850,
    deadline: '2025-10-15',
    image: 'https://images.unsplash.com/photo-1580391564590-aeca65c5e2d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    contributors: 32,
  },
];

// Données mockées pour les notifications
export const notifications: NotificationType[] = [
  {
    id: 1,
    title: 'Nouveau match ajouté',
    message: 'Un match de gala a été ajouté au calendrier. Achetez vos billets dès maintenant !',
    date: '2025-09-04',
    read: false,
    type: 'event',
  },
  {
    id: 2,
    title: 'Renouvellement licence',
    message: 'Votre licence arrive à échéance dans 30 jours. Pensez à la renouveler.',
    date: '2025-09-01',
    read: true,
    type: 'license',
  },
  {
    id: 3,
    title: 'Contribution reçue',
    message: 'Merci pour votre contribution au projet "Rénovation des vestiaires"',
    date: '2025-08-29',
    read: false,
    type: 'fund',
  },
];

// Données pour les graphiques
export const membershipData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  datasets: [
    {
      label: 'Nouveaux membres',
      data: [5, 8, 12, 15, 10, 7, 9, 14, 18, 11, 6, 8],
      borderColor: 'rgba(0, 123, 255, 1)',
      backgroundColor: 'rgba(0, 123, 255, 0.2)',
    },
  ],
};

export const revenueData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  datasets: [
    {
      label: 'Revenus (€)',
      data: [1200, 1800, 2500, 2000, 1700, 3000, 2700, 2300, 2800, 3200, 2900, 3500],
      borderColor: 'rgba(40, 167, 69, 1)',
      backgroundColor: 'rgba(40, 167, 69, 0.2)',
    },
  ],
};

export const membershipDistribution = {
  labels: ['Seniors', 'Juniors', 'Cadets', 'Minimes', 'Dirigeants'],
  datasets: [
    {
      data: [120, 85, 65, 45, 20],
      backgroundColor: [
        'rgba(0, 123, 255, 0.8)',
        'rgba(40, 167, 69, 0.8)',
        'rgba(255, 193, 7, 0.8)',
        'rgba(220, 53, 69, 0.8)',
        'rgba(108, 117, 125, 0.8)',
      ],
    },
  ],
};
