

"use client";

import { useSiteContent } from '@/hooks/use-site-content';
import { Skeleton } from '@/components/ui/skeleton';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { AuthModals } from '@/components/auth/auth-modals';
import { EditProfileModal } from '@/components/auth/edit-profile-modal';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Logo } from '@/components/ui/logo';

const HeroSection = dynamic(() => import('@/components/sections/hero-section'));
const AboutSection = dynamic(() => import('@/components/sections/about-section'));
const ServicesSection = dynamic(() => import('@/components/sections/services-section'));
const BeforeAfterSection = dynamic(() => import('@/components/sections/before-after-section'));
const GallerySection = dynamic(() => import('@/components/sections/gallery-section'));
const VideosSection = dynamic(() => import('@/components/sections/videos-section'));
const ReviewsSection = dynamic(() => import('@/components/sections/reviews-section'));
const CtaSection = dynamic(() => import('@/components/sections/cta-section'));
const AlliesSection = dynamic(() => import('@/components/sections/allies-section'));

export default function Home() {
  const siteContext = useSiteContent();
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const { siteContent, isLoading, currentUser, isAdmin } = siteContext;

  const memoizedHeader = useMemo(() => (
    <Header
      currentUser={currentUser}
      logout={siteContext.logout}
      onLogin={() => setAuthModal('login')}
      onRegister={() => setAuthModal('register')}
      onEditProfile={() => setIsEditProfileOpen(true)}
    />
  ), [currentUser, siteContext.logout]);

  if (isLoading || !siteContent) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {memoizedHeader}

      <div className="hidden lg:block fixed top-1/2 -translate-y-1/2 left-8 w-40 h-auto text-primary/20 -rotate-90">
        <Logo className="w-full h-auto" />
      </div>
       <div className="hidden lg:block fixed top-1/2 -translate-y-1/2 right-8 w-40 h-auto text-primary/20 rotate-90">
        <Logo className="w-full h-auto" />
      </div>
      
      <main className="flex-grow">
        <HeroSection content={siteContent.hero} isAdmin={isAdmin} updateContent={siteContext.updateContent} />
        <div className="container mx-auto px-4 py-16 sm:py-24 space-y-20 sm:space-y-32 relative z-10">
          <AboutSection content={siteContent.about} isAdmin={isAdmin} updateContent={siteContext.updateContent} />
          <div className="w-80 mx-auto text-primary/50">
            <Logo className="w-full h-auto" />
          </div>
          <ServicesSection context={siteContext} />
          <BeforeAfterSection context={siteContext} />
          <div className="w-80 mx-auto text-primary/50">
             <Logo className="w-full h-auto" />
          </div>
          <GallerySection context={siteContext} />
          <VideosSection context={siteContext} />
          <div className="w-80 mx-auto text-primary/50">
             <Logo className="w-full h-auto" />
          </div>
          <CtaSection content={siteContent.cta} isAdmin={isAdmin} updateContent={siteContext.updateContent} />
          <ReviewsSection 
            context={siteContext} 
            onLoginRequest={() => setAuthModal('login')}
          />
          <div className="w-80 mx-auto text-primary/50">
             <Logo className="w-full h-auto" />
          </div>
          <AlliesSection context={siteContext} />
        </div>
      </main>
      <Footer />
      <AuthModals
        modal={authModal}
        setModal={setAuthModal}
        login={siteContext.login}
        register={siteContext.register}
      />
      {currentUser && (
         <EditProfileModal
            isOpen={isEditProfileOpen}
            setIsOpen={setIsEditProfileOpen}
            currentUser={currentUser}
            updateProfile={siteContext.updateProfile}
            changePassword={siteContext.changePassword}
        />
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </header>
      <main>
        <Skeleton className="w-full h-[calc(100vh-5rem)]" />
        <div className="container mx-auto px-4 py-24 space-y-24">
          <div className="space-y-4 max-w-3xl mx-auto">
            <Skeleton className="h-12 w-1/3 mx-auto" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
            <Skeleton className="h-6 w-full" />
          </div>
          <div className="space-y-8">
            <Skeleton className="h-12 w-1/3 mx-auto" />
            <div className="grid md:grid-cols-3 gap-8">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
