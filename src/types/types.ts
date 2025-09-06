// Types pour les événements
export interface EventType {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  price: number;
  ticketsAvailable: number;
  ticketsSold: number;
}

// Types pour les sponsors
export interface SponsorType {
  id: number;
  name: string;
  logo: string;
  contribution: number;
  since: string;
  until: string;
  category: string;
}

// Types pour les utilisateurs
export interface UserType {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: string;
  memberSince: string;
  licenseId: number;
}

// Types pour les licences
export interface LicenseType {
  id: number;
  userId: number;
  type: string;
  expiryDate: string;
  isValid: boolean;
  price: number;
  paymentStatus: string;
  category: string;
}

// Types pour les billets
export interface TicketType {
  id: number;
  eventId: number;
  userId: number;
  purchaseDate: string;
  price: number;
  status: string;
  qrCode: string;
}

// Types pour les notifications
export interface NotificationType {
  id: number;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: string;
}
