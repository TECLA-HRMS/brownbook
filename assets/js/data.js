// Brownbook Housing - Mock Database
(function() {
  const data = {
    universities: [
      {
        id: "neu",
        name: "Northeastern University",
        shortName: "NEU",
        city: "Boston",
        state: "Massachusetts",
        ranking: 53,
        accentColor: "#CC0000",
        campusMap: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=800&q=80",
        image: "../assets/images/uni-neu.png",
        stats: { avgRent: 1350, safetyRating: 4.5, transportCost: 90, indianStudentCount: "2,400+" }
      },
      {
        id: "bu",
        name: "Boston University",
        shortName: "BU",
        city: "Boston",
        state: "Massachusetts",
        ranking: 41,
        accentColor: "#CC0000",
        campusMap: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
        image: "../assets/images/uni-bu.png",
        stats: { avgRent: 1400, safetyRating: 4.2, transportCost: 90, indianStudentCount: "1,800+" }
      },
      {
        id: "harvard",
        name: "Harvard University",
        shortName: "Harvard",
        city: "Cambridge",
        state: "Massachusetts",
        ranking: 3,
        accentColor: "#A51C30",
        campusMap: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=800&q=80",
        image: "../assets/images/uni-harvard.png",
        stats: { avgRent: 1650, safetyRating: 4.8, transportCost: 90, indianStudentCount: "950+" }
      },
      {
        id: "mit",
        name: "Massachusetts Institute of Technology",
        shortName: "MIT",
        city: "Cambridge",
        state: "Massachusetts",
        ranking: 2,
        accentColor: "#8A1B2F",
        campusMap: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
        image: "../assets/images/uni-mit.png",
        stats: { avgRent: 1600, safetyRating: 4.7, transportCost: 90, indianStudentCount: "780+" }
      },
      {
        id: "nyu",
        name: "New York University",
        shortName: "NYU",
        city: "New York City",
        state: "New York",
        ranking: 35,
        accentColor: "#57068C",
        campusMap: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
        image: "../assets/images/uni-nyu.png",
        stats: { avgRent: 1950, safetyRating: 4.0, transportCost: 127, indianStudentCount: "3,100+" }
      }
    ],

    neighborhoods: [
      {
        id: "fenway",
        name: "Fenway-Kenmore",
        city: "Boston",
        state: "MA",
        uniIds: ["neu", "bu"],
        safetyScore: 4, // out of 5
        avgRent: 1450,
        walkScore: 92,
        transitScore: 88,
        description: "Known for Fenway Park and a bustling student population. Excellent restaurants, green parks, and walking distance to Northeastern and Boston University campus areas.",
        vibe: "Energetic, cultural, student-heavy",
        commuteDetails: { walk: "10-15 mins", subway: "5 mins (Green Line)", bike: "5 mins" },
        image: "https://images.unsplash.com/photo-1513829096999-4978602297f7?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "mission-hill",
        name: "Mission Hill",
        city: "Boston",
        state: "MA",
        uniIds: ["neu"],
        safetyScore: 3,
        avgRent: 1100,
        walkScore: 84,
        transitScore: 90,
        description: "A popular hill neighborhood for students seeking affordable brownstone leases. Steep hills, great local eateries, and easy access to the Green Line E branch and Orange Line.",
        vibe: "Bohemian, community-centric, budget-friendly",
        commuteDetails: { walk: "15-20 mins", subway: "10 mins (Green Line E)", bike: "7 mins" },
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "back-bay",
        name: "Back Bay",
        city: "Boston",
        state: "MA",
        uniIds: ["neu", "bu"],
        safetyScore: 5,
        avgRent: 1850,
        walkScore: 98,
        transitScore: 94,
        description: "Affluent residential neighborhood famous for Victorian brownstones and high-end shopping on Newbury Street. Safe and beautiful, though expensive.",
        vibe: "Elegant, polished, architectural",
        commuteDetails: { walk: "8-12 mins", subway: "5 mins (Orange Line)", bike: "4 mins" },
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "allston",
        name: "Allston-Brighton",
        city: "Boston",
        state: "MA",
        uniIds: ["bu", "harvard"],
        safetyScore: 3,
        avgRent: 1050,
        walkScore: 86,
        transitScore: 80,
        description: "The absolute hub of student life in Boston. Scores of Asian restaurants, live music venues, and vintage stores. Highly budget-friendly leases.",
        vibe: "Hipster, lively, culinary-diverse",
        commuteDetails: { walk: "20-25 mins", subway: "12 mins (Green Line B)", bike: "8 mins" },
        image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "cambridgeport",
        name: "Cambridgeport",
        city: "Cambridge",
        state: "MA",
        uniIds: ["mit", "harvard"],
        safetyScore: 5,
        avgRent: 1550,
        walkScore: 89,
        transitScore: 78,
        description: "Quiet and safe residential streets nestled along the Charles River. Close to Central Square and MIT campus clusters. Great jogging paths.",
        vibe: "Peaceful, scholarly, green",
        commuteDetails: { walk: "15 mins", subway: "10 mins (Red Line)", bike: "5 mins" },
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80"
      }
    ],

    listings: [
      {
        id: "list-001",
        title: "Private Bedroom in Fenway Brownstone - Indian Veg Only",
        type: "room", // room, roommate, lease
        roomType: "Private Room",
        rent: 1250,
        uniId: "neu",
        neighborhoodId: "fenway",
        moveInDate: "2026-09-01",
        address: "142 Hemenway St, Boston, MA 02115",
        genderPref: "Female",
        dietPref: "Vegetarian",
        hometownPref: "Mumbai / Maharashtra",
        programPref: "Master's in Computer Science (MSCS)",
        lifestyle: ["No Smoking", "No Alcohol", "Study Focused", "Early Bird"],
        amenities: ["In-unit Laundry", "High-speed Wi-Fi", "Dishwasher", "Furnished Bedroom", "Near T-Station"],
        description: "Looking for a clean, vegetarian female student to take over a private bedroom in a 3-BHK brownstone. You will share the kitchen and bath with two MSCS students from India. Rent includes heating. Very close to NEU Snell Library!",
        host: {
          name: "Riya Sharma",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
          verified: true,
          bio: "Northeastern MSCS student, Mumbai native. Enjoys cooking, reading, and exploring cafes on weekends.",
          rating: 4.8,
          reviewsCount: 6
        },
        images: [
          "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-06-20",
        lat: 42.3429,
        lng: -71.0903
      },
      {
        id: "list-002",
        title: "Shared Master Bedroom in Mission Hill - 2 Spots Open",
        type: "room",
        roomType: "Shared Room",
        rent: 650,
        uniId: "neu",
        neighborhoodId: "mission-hill",
        moveInDate: "2026-09-01",
        address: "75 Calumet St, Boston, MA 02120",
        genderPref: "Male",
        dietPref: "Any",
        hometownPref: "Hyderabad / Telangana",
        programPref: "Data Science / Information Systems",
        lifestyle: ["Late Night Coder", "Cozy Cooking", "Weekend Socials", "Veg/Non-Veg Ok"],
        amenities: ["Furnished Shared Living Room", "High-speed Wi-Fi", "Heating", "Microwave", "Storage space"],
        description: "Two shared bedroom spots available in a large, sunny Mission Hill apartment. Rent is super cheap! Bus stop is right in front, and Orange Line Roxbury Crossing is a 5-min walk. Current roommates are friendly Telugu-speaking engineering grads.",
        host: {
          name: "Siddharth Rao",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
          verified: true,
          bio: "Northeastern MSIS student. Passionate about AI models, Biryani, and playing cricket.",
          rating: 4.5,
          reviewsCount: 4
        },
        images: [
          "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-06-25",
        lat: 42.3312,
        lng: -71.0995
      },
      {
        id: "list-003",
        title: "Looking for Roommate to Lease 2-BHK together in Allston",
        type: "roommate",
        roomType: "Private Room",
        rent: 1100,
        uniId: "bu",
        neighborhoodId: "allston",
        moveInDate: "2026-09-01",
        address: "Harvard Ave, Allston, MA 02134",
        genderPref: "Male",
        dietPref: "Non-Vegetarian",
        hometownPref: "Delhi NCR",
        programPref: "MBA / Business Analytics",
        lifestyle: ["Cozy Cooking", "Cleanliness First", "No Smoking", "Quiet Hours"],
        amenities: ["Gym in Building", "AC", "Balcony", "Laundry in Building"],
        description: "Hey guys! I have shortlisted a premium 2-BHK apartment in Allston close to the BU West campus. I am looking for a student roommate (preferably Delhi/North India, non-veg ok) to sign the lease with me. Rent will be around $1100 each. Let's meet up and sign!",
        host: {
          name: "Varun Malhotra",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
          verified: true,
          bio: "BU Questrom MBA student. Hardworking, neat freak, loves football and street food.",
          rating: 4.9,
          reviewsCount: 8
        },
        images: [
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-06-28",
        lat: 42.3484,
        lng: -71.1309
      },
      {
        id: "list-004",
        title: "Cozy Bedroom in Back Bay - Female Student Preferred",
        type: "room",
        roomType: "Private Room",
        rent: 1600,
        uniId: "neu",
        neighborhoodId: "back-bay",
        moveInDate: "2026-08-15",
        address: "300 Beacon St, Boston, MA 02116",
        genderPref: "Female",
        dietPref: "Any",
        hometownPref: "Bangalore / Karnataka",
        programPref: "Any Master's / Professional Degree",
        lifestyle: ["Quiet Hours", "No Pets", "Early Bird", "No Parties"],
        amenities: ["Hardwood Floors", "Concierge", "Central Heating", "Elevator", "Laundry in Building"],
        description: "Looking for a responsible roommate for a spacious bedroom in a Back Bay brownstone. Beautiful river views, extremely safe locality. Walk to Northeastern in 12 mins or BU in 15 mins. Perfect for students looking for a premium, quiet study environment.",
        host: {
          name: "Ananya Hegde",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
          verified: true,
          bio: "Northeastern Grad student. Enjoys classical music, dance, and morning runs along the Charles River.",
          rating: 4.7,
          reviewsCount: 5
        },
        images: [
          "https://images.unsplash.com/photo-1463620910506-d0458a43143e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-07-01",
        lat: 42.3551,
        lng: -71.0792
      },
      {
        id: "list-005",
        title: "MIT/Harvard Area - Lease Transfer for 1-BHK Flat",
        type: "lease",
        roomType: "Entire Unit",
        rent: 2200,
        uniId: "mit",
        neighborhoodId: "cambridgeport",
        moveInDate: "2026-09-01",
        address: "120 Brookline St, Cambridge, MA 02139",
        genderPref: "Any",
        dietPref: "Any",
        hometownPref: "Any",
        programPref: "PhD / Research Scholar",
        lifestyle: ["Study Focused", "Early Bird", "No Smoking", "Quiet Hours"],
        amenities: ["Dishwasher", "In-unit Laundry", "Air Conditioning", "Bicycle Storage", "Fitness Center"],
        description: "Transferring my lease for a beautiful modern 1-BHK apartment in Cambridgeport. Just a 10-min walk to MIT. Features updated kitchen appliances, large closet, floor-to-ceiling windows. Landlord is very friendly. Perfect for couples or single scholars.",
        host: {
          name: "Dr. Sandeep Nair",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
          verified: false,
          bio: "Postdoctoral Researcher at MIT. Relocating to California for a new job opportunity.",
          rating: 4.2,
          reviewsCount: 2
        },
        images: [
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "pending",
        createdAt: "2026-07-03",
        lat: 42.3601,
        lng: -71.1018
      },
      {
        id: "list-006",
        title: "Spacious Room in 4-BHK Allston Home - Close to BU Green Line",
        type: "room",
        roomType: "Private Room",
        rent: 950,
        uniId: "bu",
        neighborhoodId: "allston",
        moveInDate: "2026-09-01",
        address: "Pratt St, Allston, MA 02134",
        genderPref: "Male",
        dietPref: "Any",
        hometownPref: "Chennai / Tamil Nadu",
        programPref: "Engineering / Computer Science",
        lifestyle: ["Late Night Coder", "Cozy Cooking", "Veg/Non-Veg Ok", "Weekend Socials"],
        amenities: ["Backyard", "Basement Storage", "Free Street Parking", "High-speed Wi-Fi"],
        description: "Looking for one student roommate to join our friendly, all-Indian house in Allston. Standard room size with a closet and bed. Flatmates are final-year computer engineering students at BU who love movie nights and cooking together.",
        host: {
          name: "Karthik Raja",
          avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
          verified: true,
          bio: "Boston University Graduate. Tech enthusiast, filter coffee lover, Chennai native.",
          rating: 4.6,
          reviewsCount: 3
        },
        images: [
          "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-07-04",
        lat: 42.3512,
        lng: -71.1311
      },
      {
        id: "list-007",
        title: "Landlord: Furnished 3-BHK Duplex in Mission Hill - No Broker Fee",
        type: "room",
        roomType: "Entire Unit",
        rent: 3200,
        uniId: "neu",
        neighborhoodId: "mission-hill",
        moveInDate: "2026-09-01",
        address: "120 Fisher Ave, Boston, MA 02120",
        genderPref: "Any",
        dietPref: "Any",
        hometownPref: "Any",
        programPref: "Students Preferred",
        lifestyle: ["Cleanliness First", "No Smoking", "No Parties"],
        amenities: ["Newly Renovated", "In-unit Laundry", "Dishwasher", "Furnished", "Backyard Deck"],
        description: "Direct listing by landlord! Beautifully renovated 3-bedroom, 2-bathroom duplex apartment on Fisher Ave. Fully furnished, spacious living area, premium appliances. Perfect for a group of 3-4 international students studying at NEU. Zero broker fee! Security deposit required.",
        host: {
          name: "James Callahan (Landlord)",
          avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80",
          verified: false,
          bio: "Boston native, managing housing units in Mission Hill and Fenway for over 15 years.",
          rating: 4.4,
          reviewsCount: 12
        },
        images: [
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
        ],
        verifiedStatus: "verified",
        createdAt: "2026-07-02",
        lat: 42.3298,
        lng: -71.1062
      }
    ],

    chats: [
      {
        id: "chat-001",
        listingId: "list-001",
        listingTitle: "Private Bedroom in Fenway Brownstone",
        hostName: "Riya Sharma",
        hostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        unread: true,
        messages: [
          { sender: "user", text: "Hello Riya, I saw your post for the Fenway bedroom. Is it still available?", time: "10:30 AM" },
          { sender: "host", text: "Hi! Yes, it is still available. Are you a student at Northeastern?", time: "10:32 AM" },
          { sender: "user", text: "Yes! I am starting my MSCS there this Fall. I'm a vegetarian from Mumbai.", time: "10:35 AM" },
          { sender: "host", text: "That is perfect! We are also MSCS students from Mumbai and prefer a veg roommate. Would you like to do a video call to discuss details?", time: "10:36 AM" }
        ]
      },
      {
        id: "chat-002",
        listingId: "list-002",
        listingTitle: "Shared Master Bedroom in Mission Hill",
        hostName: "Siddharth Rao",
        hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        unread: false,
        messages: [
          { sender: "user", text: "Hey Siddharth, how many people currently live in the apartment?", time: "Yesterday" },
          { sender: "host", text: "Hey! There are currently 3 of us in a 3-BHK. We are looking for 2 more roommates to share the master bedroom.", time: "Yesterday" }
        ]
      }
    ],

    notifications: [
      { id: 1, type: "verification", text: "Your student status has been successfully verified! You now have the brown verified tick.", time: "2 hours ago", read: false },
      { id: 2, type: "message", text: "Riya Sharma sent you a message request.", time: "4 hours ago", read: false },
      { id: 3, type: "like", text: "Someone bookmarked your listing: Shared Master Bedroom in Mission Hill.", time: "1 day ago", read: true }
    ],

    activityLogs: [
      { timestamp: "2026-07-06 10:45 AM", admin: "Anand Mehta", action: "Approved student verification for Riya Sharma (riya.s@northeastern.edu)" },
      { timestamp: "2026-07-06 09:12 AM", admin: "Anand Mehta", action: "Flagged Listing #list-005 (Sandeep Nair) as 'Pending Verification'" },
      { timestamp: "2026-07-05 04:30 PM", admin: "System Auto-Moderator", action: "Deleted reported comment on Listing #list-003 due to profanity filter" },
      { timestamp: "2026-07-05 02:15 PM", admin: "Anand Mehta", action: "Added new University: Massachusetts Institute of Technology (MIT)" },
      { timestamp: "2026-07-04 11:20 AM", admin: "Anand Mehta", action: "Updated safety score of Mission Hill neighborhood from 2 to 3 stars" }
    ]
  };

  // Export to window object
  window.BrownbookData = data;
})();
