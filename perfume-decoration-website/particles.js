// Simple, reliable particles system
(function() {
    // Use existing canvas from HTML
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    // Resize canvas
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    // Create particle
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 3,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            color: ['#d63384', '#ec407a', '#f8bbd9', '#ff80ab'][Math.floor(Math.random() * 4)],
            alpha: Math.random() * 0.5 + 0.3
        };
    }
    
    // Initialize
    function init() {
        resize();
        particles = [];
        const count = window.innerWidth < 768 ? 20 : 35;
        for (let i = 0; i < count; i++) {
            particles.push(createParticle());
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            // Move
            p.x += p.speedX;
            p.y += p.speedY;
            
            // Wrap around
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            
            // Draw
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Events
    window.addEventListener('resize', () => {
        resize();
        init();
    });
    
    // Start
    init();
    animate();
})();
