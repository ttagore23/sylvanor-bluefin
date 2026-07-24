export const project = {
  name: "Sylvanor by Bluefin",
  tagline: "Luxury opens its doors to a select few.",
  developer: "Bluefin Constructions",
  location: "Mokila, Hyderabad",
  stats: [
    { label: "Villas", value: "14" },
    { label: "Open Landscape", value: "4 Acres" },
    { label: "Central Park", value: "2 Acres" },
    { label: "Units for Home Help", value: "3+" },
  ],
};

export const locationHighlights = [
  { place: "Outer Ring Road", time: "10 min" },
  { place: "Financial District", time: "15 min" },
  { place: "Gachibowli", time: "20 min" },
  { place: "Neopolis", time: "20 min" },
  { place: "Rajiv Gandhi International Airport", time: "30 min" },
];

export const masterPlanFeatures = [
  { number: 1, label: "Grand Site Entrance" },
  { number: 2, label: "Entrance Canopy" },
  { number: 3, label: "Entrance Road — 18 M Wide" },
  { number: 4, label: "Central Park" },
  { number: 5, label: "Reflexology Walk & Butterfly Garden" },
  { number: 6, label: "Ethereal Skywalk" },
  { number: 7, label: "Quantum Club" },
  { number: 8, label: "Klub Nexus" },
];

export type VillaUnit = {
  id: string;
  code: string;
  facing: "East Facing" | "West Facing";
  totalArea: string;
  plotSize: string;
  exterior: string;
  floorPlan: string;
};

export const villaUnits: VillaUnit[] = [
  {
    id: "e1",
    code: "E1",
    facing: "East Facing",
    totalArea: "8,249 sft",
    plotSize: "650 sq.yds.",
    exterior: "/images/unit-e1-exterior.jpg",
    floorPlan: "/images/unit-e1-floorplan.jpg",
  },
  {
    id: "e2",
    code: "E2",
    facing: "East Facing",
    totalArea: "10,048 sft",
    plotSize: "750 sq.yds.",
    exterior: "/images/unit-e2-exterior.jpg",
    floorPlan: "/images/unit-e2-floorplan.jpg",
  },
  {
    id: "e3",
    code: "E3",
    facing: "East Facing",
    totalArea: "13,779 sft",
    plotSize: "1,194 sq.yds.",
    exterior: "/images/unit-e3-exterior.jpg",
    floorPlan: "/images/unit-e3-floorplan.jpg",
  },
  {
    id: "w1",
    code: "W1",
    facing: "West Facing",
    totalArea: "8,373 sft",
    plotSize: "650 sq.yds.",
    exterior: "/images/unit-w1-exterior.jpg",
    floorPlan: "/images/unit-w1-floorplan.jpg",
  },
  {
    id: "w2",
    code: "W2",
    facing: "West Facing",
    totalArea: "10,289 sft",
    plotSize: "750 sq.yds.",
    exterior: "/images/unit-w2-exterior.jpg",
    floorPlan: "/images/unit-w2-floorplan.jpg",
  },
];

export const villaProgram = [
  {
    floor: "Ground Floor",
    rooms: ["Home Office", "Drawing Room", "Living Room", "Dining Room", "Dry & Wet Kitchens", "Bedroom Suite", "Maid Room"],
  },
  {
    floor: "First Floor",
    rooms: ["Master Bedroom Suite", "2 Bedroom Suites", "Family Lounge", "Pooja Room"],
  },
  {
    floor: "Second Floor",
    rooms: ["Master Bedroom Suite", "Home Theatre", "Family Lounge", "Open Terrace"],
  },
];

export type Amenity = {
  club: "Quantum Club" | "Klub Nexus";
  name: string;
};

export const amenities: Amenity[] = [
  { club: "Quantum Club", name: "Temperature-Controlled Swimming Pool" },
  { club: "Quantum Club", name: "Gym & Aerobics" },
  { club: "Quantum Club", name: "Cricket Net" },
  { club: "Quantum Club", name: "Basketball Court" },
  { club: "Quantum Club", name: "Billiards" },
  { club: "Quantum Club", name: "Board Games Lounge" },
  { club: "Klub Nexus", name: "Entrance Lobby" },
  { club: "Klub Nexus", name: "Spa" },
  { club: "Klub Nexus", name: "Café" },
  { club: "Klub Nexus", name: "Banquet Hall" },
  { club: "Klub Nexus", name: "The Imperial Hall (Multi-Purpose)" },
  { club: "Klub Nexus", name: "Preview Theatre" },
  { club: "Klub Nexus", name: "Business Lounge" },
  { club: "Klub Nexus", name: "Guest Suites" },
];

export const gallery = [
  "/images/gallery-01.jpg",
  "/images/central-park-01.jpg",
  "/images/central-park-02.jpg",
  "/images/cascade.jpg",
  "/images/red-carpet.jpg",
  "/images/gallery-04.jpg",
  "/images/gallery-05.jpg",
  "/images/gallery-06.jpg",
  "/images/gallery-07.jpg",
  "/images/common-area-01.jpg",
  "/images/gallery-08.jpg",
  "/images/gallery-09.jpg",
  "/images/gallery-02.jpg",
  "/images/gallery-03.jpg",
  "/images/gallery-10.jpg",
];

export const contact = {
  address: "411, Road No. 9, Kakatiya Hills, Kavuri Hills, Madhapur, Hyderabad, Telangana - 500 033",
  phone: "+91 95454 45678",
  email: "sales@bluefinconstructions.in",
  rera: "TS RERA No: P02400008643",
};
