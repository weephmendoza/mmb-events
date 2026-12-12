export const site = {
  name: 'MMB Events',
  tagline: 'Fusion of Vision and Reality',
  description:
    'MMB Events is a Philippine event management company with 30 years and 200+ productions in corporate, government, institutional and brand events, from planning to technical production and audio-visual presentations.',
  url: 'https://www.mmb-events.com',
  email: 'contact.mmbevents@gmail.com',
  website: 'www.mmb-events.com',
  address: 'Brgy. Concepcion Uno, Marikina City',
  phones: [
    { label: '+63 917 100 8460', href: '+639171008460' },
    { label: '+63 917 321 6130', href: '+639173216130' },
  ],
} as const;

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#clients', label: 'Clients' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
] as const;

export const vision =
  "To be the Philippines' trusted and innovative event management company, creating exceptional experiences that inspire, connect, and leave lasting memories while setting the standard for creativity, excellence, and heartfelt service.";

export const mission = [
  "Delivering seamless, creative, and personalized event solutions tailored to each client's vision and goals.",
  'Building meaningful relationships through professionalism, integrity, and outstanding customer service.',
  'Transforming ideas into unforgettable experiences through meticulous planning, innovative design, and flawless execution.',
  'Supporting local communities by partnering with Filipino suppliers, artists, and professionals, contributing to the growth of the events industry.',
  'Continuously embracing innovation and industry best practices to exceed expectations and create celebrations that matter.',
];

export const values = [
  { initial: 'M', rest: 'emorable Experiences', text: 'We create moments that last a lifetime.', icon: 'calendar' },
  { initial: 'M', rest: 'eaningful Partnerships', text: 'We build trust through collaboration and exceptional service.', icon: 'partners' },
  { initial: 'B', rest: 'rilliant Execution', text: 'We deliver excellence with creativity, precision, and passion.', icon: 'check' },
] as const;

export const services = [
  {
    n: 1,
    title: 'Corporate Events',
    intro: 'Professional event management for businesses and organizations, including:',
    items: ['Company Anniversaries', 'Product Launches', 'Conferences and Seminars', 'Awarding Ceremonies', 'Grand Openings', 'Corporate Social Responsibility (CSR) Events'],
  },
  {
    n: 2,
    title: 'Government & Institutional Events',
    intro: 'Comprehensive event management for public and private institutions:',
    items: ['Official Ceremonies', 'Groundbreaking Events', 'Inaugurations', 'Community Festivals'],
  },
  {
    n: 3,
    title: 'Events Planning & Coordination',
    intro: 'From concept to completion:',
    items: ['Full Event Planning', 'Program Flow Development', 'Timeline Management', 'Budget Planning', 'Supplier Coordination'],
  },
  {
    n: 4,
    title: 'Production & Technical Services',
    intro: 'Professional production solutions:',
    items: ['Stage and Truss Setup', 'Sound System', 'LED Wall & Projector', 'Lighting System', 'Live Streaming', 'Audio-Visual Production', 'Event Photography', 'Event Videography', 'Drone Coverage'],
  },
  {
    n: 5,
    title: 'Marketing & Promotional Events',
    intro: 'Helping brands connect with their audience:',
    items: ['Brand Activations', 'Mall Events', 'Roadshows', 'Trade Shows', 'Exhibits', 'Promotional Campaigns', 'Billboards'],
  },
  {
    n: 6,
    title: 'Creative & Digital Services',
    intro: 'Enhancing every event with impactful visuals:',
    items: ['Event Branding', 'Logo & Theme Design', 'Invitations (Print & Digital)', 'Motion Graphics', 'Audio-Visual Presentations (AVPs)'],
  },
] as const;

export const whyChoose = [
  'Creative and Customized Event Concepts',
  'Professional Project Management',
  'Reliable Network of Trusted Suppliers',
  'Transparent Budget Planning',
  'Attention to Every Detail',
  'Seamless Event Execution',
  'Personalized Client Service',
  'Commitment to Excellence',
];

