// Mock data for ABS Meditech platform

export const services = [
  {
    id: 1,
    brand: "Zeiss",
    category: "Premium Optical Equipment",
    equipment: ["Microscope", "OCT", "Optical Biometer", "HFA"],
    description: "Expert service and repair for Zeiss optical equipment with 10+ years experience",
    icon: "Microscope"
  },
  {
    id: 2,
    brand: "Nidek",
    category: "Comprehensive Eye Care Equipment",
    equipment: ["AR", "NCT", "Slit Lamp", "OCT", "Yag Laser", "Green Laser", "Lens Meter"],
    description: "Specialized Nidek equipment repair with 15+ years expertise",
    icon: "ScanEye"
  },
  {
    id: 3,
    brand: "Topcon",
    category: "Advanced Diagnostic Tools",
    equipment: ["AR", "NCT", "Slit Lamp", "OCT", "Lens Meter", "Fundus"],
    description: "Professional Topcon service and maintenance",
    icon: "Activity"
  },
  {
    id: 4,
    brand: "Biomedix",
    category: "Precision Instruments",
    equipment: ["A-Scan", "Hag Streit Lamp", "Hag Streit Optical Biometer"],
    description: "Reliable Biomedix equipment service and repair",
    icon: "Scan"
  },
  {
    id: 5,
    brand: "J&J | Alcon | Nidek",
    category: "Refurbishment Services",
    equipment: ["Refurbishment", "Complete Service"],
    description: "Professional refurbishment services for premium brands",
    icon: "RefreshCw"
  },
  {
    id: 6,
    brand: "Parts & Components",
    category: "Genuine Parts Supply",
    equipment: ["Printer", "Display", "Touch Panels", "Joy Stick", "Motors", "PCB Parts"],
    description: "Brand new parts with warranty for all eye care machines",
    icon: "Settings"
  }
];

export const refurbishedEquipment = [
  {
    id: 1,
    name: "Nidek AR-310A Auto Refractometer",
    brand: "Nidek",
    category: "Auto Refractometer",
    price: 185000,
    originalPrice: 450000,
    condition: "Excellent",
    warranty: "6 Months",
    image: "https://images.unsplash.com/photo-1679496124670-c6531b10091a?w=500&q=80",
    inStock: true,
    year: 2018,
    description: "Fully refurbished with calibration certificate"
  },
  {
    id: 2,
    name: "Topcon KR-800 Auto Kerato-Refractometer",
    brand: "Topcon",
    category: "Auto Refractometer",
    price: 225000,
    originalPrice: 550000,
    condition: "Like New",
    warranty: "12 Months",
    image: "https://images.pexels.com/photos/5752274/pexels-photo-5752274.jpeg?w=500&q=80",
    inStock: true,
    year: 2019,
    description: "Premium refurbished unit with full warranty"
  },
  {
    id: 3,
    name: "Zeiss Slit Lamp SL 130",
    brand: "Zeiss",
    category: "Slit Lamp",
    price: 175000,
    originalPrice: 400000,
    condition: "Excellent",
    warranty: "6 Months",
    image: "https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?w=500&q=80",
    inStock: true,
    year: 2017,
    description: "Completely serviced with new optics"
  },
  {
    id: 4,
    name: "Nidek NT-530 Non-Contact Tonometer",
    brand: "Nidek",
    category: "Tonometer",
    price: 145000,
    originalPrice: 350000,
    condition: "Good",
    warranty: "3 Months",
    image: "https://images.pexels.com/photos/8875641/pexels-photo-8875641.jpeg?w=500&q=80",
    inStock: false,
    year: 2016,
    description: "Certified refurbished unit"
  },
  {
    id: 5,
    name: "Topcon TRC-50DX Fundus Camera",
    brand: "Topcon",
    category: "Fundus Camera",
    price: 425000,
    originalPrice: 950000,
    condition: "Excellent",
    warranty: "12 Months",
    image: "https://images.unsplash.com/photo-1682663947127-ac9d59d7f312?w=500&q=80",
    inStock: true,
    year: 2020,
    description: "Premium quality with imaging software"
  },
  {
    id: 6,
    name: "Nidek YC-1800 YAG Laser",
    brand: "Nidek",
    category: "Laser",
    price: 385000,
    originalPrice: 850000,
    condition: "Like New",
    warranty: "12 Months",
    image: "https://images.unsplash.com/photo-1574232889174-1a6051231cf6?w=500&q=80",
    inStock: true,
    year: 2019,
    description: "Complete service with laser calibration"
  }
];

