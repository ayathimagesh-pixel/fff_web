import { PageTransition, FadeIn } from "@/components/PageTransition";
import { MapPin, ExternalLink } from "lucide-react";

type Member = {
  name: string;
  role: string;
  initials: string;
  state: string;
  bio: string;
  photo: string;
  photoPosition: string;
  link?: string;
};

const members: Member[] = [
  {
    name: "Annika Jivrajani",
    role: "Co-Founder/CEO",
    initials: "A",
    state: "New Jersey",
    bio: "",
    photo: "/team-anaika.jpeg",
    photoPosition: "50% 40%",
  },
  {
    name: "Ayathi Magesh",
    role: "Co-Founder/CEO",
    initials: "A",
    state: "New Jersey",
    bio: "",
    photo: "/team-ayathi.jpeg",
    photoPosition: "50% 35%",
  },
  {
    name: "Medha Mullapudi",
    role: "Curriculum Team",
    initials: "M",
    state: "Maryland",
    bio: "I joined the Financial Futures Foundation because I’m passionate about teaching youth about financial literacy and believe it’s an essential skill that everyone should have. I also strongly believe in advocating for and empowering women in business. These values are at the heart of the Financial Futures Foundation, which is why I was excited to get involved.",
    photo: "/team-medha.jpeg",
      photoPosition: "50% 100%",
  },
  {
    name: "Sophia Wong",
    role: "Editorial Team",
    initials: "SW",
    state: "New Jersey",
    bio: "I joined FFF to help others build the knowledge and confidence needed to make financial decisions and create a strong future. I currently edit videos and interviews that are posted to share useful financial knowledge and inspire others.",
    photo: "/team-sophia.jpg",
    link: "https://sites.google.com/view/sophiawong/home",
    photoPosition: "center",
  },
  {
    name: "Sana Shenoy",
    role: "Curriculum Team",
    initials: "SS",
    state: "Maryland",
    bio: "I joined FFF to help make financial education more accessible and engaging for students. I created and designed the FFF website and am also part of the AI Team, where I help develop our curriculum.",
    photo: "/team-sana.jpg",
    photoPosition: "top",
  },
  {
    name: "Abhigya Sarmah",
    role: "Curriculum Team",
    initials: "A",
    state: "Maryland",
    bio: "I joined Financial futures foundation to help spread financial literacy among youth, as it is not covered in schools as much as it should be. I also strongly believe in women empowerment and inspiring young girls to go in to business.",
    photo: "/team-abhigya.jpeg",
    link: "https://canva.link/myb6yc3vzp8b60p",
    photoPosition: "top",
  },
  {
    name: "Garline Loyola",
    role: "Creative Team",
    initials: "GL",
    state: "New Jersey",
    bio: "I use my passions for art, learning, and community building to help support FFF's mission to empower women. I look forward to seeing our community learn, grow, and inspire one another.",
    photo: "/team-garline.jpg",
    link: "https://app.notion.com/p/My-Portfolio-dfef657e06a582c8b02e814c792901a1",
    photoPosition: "center",
  },
  {
    name: "Maya Bhate",
    role: "Curriculum Team",
    initials: "MB",
    state: "Florida",
    bio: "I joined FFF to help make financial education more accessible while supporting women in business. As a part of the Finance and AI Team, I research and develop curriculum that teaches financial literacy to youth.",
    photo: "/team-maya.jpg",
    photoPosition: "top",
  },
  {
    name: "Miki Li",
    role: "Curriculum Team",
    initials: "ML",
    state: "Connecticut",
    bio: "I primarily joined FFF because I just love helping out, and research to me is really fun. I think it's really important for young people to be educated, and I believe that financial literacy is one of the most important skills young people can develop.",
    photo: "/team-miki.jpg",
    link: "https://sites.google.com/view/miki-fff-portfolio/home",
    photoPosition: "top",
  },
  {
    name: "Emma Speeney",
    role: "Social Media",
    initials: "ES",
    state: "New Jersey",
    bio: "I joined FFF because as a woman in business, I've seen firsthand how little we are recognized, and want to amplify female voices while teaching the younger generation. I help run the social media and creative aspect of the financial curriculum for FFF.",
    photo: "/team-emma.jpg",
    link: "https://www.canva.com/design/DAHSxgKQuNI/d0pBr2iDBN81PSDc4-AgAA/view?utm_content=DAHSxgKQuNI&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h972a15dd38",
    photoPosition: "top",
  },
  {
    name: "Ria Kalra",
    role: "Creative Team",
    initials: "RK",
    state: "New Jersey",
    bio: "I joined FFF because I want to help others deepen their understanding of finance and develop the knowledge needed to make informed financial decisions. As a member of the Creative Team, I contribute by creating engaging content and helping spread the organization's mission.",
    photo: "/team-ria.jpg",
    link: "https://sites.google.com/view/ria-fff/home",
    photoPosition: "top",
  },
  {
    name: "Arshya Aggarwal",
    role: "Curriculum Team",
    initials: "AA",
    state: "New Jersey",
    bio: "I joined FFF because I am passionate about educating youth about financial literacy, as I believe it is an essential skill that everyone should have. I strongly believe in advocating for and empowering women in business settings, values that are at the core of the Financial Futures Foundation.",
    photo: "/team-arshya.jpg",
    link: "https://docs.google.com/presentation/d/1UzGxXxoY0mKuNrilGw4H4Sm2eRzeVwTsUUqBWzKSSCI/edit?usp=sharing",
    photoPosition: "center",
  },
  {
    name: "Shruthi Sridhar",
    role: "Curriculum Team",
    initials: "SS",
    state: "New Jersey",
    bio: "I joined FFF so I can make a difference in the community and use my knowledge of finance to help others. My goal is to spread financial awareness through this organization and make financial literacy engaging for everyone to learn!",
    photo: "/team-shruthi.jpg",
    link: "https://sites.google.com/view/fffportfolio-shruthi/home",
    photoPosition: "top",
  },
  {
    name: "Amrutha Giri",
    role: "Curriculum Team",
    initials: "AG",
    state: "Massachusetts",
    bio: "I joined FFF because I care about making financial literacy more accessible to young people. I really admire how FFF advocates for teen financial literacy and also gives women in business a platform to share their stories and showing young women that they can pursue careers in business themselves.",
    photo: "/team-amrutha.jpeg",
    link: "https://sites.google.com/view/amruthagiri/about-me",
    photoPosition: "top",
  },
  {
    name: "Aminah E. Harmon",
    role: "Curriculum Team",
    initials: "AEH",
    state: "Missouri",
    bio: "I joined FFF because I really liked the idea of empowering female youth leaders. Growing up surrounded by strong female businesswomen in my family has always inspired me to become one myself. I really can't wait to have FFF become an avenue for me to encourage that in other girls and support the belief that as a woman they can thrive in leadership positions.",
    photo: "/team-aminah.jpeg",
    link: "https://sites.google.com/view/a-harmon-portfolio/home",
    photoPosition: "top",
  },
  {
    name: "Fiona Lin",
    role: "Curriculum Team",
    initials: "FL",
    state: "New Jersey",
    bio: "I joined FFF because I want to share the finance knowledge I have with others and am currently pursuing business in the future. I think financial literacy is an important skill that every student should have, and I want to help make it easier and more interesting to learn for students. I also hope to contribute my ideas and gain leadership experience while making a positive impact through FFF.",
     photo: "/team-fiona.jpeg",
     link: "https://sites.google.com/view/fionalinsportfolio/home",
      photoPosition: "50% 35%",
  },
  {
    name: "Emily Chen",
    role: "Curriculum Team",
    initials: "EC",
    state: "New Jersey",
    bio: "I joined the Financial Futures Foundation to gain more experience in marketing. I hope to spread awareness of this foundation and reach more students who are interested in learning about finance. I want to share the finance knowledge I have with others and am currently pursuing business in the future. I think financial literacy is an important skill that every student should have, and I want to help make it easier and more interesting to learn for students. I also hope to contribute my ideas and gain leadership experience while making a positive impact through FFF.",
    photo: "/team-emily.jpeg",
     photoPosition: "40% 4%",
  },
  {
    name: "Tanvi Bhandary",
    role: "Curriculum Team",
    initials: "TB",
    state: "New Jersey",
    bio: "I joined Financial Futures Foundation because I believe that financial literacy is an important life skill that students should understand from a young age. I’m excited to help make learning about money something that feels practical, approachable, and useful for students!",
    photo: "/team-tanvi.jpeg",
    link: "https://sites.google.com/view/tanvibhandary-fffportfolio?usp=sharing",
    photoPosition: "top",
  },
  // {
  //   name: "Maryam Hadi",
  //   role: "Curriculum Team",
  //   initials: "MH",
  //   state: "California",
  //   bio: "I joined the Financial Futures Foundation to gain more experience, help others, and have the opportunity to share my ideas. I also want to learn more about leadership, teamwork, and different areas of finance, since I’m interested in studying finance in the future. I’m excited to grow my skills, learn new things, and make a positive impact through FFF.",
    // photo: "/team-arshya.jpg",
    // link: "https://docs.google.com/presentation/d/1UzGxXxoY0mKuNrilGw4H4Sm2eRzeVwTsUUqBWzKSSCI/edit?usp=sharing",
    // photoPosition: "center",
  // },
  // {
  //   name: "Michelle",
  //   role: "Curriculum Team",
  //   initials: "M",
  //   state: "Texas",
  //   bio: "I joined FFF because I am eager to teach others about financial skills while learning myself and serving my community!",
  //   photo: "",
  //   photoPosition: "top",
  // },
  {
    name: "Alina Giri",
    role: "Curriculum Team",
    initials: "AG",
    state: "Lalitpur, Nepal",
    bio: "I joined FFF because I am eager to teach others about financial skills. I have always had a keen interest in finance, business and management. Discovering FFF and witnessing the work they have done compelled me to be part of the effort. With strong desire I want to contribute in any way possible.",
    photo: "/team-alina.jpeg",
     photoPosition: "50% 35%",
  },
  {
    name: "Athena Malhotra",
    role: "Curriculum Team",
    initials: "AM",
    state: "New Jersey",
    bio: "I joined FFF because I am eager to teach others about financial skills while learning myself and serving my community!",
    photo: "/team-athena.jpeg",
    photoPosition: "top",
  },
  {
    name: "Ameila Hayathi",
    role: "Curriculum Team",
    initials: "AH",
    state: "Chennai, India",
    bio: "I joined FFF to help other amazing women discover their own potential and make their life their own instead of being oppressed by social constraints.",
    photo: "/team-ameila.jpeg",
    photoPosition: "top",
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
                        src={member.photo || '/placeholder-team.svg'}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: member.photoPosition ?? "center",
                        }}
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-primary/20 text-primary flex items-center justify-center text-3xl font-serif font-bold">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div className="p-6 text-center flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
                    <p className="text-sm font-bold text-primary uppercase tracking-wider mb-3">{member.role}</p>
                    {member.link && (
                      <div className="mb-3">
                        <a
                          href={member.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy text-white text-sm font-medium hover:bg-navy/90 transition"
                          aria-label={`${member.name} portfolio`}
                        >
                          <ExternalLink className="w-4 h-4" />
                          Portfolio
                        </a>
                      </div>
                    )}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{member.bio}</p>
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
