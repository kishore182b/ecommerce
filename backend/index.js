require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const products = [
    { _id: '1', name: 'Premium Wireless Headphones', price: 24999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', description: 'Experience pure audio with our latest noise-cancelling technology.' },
    { _id: '2', name: 'Minimalist Smartwatch', price: 14999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', description: 'Stay connected with a sleek, minimalist design that fits any outfit.' },
    { _id: '3', name: 'Ergonomic Gaming Mouse', price: 6999, image: 'https://www.coconutlife.in/cdn/shop/files/76.png?v=1707578376', description: 'Precision tracking and customizable buttons for the ultimate gaming advantage.' },
    { _id: '4', name: 'Mechanical Keyboard', price: 12999, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80', description: 'Tactile switches and stunning RGB lighting for typists and gamers alike.' },
    { _id: '5', name: '4K Action Camera', price: 19999, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80', description: 'Capture your adventures in stunning 4K resolution with built-in stabilization.' },
    { _id: '6', name: 'Portable Power Bank', price: 2999, image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80', description: 'High-capacity charging on the go to keep all your devices powered.' },
    { _id: '7', name: 'Ultra-Slim Laptop Stand', price: 3499, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80', description: 'Ergonomic aluminum stand, improving cooling and posture.' },
    { _id: '8', name: 'True Wireless Earbuds', price: 8999, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', description: 'Crystal clear sound with long battery life in a compact case.' },
    { _id: '9', name: '1080p Desktop Webcam', price: 4499, image: 'https://images.unsplash.com/photo-1587826339175-d14fb61da390?w=500&q=80', description: 'High definition video calls with built-in noise reducing mic.' },
    { _id: '10', name: 'Gaming Headset with Mic', price: 6499, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80', description: 'Immersive 7.1 surround sound with a clear voice microphone.' },
    { _id: '11', name: 'USB-C Hub Adapter', price: 2499, image: 'https://images.unsplash.com/photo-1600021804447-211330e71360?w=500&q=80', description: 'Expand your laptop connectivity with multiple ports in one device.' },
    { _id: '12', name: 'Wireless Charging Pad', price: 1999, image: 'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500&q=80', description: 'Fast charge your devices simply by placing them on the pad.' },
    { _id: '13', name: 'High-End Curved Monitor', price: 45999, image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=500&q=80', description: 'Immerse yourself in visuals with this ultra-wide curved display.' },
    { _id: '14', name: 'Smart Home Speaker', price: 5499, image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500&q=80', description: 'Control your smart home and listen to high fidelity audio.' },
    { _id: '15', name: 'Broken Image Product', price: 999, image: 'https://this-is-a-broken-url.com/fake.jpg', description: 'This product should be hidden because the image is broken.' },
    { _id: '16', name: 'Empty Image Product', price: 999, image: '', description: 'This product should be hidden because the image is empty.' },
    { _id: '17', name: 'Smart Fitness Ring', price: 12999, image: 'https://images.unsplash.com/photo-1634641957245-c81cae1cb5bf?w=500&q=80', description: 'Track your health and sleep metrics seamlessly with this titanium ring.' },
    { _id: '18', name: 'Portable SSD 1TB', price: 8499, image: 'https://images.unsplash.com/photo-1606132791854-8c08ec25f9b4?w=500&q=80', description: 'Lightning-fast storage in a pocket-sized, durable design.' }
];

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
