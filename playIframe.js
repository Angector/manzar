function playIframe(embedUrl, label) {
    // اگه یوتیوب بود، از Invidious استفاده کن
    if (embedUrl.includes('youtube.com/embed/')) {
        const videoId = embedUrl.split('/').pop();
        // یکی از این نمونه‌های عمومی رو امتحان کن:
        embedUrl = `https://inv.tux.pizza/embed/${videoId}`;
        // یا: https://invidious.io.lol/embed/${videoId}
    }

    playerContainer.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.allowFullscreen = true;
    playerContainer.appendChild(iframe);

    playerWrap.classList.add('show');
    info.textContent = label;
}
