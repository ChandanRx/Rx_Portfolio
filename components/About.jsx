import DevImg from "./DevImg";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  User2,
  MailIcon,
  HomeIcon,
  PhoneCall,
  GraduationCap,
  Briefcase,
} from "lucide-react";

const InfoData = [
  { icon: <User2 size={20} />, text: "Chandan Pargi" },
  { icon: <PhoneCall size={20} />, text: "+91 97732 83615" },
  { icon: <MailIcon size={20} />, text: "chandanpargi013@gmail.com" },
  { icon: <GraduationCap size={20} />, text: "B.E. (Information Technology)" },
  { icon: <HomeIcon size={20} />, text: "Ahmedabad, India" },
];

const QualificationData = [
  {
    title: "experience",
    data: [
      {
        company: "Meru Technosoft",
        position: "Fullstack Developer Intern",
        year: "10/2025 – 09/2026",
        location: "Ahmedabad, India",
        description:
          "Developed HelloBooks AI bookkeeping platform with React.js, Node.js, PostgreSQL & Prisma ORM. Built features for HelloGrowth CRM using Supabase, optimized Next.js SEO & APIs.",
      },
      {
        company: "Felix IT Systems",
        position: "Fullstack Developer Trainee",
        year: "03/2025 – 08/2025",
        location: "Ahmedabad, India",
        description:
          "Completed full-stack training across MERN Stack, Vue.js, Next.js, and MySQL. Built responsive UIs and implemented secure RESTful CRUD APIs.",
      },
    ],
  },
  {
    title: "education",
    data: [
      {
        university: "Government Engineering College, Gandhinagar",
        qualification: "Bachelor of Engineering (Information Technology)",
        year: "Graduated: 05/2022",
        location: "Gandhinagar, Gujarat",
        description: "Four-year engineering degree focusing on software engineering, web technologies, database systems, and data structures.",
      },
    ],
  },
];

const SkillCategories = [
  {
    title: "Core & Frontend",
    skills: ["MERN Stack", "React.js", "Next.js", "JavaScript", "TypeScript", "Redux", "Zustand", "HTML5", "CSS3", "REST APIs"],
  },
  {
    title: "Backend & Databases",
    skills: ["Node.js", "Express.js", "NestJS", "MongoDB", "PostgreSQL", "MySQL", "Prisma ORM", "Supabase"],
  },
  {
    title: "Tools & Services",
    skills: ["Cloudinary", "Socket.IO", "Razorpay", "Git", "GitHub", "Tailwind CSS", "Postman", "Agile / Scrum"],
  },
];

const ToolData = [
  { imgPath: "/about/vscode.svg", name: "VS Code" },
  { imgPath: "/about/figma.svg", name: "Figma" },
  { imgPath: "/about/notion.svg", name: "Notion" },
  { imgPath: "/about/wordpress.svg", name: "WordPress" },
];

