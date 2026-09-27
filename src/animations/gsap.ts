import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initScrollAnimations = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Reveal all elements immediately
    gsap.set('.gsap-reveal, .gsap-stagger-item', { y: 0, opacity: 1 });
    return;
  }

  // Common scroll reveal animation
  const revealElements = document.querySelectorAll('.gsap-reveal');
  
  revealElements.forEach((el) => {
    gsap.fromTo(el, 
      { 
        y: 50, 
        opacity: 0 
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Staggered lists
  const staggerContainers = document.querySelectorAll('.gsap-stagger-container');
  
  staggerContainers.forEach((container) => {
    const items = container.querySelectorAll('.gsap-stagger-item');
    gsap.fromTo(items,
      {
        y: 30,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
};
