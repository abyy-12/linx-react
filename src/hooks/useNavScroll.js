import { useEffect } from 'react';

export default function useNavScroll() {
    useEffect(() => {
        function handleNavScroll() {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (window.scrollY > 50) {
                    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                    navbar.style.height = '100px';
                } else {
                    navbar.style.boxShadow = 'var(--shadow)';
                    navbar.style.height = '70px';
                }
            }
        }

        window.addEventListener('scroll', handleNavScroll);
        return () => window.removeEventListener('scroll', handleNavScroll);
    }, []);
}
