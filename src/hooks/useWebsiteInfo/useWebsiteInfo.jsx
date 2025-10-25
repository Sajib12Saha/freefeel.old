import { useState, useEffect } from "react";
import useLanguage from "../useLanguage/useLanguage";

const useWebsiteInfo = () => {
  const { language } = useLanguage();
  const [websiteInfo, setWebsiteInfo] = useState({});
  const [isWebsiteInfoLoading, setIsWebsiteInfoLoading] = useState(true);

const mockData = {
  en: {
    siteName: "My Awesome Site",
    description: "This is a sample description in English",
    contactEmail: "contact@example.com",
    contactNumber: "+880123456789",
    facebook: "https://facebook.com/yourpage",
    whatsappNumber: "+880987654321",
    sections: [
      "Top Banner",
      "Categories",
      "All Products",
      "New Arrival",
      "Most Popular",
      "Video Ads",
      "Discount Offer",
      "Features",
    ],
    banner: [
      {
        _id: "1",
        layout: "layout-1",
        slideTitle: "Welcome,Discover,Shop",
        slideTitleBangla: "স্বাগতম,আবিষ্কার করুন,কেনাকাটা",
        slideSubtitle: "Best Products,Best Prices,Best Experience",
        slideSubtitleBangla: "সেরা পণ্য,সেরা দাম,সেরা অভিজ্ঞতা",
        slideImageUrl:
          "https://via.placeholder.com/600x400?text=Slide1,https://via.placeholder.com/600x400?text=Slide2,https://via.placeholder.com/600x400?text=Slide3",
      },
      {
        _id: "2",
        layout: "layout-2",
        slideTitle: "New Arrivals,Trending Now,Limited Offer",
        slideTitleBangla: "নতুন আসছে,এখন ট্রেন্ডিং,সীমিত অফার",
        slideSubtitle: "Check them out,Grab yours,Don't miss it",
        slideSubtitleBangla: "চেক করুন,আপনারটি নিন,মিস করবেন না",
        slideImageUrl:
          "https://via.placeholder.com/600x400?text=Slide4,https://via.placeholder.com/600x400?text=Slide5,https://via.placeholder.com/600x400?text=Slide6",
      },
    ],
  },
  bn: {
    siteName: "আমার চমৎকার সাইট",
    description: "এটি বাংলায় একটি নমুনা বিবরণ",
    contactEmail: "contact@example.com",
    contactNumber: "+880123456789",
    facebook: "https://facebook.com/yourpage",
    whatsappNumber: "+880987654321",
    sections: [
      "Top Banner",
      "Categories",
      "All Products",
      "New Arrival",
      "Most Popular",
      "Video Ads",
      "Discount Offer",
      "Features",
    ],
    banner: [
      {
        _id: "1",
        layout: "layout-1",
        slideTitle: "স্বাগতম,আবিষ্কার করুন,কেনাকাটা",
        slideTitleBangla: "Welcome,Discover,Shop",
        slideSubtitle: "সেরা পণ্য,সেরা দাম,সেরা অভিজ্ঞতা",
        slideSubtitleBangla: "Best Products,Best Prices,Best Experience",
        slideImageUrl:
          "https://via.placeholder.com/600x400?text=Slide1BN,https://via.placeholder.com/600x400?text=Slide2BN,https://via.placeholder.com/600x400?text=Slide3BN",
      },
      {
        _id: "2",
        layout: "layout-2",
        slideTitle: "নতুন আসছে,এখন ট্রেন্ডিং,সীমিত অফার",
        slideTitleBangla: "New Arrivals,Trending Now,Limited Offer",
        slideSubtitle: "চেক করুন,আপনারটি নিন,মিস করবেন না",
        slideSubtitleBangla: "Check them out,Grab yours,Don't miss it",
        slideImageUrl:
          "https://via.placeholder.com/600x400?text=Slide4BN,https://via.placeholder.com/600x400?text=Slide5BN,https://via.placeholder.com/600x400?text=Slide6BN",
      },
    ],
  },
};


  useEffect(() => {
    setIsWebsiteInfoLoading(true);
    // Simulate async fetch
    const timer = setTimeout(() => {
      setWebsiteInfo(mockData[language] || mockData.en);
      setIsWebsiteInfoLoading(false);
    }, 500); // simulate 500ms delay

    return () => clearTimeout(timer);
  }, [language]);


  return {  isWebsiteInfoLoading, websiteInfo };
};

export default useWebsiteInfo;
