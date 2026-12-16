/* =========================================================
   Sport Action — Configuración central
   Edita este archivo para personalizar la tienda sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'Sport Action',
    tagline: 'Supera tus límites.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'contacto@sportaction.pe',
    address: 'Av. Circunvalación 222',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '10:00 a.m. – 9:00 p.m.'],
        ['Domingos', '10:00 a.m. – 6:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['10:00', '18:00'],
            1: ['10:00', '21:00'], 2: ['10:00', '21:00'], 3: ['10:00', '21:00'],
            4: ['10:00', '21:00'], 5: ['10:00', '21:00'], 6: ['10:00', '21:00']
        }
    },

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Cinta superior ---------- */
    ticker: ['Envío gratis en Arequipa desde S/ 199', '20% en toda la línea training', 'Asesoría de talla gratis', 'Cambios hasta 15 días'],

    /* ---------- Metas (filtran el catálogo) ---------- */
    goals: [
        { id: 'running', photo: 'assets/img/metas/running.webp', name: 'Correr', hint: 'Zapatillas, ropa técnica e hidratación', icon: 'shoe' },
        { id: 'gym', photo: 'assets/img/metas/gym.webp', name: 'Gimnasio', hint: 'Pesas, suplementos y ropa de training', icon: 'dumbbell' },
        { id: 'futbol', photo: 'assets/img/metas/futbol.webp', name: 'Fútbol', hint: 'Botines, pelotas y accesorios', icon: 'ball' },
        { id: 'yoga', photo: 'assets/img/metas/yoga.webp', name: 'Yoga', hint: 'Mats, leggings y movilidad', icon: 'mat' }
    ],

    /* ---------- Productos ----------
       icon: shoe | cleat | dumbbell | tub | leggings | shirt | ball | mat | bottle
       color: color de fondo de la tarjeta
       sizes: tallas disponibles (deja [] si no aplica) */
    products: [
        { name: 'Zapatillas Running Pro', photo: 'assets/img/productos/zapatillas-running.webp', goals: ['running'], icon: 'shoe', color: '#d4ff3a', price: 320, sizes: ['38', '39', '40', '41', '42', '43', '44'], badge: 'Top ventas' },
        { name: 'Zapatillas Trail', photo: 'assets/img/productos/zapatillas-trail.webp', goals: ['running'], icon: 'shoe', color: '#ff7a45', price: 289, sizes: ['39', '40', '41', '42', '43'] },
        { name: 'Polo técnico Dry-Fit', photo: 'assets/img/productos/polo.webp', goals: ['running', 'gym'], icon: 'shirt', color: '#7dd3fc', price: 59, sizes: ['S', 'M', 'L', 'XL'] },
        { name: 'Tomatodo 1 L', photo: 'assets/img/productos/tomatodo.webp', goals: ['running', 'gym', 'futbol', 'yoga'], icon: 'bottle', color: '#c4b5fd', price: 35, sizes: [] },
        { name: 'Mancuernas ajustables 20 kg', photo: 'assets/img/productos/mancuernas.webp', goals: ['gym'], icon: 'dumbbell', color: '#e5e5e0', price: 250, sizes: [], badge: '-20%', oldPrice: 312 },
        { name: 'Proteína Whey 2 lb', photo: 'assets/img/productos/proteina.webp', goals: ['gym'], icon: 'tub', color: '#fca5a5', price: 160, sizes: ['Vainilla', 'Chocolate', 'Fresa'] },
        { name: 'Leggings Dry-Fit', photo: 'assets/img/productos/leggings.webp', goals: ['gym', 'yoga'], icon: 'leggings', color: '#f9a8d4', price: 85, sizes: ['XS', 'S', 'M', 'L'] },
        { name: 'Botines de fútbol', photo: 'assets/img/productos/botines.webp', goals: ['futbol'], icon: 'cleat', color: '#86efac', price: 279, sizes: ['38', '39', '40', '41', '42', '43'] },
        { name: 'Pelota N.° 5', photo: 'assets/img/productos/pelota.webp', goals: ['futbol'], icon: 'ball', color: '#fde68a', price: 99, sizes: [] },
        { name: 'Mat de yoga 6 mm', photo: 'assets/img/productos/mat.webp', goals: ['yoga'], icon: 'mat', color: '#a5f3fc', price: 79, sizes: [] }
    ],

    /* ---------- Promoción ---------- */
    promo: {
        title: 'Mes fitness',
        highlight: '-20%',
        description: 'En toda la línea de training: pesas, bandas y accesorios.',
        until: 'Válido todo el mes o hasta agotar stock.'
    },

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera información sobre productos de Sport Action.',
        product: 'Hola, quiero pedir: ',
        talla: 'Hola, necesito ayuda para elegir mi talla.',
        promo: 'Hola, quiero aprovechar la promoción del Mes fitness.'
    }
};
