export interface BoardMember {
  id: string
  name: string
  role: string
  major: string
  year: string
  bio: string
  imageUrl: string
}

export const boardMembers: BoardMember[] = [
  {
    id: "1",
    name: "Isabella Rodriguez",
    role: "President",
    major: "Political Science",
    year: "Senior",
    bio: "Passionate about connecting Cuban-American students and building a community that celebrates our heritage.",
    imageUrl: "/placeholder-avatar.jpg",
  },
  {
    id: "2",
    name: "Daniel Fernandez",
    role: "Vice President",
    major: "Finance",
    year: "Junior",
    bio: "Dedicated to creating professional development opportunities and strengthening our alumni network.",
    imageUrl: "/placeholder-avatar.jpg",
  },
  {
    id: "3",
    name: "Sofia Martinez",
    role: "Treasurer",
    major: "Accounting",
    year: "Senior",
    bio: "Ensuring our organization remains financially healthy so we can deliver amazing events every semester.",
    imageUrl: "/placeholder-avatar.jpg",
  },
  {
    id: "4",
    name: "Carlos Perez",
    role: "Secretary",
    major: "Computer Science",
    year: "Junior",
    bio: "Keeping CASA organized and our members informed about everything happening in our community.",
    imageUrl: "/placeholder-avatar.jpg",
  },
  {
    id: "5",
    name: "Maria Gonzalez",
    role: "Events Director",
    major: "Hospitality Management",
    year: "Senior",
    bio: "Planning unforgettable events that bring our community together and showcase Cuban culture.",
    imageUrl: "/placeholder-avatar.jpg",
  },
  {
    id: "6",
    name: "Alejandro Cruz",
    role: "Marketing Director",
    major: "Marketing",
    year: "Sophomore",
    bio: "Spreading the word about CASA and making sure every Knight knows about our incredible community.",
    imageUrl: "/placeholder-avatar.jpg",
  },
]
