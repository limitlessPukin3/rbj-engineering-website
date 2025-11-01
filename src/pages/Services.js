// src/components/ServicesSection.js
import React from "react";
import { FaLaptopCode, FaCloud, FaCogs, FaChartBar } from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed to fit your unique business needs.",
    icon: <FaLaptopCode className="text-white text-3xl" />,
    bgColor: "bg-blue-600",
  },
  {
    id: 2,
    title: "Cloud Consulting",
    description:
      "Optimize your cloud infrastructure for scalability and security.",
    icon: <FaCloud className="text-white text-3xl" />,
    bgColor: "bg-purple-600",
  },
  {
    id: 3,
    title: "DevOps & Automation",
    description:
      "Streamline your deployment pipelines and infrastructure management.",
    icon: <FaCogs className="text-white text-3xl" />,
    bgColor: "bg-green-600",
  },
  {
    id: 4,
    title: "Data Analytics",
    description:
      "Transform your data into actionable insights for smarter decisions.",
    icon: <FaChartBar className="text-white text-3xl" />,
    bgColor: "bg-yellow-500",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-16 text-gray-900">
          Our Services
        </h2>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map(({ id, title, description, icon, bgColor }) => (
            <motion.div
              key={id}
              className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-start space-y-6 cursor-pointer hover:shadow-2xl transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              tabIndex={0}
              aria-label={title}
            >
              <div
                className={`p-5 rounded-full ${bgColor} flex items-center justify-center mb-4`}
              >
                {icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
