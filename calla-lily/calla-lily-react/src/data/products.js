export const products = [
  {
    id: 1,
    name: 'Calla Lily Gold Soap',
    category: 'Handmade Soap',
    price: 120,
    stock: 120,
    image: '/img/calla-lily-gold-removebg-preview.png',
    description:
      'A luxurious handmade soap infused with natural gold shimmer and the delicate fragrance of calla lily. Gently cleanses while leaving your skin soft, smooth and radiant.',
    details: [
      '100% natural ingredients',
      'Handmade in small batches',
      'Gentle on all skin types',
      'Net weight: 100g',
    ],
  },
  {
    id: 2,
    name: 'Calla Lily Classic',
    category: 'Handmade Soap',
    price: 90,
    stock: 80,
    image: '/img/callalily.jpg',
    description:
      'The original Calla Lily bar. Cold-pressed with coconut oil and scented with pure calla lily extract for a clean, timeless everyday wash.',
    details: [
      '100% natural ingredients',
      'Handmade in small batches',
      'Gentle on all skin types',
      'Net weight: 100g',
    ],
  },
  {
    id: 3,
    name: 'Dawn Soap',
    category: 'Bath & Body',
    price: 150,
    stock: 15,
    image: '/img/dawn.png',
    description:
      'An energizing morning bar with citrus oils and shea butter. A fresh start for your daily bath and body routine.',
    details: [
      'Enriched with shea butter',
      'Natural citrus fragrance',
      'Vegan friendly',
      'Net weight: 100g',
    ],
  },
  {
    id: 4,
    name: 'Calla Lily Gift Set',
    category: 'Gift Set',
    price: 350,
    stock: 25,
    image: '/img/logo.jpg',
    description:
      'Our signature gift set featuring three best-selling soaps wrapped in premium packaging. The perfect present for someone you love.',
    details: [
      '3 x 100g handmade soaps',
      'Premium gift packaging',
      'Personalized message card included',
    ],
  },
  {
    id: 5,
    name: 'Calla Lily Moisture Soap',
    category: 'Handmade Soap',
    price: 295,
    stock: 40,
    image: '/img/callalily.jpg',
    description:
      'Deeply moisturizing lavender bar that hydrates while it cleanses. A customer favorite for dry and sensitive skin.',
    details: [
      'Lavender · 100g',
      'Extra moisture formula',
      'Best for dry & sensitive skin',
    ],
  },
  {
    id: 6,
    name: 'Luxury Jasmine Soap',
    category: 'Bath & Body',
    price: 240,
    stock: 60,
    brand: 'Siam Cheerful',
    image: '/img/calla-lily-gold-removebg-preview.png',
    description:
      'A rich jasmine-scented beauty bar from our Siam Cheerful collection. Floral, elegant and endlessly pampering.',
    details: ['Jasmine · 100g', 'Brand: Siam Cheerful', 'Cold-processed'],
  },
  {
    id: 7,
    name: 'Rose Clay Soap',
    category: 'Bath & Body',
    price: 100,
    stock: 90,
    brand: 'Siam Cheerful',
    image: '/img/callalily.jpg',
    description:
      'French rose clay draws out impurities while rose petals leave your skin delicately scented and refreshed.',
    details: ['Rose clay · 100g', 'Brand: Siam Cheerful', 'Detoxifying clay formula'],
  },
]

export const categories = [
  'All',
  'Handmade Soap',
  'Bath & Body',
  'Gift Set',
]

export const initialOrders = [
  { id: '#1001', customerId: 1, customer: 'Somchai J.', date: '2026-08-20', total: 240, status: 'delivered' },
  { id: '#1002', customerId: 2, customer: 'Kannika P.', date: '2026-08-21', total: 90, status: 'shipped' },
  { id: '#1003', customerId: 3, customer: 'Anucha T.', date: '2026-08-22', total: 150, status: 'paid' },
  { id: '#1004', customerId: 4, customer: 'Preeya S.', date: '2026-08-23', total: 350, status: 'pending' },
  { id: '#1005', customerId: 5, customer: 'Nattapong K.', date: '2026-08-23', total: 210, status: 'cancelled' },
]

export const initialCustomers = [
  { id: 1, name: 'Somchai Jaidee', email: 'somchai@mail.com', phone: '081-234-5678', totalOrders: 5 },
  { id: 2, name: 'Kannika Promdee', email: 'kannika@mail.com', phone: '089-876-5432', totalOrders: 2 },
  { id: 3, name: 'Anucha Thongchai', email: 'anucha@mail.com', phone: '086-111-2233', totalOrders: 1 },
  { id: 4, name: 'Preeya Sukjai', email: 'preeya@mail.com', phone: '092-555-6677', totalOrders: 3 },
]

export const shippingMethods = [
  { value: 'standard', label: 'Standard Delivery', detail: '3–5 business days — ฿50', cost: 50 },
  { value: 'express', label: 'Express Delivery', detail: '1–2 business days — ฿130', cost: 130 },
]

export const orderStatuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled']

export const formatBaht = (n) => `฿${Number(n).toLocaleString('en-US')}`
