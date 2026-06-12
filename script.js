// 1. Custom Dynamic Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    // Immediate dot movement
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Smooth follower movement using requestAnimationFrame
    setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    }, 50);
});

// Cursor Hover Effects for Links/Buttons
const links = document.querySelectorAll('a, button, .service-card');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.background = 'rgba(255, 75, 43, 0.1)';
    });
    link.addEventListener('mouseleave', () => {
        follower.style.width = '40px';
        follower.style.height = '40px';
        follower.style.background = 'transparent';
    });
});

// 2. Scroll Reveal Observer (Replaces Framer Motion for Vanilla JS)
const revealElements = document.querySelectorAll('.section-reveal');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        
        entry.target.classList.add('active');
        // Stop observing once revealed to maintain performance
        observer.unobserve(entry.target);
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// 3. Portfolio Slider Logic
const track = document.getElementById('portfolioTrack');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (track && prevBtn && nextBtn) {
    // Calculate scroll amount based on card width + gap
    const getScrollAmount = () => {
        const card = track.querySelector('.portfolio-card');
        return card.offsetWidth + 32; // 32px is the gap defined in CSS
    };

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    // Optional: Hide buttons when at the beginning or end of the track
    track.addEventListener('scroll', () => {
        const isAtStart = track.scrollLeft === 0;
        const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1; // -1 for fractional rounding

        prevBtn.style.opacity = isAtStart ? '0.3' : '1';
        prevBtn.style.pointerEvents = isAtStart ? 'none' : 'all';
        
        nextBtn.style.opacity = isAtEnd ? '0.3' : '1';
        nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'all';
    });
    
    // Trigger scroll event once to set initial button states
    track.dispatchEvent(new Event('scroll'));
}