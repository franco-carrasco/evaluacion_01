var headerContent = `
    <div class="logo">
        <h1>PixelStore</h1>
    </div>
    <nav>
        <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="products.html">Productos</a></li>
            <li><a href="registration.html">Registro</a></li>
            <li><a href="contact.html">Contacto</a></li>
        </ul>
    </nav>
`;

var footerContent = `
    <footer>
        <p>&copy; 2024 PixelStore - Todos los derechos reservados</p>
    </footer>
`

var products = [
    {
        id: 1,
        name: "Mouse Gamer RGB",
        price: 25990,
        category: "Periféricos",
        image: "https://http.cat/status/404.jpg",
        description: "Mouse gamer con retroiluminación RGB personalizable, sensor óptico de alta precisión de 8000 DPI y 7 botones programables. Diseño ergonómico para sesiones de gaming prolongadas. Ideal para mejorar tu experiencia en juegos competitivos con respuesta ultra rápida."
    },
    {
        id: 2,
        name: "Teclado Mecánico Red Switch",
        price: 45990,
        category: "Periféricos",
        image: "https://http.cat/status/404.jpg",
        description: "Teclado mecánico gaming con switches Red lineales para una experiencia de escritura suave y silenciosa. Retroiluminación RGB personalizable, construcción de aluminio duradero y teclas PBT resistentes al desgaste. Perfecto para gaming y trabajo profesional."
    },
    {
        id: 3,
        name: "Audífonos Gamer Surround",
        price: 35990,
        category: "Audio",
        image: "https://http.cat/status/404.jpg",
        description: "Audífonos gaming con sonido surround 7.1 virtual, micrófono retráctil con cancelación de ruido y almohadillas de memoria de espuma para comodidad extrema. Drivers de 50mm para audio cristalino y graves profundos. Ideal para gaming competitivo y streaming."
    },
    {
        id: 4,
        name: "Monitor 24'' 144Hz",
        price: 159990,
        category: "Monitores",
        image: "https://http.cat/status/404.jpg",
        description: "Monitor gaming de 24 pulgadas con resolución Full HD (1920x1080) y frecuencia de actualización de 144Hz. Tiempo de respuesta de 1ms, tecnología FreeSync para gameplay fluido sin tearing. Panel IPS para colores vibrantes y ángulos de visión amplios."
    },
    {
        id: 5,
        name: "Silla Gamer Ergonomica",
        price: 129990,
        category: "Accesorios",
        image: "https://http.cat/status/404.jpg",
        description: "Silla gaming ergonómica con soporte lumbar ajustable, reposabrazos 4D y asiento de espuma de alta densidad. Base de acero reforzado con ruedas silenciosas. Diseño premium con costuras reforzadas y materiales de alta calidad para máximo confort durante largas sesiones."
    },
    {
        id: 6,
        name: "Control Xbox Series",
        price: 64990,
        category: "Consolas",
        image: "https://http.cat/status/404.jpg",
        description: "Control oficial Xbox Series X/S con conectividad inalámbrica y por cable USB-C. Gatillos adaptativos con retroalimentación háptica, botones de hombro mejorados y diseño ergonómico refinado. Compatible con PC, Xbox y dispositivos móviles."
    },
    {
        id: 7,
        name: "Tarjeta de Video RTX 3060",
        price: 349990,
        category: "Componentes",
        image: "https://http.cat/status/404.jpg",
        description: "Tarjeta gráfica NVIDIA GeForce RTX 3060 con 12GB de VRAM GDDR6. Tecnología Ray Tracing de segunda generación y DLSS para gaming en 1440p. Refrigeración dual-fan con RGB personalizable. Perfecta para gaming moderno y creación de contenido."
    },
    {
        id: 8,
        name: "Alfombrilla RGB XXL",
        price: 19990,
        category: "Periféricos",
        image: "https://http.cat/status/404.jpg",
        description: "Alfombrilla gaming XXL (900x400mm) con iluminación RGB personalizable y superficie de tela de alta calidad. Base antideslizante de goma, bordes cosidos para durabilidad y control de mouse preciso. Ideal para setups gaming completos."
    },
    {
        id: 9,
        name: "Micrófono USB Condensador",
        price: 54990,
        category: "Audio",
        image: "https://http.cat/status/404.jpg",
        description: "Micrófono condensador USB con patrón polar cardioide para grabación de voz cristalina. Filtro pop integrado, control de ganancia y salida de auriculares para monitoreo en tiempo real. Perfecto para streaming, podcasting y grabación de voz profesional."
    },
    {
        id: 10,
        name: "Router Gaming WiFi 6",
        price: 99990,
        category: "Redes",
        image: "https://http.cat/status/404.jpg",
        description: "Router gaming WiFi 6 (802.11ax) con velocidades de hasta 6Gbps. QoS gaming para priorizar tráfico de juegos, puertos Gigabit Ethernet y antenas externas de alta ganancia. Optimizado para gaming competitivo con latencia ultra baja y estabilidad excepcional."
    }
];

const getProductHtml = (product) => {
    return `
        <article id="product_${product.id}" class="product" onclick="navigateToProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
        </article>
    `
}

const navigateToProduct = (productId) => {
    window.location.href = `../../product.html?id=${productId}`;
};

const initPage = () => {
    const header = document.querySelector("header");
    const footer = document.querySelector("footer");

    header.innerHTML = headerContent;
    footer.innerHTML = footerContent;
};
