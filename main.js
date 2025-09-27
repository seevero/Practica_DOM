const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4,
    reviews: 250,
    seller: 'PcComponentes',
    image:
      'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  {
    name: 'Logitech G502 Hero',
    price: 45,
    stars: 5,
    reviews: 620,
    seller: 'Amazon',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1074/10744974/130-logitech-g502-x-plus-raton-inalambrico-gaming-rgb-13-botones-25600dpi-negro.jpg'
  },
  {
    name: 'Samsung Galaxy A54',
    price: 350,
    stars: 4,
    reviews: 450,
    seller: 'Samsung Store',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1067/10676756/1979-samsung-galaxy-a54-5g-8-128gb-negro-libre.jpg'
  },
  {
    name: 'PlayStation 5 Slim',
    price: 549,
    stars: 5,
    reviews: 1200,
    seller: 'Sony',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1080/10801089/1818-sony-playstation-5-especificaciones.jpg'
  },
  {
    name: 'Apple AirPods Pro 2',
    price: 299,
    stars: 5,
    reviews: 890,
    seller: 'Apple',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1077/10777923/1312-airpods-pro-2a-generacion-con-estuche-de-carga-inalambrica-usb-c-blancos-review.jpg'
  },
  {
    name: 'Monitor LG 27” Full HD',
    price: 199,
    stars: 4,
    reviews: 320,
    seller: 'LG',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1088/10889876/124-monitor-lg-27-1080p-100hz-ips-usb-c-65w-kvm-altavoces-rj45-vesa-profesional.jpg'
  },
  {
    name: 'Teclado Mecánico Redragon',
    price: 49,
    stars: 4,
    reviews: 530,
    seller: 'Redragon',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1093/10938258/1937-teclado-mecanico-redragon-horus-k618-k621-layout-es-rgb-inalambrico-macro-dedicado.jpg'
  },
  {
    name: 'Nintendo Switch OLED',
    price: 349,
    stars: 5,
    reviews: 2200,
    seller: 'Nintendo',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/43/432881/1945-nintendo-switch-oled-blanca.jpg'
  },
  {
    name: 'WD Black 1TB SSD',
    price: 109,
    stars: 4,
    reviews: 670,
    seller: 'Western Digital',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1082/10820503/1150-wd-black-sn770m-1tb-ssd-m2-pcie-gen4-nvme-2230.jpg'
  },
  {
    name: 'Xiaomi Mi Smart Band 7',
    price: 49,
    stars: 4,
    reviews: 930,
    seller: 'Xiaomi',
    image:
      'https://thumb.pccomponentes.com/w-150-150/articles/1050/10502524/1856-xiaomi-smart-band-7-eu-pulsera-de-actividad-negra.jpg'
  }
]

// ==============================
// 2. Selección de elementos del DOM
// ==============================
const productList = document.getElementById('product-list')
const priceFilterInput = document.getElementById('priceFilter')
const applyFilterButton = document.getElementById('applyFilter')

// ==============================
// 3. Función para pintar productos dinámicamente
// ==============================
function renderProducts(list) {
  productList.innerHTML = '' // Limpia antes de renderizar
  list.forEach((product) => {
    const card = document.createElement('article')
    card.classList.add('product-card')

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p><strong>${product.price} €</strong></p>
      <p>⭐ ${product.stars} | ${product.reviews} reseñas</p>
      <p>Vendedor: ${product.seller}</p>
      <button class="buy-btn">Comprar</button>
    `

    productList.appendChild(card)
  })
}

// Render inicial con todos los productos
renderProducts(products)

// ==============================
// 4. Filtrar productos por precio
// ==============================
applyFilterButton.addEventListener('click', () => {
  const maxPrice = parseFloat(priceFilterInput.value)
  if (isNaN(maxPrice)) {
    alert('Introduce un precio válido')
    return
  }
  const filtered = products.filter((product) => product.price <= maxPrice)
  renderProducts(filtered)
})
