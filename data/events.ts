export type EventCategory = "social" | "cultural" | "service" | "professional"

export interface CASAEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  category: EventCategory
  tags: string[]
  isPast: boolean
}

export const events: CASAEvent[] = [
  {
    id: "1",
    title: "Welcome Back Social",
    date: "2026-02-27",
    time: "6:00 PM - 9:00 PM",
    location: "UCF Student Union, Room 218",
    description:
      "Kick off the spring semester with CASA! Meet new members, reconnect with friends, and enjoy Cuban snacks and music.",
    category: "social",
    tags: ["social", "food", "music"],
    isPast: false,
  },
  {
    id: "2",
    title: "Cuban Heritage Night",
    date: "2026-03-14",
    time: "7:00 PM - 10:00 PM",
    location: "Pegasus Ballroom, UCF",
    description:
      "An evening celebrating Cuban culture through food, dance, live music, and storytelling. Open to the entire UCF community.",
    category: "cultural",
    tags: ["cultural", "dance", "food"],
    isPast: false,
  },
  {
    id: "3",
    title: "Resume Workshop with Alumni",
    date: "2026-03-21",
    time: "5:00 PM - 7:00 PM",
    location: "Career Services, Building 7E",
    description:
      "Polish your resume with guidance from CASA alumni working in top industries. Bring your laptop and latest draft.",
    category: "professional",
    tags: ["professional", "career", "workshop"],
    isPast: false,
  },
  {
    id: "4",
    title: "Beach Cleanup at Cocoa Beach",
    date: "2026-04-05",
    time: "8:00 AM - 12:00 PM",
    location: "Cocoa Beach Pier",
    description:
      "Join CASA for a morning of service! We will clean up Cocoa Beach, followed by a fun group lunch. Transportation provided.",
    category: "service",
    tags: ["service", "outdoors", "community"],
    isPast: false,
  },
  {
    id: "5",
    title: "Salsa Night",
    date: "2026-04-18",
    time: "8:00 PM - 11:00 PM",
    location: "UCF Recreation Center",
    description:
      "Learn to salsa with professional instructors! No experience needed. Bring your dancing shoes and your energy.",
    category: "social",
    tags: ["social", "dance", "cultural"],
    isPast: false,
  },
  {
    id: "6",
    title: "Fall Kickoff BBQ",
    date: "2025-08-30",
    time: "12:00 PM - 4:00 PM",
    location: "Memory Mall, UCF",
    description:
      "Our annual fall BBQ to welcome new and returning Knights! Great food, games, and giveaways.",
    category: "social",
    tags: ["social", "food", "welcome"],
    isPast: true,
  },
  {
    id: "7",
    title: "Networking Mixer",
    date: "2025-10-15",
    time: "6:00 PM - 8:00 PM",
    location: "UCF Business Incubator",
    description:
      "Connect with Cuban-American professionals in finance, tech, and healthcare. Business casual attire recommended.",
    category: "professional",
    tags: ["professional", "networking"],
    isPast: true,
  },
  {
    id: "8",
    title: "Thanksgiving Food Drive",
    date: "2025-11-20",
    time: "10:00 AM - 2:00 PM",
    location: "UCF Student Union",
    description:
      "Help us collect and distribute food to families in need during the holiday season. All donations welcome.",
    category: "service",
    tags: ["service", "community", "holiday"],
    isPast: true,
  },
]
