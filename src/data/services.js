import {
  FaBolt,
  FaBuilding,
  FaTools,
  FaFan,
  FaLightbulb,
  FaPlug,
  FaWrench,
  FaVideo,
  FaHdd,
  FaMobileAlt,
  FaCog,
  FaHome,
  FaBriefcase,
} from "react-icons/fa";

export const electricalServices = [
  { title: "House Wiring", icon: FaHome, description: "Complete residential electrical wiring solutions." },
  { title: "Building Wiring", icon: FaBuilding, description: "Multi-storey and commercial building wiring." },
  { title: "Electrical Maintenance", icon: FaTools, description: "Regular upkeep and preventive maintenance." },
  { title: "Fan Installation", icon: FaFan, description: "Ceiling and wall fan installation & repair." },
  { title: "Light Installation", icon: FaLightbulb, description: "LED, tube, and decorative lighting setup." },
  { title: "Switch Board Installation", icon: FaPlug, description: "MCB panels and switchboard fitting." },
  { title: "Electrical Troubleshooting", icon: FaWrench, description: "Fault diagnosis and quick repairs." },
  { title: "Panel Board Installation", icon: FaPlug, description: "Panel termination, testing, and commissioning." },
  { title: "UG Cabling & Termination", icon: FaBuilding, description: "Underground cabling with proper routing and safety." },
  { title: "Basic Networking Cabling", icon: FaTools, description: "Structured cabling for commercial sites." },
];

export const cctvServices = [
  { title: "CCTV Camera Installation", icon: FaVideo, description: "HD camera setup for indoor and outdoor use." },
  { title: "DVR/NVR Setup", icon: FaHdd, description: "Recording system configuration and storage." },
  { title: "Remote Mobile Monitoring", icon: FaMobileAlt, description: "Live viewing from your smartphone anywhere." },
  { title: "CCTV Maintenance", icon: FaCog, description: "Cleaning, alignment, and system health checks." },
  { title: "Home Security Systems", icon: FaHome, description: "Complete home surveillance packages." },
  { title: "Office Security Systems", icon: FaBriefcase, description: "Commercial-grade security for workplaces." },
];

export const serviceCategories = [
  {
    id: "electrical",
    label: "Electrical Services",
    icon: FaBolt,
    services: electricalServices,
  },
  {
    id: "cctv",
    label: "CCTV Services",
    icon: FaVideo,
    services: cctvServices,
  },
];
