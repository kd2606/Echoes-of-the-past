import image_283ffb3b796c21e904d2d1277836844aa0889a72 from 'figma:asset/283ffb3b796c21e904d2d1277836844aa0889a72.png';
import image_c01b3c073b75b9e51ed24d55ccf108e3b2e78a22 from 'figma:asset/c01b3c073b75b9e51ed24d55ccf108e3b2e78a22.png';
import image_b76aa9bf5bda213124d404bd522a654ce5677725 from 'figma:asset/b76aa9bf5bda213124d404bd522a654ce5677725.png';
import image_7b252c7047615854bf9909541c45830837f86455 from 'figma:asset/7b252c7047615854bf9909541c45830837f86455.png';
import image_7a20a02878bdabebd6ee472ab5f796761d45bf71 from 'figma:asset/7a20a02878bdabebd6ee472ab5f796761d45bf71.png';
import image_0494ea2ea40a64e696f0d26cb433fcb20be790c8 from 'figma:asset/0494ea2ea40a64e696f0d26cb433fcb20be790c8.png';
import image_55bfd3c3460aa9a8417b802327090a650262252e from 'figma:asset/55bfd3c3460aa9a8417b802327090a650262252e.png';
export interface Temple {
  id: number;
  name: string;
  location: string;
  locationCity: string;
  era: string;
  style: string;
  image: string;
  funFact: string;
  region: string;
  // Detailed page data
  builtIn: string;
  builtBy: string;
  dedicatedTo: string;
  architecture: string;
  description: string;
  mustSeeFeatures: {
    title: string;
    description: string;
    image: string;
  }[];
}

