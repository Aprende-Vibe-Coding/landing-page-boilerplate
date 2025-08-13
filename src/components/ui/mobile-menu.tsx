"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import Link from "next/link";

type MenuItem = {
  label: string;
  href: string;
  isExternal?: boolean;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  menuSections: MenuSection[];
  color?: string;
  skew?: number;
}

const MotionLink = motion.create(Link);

export const MobileMenu = ({
  isOpen,
  onClose,
  menuSections = [],
  color = "#8B5CF6",
  skew = 0,
}: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-50 bg-black flex flex-col"
        >
          {/* Close button */}
          <div className="flex justify-end p-6">
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} strokeWidth={2} />
            </button>
          </div>

          {/* Menu content */}
          <div className="flex-1 overflow-y-auto" style={{ padding: '0 2.5rem' }}>
            <div className="flex flex-col" style={{ gap: 'var(--section-spacing)', paddingTop: 'var(--card-padding)', paddingBottom: 'var(--section-spacing)' }}>
              {menuSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="flex flex-col">
                  {section.title && (
                    <h3 
                      className="text-gray-400 font-bold text-4xl"
                      style={{ 
                        margin: 0, 
                        marginBottom: 'var(--title-spacing)' 
                      }}
                    >
                      {section.title}
                    </h3>
                  )}
                  
                  <div className="flex flex-col" style={{ gap: 'var(--card-spacing)' }}>
                    {section.items.map((item, index) => (
                      <motion.div
                        key={`${item.href}-${index}`}
                        className="group/nav flex items-center cursor-pointer text-white"
                        initial="initial"
                        whileHover="hover"
                        onClick={onClose}
                        style={{ gap: '0.5rem' }}
                      >
                        <motion.div
                          variants={{
                            initial: { x: "-100%", color: "inherit", opacity: 0 },
                            hover: { x: 0, color, opacity: 1 },
                          }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="z-0"
                        >
                          <ArrowRight strokeWidth={3} className="size-6" />
                        </motion.div>

                        <MotionLink
                          href={item.href}
                          target={item.isExternal ? "_blank" : undefined}
                          rel={item.isExternal ? "noopener noreferrer" : undefined}
                          variants={{
                            initial: { x: -24, color: "inherit" },
                            hover: { x: 0, color, skewX: skew },
                          }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="font-bold text-2xl no-underline"
                          style={{ margin: 0 }}
                        >
                          {item.label}
                        </MotionLink>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}; 