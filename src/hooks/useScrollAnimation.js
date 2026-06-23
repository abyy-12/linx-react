import { useEffect } from 'react';

export default function useScrollAnimation() {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        const elementsToObserve = document.querySelectorAll(
            '.catalog-card, .fleet-card, .feature-item, .service-card, .value-card, .equipment-preview-card'
        );
        elementsToObserve.forEach(el => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);
}
