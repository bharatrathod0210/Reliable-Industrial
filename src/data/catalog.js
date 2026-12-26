export const COMPANY_INFO = {
  name: 'Reliable Industrial',
  tagline: 'Industrial Electrical & Automation Solution',
  proprietor: 'Darshan Patel',
  qualification: 'B.E. Electrical',
  phoneDisplay: '+91 97122 86691',
  phoneRaw: '919712286691',
  whatsappUrl: 'https://wa.me/919712286691',
  email: 'reliableind10@gmail.com',
  gstin: '24CNJPV8772N1ZW',
  domain: 'https://reliableindustrial.co.in',
  addressLine1: '1823/2, Mukt Jivan Chambers,',
  addressLine2: 'Pada Pole, Gandhi Road,',
  cityStatePin: 'Ahmedabad - 380001, Gujarat, India',
  fullAddress:
    '1823/2, Mukt Jivan Chambers, Pada Pole, Gandhi Road, Ahmedabad-380001, Gujarat, India',
  workingHours: 'Monday – Saturday, 10:00 AM – 7:30 PM',
};

export const AUTHORISED_BRANDS = [
  {
    id: 'schneider',
    name: 'Schneider Electric',
    logo: '/logos/schneider.svg',
    country: 'France',
    specialty: 'Low-voltage switchgear, TeSys motor control, Altivar VFDs, and Modicon PLCs.',
    series: ['EasyPact MVS & CVS', 'Acti9 MCB & RCCB', 'TeSys D Contactors', 'Altivar Drives', 'Modicon PLCs', 'Harmony Push Buttons'],
  },
  {
    id: 'siemens',
    name: 'Siemens',
    logo: '/logos/siemens.svg',
    country: 'Germany',
    specialty: 'SENTRON breakers, SIRIUS contactors & relays, SINAMICS drives, and SIMATIC automation.',
    series: ['SENTRON 3WL & 3VA', 'SIRIUS 3TF & 3RT', '3UA & 3RV MPCB', 'SINAMICS V20 & G120', 'SIMATIC S7-1200', 'SITOP Power Supplies'],
  },
  {
    id: 'lnt',
    name: 'Lauritz Knudsen (L&K / L&T)',
    logo: '/logos/lnt.svg',
    country: 'India',
    specialty: 'Heavy-duty Air Circuit Breakers, D-Sine MCCBs, MNX contactors, and metering solutions.',
    series: ['U-Power Omega ACB', 'D-Sine & DU MCCBs', 'AU & Exora MCBs', 'MNX Power Contactors', 'MO / MU Starters', 'Digital Panel Meters'],
  },
  {
    id: 'pf',
    name: 'Pepperl+Fuchs (P&F)',
    logo: '/logos/pf.svg',
    country: 'Germany',
    specialty: 'Inductive, capacitive, photoelectric & ultrasonic sensors, encoders, and Ex-i barriers.',
    series: ['NBB & NBN Proximity', 'GLV Photoelectric', 'UC Ultrasonic Sensors', 'K-System IS Barriers', 'Rotary Encoders', 'AS-Interface Modules'],
  },
  {
    id: 'mitsubishi',
    name: 'Mitsubishi Electric',
    logo: '/logos/mitsubishi.svg',
    country: 'Japan',
    specialty: 'MELSEC programmable controllers, GOT2000 HMIs, FR-series VFDs, and MELSERVO motion.',
    series: ['MELSEC FX5U & iQ-F', 'GOT2000 Touch HMI', 'FR-E800 & FR-A800 VFD', 'MELSERVO MR-J4 / J5', 'WS Circuit Breakers', 'S-T Contactors'],
  },
  {
    id: 'delta',
    name: 'Delta Electronics',
    logo: '/logos/delta.svg',
    country: 'Taiwan',
    specialty: 'AC motor drives, DVP & AS controllers, DOP touch HMIs, servo drives, and DIN-rail SMPS.',
    series: ['MS300 & VFD-EL Drives', 'DVP & AS Series PLCs', 'DOP-100 Touch HMIs', 'ASDA Servo Systems', 'CliQ DIN-Rail SMPS', 'Temp Controllers'],
  },
  {
    id: 'polycab',
    name: 'Polycab',
    logo: '/logos/polycab.svg',
    country: 'India',
    specialty: 'Industrial Flexible (FRLS) cables, Shielded-Armoured Instrumentation, Braided Screen, and Copper/Aluminium Armoured (2XWY/2XFY, A2XWY/A2XFY) cables.',
    series: ['Industrial Flexible (FRLS)', 'Shielded Instrumentation', 'Braided Screen Cables', 'Copper Armoured 2XWY/2XFY', 'Aluminium A2XWY/A2XFY', 'Polycab MCB & RCCB'],
  },
];

