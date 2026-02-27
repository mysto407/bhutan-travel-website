'use client';

import React, { useState } from 'react';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll effect
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    });
  }

  const items = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      command: () => router.push('/')
    },
    {
      label: 'Tour Packages',
      icon: 'pi pi-map',
      command: () => router.push('/tours')
    },
    {
      label: 'Contact Us',
      icon: 'pi pi-envelope',
      command: () => router.push('/contact')
    }
  ];

  const start = (
    <Link href="/" className="logo-container">
      <Image src="/images/logo.png" alt="Bhutan Travels Logo" width={180} height={50} priority />
    </Link>
  );

  const end = (
    <Link href="/contact">
      <Button 
        label="Book Now" 
        icon="pi pi-calendar" 
        className="p-button-rounded p-button-danger" 
        iconPos="left"
      />
    </Link>
  );

  return (
    <header className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Menubar model={items} start={start} end={end} className="border-none" />
      </div>
    </header>
  );
};

export default Navbar;