export const founder = {
  name: 'Marjorie Mendoza Buenaventura',
  nickname: 'Gigi',
  role: 'Founder and Visionary of MMB Events',
  intro: [
    'She holds a Bachelor of Arts degree in Mass Communications from Maryknoll College (now Miriam College). She completed postgraduate modular courses in Psychology and Mass Media Development.',
    'Her stint as a TV production assistant gave her numerous opportunities to venture into the competitive fields of broadcast sales and marketing and product promotions. Shifting into higher gear, she line-produced musical concerts, conferences, and events in the Philippines, the United States, Singapore, and Hong Kong.',
    'For more than 30 years, Gigi has been engaged in promotions, development communications, and mass media enterprises, with special emphasis on the production of hundreds of audiovisual support materials (AVPs) and event management for companies and government institutions.',
  ],
  award:
    'Her competence as a seasoned event manager and executive producer was formally recognized by the Foundation for Outstanding Professionals, Inc. (FOP), in association with the Professional Regulation Commission (PRC), on March 18, 2022, at The Manila Hotel. She was presented with the Event Organizer of the Year Award under the PRC Awards 2020.',
  highlights: [
    'Line Producer of "The Outstanding Filipino Awards" (TOFIL)',
    'Convenor and Producer of "Ten Outstanding Young Employees of Metro Manila" (TOYEMM)',
    'Annual Event Organizer and Line Producer of Marikina Mayor Marides C. Fernando State of the City Address (SOCA). Produced AVP materials showcasing the programs and projects during her tenure.',
    'Overall Event Organizer of the annual city-sponsored year-end celebrations at Marikina Sports Center.',
    'Event Organizer of the State of the City Address (SOCA) celebration for Marikina Mayor Del De Guzman in 2010.',
    'Overall Event Organizer of the State of the City Address (SOCA) for Antipolo City during the term of Mayor Atty. Nilo Leyble in 2010. Prepared creative collaterals and publication of the Antipolo magazine.',
    'Produced more than 45 Audio Visual Presentation (AVP) materials and infomercials during the MMDA Chairmanship of Bayani Fernando. These were presented during local and international sorties of Chairman BF.',
    'Organizer of the Presidential and Vice Presidential launching campaign of IRC Chairman Dick Gordon and Chairman Bayani Major in 2010 held at Marikina Sports Center. Designed and produced numerous AVP campaign materials.',
  ],
  teamNote:
    'The MMB Events Team includes members of the Academe, Government Service, Local Government Units, Bellwether Philippine Marketing Association, active officers and members of Socio-Civic Organizations, Advertising and Promotions Firms, Print & Publication Companies, and Information and Communications Technologies.',
};

export interface Member {
  name: string;
  initials: string;
  role: string;
  bio: string[];
}

