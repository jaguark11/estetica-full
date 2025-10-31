
"use client";

import { useState, useEffect, useCallback } from 'react';
import type { SiteContent, Account, Review, Service, GalleryImage, Ally, BeforeAfter, Video } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const ADMIN_EMAIL = 'kristiandavid2011@gmail.com';
const ADMIN_PASSWORD = 'admin123';
const SITE_CONTENT_KEY = 'aestheticMarkSiteContent';
const SESSION_KEY = 'aestheticMarkSession';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero')!;
const ctaImage = PlaceHolderImages.find(img => img.id === 'cta')!;
const galleryImagesData = PlaceHolderImages.filter(img => img.id.startsWith('gallery'));
const serviceImagesData = PlaceHolderImages.filter(img => img.id.startsWith('service'));
const before1Image = PlaceHolderImages.find(img => img.id === 'before1')!;
const after1Image = PlaceHolderImages.find(img => img.id === 'after1')!;
const before2Image = PlaceHolderImages.find(img => img.id === 'before2')!;
const after2Image = PlaceHolderImages.find(img => img.id === 'after2')!;


const defaultContent: SiteContent = {
  hero: {
    headline: 'Elegance in Simplicity',
    subheadline: 'Discover the art of aesthetic living. Curated for the modern connoisseur.',
    image: {
        id: heroImage.id,
        src: heroImage.imageUrl,
        alt: heroImage.description,
        hint: heroImage.imageHint,
    }
  },
  cta: {
    headline: 'Agenda tu Cita',
    subheadline: 'Estamos listas para atenderte. Escríbenos directamente a nuestras redes para coordinar tu próxima visita. Sin horarios fijos: coordinamos tu cita por redes sociales.',
    image: {
      id: ctaImage.id,
      src: ctaImage.imageUrl,
      alt: ctaImage.description,
      hint: ctaImage.imageHint,
    }
  },
  about: {
    title: 'Our Philosophy',
    paragraph1: 'AestheticMark is more than a brand; it\'s a philosophy. We believe that beauty lies in the details and that professional craftsmanship is the cornerstone of timeless elegance. Our mission is to bring you curated pieces that inspire and elevate your everyday life.',
    paragraph2: 'Founded on the principles of quality and minimalist design, every item in our collection is selected with a discerning eye. We champion a majestic and professional aesthetic, where every object tells a story of artistry and dedication.'
  },
  services: [
    { 
      id: '1', 
      name: 'Personal Curation', 
      shortDescription: 'Define your personal aesthetic with one-on-one expert consultation.',
      description: 'A deep-dive, one-on-one consultation to fully explore and define your personal aesthetic. We\'ll help you curate items that perfectly match your unique style and tell your story.', 
      price: '$250', 
      image: serviceImagesData.find(img => img.id === 'service1')?.imageUrl || ''
    },
    { 
      id: '2', 
      name: 'Interior Styling',
      shortDescription: 'Transform your living or work space into a sanctuary of elegance.', 
      description: 'Our expert interior styling services will transform your space into a sanctuary of elegance and function. We focus on creating harmonious environments that reflect your personality.', 
      price: '$500 / room',
      image: serviceImagesData.find(img => img.id === 'service2')?.imageUrl || ''
    },
    { 
      id: '3', 
      name: 'Brand Aesthetics',
      shortDescription: 'Develop a majestic and professional visual identity for your brand.',
      description: 'Develop a majestic and professional visual identity for your brand that captivates and endures. We work with you to create a cohesive and powerful brand story.', 
      price: 'Starts at $1,000',
      image: serviceImagesData.find(img => img.id === 'service3')?.imageUrl || ''
    },
  ],
  beforeAndAfter: [
    {
      id: 'ba1',
      title: 'Tratamiento Facial',
      beforeImage: {
        src: before1Image.imageUrl,
        alt: before1Image.description,
        hint: before1Image.imageHint,
      },
      afterImage: {
        src: after1Image.imageUrl,
        alt: after1Image.description,
        hint: after1Image.imageHint,
      }
    },
    {
      id: 'ba2',
      title: 'Diseño de Cejas',
      beforeImage: {
        src: before2Image.imageUrl,
        alt: before2Image.description,
        hint: before2Image.imageHint,
      },
      afterImage: {
        src: after2Image.imageUrl,
        alt: after2Image.description,
        hint: after2Image.imageHint,
      }
    }
  ],
  gallery: galleryImagesData.map(img => ({
      id: img.id,
      src: img.imageUrl,
      alt: img.description,
      hint: img.imageHint,
  })),
  videos: [
    {
      id: 'v1',
      title: 'Cinematic Makeup Tutorial',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://picsum.photos/seed/v1/1920/1080',
      hint: 'makeup tutorial'
    },
    {
      id: 'v2',
      title: 'Aesthetic Room Tour',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://picsum.photos/seed/v2/1920/1080',
      hint: 'room tour'
    },
    {
      id: 'v3',
      title: 'The Art of Pottery',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://picsum.photos/seed/v3/1920/1080',
      hint: 'pottery making'
    }
  ],
  allies: [
    { id: '1', name: 'Politécnico PIO' },
    { id: '2', name: 'Masglo' },
    { id: '3', name: 'Atenea' },
    { id: '4', name: 'Samy Cosméticos' },
    { id: '5', name: 'Vogue' },
  ],
  reviews: [],
  accounts: [],
};

const simpleHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString();
};

export function useSiteContent() {
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedContent = localStorage.getItem(SITE_CONTENT_KEY);
      let content: SiteContent;
      if (storedContent) {
        let parsedContent = JSON.parse(storedContent);
        content = { ...defaultContent, ...parsedContent, hero: parsedContent.hero || defaultContent.hero, about: parsedContent.about || defaultContent.about, services: parsedContent.services || defaultContent.services, gallery: parsedContent.gallery || defaultContent.gallery, videos: parsedContent.videos || defaultContent.videos, cta: parsedContent.cta || defaultContent.cta, allies: parsedContent.allies || defaultContent.allies, beforeAndAfter: parsedContent.beforeAndAfter || defaultContent.beforeAndAfter };
        
        content.services.forEach((service, index) => {
          if (!service.image) {
            service.image = serviceImagesData[index]?.imageUrl || '';
          }
        })
      } else {
        content = { ...defaultContent, accounts: [] };
      }
      
      let adminAccount = content.accounts.find(acc => acc.email === ADMIN_EMAIL);
      if (!adminAccount) {
        adminAccount = { id: 'admin', name: 'Admin', email: ADMIN_EMAIL, passwordHash: simpleHash(ADMIN_PASSWORD), profilePictureUrl: 'https://picsum.photos/seed/admin/200' };
        content.accounts.push(adminAccount);
      } else {
        adminAccount.passwordHash = simpleHash(ADMIN_PASSWORD);
        adminAccount.name = 'Admin';
      }
      
      localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
      setSiteContent(content);

      const storedSession = sessionStorage.getItem(SESSION_KEY);
      if (storedSession) {
        setSessionEmail(JSON.parse(storedSession));
      }
    } catch (error) {
      console.error("Failed to access web storage:", error);
      const adminAccount = { id: 'admin', name: 'Admin', email: ADMIN_EMAIL, passwordHash: simpleHash(ADMIN_PASSWORD), profilePictureUrl: 'https://picsum.photos/seed/admin/200' };
      const contentWithAdmin = { ...defaultContent, accounts: [adminAccount] };
      setSiteContent(contentWithAdmin);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persistContent = useCallback((newContent: SiteContent) => {
    setSiteContent(newContent);
    try {
      localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(newContent));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, []);

  const register = useCallback((name: string, email: string, password: string): { success: boolean; message: string } => {
    if (!siteContent) return { success: false, message: 'Site content not loaded.' };
    if (siteContent.accounts.find(acc => acc.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newAccount: Account = { id: Date.now().toString(), name, email, passwordHash: simpleHash(password), profilePictureUrl: `https://picsum.photos/seed/${email}/200` };
    const newAccounts = [...siteContent.accounts, newAccount];
    persistContent({ ...siteContent, accounts: newAccounts });
    return { success: true, message: 'Registration successful! You can now log in.' };
  }, [siteContent, persistContent]);

  const login = useCallback((email: string, password: string): { success: boolean; message: string } => {
    if (!siteContent) return { success: false, message: 'Site content not loaded.' };
    const account = siteContent.accounts.find(acc => acc.email === email);
    if (account && account.passwordHash === simpleHash(password)) {
      setSessionEmail(email);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(email));
      return { success: true, message: 'Login successful!' };
    }
    return { success: false, message: 'Invalid email or password.' };
  }, [siteContent]);

  const logout = useCallback(() => {
    setSessionEmail(null);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const isAdmin = sessionEmail === ADMIN_EMAIL;
  const currentUserAccount = siteContent?.accounts.find(acc => acc.email === sessionEmail);

  const updateProfile = useCallback((data: {name?: string; profilePictureUrl?: string;}) => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'Not logged in.' };
    
    const updatedAccount = { ...currentUserAccount, ...data };
    const newAccounts = siteContent.accounts.map(acc => acc.id === updatedAccount.id ? updatedAccount : acc);

    // Also update author name in reviews if name changed
    let newReviews = siteContent.reviews;
    if (data.name) {
      newReviews = siteContent.reviews.map(review => {
        if (review.authorName === currentUserAccount.name) { // This is a simplification, should use authorId
          return { ...review, authorName: data.name };
        }
        return review;
      });
    }

    persistContent({ ...siteContent, accounts: newAccounts, reviews: newReviews });
    return { success: true, message: 'Profile updated successfully!' };
  }, [siteContent, currentUserAccount, persistContent]);

  const changePassword = useCallback((currentPassword: string, newPassword: string) => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'Not logged in.' };

    if (currentUserAccount.passwordHash !== simpleHash(currentPassword)) {
      return { success: false, message: 'Current password is incorrect.' };
    }

    const updatedAccount = { ...currentUserAccount, passwordHash: simpleHash(newPassword) };
    const newAccounts = siteContent.accounts.map(acc => acc.id === updatedAccount.id ? updatedAccount : acc);
    persistContent({ ...siteContent, accounts: newAccounts });
    return { success: true, message: 'Password changed successfully!' };
  }, [siteContent, currentUserAccount, persistContent]);


  const updateContent = useCallback((path: string, value: any) => {
    if (!siteContent || !isAdmin) return;
    
    const keys = path.split('.');
    const newContent = JSON.parse(JSON.stringify(siteContent));

    let current: any = newContent;
    for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;

    persistContent(newContent);
  }, [siteContent, isAdmin, persistContent]);

  const addService = useCallback((service: Omit<Service, 'id'>) => {
    if (!siteContent || !isAdmin) return;
    const newService = { ...service, id: Date.now().toString() };
    const newServices = [...siteContent.services, newService];
    persistContent({ ...siteContent, services: newServices });
  }, [siteContent, isAdmin, persistContent]);

  const updateService = useCallback((updatedService: Service) => {
    if (!siteContent || !isAdmin) return;
    const newServices = siteContent.services.map(s => s.id === updatedService.id ? updatedService : s);
    persistContent({ ...siteContent, services: newServices });
  }, [siteContent, isAdmin, persistContent]);
  
  const deleteService = useCallback((serviceId: string) => {
    if (!siteContent || !isAdmin) return;
    const newServices = siteContent.services.filter(s => s.id !== serviceId);
    persistContent({ ...siteContent, services: newServices });
  }, [siteContent, isAdmin, persistContent]);

  const addBeforeAfter = useCallback((item: Omit<BeforeAfter, 'id'>) => {
    if (!siteContent || !isAdmin) return;
    const newItem = { ...item, id: Date.now().toString() };
    const newItems = [...siteContent.beforeAndAfter, newItem];
    persistContent({ ...siteContent, beforeAndAfter: newItems });
  }, [siteContent, isAdmin, persistContent]);

  const updateBeforeAfter = useCallback((updatedItem: BeforeAfter) => {
    if (!siteContent || !isAdmin) return;
    const newItems = siteContent.beforeAndAfter.map(item => item.id === updatedItem.id ? updatedItem : item);
    persistContent({ ...siteContent, beforeAndAfter: newItems });
  }, [siteContent, isAdmin, persistContent]);

  const deleteBeforeAfter = useCallback((itemId: string) => {
    if (!siteContent || !isAdmin) return;
    const newItems = siteContent.beforeAndAfter.filter(item => item.id !== itemId);
    persistContent({ ...siteContent, beforeAndAfter: newItems });
  }, [siteContent, isAdmin, persistContent]);

  const addGalleryImage = useCallback((image: Omit<GalleryImage, 'id'>) => {
    if (!siteContent || !isAdmin) return;
    const newImage = { ...image, id: Date.now().toString() };
    const newGallery = [...siteContent.gallery, newImage];
    persistContent({ ...siteContent, gallery: newGallery });
  }, [siteContent, isAdmin, persistContent]);

  const updateGalleryImage = useCallback((updatedImage: GalleryImage) => {
    if (!siteContent || !isAdmin) return;
    const newGallery = siteContent.gallery.map(img => img.id === updatedImage.id ? updatedImage : img);
    persistContent({ ...siteContent, gallery: newGallery });
  }, [siteContent, isAdmin, persistContent]);

  const deleteGalleryImage = useCallback((imageId: string) => {
    if (!siteContent || !isAdmin) return;
    const newGallery = siteContent.gallery.filter(img => img.id !== imageId);
    persistContent({ ...siteContent, gallery: newGallery });
  }, [siteContent, isAdmin, persistContent]);

  const addVideo = useCallback((video: Omit<Video, 'id'>) => {
    if (!siteContent || !isAdmin) return;
    const newVideo = { ...video, id: Date.now().toString() };
    const newVideos = [...siteContent.videos, newVideo];
    persistContent({ ...siteContent, videos: newVideos });
  }, [siteContent, isAdmin, persistContent]);

  const updateVideo = useCallback((updatedVideo: Video) => {
    if (!siteContent || !isAdmin) return;
    const newVideos = siteContent.videos.map(v => v.id === updatedVideo.id ? updatedVideo : v);
    persistContent({ ...siteContent, videos: newVideos });
  }, [siteContent, isAdmin, persistContent]);

  const deleteVideo = useCallback((videoId: string) => {
    if (!siteContent || !isAdmin) return;
    const newVideos = siteContent.videos.filter(v => v.id !== videoId);
    persistContent({ ...siteContent, videos: newVideos });
  }, [siteContent, isAdmin, persistContent]);

  const addReview = useCallback((reviewData: Omit<Review, 'id' | 'authorName' | 'authorImage' | 'createdAt'>): { success: boolean; message: string } => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'You must be logged in to submit a review.' };
    
    const newReview: Review = {
      ...reviewData,
      id: Date.now().toString(),
      authorName: currentUserAccount.name,
      authorImage: currentUserAccount.profilePictureUrl,
      createdAt: new Date().toISOString(),
    };
    const newReviews = [newReview, ...siteContent.reviews];
    persistContent({ ...siteContent, reviews: newReviews });
    return { success: true, message: 'Thank you for your review!' };
  }, [siteContent, currentUserAccount, persistContent]);

  const deleteReview = useCallback((reviewId: string) => {
    if (!siteContent || !isAdmin) return;
    const newReviews = siteContent.reviews.filter(r => r.id !== reviewId);
    persistContent({ ...siteContent, reviews: newReviews });
  }, [siteContent, isAdmin, persistContent]);

  const addAlly = useCallback((allyName: string) => {
    if (!siteContent || !isAdmin) return;
    const newAlly: Ally = { id: Date.now().toString(), name: allyName };
    const newAllies = [...siteContent.allies, newAlly];
    persistContent({ ...siteContent, allies: newAllies });
  }, [siteContent, isAdmin, persistContent]);

  const deleteAlly = useCallback((allyId: string) => {
    if (!siteContent || !isAdmin) return;
    const newAllies = siteContent.allies.filter(a => a.id !== allyId);
    persistContent({ ...siteContent, allies: newAllies });
  }, [siteContent, isAdmin, persistContent]);

  return {
    siteContent,
    isLoading,
    currentUser: currentUserAccount,
    isAdmin,
    register,
    login,
    logout,
    updateContent,
    updateProfile,
    changePassword,
    addService,
    updateService,
    deleteService,
    addGalleryImage,
    updateGalleryImage,
    deleteGalleryImage,
    addVideo,
    updateVideo,
    deleteVideo,
    addReview,
    deleteReview,
    addAlly,
    deleteAlly,
    addBeforeAfter,
    updateBeforeAfter,
    deleteBeforeAfter,
  };
}
