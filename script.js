document.addEventListener('DOMContentLoaded', () => {

    // Simple interaction for the button CTA
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Subtle 3D tilt on buttons
            const rotateX = ((y - rect.height / 2) / rect.height) * -15;
            const rotateY = ((x - rect.width / 2) / rect.width) * 15;
            btn.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });

    // Spline loading animation handler
    const splineViewer = document.querySelector('spline-viewer');
    const loadingOverlay = document.getElementById('loading-overlay');
    const dragHint = document.querySelector('.drag-hint');
    
    // Initially hide drag hint until loaded
    if(dragHint) dragHint.style.opacity = '0';
    
    if (splineViewer) {
        splineViewer.addEventListener('load', () => {
            console.log('Spline 3D Scene loaded successfully.');
            if (loadingOverlay) loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                if (loadingOverlay) loadingOverlay.style.display = 'none';
                if (dragHint) dragHint.style.opacity = '1';
            }, 500);
        });
        
        // Timeout in case spline fails to load
        setTimeout(() => {
            if (loadingOverlay && loadingOverlay.style.display !== 'none') {
                loadingOverlay.style.opacity = '0';
                setTimeout(() => loadingOverlay.style.display = 'none', 500);
            }
            if (dragHint) dragHint.style.opacity = '1';
        }, 8000);
    }
});
