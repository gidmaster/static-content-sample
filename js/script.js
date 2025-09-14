document.addEventListener('DOMContentLoaded', function() {
    // Обновляем информацию о системе
    document.getElementById('hostname').textContent = window.location.hostname;
    document.getElementById('uptime').textContent = new Date().toLocaleString();
    
    // Добавляем интерактивность
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', () => {
            feature.style.transform = 'translateY(-5px)';
            feature.style.transition = 'transform 0.3s ease';
        });
        
        feature.addEventListener('mouseleave', () => {
            feature.style.transform = 'translateY(0)';
        });
    });
});