export const SCROLL_CHAPTERS = [
  {
    id: 'switchgear',
    step: '01',
    eyebrow: 'Power Distribution',
    title: 'Air Circuit Breakers & High-Fault Switchgear',
    subtitle: 'Schneider EasyPact • Siemens SENTRON • Lauritz Knudsen U-Power Omega',
    description:
      'Engineered to isolate electrical faults in milliseconds across main PCCs, MCC panels, and factory sub-distribution boards with certified microprocessor protection.',
    image: '/images/prod-acb.jpg',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K)'],
    specs: [
      { label: 'Frame Rating', value: '630A – 6300A' },
      { label: 'Breaking Capacity', value: 'Up to 100 kA' },
      { label: 'Compliance', value: 'IEC 60947-2' },
    ],
  },
  {
    id: 'drives',
    step: '02',
    eyebrow: 'Motor Control & Drives',
    title: 'AC Variable Frequency Drives & Precision Control',
    subtitle: 'Delta MS300 • Mitsubishi FR-E800 • Siemens SINAMICS • Altivar',
    description:
      'Reduce industrial motor energy consumption by up to 40% while delivering smooth torque control, built-in PID loops, and RS-485 / Ethernet factory connectivity.',
    image: '/images/prod-vfd.jpg',
    brands: ['Delta Electronics', 'Mitsubishi Electric', 'Siemens', 'Schneider Electric'],
    specs: [
      { label: 'Power Output', value: '0.2 kW – 500 kW' },
      { label: 'Control Mode', value: 'Sensorless Vector' },
      { label: 'Starting Torque', value: '200% at 0.5 Hz' },
    ],
  },
  {
    id: 'automation',
    step: '03',
    eyebrow: 'Factory Automation',
    title: 'Modular PLCs, Touch HMIs & Regulated DC Power',
    subtitle: 'Mitsubishi MELSEC • Delta DVP • Siemens SIMATIC • Modicon',
    description:
      'High-speed machine logic sequencing, vivid operator touchscreens, and rugged 24V DC DIN-rail power supplies built for continuous 24/7 plant operation.',
    image: '/images/prod-plc.jpg',
    brands: ['Mitsubishi Electric', 'Delta Electronics', 'Siemens', 'Schneider Electric'],
    specs: [
      { label: 'Execution Speed', value: 'Down to 34 ns' },
      { label: 'Expansion', value: '14 – 4096 I/O' },
      { label: 'Protocols', value: 'Profinet / EtherCAT' },
    ],
  },
  {
    id: 'sensing',
    step: '04',
    eyebrow: 'Sensing & Metering',
    title: 'Pepperl+Fuchs Sensors & Precision Instrumentation',
    subtitle: 'Inductive Proximity • Photoelectric • Encoders • Energy Meters',
    description:
      'Reliable non-contact object detection, ATEX hazardous-area intrinsic safety barriers, and Class 0.5S multifunction power metering for smart manufacturing.',
    image: '/images/prod-proximity.jpg',
    brands: ['Pepperl+Fuchs (P&F)', 'Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K)'],
    specs: [
      { label: 'Protection', value: 'IP67 / IP69K' },
      { label: 'Safety Grade', value: 'ATEX / IECEx Ex-i' },
      { label: 'Frequency', value: 'Up to 5 kHz' },
    ],
  },
];

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'switchgear', label: 'Switchgear & Breakers' },
  { id: 'cables', label: 'Cables & Panel Wires' },
  { id: 'contactors', label: 'Contactors & Starters' },
  { id: 'drives', label: 'AC Drives & Servo' },
  { id: 'plc-hmi', label: 'PLC, HMI & SMPS' },
  { id: 'sensors', label: 'P+F Sensors & Encoders' },
  { id: 'meters', label: 'Meters & Relays' },
  { id: 'control', label: 'Push Buttons & Limits' },
  { id: 'accessories', label: 'Fuses, Capacitors & Plugs' },
];