export const team: Member[] = [
  {
    name: 'Nadeia S. Sarte',
    initials: 'NS',
    role: "Children's television producer and public relations consultant",
    bio: [
      `One of the country's pioneers and iconic television producers of children's education television programs. Together with her husband, she produced the long-running, multi-awarded "Chikiting Patrol" telecast over GMA 7. With her vast experience in this field, she developed sustainable public relations templates used in numerous media platforms. She also took up the challenge of a paralegal as a legal research specialist.`,
      'It is in social services work in Marikina City, Antipolo City, and other LGUs that she gained a broad perspective of connecting, reaching out, and transforming thousands of lives. Her membership and work in numerous professional and socio-civic organizations has made Nadeia a much sought-after consultant and resource person.',
    ],
  },
  {
    name: 'Patti S. King',
    initials: 'PK',
    role: 'President of TravelAssure Philippines; Rotary leader',
    bio: [
      'Ma. Paz "Patti" Soto King is a seasoned travel, events, and association leader, and a member of the Rotary Club of Makati Jose P. Rizal since 1993. A Charter Director and Club President in Rotary Year 1996–97, she founded several enduring initiatives, including the Model United Nations Assembly (MUNA), the club\'s flagship project; the Rotary Club of Makati Jose P. Rizal Foundation, Inc.; the Purok Pinagpala (Bahile) Project in Puerto Princesa City; the Rotary Club of Makati San Antonio; and the original Rotaract Club of Makati Jose P. Rizal. She has served consistently as a District Officer, is a permanent benefactor of the Philippine Rotary Magazine, and has participated in Rotary International Conventions and Zone Institutes, including leading large delegations abroad.',
      "Patti's academic background includes studies at St. Scholastica's College, the International School of Manila (where she was a scholar, Salutatorian, and recipient of 13 awards including the Gerry Roxas Award), the University of the Philippines Diliman, where she earned her AB Psychology as an entrance and college scholar, and De La Salle University, where she completed MBA units. Her professional experience spans research, systems analysis, and senior leadership in travel and events, including roles at Tours Specialists, Inc., Anscor Travel, Air India General Sales Agency, IATA, Amadeus Global Reservations, and Pan Malayan Travel, Inc.",
      'She is currently President of TravelAssure Philippines, which marks 17 years of operation in 2026 and was ranked No. 1 in its branch and No. 2 nationwide as of 2025. Widely traveled across Asia, Europe, North America, Oceania, and beyond, Patti brings strong international perspective, organizational depth, and a long record of successful project and event leadership to her work.',
    ],
  },
  {
    name: 'Michelle "Mitch" De Ocampo-Ballesteros, CPM-Asia, CMC',
    initials: 'MB',
    role: '2026 President, Philippine Marketing Association; Founder & CEO, Ex-Link Management & Marketing Services Corp.',
    bio: [
      'Michelle "Mitch" de Ocampo-Ballesteros is a respected marketing and business leader, entrepreneur, and MICE professional who has built her career at the intersection of strategy, enterprise, leadership, and impact. For more than two decades, she has built businesses, led institutions, forged partnerships, and created platforms that connect people, brands, and opportunities.',
      'As Founder and CEO of Ex-Link, established in 2001, she has grown a full-service MICE and marketing enterprise serving corporations, government, professional associations, and diverse industries through conferences, exhibitions, events, and strategic marketing initiatives.',
      'Her leadership spans business, professional, and civic organizations. She is the 2026 President of the Philippine Marketing Association, its 72nd president, and Chairman of the Pasig City Chamber of Commerce and Industry. She has also served as President of the Pasig City Chamber and Trustee of PCCI-NCR, Adviser and Trustee of the Marketing Institute of the Philippines, and co-founder of Success Institute, alongside leadership and service roles in Rotary, Inner Wheel, and YWCA.',
      'A multi-awarded industry and socio-civic leader, Mitch is now the most sought-after resource person in the fields of leadership, marketing, business development, community building, ecosystem formation, digital transformation, sales and entrepreneurship.',
      'A 2009 Mansmith Young Market Masters Awardee for Entrepreneurial Marketing, Mitch combines entrepreneurial discipline with industry leadership, community engagement, and a strong commitment to building opportunities for others. Exlink Events has also been awarded as Best MICE Organizer in 2016 by TTG MICE News Asia under her leadership.',
      'Her 2026 PMA leadership carries the banner "OneNess: Innovation. Transformation. Inspiration — Doing Good Beyond Business," bringing people and organizations together around innovation, collaboration, professional excellence, and purposeful marketing.',
      'Her leadership philosophy is simple: build with purpose, lead with people, create opportunities, and make an impact that goes beyond business.',
    ],
  },
  {
    name: 'Melvin A. Cruz',
    initials: 'MC',
    role: 'City administrator for more than two decades',
    bio: [
      'Is a City Administrator for more than 2 decades. He acted as Chief Operations Officer and made sure that the basic services are delivered to the communities under his jurisdiction. In so doing, he implemented several revenue-generating activities to ensure the financial stability of the local government. He coordinated with all the different city departments/offices to develop plans, programs and projects that are attuned to the policies and vision of the city. His efforts in making the city a benchmark in terms of local governance has much to do with building relationships and creating networks with civil society groups and non-government organizations.',
    ],
  },
  {
    name: 'Roselyn G. Vinoya',
    initials: 'RV',
    role: 'Business development, strategic partnerships and corporate events executive',
    bio: [
      'Is a Business Development, Strategic Partnerships, and Corporate Events Executive with over 30 years of experience in business development, integrated marketing, event management, project management, and client relationship management. She currently serves as Business Development Executive at Probe Productions, Inc. and as a Licensed Financial Consultant, Certified Investment Advisor, and Unit Manager at Pru Life UK, where she mentors financial advisors and helps individuals, families, and business owners achieve their financial goals.',
      'Roselyn began her career in Human Resources with Probe Productions, Inc. and Biocare Healthcare Resources, which inspired her to pursue graduate studies in Human Resource Management and earn a Certificate in Events Management, both at De La Salle University-College of St. Benilde. She also holds a Bachelor of Arts in Communication from Miriam (formerly Maryknoll) College Foundation.',
      'She has successfully delivered corporate events, integrated marketing projects, and strategic partnerships with leading advertising agencies, including McCann, Ogilvy & Mather, and Dentsu-Indio, for respected organizations such as Nestlé Philippines, Procter & Gamble, Toyota Financial Services, Ayala Land, L\'Oréal Philippines, and Wyeth Philippines. As Project Manager at Kestrel Inc., she also oversaw the development of corporate websites, annual reports, and integrated marketing communications. Roselyn is a covenanted member of Ang Ligaya ng Panginoon, a Catholic charismatic, covenant community and member of the international ecumenical association The Sword of the Spirit, where she actively serves in various ministries.',
    ],
  },
  {
    name: 'Catherine De Guzman Mendoza, LPT, MAEd',
    initials: 'CM',
    role: 'Master teacher; staff support and logistics',
    bio: [
      'Has a Master of Arts in Education, Major in English Studies and Instruction from Roosevelt College Foundation, Magna Cum Laude. She also graduated with a Bachelor of Science in Education degree, Cum Laude, from Pamantasan ng Lungsod ng Pasig. She is an experienced Master Teacher and Licensed Professional Teacher with more than fourteen (14) years of teaching and instructional leadership experience in secondary education. Demonstrates strong expertise in curriculum development, Higher Order Thinking Skills (HOTS) integration, academic recovery programs, and teacher mentoring. Committed to delivering inclusive, learner-centered instruction that fosters critical thinking, creativity, and lifelong learning.',
      "Cathy's educational background and academic discipline has enriched her contributions in MMB Events where she is involved in conceptualization, production, and coordination of staff support and logistics. Her time management skills have served as crucial guard rails in the roll out of very important events conducted by the firm.",
    ],
  },
  {
    name: 'Mavie Marquez-Eribal',
    initials: 'ME',
    role: 'Operations and marketing professional; business consultant and certified life coach',
    bio: [
      'Is a seasoned operations and marketing professional, business consultant, and certified life coach and trainer whose career spans more than three decades of experience in operations management, brand development, trade marketing, business consulting, and organizational management. With a strong foundation in corporate management and a diverse range of industry experience, she has built a professional journey centered on operational excellence, strategic execution, business growth, and people development.',
      "Her professional experience began with McDonald's Philippines – McGeorge Food Industries Inc., where she served as Operations Assistant Manager and Store Marketing Manager from 1994 to 2000. She subsequently joined Texas Chicken – Philippines' Favorite Chicken Inc., a subsidiary of Vitarich Corporation, as Marketing/Brand Manager from 2000 to 2003. From 2003 to 2019, she became part of Mekeni Food Corporation, serving as Trade Support Services Senior Manager and Regional Trade Marketing Manager, responsible for the overall management of the company's trade marketing functions and coordination with various departments.",
      'Building on her extensive corporate experience, Mavie expanded her professional practice into business consulting. Since 2020, she has served as an Operations Consultant for various private businesses and companies, providing operational and management support. In January 2025, she took on the role of Operations Manager at Solano Hotel – Ashcole Hotels & Resorts Corp. Beyond her corporate leadership and consulting experience, Mavie brings a diverse portfolio of professional skills encompassing marketing and project management, market research, creatives and layout design assistance, inventory and logistics management, events management, manpower and third-party management, and store operations management. As a Certified Life Coach and Trainer on Life Skills, she also brings a people-centered perspective to professional development, coaching, and training.',
      'Her professional philosophy is anchored in continuous learning, effective management, empowering people, and creating meaningful contributions to the organizations and businesses she serves.',
    ],
  },
  {
    name: 'Mylene Alvarez Valentino',
    initials: 'MV',
    role: 'Licensed life insurance professional, entrepreneur and Rotary leader',
    bio: [
      'Is a licensed Life Insurance Professional, entrepreneur, and community leader with a diverse background in insurance services, business management, hospitality, training and development, and organizational leadership. Since 2013, she has been affiliated with PRU LIFE UK, where she has been involved in providing insurance services, conducting training sessions, and supporting the professional development of insurance agents.',
      'Her entrepreneurial journey spans several industries, including food service operations, computer services, and printing solutions. Her business experience reflects her resourcefulness, independence, and ability to manage different aspects of business operations.',
      'As a member of the Rotary Club of Marikina North since 2012, she has served in various leadership positions, including Club President, Club Director, Club Treasurer and various positions for the different Club events. At the District level, she served as Assistant Governor, Zone Coordinator, District Co-Chair for Empowering Girls campaign and District Awards Committee Member. Her commitment to leadership and community service has earned her several recognitions, including the District 3800 Leadership Award and multiple Exemplary and Meritorious Service Awards.',
      'She believes in the importance of continuous learning, meaningful relationships, professional development, and making a positive difference in the lives of others.',
    ],
  },
  {
    name: 'Peter Williams A. Mendoza',
    initials: 'PM',
    role: 'Senior software engineer',
    bio: [
      'Senior Software Engineer with 17+ years of experience designing, building, and maintaining enterprise-grade applications across telecommunications, BPO, engineering, publishing, and e-commerce. Deep expertise across the Microsoft stack (ASP.NET Core, MVC, C#, Entity Framework, SQL Server), with a track record of leading legacy-to-web modernization efforts and migrating monolithic systems to microservices architectures. Experienced in technical leadership and mentoring junior developers, with a focus on delivering solutions that align with business goals.',
    ],
  },
  {
    name: 'Cecille Garcia',
    initials: 'CG',
    role: 'Creative and business professional; founder of Artlife Printing Services Inc.',
    bio: [
      'Is a seasoned creative and business professional with extensive experience in the publishing, graphic design, printing, marketing, and advertising industries. A graduate in Graphic Arts, she combines a strong foundation in visual communication with strategic business insight and entrepreneurial leadership.',
      'She began her professional career in the publishing industry, gaining valuable experience as an employee while pursuing freelance graphic design projects. Through her dedication and expertise, she progressed to handling several magazines as an Art Director and Final Artist, overseeing creative direction, publication design, and final artwork production.',
      "In 2015, Cecille established Artlife Printing Services Inc., marking a significant milestone in her entrepreneurial journey. Built on years of hands-on industry experience, the company provides integrated printing, marketing, and advertising solutions, serving clients with a commitment to quality, creativity, and professional excellence. As the driving force behind Artlife Printing Services Inc., Cecille continues to lead the company's business development and creative direction, leveraging her industry expertise to deliver effective visual communication and print solutions that support clients' branding, marketing, and corporate objectives.",
      'Her professional journey reflects a commitment to continuous growth, innovation, and excellence in the creative and printing industry.',
    ],
  },
];

