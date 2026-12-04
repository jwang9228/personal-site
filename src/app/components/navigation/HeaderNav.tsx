'use client';
import { useLightMode } from '@/app/lib/context';
import { DEV_NAME } from '@/app/lib/constants';
import { HEADER_NAV, WORK_LABEL, ABOUT_LABEL, useNavClick } from '@/app/lib/navigation';
import Link from 'next/link';

export default function HeaderNav() {
  const isLightMode = useLightMode();

  const { handleNavClick, scrollToTop } = useNavClick();

  return (
    <header
      className={`sticky top-0 z-50 flex py-4
        border-b border-primary-muted/30 backdrop-blur
        transition-colors duration-ui ease-ui
        ${isLightMode ? 'bg-primary' : 'bg-background/40'}
      `}
    >
      <nav className='flex justify-between w-full layout-px'>
        <button
          onClick={scrollToTop}
          className={`font-accent text-lg uppercase tracking-widest cursor-pointer
            transition-colors duration-ui ease-ui
            ${isLightMode ? 'text-background' : 'text-primary'}`}
        >
          {DEV_NAME}
        </button>

        <section className='flex gap-8 laptop:gap-10'>
          {HEADER_NAV.map(tab => {
            const lightModeStyle = tab.label === ABOUT_LABEL 
              ? 'text-background/80 font-medium' 
              : 'text-background/50 hover:text-background/80';

            const darkModeStyle = tab.label === WORK_LABEL 
              ? 'text-primary font-medium' 
              : 'text-primary-muted hover:text-primary';

            return (
              <Link
                href={tab.href}
                key={tab.label}
                onClick={(e) => handleNavClick(e, tab.label)}
                className={`transition-colors duration-ui ease-ui lowercase cursor-pointer
                  ${isLightMode ? lightModeStyle : darkModeStyle}`
                }
              >
                {tab.label}
              </Link>
            )
          })}
        </section>
      </nav>
    </header>
  )
}