import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

import galleryHospital from "@/assets/gallery-hospital.jpg";
import galleryResidential from "@/assets/gallery-residential.jpg";
import galleryOffice from "@/assets/gallery-office.jpg";
import galleryEvent from "@/assets/gallery-event.jpg";
import galleryWarehouse from "@/assets/gallery-warehouse.jpg";
import galleryMall from "@/assets/gallery-mall.jpg";
import galleryConstruction from "@/assets/gallery-construction.jpg";
import galleryCctv from "@/assets/gallery-cctv.jpg";
import galleryFactory from "@/assets/gallery-factory.jpg";
import galleryTeam from "@/assets/gallery-team.jpg";
import galleryNight from "@/assets/gallery-night.jpg";
import galleryHotel from "@/assets/gallery-hotel.jpg";

const images = [
  { src: galleryTeam, alt: "Security Guard Team" },
  { src: galleryHospital, alt: "Hospital Security" },
  { src: galleryResidential, alt: "Residential Building Security" },
  { src: galleryOffice, alt: "Corporate Office Security" },
  { src: galleryEvent, alt: "Event Security" },
  { src: galleryWarehouse, alt: "Warehouse Security" },
  { src: galleryMall, alt: "Mall Security" },
  { src: galleryConstruction, alt: "Construction Site Security" },
  { src: galleryCctv, alt: "CCTV Monitoring Room" },
  { src: galleryFactory, alt: "Factory Security" },
  { src: galleryNight, alt: "Night Patrol Security" },
  { src: galleryHotel, alt: "Hotel Security" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <Layout>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
            Our <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">See our professional security guards in action across various industries.</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Security Guards in Action" subtitle="Professional security services across hospitals, offices, malls, events, and more." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="cursor-pointer overflow-hidden rounded-xl group"
                onClick={() => setSelectedImage(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-secondary/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-card hover:text-gold transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selectedImage].src}
              alt={images[selectedImage].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 text-card font-heading font-bold text-lg">{images[selectedImage].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