const About = () => {
  const getData = (arr, title) => arr.find((item) => item.title === title);

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-screen-xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold relative w-max flex items-center justify-between gap-x-3 before:bg-[image:url('/dots-light.svg')] dark:before:bg-[image:url('/dots-dark.svg')] before:bg-no-repeat before:bg-center before:w-[24px] before:h-[24px] mb-10 md:mb-14 text-center mx-auto">
          About Me
        </h2>

        <div className="flex flex-col xl:flex-row gap-y-12">
          <div className="hidden xl:flex flex-1 relative">
            <DevImg
              containerStyles="bg-[url('/about/shape-yl.svg')] dark:bg-[url('/about/shape-dark.svg')] w-[505px] h-[505px] bg-no-repeat relative"
              imgSrc="/hero/hero.png"
            />
          </div>

          <div className="flex-1">
            <Tabs defaultValue="personal">
              <TabsList className="w-full grid xl:grid-cols-3 xl:max-w-[520px] border dark:border-none">
                <TabsTrigger className="w-full" value="personal">Personal Info</TabsTrigger>
                <TabsTrigger className="w-full" value="qualification">Experience & Edu</TabsTrigger>
                <TabsTrigger className="w-full" value="skills">Skills & Tools</TabsTrigger>
              </TabsList>

              <div className="text-base md:text-lg mt-8 md:mt-12">
                {/* Personal Info */}
                <TabsContent value="personal">
                  <div className="text-center xl:text-left">
                    <h3 className="text-2xl md:text-3xl font-semibold mb-4 px-4">MERN Stack Developer</h3>
                    <p className="text-muted-foreground text-base md:text-lg mb-8 font-light max-w-xl px-4 xl:px-0">
                      Experienced MERN Stack Developer with hands-on expertise building full-stack web applications using MongoDB, Express.js, React.js, Node.js, and Next.js. Skilled in NestJS, PostgreSQL, Prisma ORM, Supabase, authentication, and real-time features.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 mb-10 px-4 xl:px-0">
                      {InfoData.map((item, index) => (
                        <div key={index} className="flex items-center gap-x-4">
                          <div className="text-primary">{item.icon}</div>
                          <div className="text-sm md:text-base">{item.text}</div>
                        </div>
                      ))}
                    </div>

                    <div className="px-4 xl:px-0">
                      <div className="text-primary font-medium">Core Stack</div>
                      <div className="border-b border-border my-2"></div>
                      <div className="text-sm md:text-base">React.js | Node.js | Express.js | MongoDB | Next.js | TypeScript</div>
                    </div>
                  </div>
                </TabsContent>

                {/* Qualification */}
                <TabsContent value="qualification">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-semibold mb-6 px-4">My Professional Journey</h3>
                    <div className="grid md:grid-cols-2 gap-y-10 gap-x-6">
                      {["experience", "education"].map((key) => {
                        const section = getData(QualificationData, key);
                        if (!section) return null;
                        return (
                          <div className="flex flex-col gap-y-6 px-4" key={key}>
                            <div className="flex items-center gap-x-2 text-primary text-lg">
                              {key === "experience" ? <Briefcase /> : <GraduationCap />}
                              <span className="capitalize font-semibold">{section.title}</span>
                            </div>
                            <div className="flex flex-col gap-y-8">
                              {section.data.map((item, index) => (
                                <div className="flex gap-x-4 group" key={index}>
                                  <div className="min-h-[110px] w-[1px] bg-border relative">
                                    <div className="w-[10px] h-[10px] rounded-full bg-primary absolute -left-[5px] group-hover:translate-y-[110px] transition-all duration-500"></div>
                                  </div>
                                  <div className="pb-4">
                                    <div className="text-base font-semibold leading-snug">{item.company || item.university}</div>
                                    <div className="text-primary text-sm font-medium mt-0.5">{item.position || item.qualification}</div>
                                    <div className="text-muted-foreground text-xs mt-1">{item.year}</div>
                                    {item.description && (
                                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed max-w-sm">
                                        {item.description}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>

                {/* Skills */}
                <TabsContent value="skills">
                  <div className="text-center xl:text-left px-4">
                    <h3 className="text-2xl md:text-3xl font-semibold mb-6">Technical Skills & Tools</h3>
                    
                    <div className="space-y-6 mb-10">
                      {SkillCategories.map((cat, idx) => (
                        <div key={idx}>
                          <h4 className="text-sm uppercase tracking-wider text-primary font-semibold mb-2">
                            {cat.title}
                          </h4>
                          <div className="flex flex-wrap gap-2 justify-center xl:justify-start">
                            {cat.skills.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-3 py-1.5 rounded-full text-xs md:text-sm font-medium bg-muted/80 dark:bg-muted text-foreground border border-border"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="text-sm uppercase tracking-wider text-primary font-semibold mb-3">
                        Design & Dev Tools
                      </h4>
                      <div className="flex gap-6 justify-center xl:justify-start items-center">
                        {ToolData.map((item, index) => (
                          <div key={index} className="flex flex-col items-center gap-1 group">
                            <Image
                              src={item.imgPath}
                              width={38}
                              height={38}
                              alt={item.name}
                              priority
                              className="transition-transform group-hover:scale-110"
                            />
                            <span className="text-[11px] text-muted-foreground">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
