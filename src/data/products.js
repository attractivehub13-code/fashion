// Using picsum.photos with fixed seeds for consistent fashion-style images
export const categories = [
  {
    id: 1,
    name: 'Men',
    slug: 'men',
    image: '/men_yellow_shirt.png',
    video: '/videos/men_walking.mp4',
    count: 140,
  },
  {
    id: 2,
    name: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Replace with a real 3D video URL
    hoverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    count: 220,
  },
  {
    id: 3,
    name: 'Kids',
    slug: 'kids',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80',
    video: '/@fs/C:/Users/Dell/Downloads/WhatsApp%20Video%202026-03-30%20at%203.04.56%20PM.mp4',
    hoverImage: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600&q=80',
    count: 95,
  },
]

export const featuredProducts = [
  { id: 1,  name: 'Obsidian Overcoat',     category: 'Men',   subcategory: 'Jackets',           price: 289, oldPrice: 389, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600&q=80', badge: null,   colors: ['#1a1a1a','#2c1810','#1a2c10'] },
  { id: 2,  name: 'Silk Noir Dress',        category: 'Women', subcategory: 'Dresses',           price: 199, oldPrice: 299, rating: 4.9, reviews: 218, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', badge: 'HOT',  colors: ['#0a0a0a','#8b0000','#1a1a2e'] },
  { id: 3,  name: 'Urban Cargo Jogger',     category: 'Men',   subcategory: 'Men Joggers',       price: 129, oldPrice: 179, rating: 4.6, reviews: 89,  image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80', badge: null,   colors: ['#2d2d2d','#1a1a1a','#3d3020'] },
  { id: 4,  name: 'Velvet Blazer',          category: 'Women', subcategory: 'Blazers',           price: 349, oldPrice: 499, rating: 4.7, reviews: 156, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80', badge: 'NEW',  colors: ['#2a0a2a','#0a0a2a','#1a1a1a'] },
  { id: 5,  name: 'Kids Street Hoodie',     category: 'Kids',  subcategory: 'Hoodies',           price: 89,  oldPrice: 119, rating: 4.7, reviews: 213, image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80', badge: 'NEW',  colors: ['#c8a45c','#1a1a2e','#cc4818'] },
  { id: 6,  name: 'Premium Hoodie',         category: 'Men',   subcategory: 'Hoodies',           price: 149, oldPrice: 199, rating: 4.8, reviews: 445, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', badge: 'SALE', colors: ['#1a1a1a','#f0f0f0','#1a2c3d'] },
  { id: 11, name: 'Classic White Shirt',    category: 'Men',   subcategory: 'Shirts',            price: 89,  oldPrice: 119, rating: 4.6, reviews: 312, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80', badge: null,   colors: ['#f0f0f0','#1a1a1a','#c8a45c'] },
  { id: 12, name: 'Slim Fit Polo',          category: 'Men',   subcategory: 'Polos',             price: 79,  oldPrice: 99,  rating: 4.5, reviews: 198, image: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80', badge: 'NEW',  colors: ['#1a1a1a','#2c1810','#0a2c1a'] },
  { id: 13, name: 'Oversized Drop Tee',     category: 'Men',   subcategory: 'Oversized T-Shirts',price: 69,  oldPrice: 89,  rating: 4.7, reviews: 567, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', badge: 'HOT',  colors: ['#1a1a1a','#f0f0f0','#3d3020'] },
  { id: 14, name: 'Cargo Wide Pants',       category: 'Men',   subcategory: 'Men Pants',         price: 119, oldPrice: 159, rating: 4.6, reviews: 143, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', badge: null,   colors: ['#2d2d2d','#3d3020','#1a1a1a'] },
  { id: 15, name: 'Slim Taper Jeans',       category: 'Men',   subcategory: 'Men Jeans',         price: 159, oldPrice: 199, rating: 4.8, reviews: 289, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', badge: null,   colors: ['#1a2c3d','#0a0a0a','#3d2010'] },
  { id: 16, name: 'Floral Summer Dress',    category: 'Women', subcategory: 'Dresses',           price: 169, oldPrice: 229, rating: 4.8, reviews: 334, image: 'https://images.unsplash.com/photo-1496747611176-43c7bf7f5fda?w=600&q=80', badge: 'NEW',  colors: ['#f0e0c8','#c8a45c','#1a1a1a'] },
  { id: 17, name: 'Crop Knit Top',          category: 'Women', subcategory: 'Tops',              price: 79,  oldPrice: 99,  rating: 4.6, reviews: 221, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600&q=80', badge: null,   colors: ['#f0f0f0','#2a0a2a','#8b0000'] },
  { id: 18, name: 'Kids Graphic Tee',       category: 'Kids',  subcategory: 'T-Shirts',          price: 49,  oldPrice: 69,  rating: 4.5, reviews: 178, image: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600&q=80', badge: null,   colors: ['#c8a45c','#1a1a2e','#cc4818'] },
  { id: 19, name: 'Kids Casual Shorts',     category: 'Kids',  subcategory: 'Shorts',            price: 39,  oldPrice: 55,  rating: 4.4, reviews: 95,  image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80', badge: null,   colors: ['#3d2010','#1a2c3d','#1a1a1a'] },
]

export const newArrivals = [
  { id: 7,  name: 'Aura Maxi Dress',        category: 'Women', subcategory: 'Dresses',    price: 259, rating: 4.9, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80' },
  { id: 8,  name: 'Shadow Denim',            category: 'Men',   subcategory: 'Men Jeans',  price: 139, rating: 4.7, image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80' },
  { id: 9,  name: 'Kids Puffer Jacket',      category: 'Kids',  subcategory: 'Jackets',    price: 99,  rating: 4.8, image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80' },
  { id: 10, name: 'Velvet Night Gown',       category: 'Women', subcategory: 'Night Wear', price: 189, rating: 4.7, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80' },
]

export const testimonials = [
  { id: 1, name: 'Sophia Reeves', role: 'Fashion Blogger', rating: 5, avatar: 'https://i.pravatar.cc/80?img=47', text: 'TwistWear has completely elevated my wardrobe. The quality is unparalleled — every stitch speaks luxury. My followers are obsessed with my hauls!' },
  { id: 2, name: 'Marcus Chen', role: 'Creative Director', rating: 5, avatar: 'https://i.pravatar.cc/80?img=11', text: 'I\'ve shopped luxury brands globally. TwistWear delivers that same premium feel at a fraction of the cost. The Obsidian Overcoat is my statement piece.' },
  { id: 3, name: 'Amara Nwosu', role: 'Stylist & Model', rating: 5, avatar: 'https://i.pravatar.cc/80?img=5', text: 'The attention to detail is extraordinary. From packaging to the garment itself — it feels like opening a gift from Paris every single time.' },
  { id: 4, name: 'Lucas Ferreira', role: 'Entrepreneur', rating: 5, avatar: 'https://i.pravatar.cc/80?img=33', text: 'Fast shipping, immaculate packaging, and the clothes fit perfectly. TwistWear is my go-to for every important meeting and event.' },
]
