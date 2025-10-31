
"use client";

import { useSiteContent } from '@/hooks/use-site-content';
import { Skeleton } from '@/components/ui/skeleton';
import { AuthModals } from '@/components/auth/auth-modals';
import { EditProfileModal } from '@/components/auth/edit-profile-modal';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const HeroSection = dynamic(() => import('@/components/sections/hero-section'));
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

  const { siteContent, isLoading, currentUser, isAdmin, currentUserRole } = siteContext;

  const memoizedHeader = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return (
      <Header
        currentUser={currentUser}
        currentUserRole={currentUserRole}
        logout={siteContext.logout}
        onLogin={() => setAuthModal('login')}
        onRegister={() => setAuthModal('register')}
        onEditProfile={() => setIsEditProfileOpen(true)}
        notificationsContext={{
          notifications: siteContent.notifications,
          markNotificationsAsSeen: siteContext.markNotificationsAsSeen,
        }}
      />
    );
  }, [currentUser, currentUserRole, siteContext.logout, isLoading, siteContent, siteContext.markNotificationsAsSeen]);

  const memoizedHero = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <HeroSection content={siteContent.hero} isAdmin={isAdmin} updateContent={siteContext.updateContent} />;
  }, [isLoading, siteContent, isAdmin, siteContext.updateContent]);

  const memoizedServices = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <ServicesSection context={siteContext} />;
  }, [siteContext]);

  const memoizedBeforeAfter = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <BeforeAfterSection context={siteContext} />;
  }, [siteContext]);

  const memoizedGallery = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <GallerySection context={siteContext} />;
  }, [siteContext]);

  const memoizedVideos = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <VideosSection context={siteContext} />;
  }, [siteContext]);

  const memoizedCta = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <CtaSection content={siteContent.cta} isAdmin={isAdmin} updateContent={siteContext.updateContent} />;
  }, [isLoading, siteContent, isAdmin, siteContext.updateContent]);

  const memoizedReviews = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <ReviewsSection context={siteContext} onLoginRequest={() => setAuthModal('login')} />;
  }, [siteContext]);

  const memoizedAllies = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <AlliesSection context={siteContext} />;
  }, [siteContext]);

  const memoizedFooter = useMemo(() => {
    if (isLoading || !siteContent) return null;
    return <Footer 
      contactInfo={siteContent.contact}
      isAdmin={isAdmin}
      updateContent={siteContext.updateContent}
    />;
  }, [isLoading, siteContent, isAdmin, siteContext.updateContent]);


  if (isLoading || !siteContent) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {memoizedHeader}
      
      <main className="flex-grow">
        {memoizedHero}
        <div className="container mx-auto px-4 py-16 sm:py-24 space-y-20 sm:space-y-32 relative z-10">
          {memoizedServices}
          {memoizedBeforeAfter}
          {memoizedGallery}
          {memoizedVideos}
          {memoizedCta}
          {memoizedReviews}
          {memoizedAllies}
        </div>
      </main>
      {memoizedFooter}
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
