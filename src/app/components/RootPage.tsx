import * as motion from 'motion/react-client';
import type { Variants } from 'motion/react';
import { ABOUT_LABEL, ABOUT_SCROLL_MARGIN, LIGHT_MODE_SENTINEL_ID } from '../lib/navigation';
import Providers from './utils/Providers';
import HeaderNav from './navigation/HeaderNav';
import Hero from './hero/Hero';
import Experience from './work/Experience';
import About from './about/About';
import Footer from './navigation/Footer';

const PAGE_STAGGER = 0.25;
const PAGE_DELAY = 0.1;
const PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: PAGE_STAGGER,
      delayChildren: PAGE_DELAY
    }
  }
};

export default function RootPage() {
  return (
    <Providers>
      <div className='layout-root'>
        <HeaderNav />
        <main className='grow'>
          <motion.section variants={PAGE_VARIANTS} initial='hidden' animate='show'>
            <Hero />
            <Experience />
            <div
              id={ABOUT_LABEL}
              style={{ scrollMarginTop: ABOUT_SCROLL_MARGIN }}
              className='text-background bg-primary
                rounded-t-2xl tablet:rounded-t-3xl'
            >
              <div id={LIGHT_MODE_SENTINEL_ID} aria-hidden />
              <About />
              <Footer />
            </div>
          </motion.section>
        </main>
      </div>
    </Providers>
  )
}
