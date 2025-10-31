

export interface Account {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // In a real app, never store plain passwords. Here, it's just a simulation.
  profilePictureUrl?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorImage?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // ISO date string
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
  services: Service[];
  beforeAndAfter: BeforeAfter[];
  gallery: GalleryImage[];
  videos: Video[];
  allies: Ally[];
  reviews: Review[];
  accounts: Account[];
}