export const templeData: Temple[] = [
  {
    id: 1,
    name: 'Konark Sun Temple',
    location: 'Odisha',
    locationCity: 'Konark, Odisha',
    era: '13th Century',
    style: 'Kalinga',
    image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb25hcmslMjBzdW4lMjB0ZW1wbGV8ZW58MXx8fHwxNzU5ODU4MjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    funFact: 'The entire temple is designed as a colossal chariot with 24 wheels!',
    region: 'East',
    builtIn: '13th Century (c. 1250 CE)',
    builtBy: 'King Narasimhadeva I',
    dedicatedTo: 'Surya, the Sun God',
    architecture: 'Kalinga Style',
    description: 'A UNESCO World Heritage Site, the Konark Sun Temple is an architectural marvel designed as a colossal chariot for the Sun God, Surya. It features 24 intricately carved stone wheels, representing the hours of the day, and is pulled by seven mighty horses, representing the days of the week. The temple showcases the zenith of Kalinga architecture with its magnificent sculptures and engineering excellence.',
    mustSeeFeatures: [
      {
        title: 'The Chariot Wheels',
        description: 'Each of the 24 wheels is nearly 10 feet in diameter and functions as a sundial, accurately showing time based on the shadow cast.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Intricate Sculptures',
        description: 'The temple walls are covered with elaborate carvings depicting deities, mythical creatures, animals, and scenes of contemporary life from the 13th century.',
        image: 'https://images.unsplash.com/photo-1672215051407-6e05138da3a9?w=800'
      },
      {
        title: 'The Seven Horses',
        description: 'The sculpted horses at the entrance are a powerful symbol of motion and divine energy, representing the seven days of the week.',
        image: 'https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?w=800'
      }
    ]
  },
  {
    id: 2,
    name: 'Khajuraho Temples',
    location: 'Madhya Pradesh',
    locationCity: 'Khajuraho, Madhya Pradesh',
    era: '10th-11th Century',
    style: 'Nagara',
    image: 'https://images.unsplash.com/photo-1672215051407-6e05138da3a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraGFqdXJhaG8lMjB0ZW1wbGV8ZW58MXx8fHwxNzU5ODU4MjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    funFact: 'Famous for intricate sculptures celebrating life in all its forms!',
    region: 'Central',
    builtIn: '10th-11th Century (950-1050 CE)',
    builtBy: 'Chandela Dynasty Kings',
    dedicatedTo: 'Hindu & Jain Deities',
    architecture: 'Nagara Style',
    description: 'The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its stunning Nagara-style temple architecture and intricate sculptures. Built by the Chandela dynasty, these temples celebrate life in all its dimensions through exquisite stone carvings. Only 25 of the original 85 temples survive, showcasing the artistic and cultural zenith of medieval India.',
    mustSeeFeatures: [
      {
        title: 'Erotic Sculptures',
        description: 'World-renowned sculptures depicting various aspects of life including sensuality, representing the integration of physical and spiritual realms.',
        image: 'https://images.unsplash.com/photo-1672215051407-6e05138da3a9?w=800'
      },
      {
        title: 'Kandariya Mahadeva Temple',
        description: 'The largest and most ornate temple with over 900 sculptures, representing the peak of Chandela architectural achievement.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      },
      {
        title: 'Temple Complex Layout',
        description: 'Unique east-west orientation with temples grouped by religion (Hindu and Jain), showcasing religious harmony.',
        image: 'https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?w=800'
      }
    ]
  },
  {
    id: 3,
    name: 'Meenakshi Temple',
    location: 'Tamil Nadu',
    locationCity: 'Madurai, Tamil Nadu',
    era: '12th-17th Century',
    style: 'Dravidian',
    image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWVuYWtzaGklMjB0ZW1wbGV8ZW58MXx8fHwxNzU5ODU4MjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    funFact: 'Has 14 gopurams (towers) with over 33,000 colorful sculptures!',
    region: 'South',
    builtIn: '12th-17th Century',
    builtBy: 'Pandyan & Nayak Kings',
    dedicatedTo: 'Goddess Meenakshi (Parvati) & Lord Sundareshwar (Shiva)',
    architecture: 'Dravidian Style',
    description: 'The historic Meenakshi Amman Temple is a stunning example of Dravidian architecture with its towering gopurams covered in thousands of vibrant sculptures. Located in the ancient city of Madurai, this temple complex spans 14 acres and features 14 magnificent gateway towers, making it one of India\'s most important pilgrimage sites and architectural wonders.',
    mustSeeFeatures: [
      {
        title: '14 Towering Gopurams',
        description: 'The temple features 14 gateway towers ranging from 45-50 meters tall, adorned with over 33,000 colorful sculptures of gods, goddesses, and mythical creatures.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      },
      {
        title: 'Hall of Thousand Pillars',
        description: 'The Ayiramkaal Mandapam features 985 intricately carved pillars, each unique, creating a mesmerizing forest of stone.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Golden Lotus Tank',
        description: 'The sacred Porthamarai Kulam (Golden Lotus Tank) where devotees bathe before entering the sanctum, surrounded by pillared corridors.',
        image: 'https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?w=800'
      }
    ]
  },
  {
    id: 4,
    name: 'Brihadeeshwara Temple',
    location: 'Tamil Nadu',
    locationCity: 'Thanjavur, Tamil Nadu',
    era: '11th Century',
    style: 'Dravidian',
    image: image_7b252c7047615854bf9909541c45830837f86455,
    funFact: 'The shadow of its dome never falls on the ground at noon!',
    region: 'South',
    builtIn: '11th Century (1010 CE)',
    builtBy: 'Raja Raja Chola I',
    dedicatedTo: 'Lord Shiva',
    architecture: 'Dravidian Style',
    description: 'Also known as the "Big Temple," Brihadeeshwara is a UNESCO World Heritage Site and a masterpiece of Chola architecture. Built entirely from granite, the temple features a 216-foot vimana (tower) crowned with an 80-ton monolithic stone. The temple\'s architectural precision ensures that its shadow never falls on the ground at noon, demonstrating the advanced engineering knowledge of the Chola period.',
    mustSeeFeatures: [
      {
        title: 'The Monolithic Dome',
        description: 'An 80-ton single granite stone caps the 216-foot tower, transported up using a 6km ramp—a marvel of ancient engineering.',
        image: 'https://images.unsplash.com/photo-1701665837448-cdbb9fab5a0d?w=800'
      },
      {
        title: 'Nandi Statue',
        description: 'A massive 16-foot-long monolithic Nandi (sacred bull) carved from a single stone guards the temple entrance.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Frescoes & Inscriptions',
        description: 'Ancient Chola paintings and extensive inscriptions documenting the temple\'s history, grants, and daily rituals.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 5,
    name: 'Ellora Caves - Kailasa Temple',
    location: 'Maharashtra',
    locationCity: 'Aurangabad, Maharashtra',
    era: '8th Century',
    style: 'Rock-Cut',
    image: image_283ffb3b796c21e904d2d1277836844aa0889a72,
    funFact: 'Carved from a single rock, the Kailasa temple took 100 years to complete!',
    region: 'West',
    builtIn: '8th Century (c. 760 CE)',
    builtBy: 'Rashtrakuta King Krishna I',
    dedicatedTo: 'Lord Shiva (Mount Kailash)',
    architecture: 'Rock-Cut Architecture',
    description: 'The Kailasa Temple at Ellora is the world\'s largest monolithic structure, carved entirely from a single rock. This UNESCO World Heritage marvel was created by removing 400,000 tons of rock over 100 years. The temple represents Mount Kailash, Shiva\'s abode, and features intricate sculptures, elaborate pillars, and stunning architectural details that defy imagination.',
    mustSeeFeatures: [
      {
        title: 'Monolithic Marvel',
        description: 'Carved top-down from a single rock cliff, removing 400,000 tons of rock to create this three-story temple complex.',
        image: 'https://images.unsplash.com/photo-1714931149889-274a26759dc3?w=800'
      },
      {
        title: 'Intricate Sculptures',
        description: 'Life-sized elephants, deities, and epic scenes from Hindu mythology carved with incredible detail throughout the complex.',
        image: 'https://images.unsplash.com/photo-1672215051407-6e05138da3a9?w=800'
      },
      {
        title: 'Vertical Architecture',
        description: 'Three levels of carved chambers, galleries, and pavilions showcase unprecedented architectural ambition and skill.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 6,
    name: 'Golden Temple',
    location: 'Punjab',
    locationCity: 'Amritsar, Punjab',
    era: '16th Century',
    style: 'Sikh',
    image: 'https://images.unsplash.com/photo-1623059508779-2542c6e83753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjB0ZW1wbGUlMjBhbXJpdHNhcnxlbnwxfHx8fDE3NTk3ODYwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    funFact: 'Serves free meals to 100,000+ visitors daily in the langar!',
    region: 'North',
    builtIn: '16th Century (1577-1604)',
    builtBy: 'Guru Arjan Dev Ji (5th Sikh Guru)',
    dedicatedTo: 'Sikh Faith & Humanity',
    architecture: 'Sikh Architecture with Indo-Islamic influences',
    description: 'Officially known as Sri Harmandir Sahib, the Golden Temple is the holiest Gurdwara of Sikhism. The upper floors are covered in approximately 400 kg of gold leaf, giving it its iconic appearance. Built in the center of a sacred pool (Amrit Sarovar), the temple embodies Sikh values of equality, service, and spiritual devotion. The langar (community kitchen) serves free meals to over 100,000 people daily regardless of religion, caste, or background.',
    mustSeeFeatures: [
      {
        title: 'Gold-Plated Sanctum',
        description: 'The upper levels are covered in 400 kg of gold leaf, creating a stunning reflection in the surrounding sacred pool.',
        image: 'https://images.unsplash.com/photo-1623059508779-2542c6e83753?w=800'
      },
      {
        title: 'World\'s Largest Langar',
        description: 'The community kitchen feeds over 100,000 people daily for free, embodying Sikh values of selfless service and equality.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Amrit Sarovar (Sacred Pool)',
        description: 'The temple sits in the middle of a sacred nectar pool believed to have healing powers, creating a serene atmosphere.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 7,
    name: 'Jagannath Temple',
    location: 'Odisha',
    locationCity: 'Puri, Odisha',
    era: '12th Century',
    style: 'Kalinga',
    image: 'https://images.unsplash.com/photo-1706790574525-d218c4c52b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWdhbm5hdGglMjB0ZW1wbGUlMjBwdXJpfGVufDF8fHx8MTc2MjE4OTY2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    funFact: 'The flag atop the temple always flies in the opposite direction of the wind!',
    region: 'East',
    builtIn: '12th Century CE (c. 1161 CE)',
    builtBy: 'King Anantavarman Chodaganga Deva',
    dedicatedTo: 'Lord Jagannath (Lord Krishna)',
    architecture: 'Kalinga Style',
    description: 'The Jagannath Temple in Puri is one of the Char Dham pilgrimage sites and is famous for its annual Rath Yatra (Chariot Festival). The temple is known for its unique traditions, including the mysterious flag that defies wind direction and the daily preparation of the sacred food (Mahaprasad) that never goes to waste.',
    mustSeeFeatures: [
      {
        title: 'Mysterious Flag',
        description: 'The flag atop the 214-foot temple always flies in the opposite direction of the wind, a phenomenon that remains unexplained.',
        image: 'https://images.unsplash.com/photo-1706790574525-d218c4c52b5c?w=800'
      },
      {
        title: 'Rath Yatra',
        description: 'The annual chariot festival attracts millions of devotees who pull three massive wooden chariots carrying the deities through the streets.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Mahaprasad Miracle',
        description: 'The temple kitchen prepares food for thousands daily, and miraculously, the exact amount needed is always prepared, never too much or too little.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 8,
    name: 'Virupaksha Temple - Hampi',
    location: 'Karnataka',
    locationCity: 'Hampi, Karnataka',
    era: '7th Century',
    style: 'Dravidian',
    image: image_7a20a02878bdabebd6ee472ab5f796761d45bf71,
    funFact: 'Part of Hampi, the lost city of the Vijayanagara Empire!',
    region: 'South',
    builtIn: '7th Century (major expansion 14th-15th century)',
    builtBy: 'Vijayanagara Kings',
    dedicatedTo: 'Lord Virupaksha (form of Shiva)',
    architecture: 'Dravidian Style',
    description: 'The Virupaksha Temple is the principal temple in Hampi, a UNESCO World Heritage Site representing the ruins of the magnificent Vijayanagara Empire. Still an active place of worship, this ancient temple features a 50-meter-high gopuram (tower), ornate pillared halls, and incredible stone carvings. The temple complex is part of the larger Hampi ruins, which span 26 square kilometers of spectacular monuments.',
    mustSeeFeatures: [
      {
        title: 'Camera Obscura Effect',
        description: 'A small hole in the sanctum wall creates a natural camera obscura, projecting an inverted image of the gopuram on the opposite wall.',
        image: 'https://images.unsplash.com/photo-1725552331734-cd010e86962f?w=800'
      },
      {
        title: 'Musical Pillars',
        description: 'The Ranga Mandapa features musical pillars that produce melodious sounds when gently tapped, showcasing advanced acoustic engineering.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Hampi Ruins Complex',
        description: 'Explore the surrounding lost city with its royal complexes, bazaars, and monuments set among giant boulder landscapes.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 9,
    name: 'Ajanta Caves',
    location: 'Maharashtra',
    locationCity: 'Aurangabad, Maharashtra',
    era: '2nd Century BCE',
    style: 'Rock-Cut Buddhist',
    image: image_c01b3c073b75b9e51ed24d55ccf108e3b2e78a22,
    funFact: 'Ancient Buddhist paintings and frescoes preserved for over 2000 years!',
    region: 'West',
    builtIn: '2nd Century BCE - 6th Century CE',
    builtBy: 'Buddhist Monks (Satavahana & Vakataka dynasties)',
    dedicatedTo: 'Buddha & Buddhist Teachings',
    architecture: 'Rock-Cut Buddhist Cave Architecture',
    description: 'The Ajanta Caves are 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to 480 CE. This UNESCO World Heritage Site is renowned for its exquisite paintings and sculptures that depict the life of Buddha and ancient Indian civilization. The frescoes, created using natural pigments, have survived over 2,000 years and are considered masterpieces of Buddhist religious art.',
    mustSeeFeatures: [
      {
        title: 'Ancient Frescoes',
        description: 'Remarkably preserved 2,000-year-old paintings depicting Jataka tales, Buddha\'s life, and ancient Indian court life using natural pigments.',
        image: 'https://images.unsplash.com/photo-1739805349232-c43cbb20a453?w=800'
      },
      {
        title: 'Cave 1 - Padmapani Bodhisattva',
        description: 'Houses the most famous fresco of the compassionate Padmapani holding a lotus, showcasing refined artistic technique.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Chaitya Halls',
        description: 'Prayer halls with horseshoe-shaped windows, massive Buddha statues, and intricately carved pillars create sacred spaces.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 10,
    name: 'Kashi Vishwanath Temple',
    location: 'Uttar Pradesh',
    locationCity: 'Varanasi, Uttar Pradesh',
    era: '18th Century',
    style: 'North Indian Temple Style',
    image: image_55bfd3c3460aa9a8417b802327090a650262252e,
    funFact: 'The temple has been destroyed and rebuilt multiple times throughout history!',
    region: 'North',
    builtIn: '18th Century (current structure 1780)',
    builtBy: 'Rani Ahilyabai Holkar',
    dedicatedTo: 'Lord Shiva',
    architecture: 'North Indian Temple Style',
    description: 'The Kashi Vishwanath Temple is one of the most famous Hindu temples dedicated to Lord Shiva and is one of the twelve Jyotirlingas. Located in Varanasi, one of the oldest living cities in the world, the temple has immense religious significance. The main deity is a Jyotirlinga and is housed in a silver altar within the sanctum.',
    mustSeeFeatures: [
      {
        title: 'Golden Spires',
        description: 'The temple spires are plated with approximately 800 kg of gold, donated by Maharaja Ranjit Singh in 1839.',
        image: image_55bfd3c3460aa9a8417b802327090a650262252e
      },
      {
        title: 'Jyotirlinga',
        description: 'Houses one of the twelve Jyotirlingas, believed to be the first among them, representing the fiery pillar of light.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Ancient City',
        description: 'Located in Varanasi, one of the oldest continuously inhabited cities in the world, making it a major pilgrimage destination.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 11,
    name: 'Lingaraja Temple',
    location: 'Odisha',
    locationCity: 'Bhubaneswar, Odisha',
    era: '11th Century',
    style: 'Kalinga',
    image: image_0494ea2ea40a64e696f0d26cb433fcb20be790c8,
    funFact: 'The 180-foot tower dominates the skyline of Bhubaneswar!',
    region: 'East',
    builtIn: '11th Century (c. 1090 CE)',
    builtBy: 'Somavamsi King Jajati Keshari',
    dedicatedTo: 'Lord Shiva (as Tribhuvaneswar)',
    architecture: 'Kalinga Style',
    description: 'The Lingaraja Temple is the largest temple in Bhubaneswar, known as the "Temple City of India." This masterpiece of Kalinga architecture features a towering 180-foot deul (main tower) and showcases the evolution of temple design in Odisha. The temple complex houses over 150 smaller shrines and is surrounded by fortified walls, representing the zenith of Kalinga architectural achievement.',
    mustSeeFeatures: [
      {
        title: 'Majestic Main Tower',
        description: 'The 180-foot curvilinear deul (rekha deul) dominates Bhubaneswar\'s skyline, built without binding materials using interlocking stone technique.',
        image: 'https://images.unsplash.com/photo-1672215041347-c76cd1b652fa?w=800'
      },
      {
        title: 'Bindu Sagar Lake',
        description: 'Sacred tank where all Odisha\'s holy waters are believed to converge, surrounded by smaller temples creating a spiritual ecosystem.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Sculpture Gallery',
        description: 'Thousands of intricate sculptures depicting deities, dancers, animals, and mythical creatures adorn every surface of the temple.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  },
  {
    id: 12,
    name: 'Padmanabhaswamy Temple',
    location: 'Kerala',
    locationCity: 'Thiruvananthapuram, Kerala',
    era: '8th Century (rebuilt 18th)',
    style: 'Dravidian',
    image: image_b76aa9bf5bda213124d404bd522a654ce5677725,
    funFact: 'The richest temple in the world with hidden treasure vaults!',
    region: 'South',
    builtIn: '8th Century (rebuilt 18th century)',
    builtBy: 'Travancore Royal Family',
    dedicatedTo: 'Lord Vishnu (in Anantha Shayana posture)',
    architecture: 'Kerala-Dravidian Style',
    description: 'The Padmanabhaswamy Temple is a fusion of Kerala and Dravidian architectural styles and is considered the richest temple in the world. The discovery of treasure vaults containing gold, jewels, and artifacts worth billions made international headlines. The temple is unique for its deity in the Anantha Shayana posture—Lord Vishnu reclining on the serpent Anantha—visible through three doors.',
    mustSeeFeatures: [
      {
        title: 'Anantha Shayana Deity',
        description: 'Unique 18-foot reclining Vishnu deity made of 12,000 sacred Saligrama stones, visible through three ornate doors.',
        image: 'https://images.unsplash.com/photo-1644773182204-f0bf03cae0cb?w=800'
      },
      {
        title: 'Treasure Vaults',
        description: 'Six vaults containing treasures worth billions, including gold, diamonds, and historical artifacts, making it the world\'s richest temple.',
        image: 'https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?w=800'
      },
      {
        title: 'Seven-Tier Gopuram',
        description: 'Majestic 100-foot gopuram with intricate carvings, gold-plated top, and traditional Kerala architectural elements.',
        image: 'https://images.unsplash.com/photo-1692173248120-59547c3d4653?w=800'
      }
    ]
  }
];
