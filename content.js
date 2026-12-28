window.PORTFOLIO = {
  profiles: [
    { id: "recruiter", number: "01", label: "Recruiter", eyebrow: "Experience & capability", image: "image1.webp" },
    { id: "developer", number: "02", label: "Fellow Developer", eyebrow: "Projects & engineering", image: "image2.webp" },
    { id: "personal", number: "03", label: "Behind the Code", eyebrow: "Personality & process", image: "image3.webp" },
    { id: "adventure", number: "04", label: "Adventure", eyebrow: "Travel & exploration", image: "image4.webp" },
    { id: "browse", number: "05", label: "Just Browsing", eyebrow: "The complete picture", image: "cover.webp" }
  ],
  recruiter: {
    introduction: "Computer science student and software developer with experience across full-stack development, AI engineering, research and team leadership. I’m interested in building reliable systems that solve practical problems.",
    skills: ["Python", "JavaScript", "TypeScript", "C", "C++", "Assembly", "React", "Flask", "Django", "Node.js", "PostgreSQL", "MongoDB", "Docker", "AWS", "Git", "Linux"],
    experience: [
      { date: "2024 - 2025", role: "Junior Software Engineer", organisation: "Zetech Tech Hub", description: "Contributing to software and AI work, including student-performance analysis and applied recommendation concepts." },
      { date: "2025", role: "Freelance Software Developer", organisation: "Egyptian Glow SME", description: "Built and maintained web applications to support client experiences as well as interaction to increase business sales." },
      { date: "October 2025", role: "Team Lead / Developer", organisation: "Nasa Space Scholars", description: "Collaborating with developers on hackathon-based solutions and translating problems into practical technical prototypes." },
      { date: "2025 - 2026", role: "Research Assistant", organisation: "iTech Club, Zetech University", description: "Researching machine-learning and IoT applications for healthcare-focused use cases." },
      { date: "August 2025 - March 2026", role: "Python Developer", organisation: "Codveda Technologies", description: "Completed practical Python projects focused on attention to detail, implementation quality and dependable delivery." },
      { date: "April 2026 - July 2026", role: "Full-Stack Software Engineer", organisation: "Tech for Non-Profits (TFN)", description: "Gained practical experience across full-stack development and collaborative delivery through interaction with colleagues and project teams." },
      { date: "August 2026 - September 2026", role: "Robotics Trainer", organisation: "Creptie Schools", description: "Introduced young learners to robotics and shared practical knowledge of technology through structured instruction and hands-on activities." }
    ],
    education: [
      { date: "2024 - 2027", title: "BSc Computer Science", organisation: "Zetech University", description: "Undergraduate study in computer science, software development and problem-solving." },
      { date: "January - May 2024", title: "Certificate in Software Development", organisation: "Modcom Institute of Technology", description: "Received practical training in full-stack application development, from system design through implementation." },
      { date: "2020 - 2023", title: "Kenya Certificate of Secondary Education", organisation: "Alliance High School", description: [
        "Student leadership",
        "Competed in chess championships",
        "Secretary of the history club",
        "Competed in the 2023 Kenya Science and Engineering Fair."] }
    ],
    certifications: [
      { year: "2026", title: "Authentication and Authorization for Web Security", issuer: "The Linux Foundations" },
      { year: "2024", title: "Geo Machine Learning Datathon", issuer: "Miner AI" },
      { year: "2023", title: "Fundamentals of Linux Systems", issuer: "Linux Foundation Kenya" },
      { year: "2024", title: "Software Development", issuer: "Modcom Institute of Technology" }
    ],
    featuredProjects: [
      { type: "Event platform", name: "EventHub", description: "A Flask and JavaScript event-management platform for planning and scheduling.It is suitable for both event planners and event goers", tags: ["Python", "Flask", "JavaScript"], link: "https://github.com/itscliffordonyango/eventhub_flask" },
      { type: "Agriculture marketplace", name: "AgriLink", description: "A buyer-and-farmer collaboration concept designed for real-time coordination.", tags: ["JavaScript", "TypeScript"], link: "https://github.com/itscliffordonyango/Agilink-project" },
      { type: "Systems integration", name: "PlainsView HMS", description: "A hospital-management implementation exploring C and Python integration.", tags: ["C", "Python", "Tkinter"], link: "https://github.com/itscliffordonyango/plainsview" },

      { type: "Machine Learning & Computer Vision", name: "PitchVision", description: "PitchVision is an AI research project and prototype for the 2026 Pan African Robotics Competition (PARC).It is a model that investigates how much temporal context lightweight models need to detect soccer events. It turns standard single-camera footage—like smartphone video—into a searchable event timeline for statistical analysis to the teams' coaches, analysts, players, and fans.", tags: ["Machine Learning","Computer vision"], link: "https://github.com/brianodh/pitchvision"}
    ]
  },
  developer: {
    introduction: "My engineering interests sit at the intersection of practical software, research and clear systems design. I’m drawn to work that can be understood, maintained and improved.",
    stack: ["Python", "Flask", "Django", "JavaScript", "TypeScript", "React", "Node.js", "C", "C++", "Assembly", "PostgreSQL", "MongoDB", "Docker", "AWS", "Linux", "Git"],
    learning: ["AI-assisted application development", "Computer vision", "Secure system design", "Cloud deployment", "Data science workflows"],
    projects: [
      { index: "01", status: "Public repository", name: "EventHub", description: "A full-stack event-management platform powered by Python and JavaScript, built to eliminate scheduling bottlenecks and keep organizers, vendors, and attendees in sync.", tags: ["Python", "Flask", "JavaScript"], repository: "https://github.com/itscliffordonyango/eventhub_flask" },
      { index: "02", status: "Public repository", name: "AgriLink", description: "An exploration of a real-time agricultural marketplace for buyers and farmers.", tags: ["JavaScript", "TypeScript"], repository: "https://github.com/itscliffordonyango/Agilink-project" },
      { index: "03", status: "Public repository", name: "PlainsView HMS", description: "PlainsView HMS is a local desktop hospital-management demonstration project. It combines a Tkinter graphical interface with a small C command-line backend and text-file storage.", tags: ["C", "Python", "Tkinter"], repository: "https://github.com/itscliffordonyango/plainsview" },
      { index: "04", status: "Public repository", name: "Assembly Calculator", description: "A low-level arithmetic calculator demonstrating direct Assembly implementation.", tags: ["Assembly"], repository: "https://github.com/itscliffordonyango/assembly" },
      { index: "05", status: "GitHub Pages", name: "NASA Space Educator", description: "A public-space education experience built around NASA data and visual storytelling.", tags: ["HTML", "CSS", "JavaScript", "API"], live: "https://itscliffordonyango.github.io/Nasa/" }
    ]
  },
  personal: {
    introduction: "The person behind the repositories: a curious learner, a night-owl builder and someone who believes good work also needs time away from the screen.",
    facts: [
      { title: "Daily rhythm", description: "My routine combines lectures, focused project time, a short walk and a deliberate disconnect from the screen." },
      { title: "Preferred setup", description: "My daily development environment runs on Linux with a terminal-first workflow and VS Code—built for speed, automation, and staying close to the metal." },
      { title: "Simple fuel", description: "Coffee and a quiet morning are usually enough to begin serious work." },
      { title: "Off-screen time", description: "Chess, photography, social activities and exploring Nairobi keep life connected to more than code." }
    ],
    lessons: [
      { number: 1, title: "Verify the small assumptions", description: "One incorrect comparison can hide behind hours of work. Reading the exact value and type usually reveals the problem faster." },
      { number: 2, title: "Backups are part of the implementation", description: "Database and deployment work becomes much calmer when recovery is tested before it is needed." },
      { number: 3, title: "Keep secrets outside source control", description: "API keys and credentials belong in private environment configuration, never in a public repository." },
      { number: 4, title: "Protect the team’s branch", description: "Force-pushing shared history is avoidable; use clear branch rules and safer Git workflows." }
    ],
    gallery: [
      { title: "Coding", cover: "cover.jpg", images: ["coding1.png", "coding1.jpg", "cover.jpg", "coding3.jpg", "coding4.jpg"] },
      { title: "Photography", cover: "photo-cover.jpg", images: ["photo1.jpg", "photo2.jpg", "photo3.jpg", "photo4.jpg", "photo5.jpg", "photo6.jpg"] },
      { title: "NASA Hackathon", cover: "nasa11.jpg", images: ["nasa1.jpg", "nasa2.jpg", "nasa3.jpg", "nasa4.jpg", "nasa5.jpg", "nasa6.jpg", "nasa7.jpg", "nasa8.jpg", "nasa9.jpg", "nasa10.jpg", "nasa11.jpg"] },
      { title: "iTech", cover: "itech1.jpg", images: ["itech1.jpg", "itech2.jpg", "itech3.png", "itech4.png", "itech5.jpg", "itech6.jpg", "itech7.jpg"] },
      { title: "Social life", cover: "social-cover.jpg", images: ["social0.jpg", "social1.jpg", "social2.jpg", "social3.jpg", "social4.jpg", "social5.jpg", "social6.jpg", "social7.jpg", "social8.jpeg"] },
      { title: "Everyday moments", cover: "random-cover.jpg", images: ["random1.webp", "random2.jpg", "random3.jpg", "random4.jpg", "random5.jpg", "random6.jpg", "random7.jpg", "random8.jpg", "random9.jpg", "random10.jpg", "random11.jpg"] }
    ]
  },
  adventure: {
    introduction: "Outside of writing code, I love spending time outdoors; hiking, hill climbing, and traveling have taught me to stay observant, move in sync with a team, and embrace unfamiliar terrain. That same curiosity and competitive drive carry over into how I spend my weekends: whether I’m collaborating under pressure at hackathons, networking at tech events, strategizing at chess competitions, or cheering on a local rugby match. Above all, I value staying grounded through regular hangouts with family and friends, which keep me energized and remind me why building human-centered technology matters.",
    destinations: ["Hyrax Hills, Kenya", "Mount Kilimanjaro, Tanzania", "Ngong Hills, Kenya", "Lake Victoria, Kenya", "Rusinga Island, Kenya", "Kampala, Uganda", "Menengai Crater, Kenya"],
    highlights: [
      { location: "Tanzania", title: "Mount Kilimanjaro", description: "A group hike that reinforced team trust and patient progress.", image: "hiking.jpeg" },
      { location: "Nakuru, Kenya", title: "Hyrax Hills", description: "Exploring the landscape and finishing a treasure-finding challenge.", image: "hyrax.png" },
      { location: "Kenya", title: "Lake Victoria", description: "Time around the lake learning the pace and culture of the local aquatic environment.", image: "lakevictoria.jpeg" },
      { location: "Kenya", title: "Rusinga Island", description: "An island escape shaped by lake views and new conversations.", image: "rusinga .jpeg" },
      { location: "Kenya", title: "Ngong Hills", description: "This hike required me to test my exercising skills while taking in the  fresh air of the prestegious Kajiado County. What a chance to reflect and enjoy the small gifts life brings ", image: "ngong.jpeg" },
      { location: "Kenya", title: "Menengai Crater", description: "A hike that combined exercise, fresh air and a chance to reflect..", image: "menengai.jpeg" },
      { location: "Mombasa", title: "Forodhani Resort", description: "A city visit that combined sightseeing, local cuisine and cultural exploration.", image: "kampala.jpeg" },
    ]
  },
  browse: {
    introduction: "This is the short version of the whole portfolio: professional capability, engineering work, personal stories and life outside the keyboard.",
    cards: [
      { route: "recruiter", kicker: "Professional", title: "Experience and education", description: "Roles, academic work, technical skills, certifications and selected projects." },
      { route: "developer", kicker: "Technical", title: "Systems and repositories", description: "Projects, implementation details, learning interests and public code." },
      { route: "personal", kicker: "Behind the code", title: "The person in the process", description: "Personal facts, honest lessons and moments outside the terminal." },
      { route: "adventure", kicker: "Beyond the screen", title: "Journeys and field notes", description: "Destinations, outdoor experiences and an evolving collection of stories." }
    ]
  }
};
