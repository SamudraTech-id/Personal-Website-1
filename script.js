const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');
const hoverTargets = document.querySelectorAll('.hover-target');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
});

function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.2;
    outlineY += (mouseY - outlineY) * 0.2;
    
    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('hovered');
    });
    target.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('hovered');
    });
});

const darkSection = document.querySelector('.dark-section');

window.addEventListener('scroll', () => {
    const darkSectionRect = darkSection.getBoundingClientRect();
    
    if (darkSectionRect.top <= window.innerHeight / 2 && darkSectionRect.bottom >= window.innerHeight / 2) {
        document.body.classList.add('dark-mode-active');
    } else {
        document.body.classList.remove('dark-mode-active');
    }
});
