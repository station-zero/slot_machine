const CACHE_NAME = "V1"

this.addEventListener('install', async function() {
    const cache = await caches.open(CACHE_NAME);
    cache.addAll([
        '/index.html',
        '/style.css',
        '/script.js',
        '/cache.js',
		'/PixelatedEleganceRegular-ovyAA.ttf',
		'/images/bar.png',
		'/images/bg.png',
		'/images/btn',
		'/images/light_blob',
		'/images/pointer_light',
		'/images/icon_512.png',
		'/images/icon_1024.png'	
    ])
})