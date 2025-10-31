

export interface Notification {
  id: string;
  message: string;
  href: string; // Link to the content, e.g., '#services'
  createdAt: string; // ISO date string
}

export interface Account {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // En una aplicación real, nunca almacenes contraseñas en texto plano. Aquí es solo una simulación.
  profilePictureUrl?: string;
  lastCheckedNotifications?: string; // ISO date string
}

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorImage?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // Cadena de fecha ISO
}

export interface Service {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: string;
  image: string;
}

export interface BeforeAfter {
    id: string;
    title: string;
    beforeImage: {
      src: string;
      alt: string;
      hint: string;
    };
    afterImage: {
      src: string;
      alt: string;
      hint: string;
    };
  }

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  hint: string;
}

export interface Video {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  hint: string;
}

export interface Ally {
  id: string;
  name: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  supportEmail: string;
}

export interface SiteContent {
  hero: {
    headline: string;
    subheadline: string;
    image: {
      id: string;
      src: string;
      alt: string;
      hint: string;
    };
  };
  cta: {
    headline: string;
    subheadline: string;
    image: {
      id: string;
      src: string;
      alt: string;
      hint: string;
    };
  };
  about: {
    title: string;
    paragraph1: string;
    paragraph2: string;
  };
  contact: ContactInfo;
  services: Service[];
  beforeAndAfter: BeforeAfter[];
  gallery: GalleryImage[];
  videos: Video[];
  allies: {
    list: Ally[];
    image: {
      id: string;
      src: string;
      alt: string;
      hint: string;
    }
  };
  reviews: Review[];
  accounts: Account[];
  notifications: Notification[];
}