export const team = [
  {
    id: 1,
    name: "Ved Prakash Mishra",
    role: "CEO & Senior Engineer",
    specialization: "Nidek and Topcon Equipment",
    experience: "15+ Years",
    image: "https://customer-assets.emergentagent.com/job_ophthalmic-service/artifacts/x13yam1f_Untitled.png",
    bio: "Expert in Nidek and Topcon equipment repair and maintenance"
  },
  {
    id: 2,
    name: "Anjani Gautam",
    role: "Senior Engineer",
    specialization: "Zeiss Equipment",
    experience: "10+ Years",
    image: "https://customer-assets.emergentagent.com/job_ophthalmic-service/artifacts/49n2tt7i_WhatsApp%20Image%202026-04-14%20at%208.36.08%20PM.jpeg",
    bio: "Specialized in Zeiss optical equipment servicing"
  },
  {
    id: 3,
    name: "Bhupendar Chaudhary",
    role: "Service Engineer",
    specialization: "OPD Instruments",
    experience: "10+ Years",
    image: "https://customer-assets.emergentagent.com/job_ophthalmic-service/artifacts/1gwjouyy_IMG20220812120911.jpg",
    bio: "Expert in all OPD instruments related to eye care"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    designation: "Eye Specialist",
    hospital: "Vision Care Hospital, Delhi",
    rating: 5,
    comment: "Excellent service! They repaired our Zeiss OCT machine within 24 hours. Very professional team.",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    designation: "Ophthalmologist",
    hospital: "Clear Vision Clinic, Noida",
    rating: 5,
    comment: "Best in the business. Purchased a refurbished Topcon AR and it works like brand new. Highly recommended!",
    date: "2024-02-20"
  },
  {
    id: 3,
    name: "Dr. Amit Verma",
    designation: "Director",
    hospital: "Eye Care Center, Gurgaon",
    rating: 5,
    comment: "Quick response time and genuine parts. They have been maintaining all our equipment for the past 3 years.",
    date: "2023-12-10"
  },
  {
    id: 4,
    name: "Dr. Sneha Reddy",
    designation: "Senior Consultant",
    hospital: "Metro Eye Hospital, Bangalore",
    rating: 5,
    comment: "Professional service with transparent pricing. The team is knowledgeable and trustworthy.",
    date: "2024-03-05"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Importance of Regular Maintenance for Ophthalmic Equipment",
    excerpt: "Learn why regular maintenance is crucial for accurate diagnostics and patient safety...",
    author: "Ved Prakash Mishra",
    date: "2024-03-10",
    category: "Maintenance Tips",
    image: "https://images.unsplash.com/photo-1581093458791-9d42e1c5e7ca?w=500&q=80",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Choosing the Right Refurbished Equipment for Your Clinic",
    excerpt: "A comprehensive guide to selecting quality refurbished ophthalmic equipment...",
    author: "Anjani Gautam",
    date: "2024-02-28",
    category: "Buying Guide",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Common Issues with Auto Refractometers and Solutions",
    excerpt: "Troubleshooting guide for the most common auto refractometer problems...",
    author: "Bhupendar Chaudhary",
    date: "2024-01-22",
    category: "Technical Guide",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500&q=80",
    readTime: "6 min read"
  }
];

export const serviceRequests = [
  {
    id: "SR001",
    equipmentType: "Auto Refractometer",
    brand: "Nidek",
    model: "AR-310A",
    issue: "Calibration error",
    status: "In Progress",
    priority: "High",
    requestDate: "2024-03-15",
    estimatedCompletion: "2024-03-18",
    customerName: "Dr. Amit Kumar",
    contact: "9876543210"
  },
  {
    id: "SR002",
    equipmentType: "OCT",
    brand: "Zeiss",
    model: "Cirrus HD-OCT 5000",
    issue: "Display not working",
    status: "Completed",
    priority: "Medium",
    requestDate: "2024-03-10",
    completedDate: "2024-03-14",
    customerName: "Vision Care Hospital",
    contact: "9876543211"
  }
];

export const contactInfo = {
  phone: "8810361693",
  email: "abs.meditech2021@gmail.com",
  domain: "www.absmeditech.in",
  address: "New Delhi, India",
  workingHours: "Mon-Sat: 9:00 AM - 6:00 PM",
  whatsapp: "8810361693"
};