export const PRODUCTS = [
  {
    id: 'acb-breakers',
    category: 'switchgear',
    name: 'Air Circuit Breakers (ACB)',
    partSeries: 'EasyPact MVS • SENTRON 3WL • L&T U-Power Omega',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-acb.jpg',
    rating: '630A – 6300A | 3P & 4P',
    summary:
      'Draw-out and fixed Air Circuit Breakers featuring microprocessor LSIG trip units, motorized spring charging, and copper busbar terminations.',
    highlights: ['Microprocessor LSIG Protection', 'Up to 100 kA Breaking Capacity', 'IEC 60947-2 Certified'],
  },
  {
    id: 'mccb-breakers',
    category: 'switchgear',
    name: 'Molded Case Circuit Breakers (MCCB)',
    partSeries: 'EasyPact CVS / NSX • SENTRON 3VA • L&T D-Sine',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-mccb.jpg',
    rating: '16A – 1600A | 25kA – 70kA',
    summary:
      'Compact 3-pole and 4-pole MCCBs with thermal-magnetic and microprocessor releases for main feeders, DG sets, and motor distribution panels.',
    highlights: ['Adjustable Overload & Short-Circuit', 'Rotary Handle & Spreader Kits', 'Shunt & UVT Accessory Ready'],
  },
  {
    id: 'mcb-rccb-protection',
    category: 'switchgear',
    name: 'DIN-Rail MCBs, RCCBs & Isolators',
    partSeries: 'Acti9 iC60N • SENTRON 5SL / 5SM • L&T AU • Polycab Switchgear',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)', 'Polycab'],
    image: '/images/prod-mcb-real.jpg',
    rating: '0.5A – 125A | 10kA Breaking',
    summary:
      'B, C, and D curve Miniature Circuit Breakers alongside 30mA/100mA/300mA earth-leakage RCCBs and modular load-break isolators.',
    highlights: ['1P / 2P / 3P / 4P Options', '30mA–300mA Earth Leakage Safe', 'Snap-Fit DIN Rail Mounting'],
  },
  {
    id: 'polycab-flexible-frls',
    category: 'cables',
    name: 'Polycab Industrial Flexible (FRLS) Insulated Cable',
    partSeries: 'Polycab FRLS / FR / LSZH Single-Core & Multicore Flexible Cables',
    brands: ['Polycab'],
    image: '/images/prod-cables-flexible.jpg',
    rating: '0.5 – 240 Sq.mm | 1100V',
    summary:
      'Flame-Retardant Low Smoke (FRLS) multi-strand electrolytic copper flexible insulated cables designed for industrial panels, machinery wiring, and power distribution.',
    highlights: ['99.97% Pure Electrolytic Copper', 'FRLS Flame-Retardant & Low Smoke', 'IS 694 & RoHS Certified'],
  },
  {
    id: 'polycab-shielded-instrumentation',
    category: 'cables',
    name: 'Shielded-Armoured Instrumentation Cables',
    partSeries: 'Polycab Individual & Overall Foil-Shielded Armoured Instrumentation',
    brands: ['Polycab'],
    image: '/images/prod-cables-shielded.jpg',
    rating: '0.5 – 2.5 Sq.mm | 1P to 24P / Triads',
    summary:
      'Al-Mylar tape shielded and GI wire/strip armoured instrumentation cables with drain wire for interference-free PLC, DCS, 4–20mA, and RTD/sensor signal transmission.',
    highlights: ['Al-Mylar Foil + Tinned Drain Wire', 'GI Wire / Strip Mechanical Armour', 'BS EN 50288-7 / IEC 60502'],
  },
  {
    id: 'polycab-braided-screen',
    category: 'cables',
    name: 'Polycab Industrial Braided-Unarmoured Screen Cables',
    partSeries: 'Polycab Tinned Copper Braided Screen Unarmoured Control & VFD Cables',
    brands: ['Polycab'],
    image: '/images/prod-cables-braided.jpg',
    rating: '0.5 – 16 Sq.mm | 2 to 61 Cores',
    summary:
      'High-coverage ATC copper braided screened unarmoured cables built to suppress EMI/RFI noise on VFD motor feeds, servo encoders, and flexible automation drag chains.',
    highlights: ['>85% Tinned Copper Braid Screening', 'High-Flex Oil-Resistant PVC/PUR', 'Ideal for VFD & Encoder Wiring'],
  },
  {
    id: 'polycab-copper-armoured',
    category: 'cables',
    name: 'Copper Armoured Cables (2XWY / 2XFY)',
    partSeries: 'Polycab 2XWY (Round Wire) & 2XFY (Flat Strip) XLPE Copper Armoured',
    brands: ['Polycab'],
    image: '/images/prod-cables-power.jpg',
    rating: '1.1 kV | 1.5 – 1000 Sq.mm | 2C–4C',
    summary:
      'Heavy-duty XLPE insulated galvanized steel wire (2XWY) and flat strip (2XFY) armoured pure copper conductor power & control cables for high-reliability plant feeders.',
    highlights: ['2XWY Wire & 2XFY Strip Armoured', '90°C XLPE Continuous Rating', 'IS 7098 Part 1 Certified'],
  },
  {
    id: 'polycab-aluminium-armoured',
    category: 'cables',
    name: 'Aluminium Armoured Cables (A2XWY / A2XFY)',
    partSeries: 'Polycab A2XWY (Wire) & A2XFY (Strip) XLPE Aluminium Armoured',
    brands: ['Polycab'],
    image: '/images/prod-cables-aluminium.jpg',
    rating: '1.1 kV – 33 kV | 2C / 3C / 3.5C / 4C',
    summary:
      'Cost-effective heavy-duty EC-grade aluminium conductor XLPE insulated A2XWY (round wire) and A2XFY (flat strip) armoured cables for LT/HT factory mains and underground trenches.',
    highlights: ['A2XWY & A2XFY LT / HT XLPE Range', 'High Short-Circuit Withstand', 'IS 7098 Part 1 & 2 Certified'],
  },
  {
    id: 'power-contactors',
    category: 'contactors',
    name: 'AC/DC Power & Capacitor Contactors',
    partSeries: 'SIRIUS 3TF / 3RT • TeSys D (LC1D) • L&T MNX / MCX',
    brands: ['Siemens', 'Schneider Electric', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-contactor.jpg',
    rating: '9A – 800A | AC-3 & AC-6b Duty',
    summary:
      'Heavy-duty 3-pole & 4-pole industrial power contactors and damping-resistor capacitor duty contactors for APFC switching panels.',
    highlights: ['24V DC / 110V / 230V / 415V Coils', 'Front & Side Aux Contact Blocks', '10M+ Mechanical Operations'],
  },
  {
    id: 'overload-mpcb-starters',
    category: 'contactors',
    name: 'MPCBs, Overload Relays & Starters',
    partSeries: 'SIRIUS 3RV / 3UA • TeSys GV2 / GV3 • L&T MO Starters',
    brands: ['Siemens', 'Schneider Electric', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-mpcb-overload.jpg',
    rating: '0.1A – 100A | Phase-Loss Safe',
    summary:
      'Rotary Motor Protection Circuit Breakers, ambient-compensated thermal overload relays, and complete enclosed DOL & Star-Delta starters.',
    highlights: ['Combined Short-Circuit & Overload', 'Single-Phase Failure Protection', 'Manual & Auto Reset Options'],
  },
  {
    id: 'vfd-ac-drives',
    category: 'drives',
    name: 'AC Variable Frequency Drives (VFDs)',
    partSeries: 'Delta MS300/EL • Mitsubishi FR-E800 • Altivar • SINAMICS',
    brands: ['Delta Electronics', 'Mitsubishi Electric', 'Schneider Electric', 'Siemens'],
    image: '/images/prod-vfd.jpg',
    rating: '0.2 kW – 500 kW | 1Ph & 3Ph',
    summary:
      'Compact vector-control AC motor drives featuring built-in PLC, STO safety, RS-485 Modbus / Ethernet, and high-torque overload capacity.',
    highlights: ['200% Starting Torque', 'Built-in Braking & EMC Filter', 'Multi-Pump & PID Control'],
  },
  {
    id: 'servo-motion-systems',
    category: 'drives',
    name: 'AC Servo Drives & Precision Motors',
    partSeries: 'MELSERVO MR-J4 / J5 • Delta ASDA-B2 / B3 • SINAMICS V90',
    brands: ['Mitsubishi Electric', 'Delta Electronics', 'Siemens'],
    image: '/images/prod-servo.jpg',
    rating: '100W – 15kW | 24-Bit Encoder',
    summary:
      'High-bandwidth closed-loop servo amplifiers and low/medium inertia servo motors built for packaging, CNC, indexing, and robotics.',
    highlights: ['Up to 3.5 kHz Speed Loop', 'Active Vibration Suppression', 'EtherCAT / Pulse / SSCNET'],
  },
  {
    id: 'plc-controllers',
    category: 'plc-hmi',
    name: 'Modular & Compact PLCs',
    partSeries: 'MELSEC FX5U / iQ-F • Delta DVP / AS • SIMATIC S7-1200 • Modicon',
    brands: ['Mitsubishi Electric', 'Delta Electronics', 'Siemens', 'Schneider Electric'],
    image: '/images/prod-plc.jpg',
    rating: '14 I/O – 4096 I/O | Ethernet',
    summary:
      'Industrial Programmable Logic Controllers with digital, analog, and RTD/thermocouple modules plus built-in Ethernet and RS-485 ports.',
    highlights: ['High-Speed Pulse & Counters', 'Modbus / Profinet / EtherCAT', 'Expandable I/O Architecture'],
  },
  {
    id: 'hmi-smps',
    category: 'plc-hmi',
    name: 'Touchscreen HMIs & DIN-Rail SMPS',
    partSeries: 'GOT2000 • Delta DOP-100 & CliQ SMPS • SITOP • Modicon Power',
    brands: ['Mitsubishi Electric', 'Delta Electronics', 'Siemens', 'Schneider Electric'],
    image: '/images/prod-hmi.jpg',
    rating: '4.3" – 15" HMI | 24V DC 1A–40A',
    summary:
      'High-brightness 65K-color IP65 operator touch panels paired with wide-input overload-protected 24V DC DIN-rail Switch Mode Power Supplies.',
    highlights: ['IP65 Sealed Front Bezel', 'Multi-PLC Communication Drivers', '90–264V AC Wide Input SMPS'],
  },
  {
    id: 'pf-proximity-sensors',
    category: 'sensors',
    name: 'Inductive & Capacitive Proximity Sensors',
    partSeries: 'Pepperl+Fuchs NBB / NBN / CBN • Telemecanique OsiSense XS',
    brands: ['Pepperl+Fuchs (P&F)', 'Schneider Electric'],
    image: '/images/prod-proximity.jpg',
    rating: 'M8 / M12 / M18 / M30 | NPN & PNP',
    summary:
      'German-engineered Pepperl+Fuchs cylindrical & rectangular metal/non-metal proximity sensors in pre-wired cable and M12 connector styles.',
    highlights: ['Flush & Non-Flush Sensing', 'Reverse Polarity & Short-Circuit Safe', 'IP67 / IP69K Stainless Grade'],
  },
  {
    id: 'pf-photoelectric-ultrasonic',
    category: 'sensors',
    name: 'Photoelectric, Laser & Ultrasonic Sensors',
    partSeries: 'Pepperl+Fuchs GLV / ML100 / UC • Telemecanique XU',
    brands: ['Pepperl+Fuchs (P&F)', 'Schneider Electric'],
    image: '/images/prod-photoelectric.jpg',
    rating: '10mm – 10m Range | IO-Link',
    summary:
      'Background-suppression diffuse, retro-reflective, through-beam optical sensors, and ultrasonic level & distance transducers.',
    highlights: ['Precise Background Suppression', 'Analog 4–20mA & Switching', 'Ambient Light Interference Safe'],
  },
  {
    id: 'encoders-safety-barriers',
    category: 'sensors',
    name: 'Rotary Encoders & Ex-i Safety Barriers',
    partSeries: 'Pepperl+Fuchs RVI / ENI Encoders & K-System Galvanic Barriers',
    brands: ['Pepperl+Fuchs (P&F)'],
    image: '/images/prod-encoder.jpg',
    rating: '100 – 10,000 PPR | ATEX Ex-i',
    summary:
      'Incremental and absolute solid/hollow-shaft rotary encoders alongside ATEX-certified intrinsically safe barriers for pharma and chemical plants.',
    highlights: ['HTL / TTL / SSI Interfaces', 'DIN Power-Rail Bus Support', 'ATEX / IECEx Hazardous Safe'],
  },
  {
    id: 'panel-meters-apfc',
    category: 'meters',
    name: 'Digital Energy, VAF Meters & APFC Relays',
    partSeries: 'Schneider PowerLogic • Siemens PAC • L&T Quasar / Integra',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-meter.jpg',
    rating: 'Class 0.5S / 1.0 | RS-485 Modbus',
    summary:
      '96x96mm LED/LCD multifunction energy meters, VAF meters, dual-source (EB/DG) meters, and 6/8/12/16-stage APFC power factor controllers.',
    highlights: ['True RMS Harmonic Analytics', 'Auto CT Polarity Correction', 'SCADA / EMS Modbus Ready'],
  },
  {
    id: 'push-buttons-timers',
    category: 'control',
    name: 'Push Buttons, Pilot Lamps & Digital Timers',
    partSeries: 'Harmony XB4/XB5 • Siemens 3SU1 / 7PU • Monitoring Relays',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-timers-pushbuttons.jpg',
    rating: '22.5mm Cutout | IP65 / IP67',
    summary:
      'LED pilot lamps, mushroom emergency stops, selector switches, star-delta/cyclic digital timers, counters, and phase-monitoring relays.',
    highlights: ['24V / 110V / 230V AC-DC', 'High-Brightness LED Clusters', 'Vibration-Proof Screw Clamps'],
  },
  {
    id: 'limit-switches',
    category: 'control',
    name: 'Industrial & Flameproof Limit Switches',
    partSeries: 'Siemens 3SE5 • Telemecanique XCKM / XCMD / XCKN',
    brands: ['Siemens', 'Schneider Electric'],
    image: '/images/prod-limit-switch.jpg',
    rating: 'IP66 / IP67 | Cast Metal & Polymer',
    summary:
      'Heavy-duty roller lever, plunger, and flameproof safety limit switches with positive-opening snap-action contacts.',
    highlights: ['1NO + 1NC Positive Opening', 'Rugged Die-Cast Housings', 'Modular Actuator Heads'],
  },
  {
    id: 'fuses-capacitors-cts',
    category: 'accessories',
    name: 'HRC Fuses, APFC Capacitors & Current Transformers',
    partSeries: 'Siemens 3NA DIN • L&T / Schneider MPP Capacitors & CTs',
    brands: ['Siemens', 'Schneider Electric', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-fuses-capacitors.jpg',
    rating: '2A – 800A HRC | 1 – 50 kVAr',
    summary:
      'Knife-blade DIN HRC fuse links and bases, heavy-duty cylindrical MPP power capacitors, split/resin-cast CTs, and CBCTs for ELRs.',
    highlights: ['80–120kA Rupturing Capacity', 'Self-Healing Overpressure Safe', 'Class 0.5 / 1.0 CT Accuracy'],
  },
  {
    id: 'industrial-plugs-sockets',
    category: 'accessories',
    name: 'IP67 Industrial Plugs, Sockets & Enclosures',
    partSeries: 'Schneider PratiKa • Siemens • Weatherproof Junction Boxes',
    brands: ['Schneider Electric', 'Siemens', 'Lauritz Knudsen (L&K / L&T)'],
    image: '/images/prod-plug-socket.jpg',
    rating: '16A – 125A | 3P / 4P / 5P',
    summary:
      'CEE industrial plugs, panel-mount sockets, interlocked switched sockets, IP65 cable junction boxes, hooters, and panel annunciators.',
    highlights: ['230V / 415V Color Coded', 'IP67 Dust & Splash Proof', 'Flame-Retardant Polyamide'],
  },
];

export const ENGINEERING_ADVANTAGES = [
  {
    title: '100% Genuine OEM Supply',
    description:
      'Factory-sealed electrical and automation equipment sourced through authorised channels with full manufacturer warranty and traceability.',
  },
  {
    title: 'B.E. Electrical Expertise',
    description:
      'Led by Darshan Patel (B.E. Electrical) for accurate breaker coordination, VFD sizing, PLC I/O configuration, and P+F sensor selection.',
  },
  {
    title: 'Ahmedabad Electrical Hub',
    description:
      'Located at Mukt Jivan Chambers, Pada Pole, Gandhi Road — serving panel builders, OEMs, and GIDC plants across Gujarat and India.',
  },
  {
    title: 'Compliant GST Billing',
    description:
      'Transparent B2B invoicing (GSTIN: 24CNJPV8772N1ZW) with reliable stock availability for both maintenance spares and greenfield projects.',
  },
];

export const INDUSTRIES_SERVED = [
  'Pharmaceutical & Chemical Plants (Ex-i)',
  'OEM Machine Builders & Packaging Lines',
  'Textile, Spinning & Weaving Mills',
  'PCC, MCC & APFC Electrical Panel Builders',
  'Plastics, Extrusion & Injection Molding',
  'Water Treatment, HVAC & Pumping Stations',
  'Food, Dairy & Beverage Processing',
  'Ceramics, Steel & Rolling Mills',
];
