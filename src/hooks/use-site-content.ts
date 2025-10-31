
"use client";

import { useState, useEffect, useCallback } from 'react';
import type { SiteContent, Account, Review, Service, GalleryImage, Ally, BeforeAfter, Video, Notification, Role } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MEGA_USER_EMAIL = 'kristiandavid2011@gmail.com';
const ADMIN_PASSWORD = 'Karopaz13';
const SITE_CONTENT_KEY = 'karoPazSiteContent';
const SESSION_KEY = 'karoPazSession';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero')!;
const ctaImage = PlaceHolderImages.find(img => img.id === 'cta')!;
const galleryImagesData = PlaceHolderImages.filter(img => img.id.startsWith('gallery'));
const serviceImagesData = PlaceHolderImages.filter(img => img.id.startsWith('service'));
const before1Image = PlaceHolderImages.find(img => img.id === 'before1')!;
const after1Image = PlaceHolderImages.find(img => img.id === 'after1')!;
const before2Image = PlaceHolderImages.find(img => img.id === 'before2')!;
const after2Image = PlaceHolderImages.find(img => img.id === 'after2')!;
const alliesImage = PlaceHolderImages.find(img => img.id === 'allies')!;


const defaultContent: SiteContent = {
  hero: {
    headline: 'Elegancia en la Simplicidad',
    subheadline: 'Descubre el arte de vivir con estética. Curado para el conocedor moderno.',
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
    title: 'Nuestra Filosofía',
    paragraph1: 'KaroPaz es más que una marca; es una filosofía. Creemos que la belleza reside en los detalles y que la artesanía profesional es la piedra angular de la elegancia atemporal. Nuestra misión es ofrecerte piezas seleccionadas que inspiren y eleven tu vida diaria.',
    paragraph2: 'Fundada sobre los principios de calidad y diseño minimalista, cada artículo de nuestra colección se selecciona con un ojo exigente. Defendemos una estética majestuosa y profesional, donde cada objeto cuenta una historia de arte y dedicación.'
  },
  contact: {
    phone: '+1 (234) 567-89',
    email: 'contacto@karopaz.com',
    address: 'Calle Ficticia 123, Medellín, Colombia',
    supportEmail: 'soporte@karopaz.com',
  },
  services: [
    { 
      id: '1', 
      name: 'Curación Personal', 
      shortDescription: 'Define tu estética personal con una consulta experta uno a uno.',
      description: 'Una consulta profunda y personalizada para explorar y definir completamente tu estética personal. Te ayudaremos a seleccionar artículos que se ajusten perfectamente a tu estilo único y cuenten tu historia.', 
      price: '$250', 
      image: serviceImagesData.find(img => img.id === 'service1')?.imageUrl || ''
    },
    { 
      id: '2', 
      name: 'Estilismo de Interiores',
      shortDescription: 'Transforma tu espacio vital o de trabajo en un santuario de elegancia.', 
      description: 'Nuestros servicios expertos de estilismo de interiores transformarán tu espacio en un santuario de elegancia y funcionalidad. Nos enfocamos en crear ambientes armoniosos que reflejen tu personalidad.', 
      price: '$500 / habitación',
      image: serviceImagesData.find(img => img.id === 'service2')?.imageUrl || ''
    },
    { 
      id: '3', 
      name: 'Estética de Marca',
      shortDescription: 'Desarrolla una identidad visual majestuosa y profesional para tu marca.',
      description: 'Desarrolla una identidad visual majestuosa y profesional para tu marca que cautive y perdure. Trabajamos contigo para crear una historia de marca cohesiva y poderosa.', 
      price: 'Desde $1,000',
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
      title: 'Tutorial de Maquillaje Cinemático',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      thumbnailUrl: 'https://picsum.photos/seed/v1/1920/1080',
      hint: 'tutorial de maquillaje'
    },
    {
      id: 'v2',
      title: 'Tour de Habitación Estética',
      videoUrl: 'https://www.instagram.com/p/C-i9X9_y2n1/',
      thumbnailUrl: 'https://picsum.photos/seed/v2/1920/1080',
      hint: 'room tour'
    },
    {
      id: 'v3',
      title: 'El Arte de la Cerámica',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      thumbnailUrl: 'https://picsum.photos/seed/v3/1920/1080',
      hint: 'haciendo cerámica'
    }
  ],
  allies: {
    list: [
      { id: '1', name: 'Politécnico PIO' },
      { id: '2', name: 'Masglo' },
      { id: '3', name: 'Atenea' },
      { id: '4', name: 'Samy Cosméticos' },
      { id: '5', name: 'Vogue' },
    ],
    image: {
      id: alliesImage.id,
      src: alliesImage.imageUrl,
      alt: alliesImage.description,
      hint: alliesImage.imageHint,
    }
  },
  reviews: [],
  accounts: [],
  notifications: [],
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
        // Ensure all top-level keys from defaultContent are present
        content = { ...defaultContent, ...parsedContent };

        // Deep merge for nested objects to avoid losing new properties
        content.hero = { ...defaultContent.hero, ...parsedContent.hero };
        content.cta = { ...defaultContent.cta, ...parsedContent.cta };
        content.about = { ...defaultContent.about, ...parsedContent.about };
        content.contact = { ...defaultContent.contact, ...parsedContent.contact };
        content.allies = { 
          ...defaultContent.allies, 
          ...parsedContent.allies,
          image: { ...defaultContent.allies.image, ...(parsedContent.allies?.image || {}) }
        };

        // Ensure arrays are not empty/undefined from old storage versions
        content.services = parsedContent.services || defaultContent.services;
        content.gallery = parsedContent.gallery || defaultContent.gallery;
        content.videos = parsedContent.videos || defaultContent.videos;
        content.beforeAndAfter = parsedContent.beforeAndAfter || defaultContent.beforeAndAfter;
        content.notifications = parsedContent.notifications || [];
        content.accounts = parsedContent.accounts || [];

        content.accounts.forEach(acc => {
          if (acc.notifyBell === undefined) acc.notifyBell = true;
          if (acc.notifyEmail === undefined) acc.notifyEmail = true;
        });
        
      } else {
        content = { ...defaultContent, accounts: [], notifications: [] };
      }
      
      let megaUserAccount = content.accounts.find(acc => acc.email === MEGA_USER_EMAIL);
      if (!megaUserAccount) {
        megaUserAccount = { 
          id: 'mega-user', 
          name: 'KaroPaz Mega', 
          email: MEGA_USER_EMAIL, 
          passwordHash: simpleHash(ADMIN_PASSWORD), 
          profilePictureUrl: 'https://picsum.photos/seed/mega/200',
          role: 'mega',
          notifyEmail: true,
          notifyBell: true,
        };
        content.accounts.push(megaUserAccount);
      } else {
        megaUserAccount.passwordHash = simpleHash(ADMIN_PASSWORD);
        megaUserAccount.name = 'KaroPaz Mega';
        megaUserAccount.role = 'mega';
      }
      
      localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
      setSiteContent(content);

      const storedSession = sessionStorage.getItem(SESSION_KEY);
      if (storedSession) {
        setSessionEmail(JSON.parse(storedSession));
      }
    } catch (error) {
      console.error("No se pudo acceder al almacenamiento web:", error);
      const megaUserAccount: Account = { 
          id: 'mega-user', 
          name: 'KaroPaz Mega', 
          email: MEGA_USER_EMAIL, 
          passwordHash: simpleHash(ADMIN_PASSWORD), 
          profilePictureUrl: 'https://picsum.photos/seed/mega/200',
          role: 'mega',
          notifyEmail: true,
          notifyBell: true,
      };
      const contentWithAdmin = { ...defaultContent, accounts: [megaUserAccount] };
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
      console.error("No se pudo guardar en localStorage:", error);
    }
  }, []);

  const register = useCallback((name: string, email: string, password: string): { success: boolean; message: string } => {
    if (!siteContent) return { success: false, message: 'El contenido del sitio no está cargado.' };
    if (siteContent.accounts.find(acc => acc.email === email)) {
      return { success: false, message: 'Ya existe una cuenta con este correo electrónico.' };
    }
    const newAccount: Account = { 
      id: Date.now().toString(), 
      name, 
      email, 
      passwordHash: simpleHash(password), 
      profilePictureUrl: `https://picsum.photos/seed/${email}/200`,
      notifyEmail: true,
      notifyBell: true,
    };
    const newAccounts = [...siteContent.accounts, newAccount];
    persistContent({ ...siteContent, accounts: newAccounts });
    return { success: true, message: '¡Registro exitoso! Ahora puedes iniciar sesión.' };
  }, [siteContent, persistContent]);

  const login = useCallback((email: string, password: string): { success: boolean; message: string } => {
    if (!siteContent) return { success: false, message: 'El contenido del sitio no está cargado.' };
    const account = siteContent.accounts.find(acc => acc.email === email);
    if (account && account.passwordHash === simpleHash(password)) {
      setSessionEmail(email);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(email));
      return { success: true, message: '¡Inicio de sesión exitoso!' };
    }
    return { success: false, message: 'Correo electrónico o contraseña no válidos.' };
  }, [siteContent]);

  const logout = useCallback(() => {
    setSessionEmail(null);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const currentUserAccount = siteContent?.accounts.find(acc => acc.email === sessionEmail);
  const currentUserRole = currentUserAccount?.role || null;
  const isAdmin = !!currentUserRole;


  const updateProfile = useCallback((data: {name?: string; profilePictureUrl?: string; notifyEmail?: boolean; notifyBell?: boolean;}) => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'No has iniciado sesión.' };
    
    const updatedAccount = { ...currentUserAccount, ...data };
    const newAccounts = siteContent.accounts.map(acc => acc.id === updatedAccount.id ? updatedAccount : acc);

    let newReviews = siteContent.reviews;
    if (data.name && data.name !== currentUserAccount.name) {
      newReviews = siteContent.reviews.map(review => {
        if (review.authorId === currentUserAccount.id) {
          return { ...review, authorName: data.name };
        }
        return review;
      });
    }

    persistContent({ ...siteContent, accounts: newAccounts, reviews: newReviews });
    return { success: true, message: '¡Perfil actualizado con éxito!' };
  }, [siteContent, currentUserAccount, persistContent]);

  const changePassword = useCallback((currentPassword: string, newPassword: string) => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'No has iniciado sesión.' };

    if (currentUserAccount.passwordHash !== simpleHash(currentPassword)) {
      return { success: false, message: 'La contraseña actual es incorrecta.' };
    }

    const updatedAccount = { ...currentUserAccount, passwordHash: simpleHash(newPassword) };
    const newAccounts = siteContent.accounts.map(acc => acc.id === updatedAccount.id ? updatedAccount : acc);
    persistContent({ ...siteContent, accounts: newAccounts });
    return { success: true, message: '¡Contraseña cambiada con éxito!' };
  }, [siteContent, currentUserAccount, persistContent]);


  const updateContent = useCallback((path: string, value: any) => {
    if (!siteContent || !isAdmin) return;

    const keys = path.split('.');
    const newContent = JSON.parse(JSON.stringify(siteContent));

    let current: any = newContent;
    for (let i = 0; i < keys.length - 1; i++) {
        if (current[keys[i]] === undefined) {
            current[keys[i]] = {}; // Create object if it doesn't exist
        }
        current = current[keys[i]];
    }
    
    const lastKey = keys[keys.length - 1];

    if(lastKey === 'src' && path.includes('image')) {
        const imageId = current.id;
        const placeholderData = PlaceHolderImages.find(p => p.id === imageId);
        current.src = value;
        current.alt = placeholderData?.description || 'Imagen descriptiva';
        current.hint = placeholderData?.imageHint || 'imagen';
    } else {
        current[lastKey] = value;
    }

    persistContent(newContent);
  }, [siteContent, isAdmin, persistContent]);

  const addNotification = useCallback((message: string, href: string) => {
    if (!siteContent) return; // Allow admin or system to add
    const newNotification: Notification = {
      id: Date.now().toString(),
      type: 'general',
      title: message,
      url: href,
      createdAt: new Date().toISOString(),
      read: false
    };
    // Keep only the last 20 notifications
    const updatedNotifications = [newNotification, ...siteContent.notifications].slice(0, 20);
    persistContent({ ...siteContent, notifications: updatedNotifications });
  }, [siteContent, persistContent]);

  const markNotificationsAsSeen = useCallback(() => {
    if (!siteContent || !currentUserAccount) return;

    const updatedAccount = { ...currentUserAccount, lastCheckedNotifications: new Date().toISOString() };
    const newAccounts = siteContent.accounts.map(acc => acc.id === updatedAccount.id ? updatedAccount : acc);
    persistContent({ ...siteContent, accounts: newAccounts });
  }, [siteContent, currentUserAccount, persistContent]);

  const addService = useCallback((service: Omit<Service, 'id'>, shouldNotify: boolean) => {
    if (!siteContent || !isAdmin) return;
    const newService = { ...service, id: Date.now().toString() };
    const newServices = [...siteContent.services, newService];
    persistContent({ ...siteContent, services: newServices });
    if(shouldNotify) {
      addNotification(`Nuevo servicio añadido: ${newService.name}`, '#services');
    }
  }, [siteContent, isAdmin, persistContent, addNotification]);

  const updateService = useCallback((updatedService: Service, shouldNotify: boolean) => {
    if (!siteContent || !isAdmin) return;
    const newServices = siteContent.services.map(s => s.id === updatedService.id ? updatedService : s);
    persistContent({ ...siteContent, services: newServices });
     if(shouldNotify) {
      addNotification(`Servicio actualizado: ${updatedService.name}`, '#services');
    }
  }, [siteContent, isAdmin, persistContent, addNotification]);
  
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

  const addGalleryImage = useCallback((image: Omit<GalleryImage, 'id'>, shouldNotify: boolean) => {
    if (!siteContent || !isAdmin) return;
    const newImage = { ...image, id: Date.now().toString() };
    const newGallery = [...siteContent.gallery, newImage];
    persistContent({ ...siteContent, gallery: newGallery });
    if(shouldNotify) {
      addNotification(`Nueva imagen añadida a la galería`, '#gallery');
    }
  }, [siteContent, isAdmin, persistContent, addNotification]);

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

  const addVideo = useCallback((video: Omit<Video, 'id'>, shouldNotify: boolean) => {
    if (!siteContent || !isAdmin) return;
    const newVideo = { ...video, id: Date.now().toString() };
    const newVideos = [...siteContent.videos, newVideo];
    persistContent({ ...siteContent, videos: newVideos });
    if(shouldNotify) {
      addNotification(`Nuevo video añadido: ${newVideo.title}`, '#videos');
    }
  }, [siteContent, isAdmin, persistContent, addNotification]);

  const updateVideo = useCallback((updatedVideo: Video, shouldNotify: boolean) => {
    if (!siteContent || !isAdmin) return;
    const newVideos = siteContent.videos.map(v => v.id === updatedVideo.id ? updatedVideo : v);
    persistContent({ ...siteContent, videos: newVideos });
     if(shouldNotify) {
      addNotification(`Video actualizado: ${updatedVideo.title}`, '#videos');
    }
  }, [siteContent, isAdmin, persistContent, addNotification]);

  const deleteVideo = useCallback((videoId: string) => {
    if (!siteContent || !isAdmin) return;
    const newVideos = siteContent.videos.filter(v => v.id !== videoId);
    persistContent({ ...siteContent, videos: newVideos });
  }, [siteContent, isAdmin, persistContent]);

  const addReview = useCallback((reviewData: Omit<Review, 'id' | 'authorName' | 'authorImage' | 'createdAt' | 'authorId'>): { success: boolean; message: string } => {
    if (!siteContent || !currentUserAccount) return { success: false, message: 'Debes iniciar sesión para enviar una reseña.' };
    
    const newReview: Review = {
      ...reviewData,
      id: Date.now().toString(),
      authorId: currentUserAccount.id,
      authorName: currentUserAccount.name,
      authorImage: currentUserAccount.profilePictureUrl,
      createdAt: new Date().toISOString(),
    };
    const newReviews = [newReview, ...siteContent.reviews];
    persistContent({ ...siteContent, reviews: newReviews });
    return { success: true, message: '¡Gracias por tu reseña!' };
  }, [siteContent, currentUserAccount, persistContent]);

  const deleteReview = useCallback((reviewId: string) => {
    if (!siteContent || !isAdmin) return;
    const newReviews = siteContent.reviews.filter(r => r.id !== reviewId);
    persistContent({ ...siteContent, reviews: newReviews });
  }, [siteContent, isAdmin, persistContent]);

  const addAlly = useCallback((allyName: string) => {
    if (!siteContent || !isAdmin) return;
    const newAlly: Ally = { id: Date.now().toString(), name: allyName };
    const newAllies = [...siteContent.allies.list, newAlly];
    persistContent({ ...siteContent, allies: { ...siteContent.allies, list: newAllies } });
  }, [siteContent, isAdmin, persistContent]);

  const deleteAlly = useCallback((allyId: string) => {
    if (!siteContent || !isAdmin) return;
    const newAllies = siteContent.allies.list.filter(a => a.id !== allyId);
    persistContent({ ...siteContent, allies: { ...siteContent.allies, list: newAllies } });
  }, [siteContent, isAdmin, persistContent]);

  return {
    siteContent,
    isLoading,
    currentUser: currentUserAccount,
    isAdmin,
    currentUserRole,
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
    addNotification,
    markNotificationsAsSeen,
  };
}
