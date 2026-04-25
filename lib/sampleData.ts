import { FacilityRecord } from "./types";

export const SAMPLE_FACILITIES: FacilityRecord[] = [
  {
    id: "BR-PAT-001",
    name: "Patna Rural Multi-Speciality Centre",
    state: "Bihar",
    district: "Patna",
    pinCode: "801105",
    latitude: 25.5941,
    longitude: 85.1376,
    facilityType: "Community Hospital",
    ownership: "Private",
    notes:
      "Facility claims 24/7 emergency services and minor OT. Oxygen cylinders available. ICU listed but ventilator support is intermittent. Part-time surgeon visits three days a week. Advanced surgery advertised on board but last anesthesiologist left 6 months ago.",
    equipmentLog:
      "Oxygen cylinders: 12; ventilators: 0 functional; operation theatre: minor procedures only; X-ray available; ECG machine present.",
    staffNotes:
      "No full-time anesthesiologist. One visiting surgeon (Mon/Wed/Fri). Nursing staff available in shifts. No nephrologist on record.",
    availabilityText:
      "Emergency desk open 24/7, doctors on call at night but may have 30-45 minute response time.",
    servicesText:
      "Emergency care, minor surgery, maternity, X-ray, oxygen support.",
  },
  {
    id: "BR-GAY-002",
    name: "Gaya District Government Hospital",
    state: "Bihar",
    district: "Gaya",
    pinCode: "823001",
    latitude: 24.7955,
    longitude: 85.0002,
    facilityType: "District Hospital",
    ownership: "Government",
    notes:
      "Full-service district hospital. Functional ICU with 10 beds. Oxygen pipeline supply confirmed. Emergency surgery available. Blood bank on premises. Dialysis unit inaugurated in 2022 but machine under repair since March 2024.",
    equipmentLog:
      "ICU: 10 beds; Oxygen: pipeline + cylinders; Ventilators: 3 functional; OT: 2 major; Blood bank: active; Dialysis machines: 2 (1 under repair); CT scan: available.",
    staffNotes:
      "Full-time surgeon and anesthesiologist. Resident doctors round the clock. Nephrologist visits twice a week. Cardiologist part-time.",
    availabilityText: "24/7 emergency services. All departments operational.",
    servicesText:
      "ICU, emergency surgery, dialysis, blood bank, CT scan, maternity, pediatric, cardiology outpatient.",
  },
  {
    id: "BR-MUZ-003",
    name: "Muzaffarpur Neonatal Care Centre",
    state: "Bihar",
    district: "Muzaffarpur",
    pinCode: "842001",
    latitude: 26.1197,
    longitude: 85.3910,
    facilityType: "Specialty Clinic",
    ownership: "NGO",
    notes:
      "NICU listed as available facility. Oxygen and incubators mentioned in 2019 annual report. Recent inspection found no functional incubators and pediatric specialist moved to Patna. Staff says 'all NICU services available' but equipment log contradicts this.",
    equipmentLog:
      "Incubators: 0 functional (awaiting repair); Oxygen: 3 cylinders; Phototherapy unit: 1 functional; Warmer: 1.",
    staffNotes:
      "No pediatrician on current staff. Nurse-in-charge handles neonatal cases. Visiting pediatrician monthly.",
    availabilityText: "Open 8am to 8pm. No overnight emergency staffing.",
    servicesText:
      "Neonatal care (limited), maternity, basic diagnostics. NICU listed.",
  },
  {
    id: "UP-LKN-004",
    name: "Lucknow Advanced Surgical Institute",
    state: "Uttar Pradesh",
    district: "Lucknow",
    pinCode: "226001",
    latitude: 26.8467,
    longitude: 80.9462,
    facilityType: "Tertiary Hospital",
    ownership: "Private",
    notes:
      "Premium private hospital with comprehensive surgical capabilities. Full ICU with ventilator support. Anesthesiology department fully staffed. Emergency appendectomy and complex surgeries performed regularly. NABH accredited.",
    equipmentLog:
      "ICU: 20 beds; Ventilators: 8 functional; OT: 4 major, 2 minor; MRI: 1.5T; CT: dual slice; Blood bank; NICU: 8 beds.",
    staffNotes:
      "Full-time anesthesiologists (3). Surgical team: general, orthopedic, cardiac. Round-the-clock intensivist. Pediatric specialist available.",
    availabilityText: "24/7 emergency and elective services.",
    servicesText:
      "Emergency surgery, ICU, NICU, cardiac, oncology outpatient, dialysis, MRI, CT, blood bank.",
  },
  {
    id: "UP-VAR-005",
    name: "Varanasi Mission Hospital",
    state: "Uttar Pradesh",
    district: "Varanasi",
    pinCode: "221001",
    latitude: 25.3176,
    longitude: 82.9739,
    facilityType: "Mission Hospital",
    ownership: "NGO",
    notes:
      "Well-established mission hospital with strong maternity and pediatric programs. Claims trauma care but trauma bay has no dedicated trauma surgeon. Oxygen supply reliable. Dialysis camp monthly but no permanent machine.",
    equipmentLog:
      "Oxygen: pipeline; OT: 2; ICU: 6 beds; Dialysis: 0 permanent machines; Trauma bay: basic; X-ray; Lab: full.",
    staffNotes:
      "General surgeon full-time. Obstetrician. Pediatrician. No trauma specialist. Anesthesiologist available daytime only.",
    availabilityText:
      "Emergency services 24/7. Specialist hours vary by department.",
    servicesText:
      "Maternity, pediatrics, general surgery, emergency, dialysis camp (monthly), X-ray, lab.",
  },
  {
    id: "MH-MUM-006",
    name: "Mumbai Suburban Medical Center",
    state: "Maharashtra",
    district: "Mumbai Suburban",
    pinCode: "400063",
    latitude: 19.1136,
    longitude: 72.8697,
    facilityType: "Secondary Hospital",
    ownership: "Private",
    notes:
      "Mid-sized urban facility. Full capability set including ICU, dialysis, and oncology outpatient. Chemotherapy administered under protocol. Strong diagnostic imaging. Accredited by state health authority.",
    equipmentLog:
      "ICU: 15 beds; Ventilators: 5; Dialysis: 4 machines functional; CT: yes; MRI: outsourced; Chemo unit: 6 chairs; Blood bank: yes.",
    staffNotes:
      "Oncologist on staff. Nephrologist 3 days/week. Intensivist full-time. Anesthesiologist full-time.",
    availabilityText: "24/7 ICU and emergency. Chemotherapy by appointment.",
    servicesText:
      "ICU, dialysis, oncology, emergency surgery, chemo, CT, blood bank, cardiac monitoring.",
  },
  {
    id: "MH-NAG-007",
    name: "Nagpur Rural PHC Upgrade",
    state: "Maharashtra",
    district: "Nagpur",
    pinCode: "441001",
    latitude: 21.1458,
    longitude: 79.0882,
    facilityType: "Primary Health Centre",
    ownership: "Government",
    notes:
      "Recently upgraded PHC. Records show advanced surgery capability in government database but facility is a PHC with no OT. Staff claim 'all services available' without specifics. Ambulance listed but vehicle not functional since 2023.",
    equipmentLog:
      "OT: none; Oxygen: 2 cylinders; Ambulance: 1 (non-functional); Basic lab: yes; X-ray: no.",
    staffNotes:
      "1 MBBS doctor. 2 ANMs. No surgeon. No anesthesiologist. No specialist.",
    availabilityText: "Open 24/7 for emergency but doctor availability varies.",
    servicesText:
      "Basic OPD, maternal health, immunization, first aid. No surgical capability.",
  },
  {
    id: "TN-CHE-008",
    name: "Chennai Comprehensive Cancer Centre",
    state: "Tamil Nadu",
    district: "Chennai",
    pinCode: "600010",
    latitude: 13.0827,
    longitude: 80.2707,
    facilityType: "Cancer Hospital",
    ownership: "Private",
    notes:
      "Dedicated oncology facility with full cancer care capability. Radiation therapy, chemotherapy, surgical oncology. Excellent evidence trail and staff records. Multiple oncologists on staff. Accredited by NABH and NCF.",
    equipmentLog:
      "Linear accelerator: 2; Chemo chairs: 20; OT: 3 (oncology); CT: 2; PET-CT: 1; MRI: 1; Blood bank: yes; ICU: 12 beds oncology.",
    staffNotes:
      "5 oncologists. Radiation oncologist. Surgical oncologist. Palliative care team. Intensivist.",
    availabilityText: "Full services 24/7 for oncology emergencies.",
    servicesText:
      "All cancer services, radiation, chemotherapy, surgical oncology, palliative care.",
  },
  {
    id: "TN-MAD-009",
    name: "Madurai Government Medical College Hospital",
    state: "Tamil Nadu",
    district: "Madurai",
    pinCode: "625020",
    latitude: 9.9252,
    longitude: 78.1198,
    facilityType: "Teaching Hospital",
    ownership: "Government",
    notes:
      "Major teaching hospital with trauma center, ICU, and most specialties. Oxygen supply reliable with pipeline. Emergency trauma team available. Dialysis unit with 8 machines. Neonatal intensive care unit with incubators.",
    equipmentLog:
      "Trauma bay: 6 beds; ICU: 30 beds; Ventilators: 12; NICU: 10 incubators; OT: 6; Dialysis: 8 machines; Blood bank; CT; MRI.",
    staffNotes:
      "Full spectrum of specialists. Trauma surgeon available 24/7. Anesthesiologist round-the-clock. Neonatologist on staff.",
    availabilityText: "24/7 all emergency services operational.",
    servicesText:
      "Trauma, ICU, NICU, dialysis, all surgical specialties, oncology, cardiology, nephrology.",
  },
  {
    id: "AS-GUW-010",
    name: "Guwahati Riverside Health Centre",
    state: "Assam",
    district: "Kamrup",
    pinCode: "781001",
    latitude: 26.1445,
    longitude: 91.7362,
    facilityType: "Secondary Hospital",
    ownership: "Private",
    notes:
      "Functional secondary hospital. ICU with oxygen support confirmed. No oncology. Dialysis available 3 days per week. Emergency surgery performed but anesthesiologist shared with another facility.",
    equipmentLog:
      "ICU: 8 beds; Oxygen: pipeline + cylinders; Ventilators: 2; OT: 1 major; Dialysis: 2 machines; X-ray; Lab.",
    staffNotes:
      "General surgeon. Anesthesiologist (shared, available Mon/Wed/Fri). Physician. No specialist beyond general medicine.",
    availabilityText: "Emergency services 24/7. Dialysis Mon/Wed/Fri.",
    servicesText: "Emergency, ICU, surgery, dialysis, maternity, diagnostics.",
  },
  {
    id: "AS-DRB-011",
    name: "Dhubri Remote Area Health Post",
    state: "Assam",
    district: "Dhubri",
    pinCode: "783301",
    latitude: 26.0162,
    longitude: 89.9759,
    facilityType: "Health Post",
    ownership: "Government",
    notes:
      "Remote health post near Bangladesh border. Extremely limited resources. No ICU, no OT, no oxygen pipeline. Single doctor for 50,000 population catchment. Emergency cases must travel 120km to nearest hospital.",
    equipmentLog: "Basic first aid only. 2 oxygen cylinders. No OT. No lab.",
    staffNotes:
      "1 MBBS doctor. 2 nurses. No specialist. No anesthesiologist. No surgeon.",
    availabilityText: "Open 9am to 5pm weekdays only.",
    servicesText: "OPD, basic first aid, maternal, immunization.",
  },
  {
    id: "RJ-JAI-012",
    name: "Jaipur Cardiac and Multi-Specialty",
    state: "Rajasthan",
    district: "Jaipur",
    pinCode: "302001",
    latitude: 26.9124,
    longitude: 75.7873,
    facilityType: "Tertiary Hospital",
    ownership: "Private",
    notes:
      "Top-tier cardiac and multi-specialty hospital. Cath lab, cardiac surgery, ICU with 24/7 intensivist. Full emergency trauma capacity. Oncology department. Strong data quality, all staff verified.",
    equipmentLog:
      "Cath lab: 2; Cardiac OT: 1; ICU: 25 beds; Ventilators: 10; CT; MRI; PET-CT; Blood bank; NICU: 8.",
    staffNotes:
      "Interventional cardiologist. Cardiac surgeon. Intensivist full-time. Anesthesiologist 3. Oncologist. Neonatologist.",
    availabilityText: "24/7 all services including cardiac emergencies.",
    servicesText:
      "Cardiac surgery, cardiac cath, ICU, trauma, oncology, NICU, dialysis.",
  },
  {
    id: "RJ-BAR-013",
    name: "Barmer District Hospital",
    state: "Rajasthan",
    district: "Barmer",
    pinCode: "344001",
    latitude: 25.7521,
    longitude: 71.3967,
    facilityType: "District Hospital",
    ownership: "Government",
    notes:
      "Desert district hospital with limited specialty capability. Emergency surgery possible but only for routine procedures. Oxygen available but ventilators recently broke down. No oncology. Dialysis not available — nearest is 200km.",
    equipmentLog:
      "Oxygen: cylinders + 1 concentrator; Ventilators: 2 non-functional; OT: 1; Blood bank: no; X-ray; Lab: basic.",
    staffNotes:
      "General surgeon (part-time). MBBS doctors 3. Nurse staff adequate. No specialist.",
    availabilityText: "Emergency desk 24/7 but specialist available daytime.",
    servicesText:
      "Emergency, basic surgery, maternity, X-ray, basic lab. No dialysis, no oncology.",
  },
  {
    id: "DL-DLH-014",
    name: "Delhi AIIMS-Affiliated Research Hospital",
    state: "Delhi",
    district: "South Delhi",
    pinCode: "110029",
    latitude: 28.5672,
    longitude: 77.2100,
    facilityType: "Research Hospital",
    ownership: "Government",
    notes:
      "Flagship government research hospital. World-class capabilities. Full oncology, cardiac, neuro, and trauma. Oxygen pipeline, 50+ ICU beds, advanced surgical suites. Research protocols active. Fully staffed with specialists.",
    equipmentLog:
      "ICU: 50 beds; Ventilators: 20; OT: 8; MRI: 3T; CT: yes; PET-CT; Cath lab; Trauma center; NICU: 20; Dialysis: 10 machines.",
    staffNotes:
      "All specialties covered. Full-time intensivists, surgeons, anesthesiologists. Research faculty with clinical duties.",
    availabilityText: "24/7 all departments operational.",
    servicesText:
      "All tertiary and quaternary care including transplant, cardiac, neuro, oncology.",
  },
  {
    id: "DL-NWD-015",
    name: "North West Delhi Community Clinic",
    state: "Delhi",
    district: "North West Delhi",
    pinCode: "110085",
    latitude: 28.7041,
    longitude: 77.1025,
    facilityType: "Community Clinic",
    ownership: "Private",
    notes:
      "Small community clinic. Advertises full emergency services but has only OPD setup. No ICU, no OT. Oxygen cylinder kept for emergency. Refers all serious cases to nearby hospitals. Doctor available only part-time.",
    equipmentLog: "Oxygen: 1 cylinder; ECG: 1; No OT; No ICU; Basic lab.",
    staffNotes: "1 part-time MBBS. 2 nurses. No specialist.",
    availabilityText: "Open 9am-9pm, closed Sundays.",
    servicesText:
      "OPD, basic first aid, referrals. Claims emergency service but no infrastructure.",
  },
  {
    id: "KA-BLR-016",
    name: "Bengaluru Nephrology and Dialysis Centre",
    state: "Karnataka",
    district: "Bengaluru Urban",
    pinCode: "560001",
    latitude: 12.9716,
    longitude: 77.5946,
    facilityType: "Specialty Clinic",
    ownership: "Private",
    notes:
      "Dedicated nephrology and dialysis centre. 12 dialysis machines operational. Nephrologist full-time. Kidney transplant work-up available. Associated with major transplant hospital. All records verified and current.",
    equipmentLog:
      "Dialysis machines: 12; HD: high-flux membranes; Water purification: RO system; ICU: 4 beds renal; Vascular access OT: 1.",
    staffNotes:
      "2 nephrologists. Dialysis technicians 6. Vascular surgeon access. Dietitian for renal.",
    availabilityText:
      "Dialysis Mon-Sat, 3 shifts. Emergency dialysis 24/7 for registered patients.",
    servicesText:
      "Hemodialysis, peritoneal dialysis, CAPD, transplant evaluation, renal diet counseling.",
  },
  {
    id: "KA-GUL-017",
    name: "Gulbarga Rural Primary Hospital",
    state: "Karnataka",
    district: "Kalaburagi",
    pinCode: "585101",
    latitude: 17.3297,
    longitude: 76.8343,
    facilityType: "Primary Hospital",
    ownership: "Government",
    notes:
      "Rural primary hospital serving agricultural community. Government records show oncology listed but this is an error — no oncology staff or equipment present. Blood bank listed but not functional for 18 months. Maternity ward active.",
    equipmentLog:
      "OT: 1 (minor); Oxygen: cylinders; Blood bank: listed but inactive; X-ray: functional; Lab: basic; Oncology: none.",
    staffNotes:
      "MBBS doctor. Nurse staff. No specialist. No oncologist. No surgeon on record.",
    availabilityText: "24 hours for maternity emergency. Daytime OPD.",
    servicesText:
      "Maternity, OPD, immunization, basic diagnostics. Oncology incorrectly listed.",
  },
  {
    id: "WB-KOL-018",
    name: "Kolkata Medical College and Hospital",
    state: "West Bengal",
    district: "Kolkata",
    pinCode: "700073",
    latitude: 22.5726,
    longitude: 88.3639,
    facilityType: "Medical College Hospital",
    ownership: "Government",
    notes:
      "Historic teaching hospital with extensive capabilities. Trauma center, oncology, cardiac, neuro. Oxygen pipeline throughout. 100+ ICU beds across departments. Emergency ambulance network connected.",
    equipmentLog:
      "ICU: 100+ beds across units; Trauma: dedicated; OT: 10+; Dialysis: 15 machines; NICU: 20; Blood bank; CT; MRI; Cath lab.",
    staffNotes:
      "All specialties. Residents round the clock. Senior faculty supervisors. Emergency teams operational.",
    availabilityText: "24/7 all services. Level 1 trauma center.",
    servicesText:
      "All tertiary services, research, teaching. Level 1 trauma, oncology, cardiac, transplant.",
  },
  {
    id: "WB-MUR-019",
    name: "Murshidabad Charitable Health Mission",
    state: "West Bengal",
    district: "Murshidabad",
    pinCode: "742101",
    latitude: 24.1800,
    longitude: 88.2700,
    facilityType: "Charitable Hospital",
    ownership: "NGO",
    notes:
      "Charitable hospital in rural West Bengal. Active maternity and pediatric departments. Claims 24/7 emergency but no surgeon available after 8pm. Oxygen support present. No dialysis, no oncology. ICU listed with 4 beds but only 1 functional.",
    equipmentLog:
      "ICU: 1 functional bed (3 non-functional); Oxygen: cylinders 8; OT: 1 minor; X-ray; Lab: basic; Blood bank: no.",
    staffNotes:
      "General physician. Obstetrician part-time. No full-time surgeon. Nurses 8. No anesthesiologist.",
    availabilityText:
      "24/7 for delivery emergencies only. Other emergencies: day shift only for doctors.",
    servicesText:
      "Maternity, pediatric OPD, basic emergency, X-ray, basic lab.",
  },
  {
    id: "OD-BHU-020",
    name: "Bhubaneswar AIIMS-Odisha",
    state: "Odisha",
    district: "Khordha",
    pinCode: "751019",
    latitude: 20.2961,
    longitude: 85.8189,
    facilityType: "AIIMS",
    ownership: "Government",
    notes:
      "AIIMS Bhubaneswar — fully functional AIIMS with all tertiary capabilities. Trauma center, NICU, oncology, cardiac, dialysis, transplant. Oxygen pipeline and backup. Research and teaching active. Best-in-class data quality.",
    equipmentLog:
      "ICU: 60 beds; Ventilators: 25; NICU: 15; Dialysis: 12 machines; OT: 8; CT; MRI; PET-CT; Cath lab; Trauma: Level 1.",
    staffNotes:
      "All specialties with full-time faculty. 24/7 emergency staffing. Transplant team available.",
    availabilityText: "24/7 all departments.",
    servicesText:
      "All tertiary including transplant, cardiac, oncology, trauma, NICU, neuro.",
  },
  {
    id: "OD-KAL-021",
    name: "Kalahandi Tribal Health Centre",
    state: "Odisha",
    district: "Kalahandi",
    pinCode: "766001",
    latitude: 19.9095,
    longitude: 83.1690,
    facilityType: "Tribal Health Centre",
    ownership: "Government",
    notes:
      "Remote tribal area facility. No specialty care. Records inaccurately show dialysis and ICU from a 2020 digitization error. Actual capability: basic OPD and maternity. Road access poor. Nearest secondary hospital 90km.",
    equipmentLog:
      "Basic first aid. 2 oxygen cylinders. No OT. No dialysis. No ICU.",
    staffNotes: "1 medical officer. 3 ANMs. No specialist.",
    availabilityText: "Open 8am-4pm, emergency on call.",
    servicesText: "Basic OPD, maternal, immunization, TB program.",
  },
  {
    id: "BR-SAH-022",
    name: "Saharsa District Trauma Centre",
    state: "Bihar",
    district: "Saharsa",
    pinCode: "852201",
    latitude: 25.8783,
    longitude: 86.5965,
    facilityType: "Trauma Centre",
    ownership: "Government",
    notes:
      "Government trauma center for Kosi flood-prone region. Functional emergency surgery and trauma. Oxygen pipeline. ICU with ventilators. Blood bank active. Dedicated trauma surgeon. State government verified data 2024.",
    equipmentLog:
      "Trauma bays: 4; ICU: 12 beds; Ventilators: 4; OT: 2 emergency; Blood bank: active; Oxygen: pipeline; Ambulance: 2 functional.",
    staffNotes:
      "Trauma surgeon full-time. Anesthesiologist available 24/7. Emergency medicine physician. Orthopedic surgeon.",
    availabilityText: "24/7 trauma and emergency.",
    servicesText:
      "Emergency trauma, orthopedic, general surgery, ICU, blood bank, ambulance.",
  },
  {
    id: "UP-GOR-023",
    name: "Gorakhpur Children and Maternity Hospital",
    state: "Uttar Pradesh",
    district: "Gorakhpur",
    pinCode: "273001",
    latitude: 26.7606,
    longitude: 83.3732,
    facilityType: "Specialty Hospital",
    ownership: "Private",
    notes:
      "Pediatric and maternity specialty. Strong NICU with incubators and pediatric intensivist. Oxygen pipeline. Known for managing AES cases in Gorakhpur region. Emergency neonatal surgery possible. Adequate equipment verified.",
    equipmentLog:
      "NICU: 15 incubators; Oxygen: pipeline + backup cylinders; Ventilators (neonatal): 4; Pediatric OT: 1; ICU (pediatric): 8 beds.",
    staffNotes:
      "Neonatologist full-time. Pediatric surgeon. Pediatric intensivist. Anesthesiologist. 24/7 nursing.",
    availabilityText:
      "24/7 neonatal emergency. Pediatric OPD 8am-6pm. Emergency beyond hours available.",
    servicesText:
      "NICU, pediatric ICU, pediatric surgery, neonatal emergency, maternity.",
  },
  {
    id: "MH-AUR-024",
    name: "Aurangabad Oncology Trust",
    state: "Maharashtra",
    district: "Aurangabad",
    pinCode: "431001",
    latitude: 19.8762,
    longitude: 75.3433,
    facilityType: "Cancer Trust Hospital",
    ownership: "NGO",
    notes:
      "Non-profit cancer trust serving Marathwada region. Limited radiotherapy but chemotherapy available. Surgical oncology possible for basic procedures. No PET-CT on site. CT available. Oncologist on staff.",
    equipmentLog:
      "Chemo chairs: 12; CT: yes; Radiotherapy: outsourced; OT: 1 (oncology); ICU: 4; Biopsy unit: active.",
    staffNotes:
      "Oncologist full-time. Oncology nurse specialists. General surgeon with oncology training. No radiation oncologist on site.",
    availabilityText: "Weekdays 8am-6pm. Chemo and emergency by call.",
    servicesText:
      "Chemotherapy, surgical oncology, CT, biopsy, cancer screening, palliative.",
  },
  {
    id: "RJ-UDR-025",
    name: "Udaipur Lake City Super Specialty",
    state: "Rajasthan",
    district: "Udaipur",
    pinCode: "313001",
    latitude: 24.5854,
    longitude: 73.7125,
    facilityType: "Super Specialty Hospital",
    ownership: "Private",
    notes:
      "Well-equipped super specialty with cardiac, orthopedic, and general surgery. ICU with full monitoring. Dialysis available daily. Oxygen pipeline. NABH accredited. Data quality high — recent audit passed.",
    equipmentLog:
      "ICU: 20 beds; Ventilators: 6; Dialysis: 6 machines; Cardiac OT: 1; OT: 3; CT; MRI (1.5T); Blood bank; NICU: 6.",
    staffNotes:
      "Cardiologist, orthopedic surgeon, general surgeon, anesthesiologist, nephrologist, intensivist.",
    availabilityText: "24/7 emergency and ICU.",
    servicesText:
      "Cardiac, orthopedic, general surgery, dialysis, ICU, NICU, emergency trauma.",
  },
  {
    id: "AS-SIL-026",
    name: "Silchar Medical College",
    state: "Assam",
    district: "Cachar",
    pinCode: "788014",
    latitude: 24.8333,
    longitude: 92.7789,
    facilityType: "Medical College Hospital",
    ownership: "Government",
    notes:
      "Regional medical college for Barak Valley and Northeast India. Strong emergency and trauma department. Dialysis unit active. ICU with ventilators. Oncology outpatient only — no radiotherapy on site.",
    equipmentLog:
      "ICU: 20 beds; Ventilators: 8; OT: 4; Dialysis: 6 machines; CT; MRI; Blood bank; NICU: 8.",
    staffNotes:
      "All major specialties. Trauma surgery. Anesthesiology department. Dialysis nurses.",
    availabilityText: "24/7 emergency. Teaching hospital rounds.",
    servicesText:
      "Emergency, trauma, ICU, dialysis, surgery, maternity, pediatric, limited oncology.",
  },
  {
    id: "TN-COI-027",
    name: "Coimbatore Dialysis Access Clinic",
    state: "Tamil Nadu",
    district: "Coimbatore",
    pinCode: "641001",
    latitude: 11.0168,
    longitude: 76.9558,
    facilityType: "Dialysis Clinic",
    ownership: "Private",
    notes:
      "Standalone dialysis clinic. 16 machines fully operational. Nephrologist daily. Not equipped for emergency surgery or ICU. Reliable for chronic kidney disease patients in Coimbatore region. Data verified by Tamil Nadu health board.",
    equipmentLog:
      "Dialysis: 16 high-flux machines; RO water: yes; Emergency trolley: basic; No ICU; No OT.",
    staffNotes:
      "Nephrologist 6 days/week. 8 dialysis technicians. Dietitian. No surgeon.",
    availabilityText: "Mon-Sat, 2 shifts. Emergency HD by appointment.",
    servicesText:
      "Hemodialysis, CAPD support, vascular access management, renal nutrition.",
  },
  {
    id: "DL-EST-028",
    name: "East Delhi Trauma Emergency Unit",
    state: "Delhi",
    district: "East Delhi",
    pinCode: "110091",
    latitude: 28.6600,
    longitude: 77.3030,
    facilityType: "Trauma Hospital",
    ownership: "Government",
    notes:
      "Dedicated trauma hospital for high-accident East Delhi corridor. Level 1 trauma. Burns unit. Spine unit. ICU fully functional. Oxygen pipeline with backup. Anesthesiologists available 24/7. Blood bank. Polytrauma capable.",
    equipmentLog:
      "Trauma bays: 8; ICU: 30 beds; Ventilators: 15; Burns unit: 10 beds; OT: 4 emergency; Blood bank; CT trauma protocol; Oxygen: pipeline.",
    staffNotes:
      "Trauma surgeons 24/7. Anesthesiologist team. Orthopedic on call. Neurosurgeon on call. Burns specialist.",
    availabilityText: "24/7 Level 1 trauma response.",
    servicesText:
      "Polytrauma, burns, spine, ICU, emergency surgery, blood bank, CT.",
  },
  {
    id: "WB-PUR-029",
    name: "Purba Medinipur Coastal Clinic",
    state: "West Bengal",
    district: "Purba Medinipur",
    pinCode: "721401",
    latitude: 21.9343,
    longitude: 87.7339,
    facilityType: "Rural Clinic",
    ownership: "Private",
    notes:
      "Coastal area clinic for fishing communities. Minimal infrastructure. Claims to handle emergency appendectomy — no evidence of OT or anesthesiologist. Doctor is a general physician only. Oxygen available in small quantities.",
    equipmentLog:
      "1 oxygen cylinder; Basic medicines; No OT; No lab; ECG: 1.",
    staffNotes:
      "1 general physician. 1 nurse. No surgeon. No anesthesiologist.",
    availabilityText: "Open 7am to 7pm. No overnight.",
    servicesText:
      "General OPD, wound dressing, referral. Claims emergency appendectomy without capability.",
  },
  {
    id: "KA-HUB-030",
    name: "Hubli Dharwad District Hospital",
    state: "Karnataka",
    district: "Dharwad",
    pinCode: "580001",
    latitude: 15.3647,
    longitude: 75.1240,
    facilityType: "District Hospital",
    ownership: "Government",
    notes:
      "District hospital for North Karnataka. Emergency surgery capable. ICU with oxygen. Dialysis thrice weekly. Maternity and pediatric active. Good data quality, inspected 2024. Some equipment aging.",
    equipmentLog:
      "ICU: 10 beds; Ventilators: 3 (2 functional); OT: 2; Dialysis: 3 machines; Oxygen: cylinders + pipeline; Blood bank; X-ray; Lab.",
    staffNotes:
      "General surgeon full-time. Anesthesiologist full-time. Obstetrician. Physician. Nephrologist monthly.",
    availabilityText: "24/7 emergency. Dialysis Mon/Wed/Fri.",
    servicesText:
      "Emergency surgery, ICU, dialysis, maternity, pediatric, general medicine.",
  },
  {
    id: "UP-AGR-031",
    name: "Agra Taj Medical Complex",
    state: "Uttar Pradesh",
    district: "Agra",
    pinCode: "282001",
    latitude: 27.1767,
    longitude: 78.0081,
    facilityType: "Multi-Specialty Hospital",
    ownership: "Private",
    notes:
      "Major private hospital in Agra. Full cardiac and orthopedic. ICU 24 beds. Dialysis 8 machines. Oncology outpatient and chemo. All data verified. Emergency ambulance network.",
    equipmentLog:
      "ICU: 24 beds; Ventilators: 8; OT: 4; Dialysis: 8 machines; CT; MRI; Cath lab; Blood bank.",
    staffNotes:
      "Cardiologist, orthopedic, general surgeon, anesthesiologist 3, intensivist, nephrologist, oncologist.",
    availabilityText: "24/7 emergency and ICU.",
    servicesText:
      "Cardiac, orthopedic, general surgery, oncology, dialysis, ICU, emergency.",
  },
  {
    id: "BR-ARW-032",
    name: "Arwal Sub-District Hospital",
    state: "Bihar",
    district: "Arwal",
    pinCode: "804401",
    latitude: 25.2532,
    longitude: 84.6825,
    facilityType: "Sub-District Hospital",
    ownership: "Government",
    notes:
      "Underfunded sub-district hospital. ICU claimed in state data but no ICU infrastructure. 2 oxygen cylinders for entire facility. No specialist. Refers 90% of emergency cases to Patna (85km). Staff log incomplete for 18 months.",
    equipmentLog:
      "OT: 1 (minor, rarely functional); Oxygen: 2 cylinders; No ICU; No ventilator; Basic lab; X-ray: broken.",
    staffNotes:
      "MBBS doctor 1 (part-time). ANMs 3. No specialist. No anesthesiologist.",
    availabilityText: "Open daytime. Emergency: refer to Patna.",
    servicesText:
      "Basic OPD, maternal, immunization. Falsely listed as ICU capable.",
  },
  {
    id: "TN-TRI-033",
    name: "Tiruchirappalli Apollo Centre",
    state: "Tamil Nadu",
    district: "Tiruchirappalli",
    pinCode: "620018",
    latitude: 10.7905,
    longitude: 78.7047,
    facilityType: "Corporate Hospital",
    ownership: "Private",
    notes:
      "Apollo group hospital. Full tertiary services. Robotics surgery. Cardiac surgery. NICU 12 beds with neonatologist. Oncology comprehensive including radiation. All staff verified, equipment serviced regularly.",
    equipmentLog:
      "ICU: 30 beds; NICU: 12; Ventilators: 12; OT: 5 (inc. robotic); Radiation: LINAC; Cath lab; CT; MRI 3T; PET-CT; Dialysis: 8.",
    staffNotes:
      "All major specialties. Robot-assisted surgery trained surgeons. Radiation oncologist. Neonatologist. Cardiac surgeon.",
    availabilityText: "24/7 all services.",
    servicesText:
      "All tertiary including robotics, cardiac, radiation oncology, NICU, dialysis.",
  },
  {
    id: "OD-SAM-034",
    name: "Sambalpur Veer Surendra Sai Hospital",
    state: "Odisha",
    district: "Sambalpur",
    pinCode: "768001",
    latitude: 21.4669,
    longitude: 83.9812,
    facilityType: "Government Medical College",
    ownership: "Government",
    notes:
      "Government medical college serving Western Odisha. Good emergency trauma capability. ICU functional. Dialysis 5 machines. No PET-CT but CT and MRI available. Data quality moderate — some staff records outdated.",
    equipmentLog:
      "ICU: 15 beds; Ventilators: 5; OT: 3; Dialysis: 5 machines; CT; MRI; Blood bank; NICU: 6; X-ray.",
    staffNotes:
      "Surgeon, anesthesiologist, physician, obstetrician. Nephrologist part-time. Most specialists available.",
    availabilityText: "24/7 emergency services.",
    servicesText:
      "Emergency, trauma, ICU, surgery, dialysis, maternity, pediatric, general medicine.",
  },
  {
    id: "RJ-BIK-035",
    name: "Bikaner Desert Health Camp",
    state: "Rajasthan",
    district: "Bikaner",
    pinCode: "334001",
    latitude: 28.0229,
    longitude: 73.3119,
    facilityType: "Community Health Camp",
    ownership: "NGO",
    notes:
      "Mobile health camp converted to static facility 2021. Claims dialysis capability but equipment is borrowed during monthly camp only. Emergency surgery not available. One MBBS doctor. Handles mostly primary care and seasonal disease.",
    equipmentLog:
      "Oxygen: 4 cylinders; Dialysis: camp equipment monthly only; OT: none; Basic medicines; ECG: 1.",
    staffNotes:
      "1 MBBS. 2 ANMs. Camp specialist visits monthly. No permanent specialist.",
    availabilityText: "Daytime only, 7 days.",
    servicesText:
      "OPD, seasonal care, dialysis camp (monthly). No emergency surgery capability.",
  },
];

export default SAMPLE_FACILITIES;
