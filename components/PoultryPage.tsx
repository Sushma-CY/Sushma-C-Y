
import React from 'react';
import { BackIcon } from './Icons';

interface PoultryPageProps {
  onBack: () => void;
}

const products = [
  { name: 'Whole Chicken', description: 'Fresh, farm-raised whole chicken, perfect for roasting.', price: '₹450/kg', imageUrl: 'https://songfish.com.sg/wp-content/uploads/2021/10/Whole-Chicken.jpg' },
  { name: 'Chicken Breast', description: 'Boneless, skinless chicken breast. Lean and healthy.', price: '₹550/kg', imageUrl: 'https://www.everydaycheapskate.com/wp-content/uploads/20250407-how-to-cook-boneless-skinless-chicken-breast-on-a-cutting-board-with-thyme-garlic-and-red-peppercorns.png' },
  { name: 'Chicken Wings', description: 'Juicy chicken wings, great for grilling or frying.', price: '₹400/kg', imageUrl: 'https://assets.tendercuts.in/product/C/H/ec648622-2e91-4a53-b22a-35c0900aca70.jpg' },
  { name: 'Chicken Thighs', description: 'Tender and flavorful bone-in chicken thighs.', price: '₹420/kg', imageUrl: 'https://stapletonsqualitymeats.com/wp-content/uploads/2020/11/chicken-thigh.png' },
  { name: 'Farm-Fresh Eggs', description: 'A dozen of our best free-range eggs.', price: '₹120/dozen', imageUrl: 'https://images.squarespace-cdn.com/content/v1/5a0acf45aeb625c125bc9c6b/1519907057774-QNDFNZ2KUBRJTRFJKJHJ/Eggs.png?format=2500w' },
  { name: 'Organic Feed', description: 'Nutritious organic feed for healthy chickens.', price: '₹1500/bag', imageUrl: 'https://ogden_images.s3.amazonaws.com/www.iamcountryside.com/images/sites/3/2022/05/13162732/AdobeStock_509746175-scaled-e1659555132231.jpeg' },
];

const galleryImages = [
  { imageUrl: 'https://media.istockphoto.com/id/1342480600/photo/free-range-healthy-brown-organic-chickens-and-a-white-rooster-on-a-green-meadow.jpg?s=612x612&w=0&k=20&c=HWwPGRkHpEnObkcsMzopcmXorwHD0PS7NQ1EiA8K53c=', alt: 'Our sprawling farm under the sun' },
  { imageUrl: 'https://happy-hens.com/wp-content/uploads/2023/11/happy-hens-farm-tours-meet-the-chickens.jpg', alt: 'Happy hens roaming freely' },
  { imageUrl: 'https://image.made-in-china.com/229f0j00zEaTeVlIBQpb/chickenfarmequipment2-mp4.webp', alt: 'Clean and modern farm facilities' },
  { imageUrl: 'https://img.freepik.com/premium-photo/woman-holds-chicken-eggs-her-hands-against-background-chickens-farm_472916-12683.jpg', alt: 'A freshly collected eggs' },
  { imageUrl: 'https://i.ytimg.com/vi/sPDNSaNWGq8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLALbclz-AwXhfVoqjB_9K2DOXXYmQ', alt: 'High-quality organic feed for our poultry' },
  { imageUrl: 'https://thumbs.dreamstime.com/b/chickens-mixed-breed-raised-eggs-meat-well-adapted-to-free-range-conditions-its-upright-stance-alert-expression-389758127.jpg', alt: 'A healthy, well-raised chicken' },
];

const ProductCard: React.FC<{ product: typeof products[0] }> = ({ product }) => (
  <div className="bg-white rounded-lg shadow-lg flex flex-col text-center transition-transform transform hover:scale-105 duration-300 overflow-hidden">
    <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover" />
    <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-lg">{product.name}</h3>
        <p className="text-sm text-gray-600 flex-1 my-2">{product.description}</p>
        <p className="font-semibold text-red-600 mt-2 text-md">{product.price}</p>
    </div>
  </div>
);

const GalleryImage: React.FC<{ image: typeof galleryImages[0] }> = ({ image }) => (
  <div className="bg-white rounded-lg shadow-lg flex flex-col text-center overflow-hidden transition-transform transform hover:scale-105 duration-300">
    <img src={image.imageUrl} alt={image.alt} className="w-full h-32 object-cover" />
    <div className="p-3">
      <p className="text-sm text-gray-700 font-medium">{image.alt}</p>
    </div>
  </div>
);

const PoultryPage: React.FC<PoultryPageProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-screen bg-yellow-50 font-sans animate-fade-in">
       <style>{`
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
      `}</style>
      <header className="relative bg-gradient-to-r from-yellow-400 to-red-500 text-white p-4 shadow-md flex items-center justify-center">
        <button
          onClick={onBack}
          className="absolute left-4 p-2 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Go back to welcome screen"
        >
          <BackIcon />
        </button>
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Poultry Products & Gallery
          </h1>
          <p className="text-sm sm:text-base mt-1">
            Farm-Fresh Quality from Karnataka
          </p>
        </div>
      </header>
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <section id="products" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-yellow-400">Our Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </section>
          <section id="gallery">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-red-400">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {galleryImages.map((image) => (
                <GalleryImage key={image.alt} image={image} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PoultryPage;
