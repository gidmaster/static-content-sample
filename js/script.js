document.addEventListener('DOMContentLoaded', function() {
    // Обновляем информацию о системе
    document.getElementById('hostname').textContent = window.location.hostname;
    document.getElementById('uptime').textContent = new Date().toLocaleString();
    document.getElementById('current-url').textContent = window.location.href;
    document.getElementById('current-port').textContent = window.location.port || '80';
    
    // Делаем все ссылки относительными
    const makeLinksRelative = function() {
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            if (link.href && link.getAttribute('href').startsWith('/')) {
                link.setAttribute('href', link.getAttribute('href').substring(1));
            }
        });
        
        const assets = document.querySelectorAll('link[href], script[src]');
        assets.forEach(asset => {
            if (asset.href && asset.getAttribute('href') && asset.getAttribute('href').startsWith('/')) {
                asset.setAttribute('href', asset.getAttribute('href').substring(1));
            }
            if (asset.src && asset.getAttribute('src') && asset.getAttribute('src').startsWith('/')) {
                asset.setAttribute('src', asset.getAttribute('src').substring(1));
            }
        });
    };
    
    makeLinksRelative();
    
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
    
    // Периодическое обновление информации
    setInterval(() => {
        document.getElementById('uptime').textContent = new Date().toLocaleString();
    }, 1000);
});
