
import React from 'react';
import { BackIcon } from './Icons';

interface SericulturePageProps {
  onBack: () => void;
}

const processSteps = [
    { name: 'Mulberry Cultivation', description: 'Growing high-quality mulberry leaves, the sole food for silkworms.'},
    { name: 'Silkworm Rearing', description: 'Nurturing the silkworms from eggs to fully grown larvae.'},
    { name: 'Cocoon Harvesting', description: 'Carefully collecting the cocoons after the worms have spun them.'},
    { name: 'Silk Reeling', description: 'Unwinding the long silk filament from the cocoons.'},
    { name: 'Weaving', description: 'Transforming the silk threads into beautiful, lustrous fabric.'},
];

const products = [
  { name: 'Raw Silk Yarn', description: 'High-grade silk yarn, perfect for weaving and embroidery.', quality: 'Grade A', imageUrl: 'https://image.made-in-china.com/2f0j00OYfUWAwECFkt/15-Years-Factory-Experience-Home-Using-Silk-Embroidery-Thread.webp' },
  { name: 'Mysore Silk Saree', description: 'An authentic, handcrafted Mysore silk saree with traditional zari work.', quality: 'Pure Silk', imageUrl: 'https://static.wixstatic.com/media/faf1ba_45da4c19e98a40a5aea4a32f0eeb9749~mv2.jpeg/v1/fill/w_525,h_558,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/faf1ba_45da4c19e98a40a5aea4a32f0eeb9749~mv2.jpeg' },
  { name: 'Silk Fabric', description: 'Lustrous silk fabric sold by the meter, ideal for custom garments.', quality: '100% Mulberry', imageUrl: 'https://thedesigncart.com/cdn/shop/products/Pink_Rose_Silk_Fabric_product_1_1596272743918.jpg?v=1596272751' },
  { name: 'Printed Silk Scarf', description: 'A beautifully printed scarf made from the finest Karnataka silk.', quality: 'Lightweight', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsqoPbpiS8tzXG3RIS8LyHCP-JKh6ZfPwOxw&s' },
];

const galleryImages = [
  { imageUrl: 'https://cdn.mos.cms.futurecdn.net/y6PjKDMaEF4qR86dxVEoNS.jpg', alt: 'Lush green mulberry gardens' },
  { imageUrl: 'https://img.freepik.com/premium-photo/group-silkworms-eating-mulberry-leaves_1048944-10876906.jpg', alt: 'Silkworms feeding on mulberry leaves' },
  { imageUrl: 'https://media.istockphoto.com/id/1338203083/photo/silkworm-with-white-cocoon-in-wooden-tray-for-thai-traditional-silk-production-concept.jpg?s=170667a&w=0&k=20&c=R5Lgi4Y5yYSO_n8UHj8JjINVFVZmj8fRDeCjMqRG5Y0=', alt: 'Harvested white and yellow silk cocoons' },
  { imageUrl: 'https://im.indiatimes.in/content/2022/May/A454B942-EB5A-4BDA-9A82-8A577CAB3EEE_6295c1708c6c6.jpg?w=400&h=267&cc=1&webp=1&q=75', alt: 'Traditional silk reeling process' },
  { imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT47Q-s6xs4QhyZsfDKMZ5WLLFL8LSqLzAupU6BJzJi4-U43noHM2TKV9zVo69NfeDQYj4&usqp=CAU', alt: 'An artisan weaving a silk saree on a loom' },
  { imageUrl: 'https://thumbs.dreamstime.com/b/vibrant-indian-handloom-silk-sarees-vibrant-folded-silk-sarees-showcase-intricate-patterns-embroidery-handcrafted-cotton-404205340.jpg', alt: 'Vibrant stacks of finished silk sarees' },
];

const ProductCard: React.FC<{ product: typeof products[0] }> = ({ product }) => (
  <div className="bg-white rounded-lg shadow-lg flex flex-col text-center transition-transform transform hover:scale-105 duration-300 overflow-hidden">
    <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover" />
    <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-lg">{product.name}</h3>
        <p className="text-sm text-gray-600 flex-1 my-2">{product.description}</p>
        <p className="font-semibold text-purple-600 mt-2 text-md">{product.quality}</p>
    </div>
  </div>
);

const GalleryImage: React.FC<{ image: typeof galleryImages[0] }> = ({ image }) => (
  <div className="bg-white rounded-lg shadow-lg flex flex-col text-center overflow-hidden transition-transform transform hover:scale-105 duration-300">
    <img src={image.imageUrl} alt={image.alt} className="w-full h-40 object-cover" />
    <div className="p-3">
      <p className="text-sm text-gray-700 font-medium">{image.alt}</p>
    </div>
  </div>
);

const ProcessStep: React.FC<{ step: typeof processSteps[0], index: number }> = ({ step, index }) => (
    <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow">
            {index + 1}
        </div>
        <div>
            <h4 className="font-bold text-gray-800">{step.name}</h4>
            <p className="text-sm text-gray-600">{step.description}</p>
        </div>
    </div>
)

const SericulturePage: React.FC<SericulturePageProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-screen bg-purple-50 font-sans animate-fade-in">
       <style>{`
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
          .bg-purple-50 { background-color: #f5f3ff; }
      `}</style>
      <header className="relative bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 shadow-md flex items-center justify-center">
        <button
          onClick={onBack}
          className="absolute left-4 p-2 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Go back to welcome screen"
        >
          <BackIcon />
        </button>
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Sericulture: The Silk Story
          </h1>
          <p className="text-sm sm:text-base mt-1">
            Karnataka's Legacy of Lustre
          </p>
        </div>
      </header>
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <section id="process" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-400">Our Process: From Leaf to Loom</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {processSteps.map((step, index) => (
                    <ProcessStep key={step.name} step={step} index={index}/>
                ))}
            </div>
          </section>

          <section id="products" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-indigo-400">Our Silk Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </section>

          <section id="gallery">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-400">Gallery</h2>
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

export default SericulturePage;