// Logo files live in src/assets/logos. `w` = display width in px (kept at or below native size to stay sharp).
export const clientGroups = [
  {
    title: 'Signature programs',
    logos: [
      { file: 'tofil', name: 'TOFIL, The Outstanding Filipino Awards', w: 200 },
      { file: 'toyemm', name: 'TOYEMM, Ten Outstanding Young Employees of Metro Manila', w: 280 },
    ],
  },
  {
    title: 'Government and institutions',
    logos: [
      { file: 'marikina', name: 'Lungsod ng Marikina', w: 96 },
      { file: 'antipolo', name: 'City of Antipolo', w: 96 },
      { file: 'mmda', name: 'Metro Manila Development Authority (MMDA)', w: 96 },
      { file: 'prc', name: 'Professional Regulation Commission', w: 96 },
      { file: 'bfp', name: 'Bureau of Fire Protection', w: 96 },
      { file: 'redcross', name: 'Philippine Red Cross, Malabon City Chapter', w: 260 },
    ],
  },
  {
    title: 'Private sector and civic organizations',
    logos: [
      { file: 'soroptimist', name: 'Soroptimist International', w: 250 },
      { file: 'rotary', name: 'Rotary Club of Makati Jose P. Rizal, District 3830', w: 170 },
      { file: 'jci', name: 'JCI', w: 120 },
      { file: 'mini', name: 'MINI', w: 120 },
      { file: 'rollsroyce', name: 'Rolls-Royce', w: 62 },
      { file: 'mekeni', name: 'Mekeni Food Corporation', w: 150 },
      { file: 'vitaplus', name: 'First Vita Plus', w: 150 },
      { file: 'healthwealth', name: 'Health and Wealth', w: 190 },
      { file: 'mendrez', name: 'Mendrez', w: 150 },
      { file: 'aficionado', name: 'Aficionado', w: 150 },
      { file: 'rustylopez', name: 'Rusty Lopez', w: 160 },
      { file: 'mctc', name: 'Medical Center Trading Corporation', w: 200 },
    ],
  },
] as const;

export const eventTypes = [
  'Corporate event',
  'Government or institutional event',
  'Planning and coordination',
  'Production and technical services',
  'Marketing or promotional event',
  'Creative and digital services',
  'Something else',
];
