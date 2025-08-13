'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MobileMenu } from './ui/mobile-menu';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  // Add scroll listener to hide dropdowns when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (activeDropdown) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeDropdown]);

  const mobileMenuSections = [
    {
      title: "",
      items: [
        { label: "Crear Foto de Perfil", href: "/upload" },
        { label: "Fotos Pro con IA", href: "https://aiselfi.es", isExternal: true },
      ]
    },
    {
      title: "Recursos",
      items: [
        { label: "Blog", href: "/blog" },
      ]
    },
    {
      title: "Herramientas",
      items: [
        { label: "Headshots", href: "#" },
        { label: "Quitar Fondo", href: "#" },
        { label: "Redimensionar Imagen", href: "#" },
        { label: "Filtros de Imagen", href: "#" },
        { label: "Recortar Imagen", href: "#" },
      ]
    }
  ];

  return (
    <nav className="navigation">
      <div className="container">
        <div className="nav-content">
          {/* Logo */}
          <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Image
              src="/foto-de-perfil.svg"
              alt="FotoPerfil.eu Logo"
              width={32}
              height={32}
              className="logo-image"
            />
            <span className="logo-text">FotoPerfil.eu</span>
          </Link>

          {/* Desktop Menu */}
          <div className="nav-menu desktop-menu">
            <Link href="https://aiselfi.es" target="_blank" rel="noopener noreferrer" className="nav-link">
              Fotos Pro con IA
            </Link>
            
            <Link href="/blog" className="nav-link">
              Recursos
            </Link>

            <div className="nav-dropdown">
              <button
                className="nav-link dropdown-trigger"
                onClick={() => toggleDropdown('herramientas')}
                onMouseEnter={() => setActiveDropdown('herramientas')}
              >
                Herramientas
                <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {activeDropdown === 'herramientas' && (
                <div className="dropdown-menu" onMouseLeave={closeDropdown}>
                  <Link href="#" className="dropdown-item">Headshots</Link>
                  <Link href="#" className="dropdown-item">Quitar Fondo</Link>
                  <Link href="#" className="dropdown-item">Redimensionar Imagen</Link>
                  <Link href="#" className="dropdown-item">Filtros de Imagen</Link>
                  <Link href="#" className="dropdown-item">Recortar Imagen</Link>
                </div>
              )}
            </div>

            <Link href="/upload" className="btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
              Crear Foto de Perfil
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          menuSections={mobileMenuSections}
          color="#7f56d9"
        />
      </div>
    </nav>
  );
};

export default Navigation; 