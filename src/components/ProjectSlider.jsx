import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Replace these with your actual image imports
import HDC from "../assets/HDC.jpg";
import CrewPic from "../assets/CrewPic.jpg";
import doc from "../assets/doc.png";
import scalp_pic from "../assets/scalp_pic.png";

const sliderProjects  = [
  {
      name: "AI Doctor with Vision Voice Capabilities",
      description:
        "Meet your AI-powered medical assistant that listens to patient concerns, analyzes medical images, and provides natural, spoken doctor-like diagnoses. Combining state-of-the-art models for speech recognition, image understanding, and realistic voice synthesis, all within a sleek Gradio interface — this app makes medical AI accessible and interactive.",
      tags: [
        { name: "ImageAnalysis", color: "blue-text-gradient" },
        { name: "VisionLanguageModel", color: "green-text-gradient" },
        { name: "VoiceAssistant", color: "pink-text-gradient" },
      ],
      image: doc,
      source_code_link: "https://github.com/RimshaFayyaz13/AI-Medical-Speech-Bot",
    },
  {
    name: "Abstractive News Summarizer with BART",
    description:
      "Text summarization is a critical aspect of data science and natural language processing, enabling the condensation of document size while retaining its meaning. This project focuses on abstractive summarization, leveraging the BART model to generate concise summaries that may introduce new phrases not present in the original text.",
    tags: [
      { name: "BARTModel", color: "blue-text-gradient" },
      { name: "NLP", color: "green-text-gradient" },
      { name: "HuggingFace", color: "pink-text-gradient" },
    ],
    image: CrewPic,
    source_code_link: "https://github.com/RimshaFayyaz13/BART-Text-Summarization",
  },
  {
    name: "AI Derma Care",
    description:
      "Meet your AI-powered medical assistant that listens to patient concerns, analyzes medical images, and provides natural, spoken doctor-like diagnoses. Combining state-of-the-art models for speech recognition, image understanding, and realistic voice synthesis, all within a sleek Gradio interface — this app makes medical AI accessible and interactive.",
    tags: [
      { name: "ImageAnalysis", color: "blue-text-gradient" },
      { name: "VisionLanguageModel", color: "green-text-gradient" },
      { name: "VoiceAssistant", color: "pink-text-gradient" },
    ],
    image: scalp_pic,
    source_code_link: "https://github.com/YasirAzam6/AI-Doctor-with-Vision-Voice-capabilities",
  },
];

const ProjectSlider = () => {
  return (
    <div className="w-full py-10 min-h-[500px]">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        navigation
        style={{ height: '100%' }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {sliderProjects.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="bg-[#1e1e2f] p-4 rounded-lg shadow-md h-full flex flex-col">
              <img
                src={project.image}
                alt={project.name}
                className="rounded-md mb-4 w-full h-40 object-cover"
              />
              <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
              <p className="text-sm text-gray-300 flex-grow">{project.description}</p>
              <div className="flex flex-wrap mt-3 gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className={`text-xs ${tag.color}`}>#{tag.name}</span>
                ))}
              </div>
              <a
                href={project.source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 text-blue-400 hover:underline text-sm"
              >
                View Code
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProjectSlider;
