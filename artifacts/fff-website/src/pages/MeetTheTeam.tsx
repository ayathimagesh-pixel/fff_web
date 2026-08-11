import { PageTransition, FadeIn } from "@/components/PageTransition";
import { MapPin } from "lucide-react";

const members = [
  {
    name: "Annika Jivrajani",
    role: "Co-Founder",
    initials: "A",
    state: "New Jersey",
    bio: "Placeholder bio sentence one. Placeholder bio sentence two.",
    photo: "",
  },
  {
    name: "Ayathi Magesh",
    role: "Co-Founder",
    initials: "A",
    state: "New Jersey",
    bio: "Placeholder bio sentence one. Placeholder bio sentence two.",
    photo: "",
  },
  {
    name: "Medha Mullapudi",
    role: "Finance Team",
    initials: "M",
    state: "Maryland",
    bio: "Placeholder bio sentence one. Placeholder bio sentence two.",
    photo: "",
  },
  {
    name: "Sophia Wong",
    role: "Finance and AI Team",
    initials: "SW",
    state: "New Jersey",
    bio: "I joined FFF to help others build the knowledge and confidence needed to make financial decisions and create a strong future. I currently edit videos and interviews that are posted to share useful financial knowledge and inspire others.",
    photo: "/team-sophia.jpg",
    photoPosition: "center", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Sana Shenoy",
    role: "Website Creator and AI Team",
    initials: "SS",
    state: "Maryland",
    bio: "I joined FFF to help make financial education more accessible and engaging for students. I created and designed the FFF website and am also part of the AI Team, where I help develop our curriculum.",
    photo: "/team-sana.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Abhigya Sarmah",
    role: "Finance Team",
    initials: "A",
    state: "Maryland",
    bio: "Placeholder bio sentence one. Placeholder bio sentence two.",
    photo: "",
  },
  {
    name: "Garline Loyola",
    role: "Creative Team",
    initials: "GL",
    state: "New Jersey",
    bio: "I use my passions for art, learning, and community building to help support FFF's mission to empower women. I look forward to seeing our community learn, grow, and inspire one another.",
    photo: "/team-garline.jpg",
    photoPosition: "center", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Maya Bhate",
    role: "Finance and AI Team",
    initials: "MB",
    state: "Florida",
    bio: "I joined FFF to help make financial education more accessible while supporting women in business. As a part of the Finance and AI Team, I research and develop curriculum that teaches financial literacy to youth.",
    photo: "/team-maya.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Miki Li",
    role: "Finance and AI Team",
    initials: "ML",
    state: "Connecticut",
    bio: "I primarily joined FFF because I just love helping out, and research to me is really fun. I think it's really important for young people to be educated, and I believe that financial literacy is one of the most important skills young people can develop.",
    photo: "/team-miki.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Emma Speeney",
    role: "Social Media and Creative Team",
    initials: "ES",
    state: "New Jersey",
    bio: "I joined FFF because as a woman in business, I've seen firsthand how little we are recognized, and want to amplify female voices while teaching the younger generation. I help run the social media and creative aspect of the financial curriculum for FFF.",
    photo: "/team-emma.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Ria Kalra",
    role: "Creative Team",
    initials: "RK",
    state: "New Jersey",
    bio: "I joined FFF because I want to help others deepen their understanding of finance and develop the knowledge needed to make informed financial decisions. As a member of the Creative Team, I contribute by creating engaging content and helping spread the organization's mission.",
    photo: "/team-ria.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Sujata",
    role: "Placeholder Role",
    initials: "S",
    state: "New Jersey",
    bio: "Placeholder bio sentence one. Placeholder bio sentence two.",
    photo: "",
  },
  {
    name: "Arshya Aggarwal",
    role: "AI Team",
    initials: "AA",
    state: "New Jersey",
    bio: "I joined FFF because I am passionate about educating youth about financial literacy, as I believe it is an essential skill that everyone should have. I strongly believe in advocating for and empowering women in business settings, values that are at the core of the Financial Futures Foundation.",
    photo: "/team-arshya.jpg",
    photoPosition: "center", // e.g. "top", "center", "bottom", "50% 20%"
  },
  {
    name: "Shruthi Sridhar",
    role: "Finance Team",
    initials: "SS",
    state: "New Jersey",
    bio: "I joined FFF so I can make a difference in the community and use my knowledge of finance to help others. My goal is to spread financial awareness through this organization and make financial literacy engaging for everyone to learn!",
    photo: "/team-shruthi.jpg",
    photoPosition: "top", // e.g. "top", "center", "bottom", "50% 20%"
  },
];

export default function MeetTheTeam() {
  return (
    <PageTransition className="flex flex-col flex-1 pt-20">
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h1 className="text-5xl font-serif font-bold text-navy mb-6">
              Meet The Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Financial Futures Foundation is driven by a dedicated group of
              young women committed to creating lasting impact.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 bg-muted flex-1 pb-24">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {members.map((member, i) => (
              <FadeIn key={i} delay={Math.min(i * 0.06, 0.5)}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border group hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="aspect-square bg-navy/5 relative flex items-center justify-center border-b border-border overflow-hidden">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: member.photoPosition ?? "top",
                        }}
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-primary/20 text-primary flex items-center justify-center text-3xl font-serif font-bold">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div className="p-6 text-center flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-navy mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      {member.bio}
                    </p>
                    <div className="inline-flex items-center justify-center gap-1 text-xs text-navy/50 font-medium">
                      <MapPin className="w-3 h-3 text-magenta" />
                      {member.state}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
