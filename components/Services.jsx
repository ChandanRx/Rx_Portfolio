import { GanttChartSquare, Blocks, Gem } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ServiceData = [
  {
    icon: <Blocks size={68} strokeWidth={0.8} />,
    title: "Full-Stack Web Apps",
    description:
      "End-to-end web applications built with React.js, Next.js, Node.js, and MongoDB with modern state management and responsive UI.",
  },
  {
    icon: <GanttChartSquare size={68} strokeWidth={0.8} />,
    title: "Backend & REST APIs",
    description:
      "Robust RESTful APIs, microservices, and database modeling using Express.js, NestJS, PostgreSQL, MySQL, and Prisma ORM.",
  },
  {
    icon: <Gem size={68} strokeWidth={0.8} />,
    title: "Real-Time & SaaS Platforms",
    description:
      "Scalable platforms featuring real-time chat with Socket.IO, Supabase, Cloudinary asset uploads, and Razorpay payment integration.",
  },
];


const Services = () => {
  return (
    <section className="mb-12 xl:mb-36">
      <div className="max-w-screen-xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold relative w-max flex items-center justify-between gap-x-3 before:bg-[url('/dots-light.svg')] dark:before:bg-[url('/dots-dark.svg')] before:bg-no-repeat before:bg-center before:w-[24px] before:h-[24px] mb-12 xl:mb-24 text-center mx-auto">
          My Services
        </h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 justify-center gap-y-12 xl:gap-y-24 xl:gap-x-8">
          {ServiceData.map((item, index) => (
            <Card
              key={index}
              className="w-full max-w-[424px] bg-white dark:bg-[#121212] dark:border-white/10 dark:shadow-sm h-[300px] flex flex-col justify-center items-center relative text-center " 
            >
              {/* Slightly lower header icon */}
              <CardHeader className="absolute left-1/2 -translate-x-1/2 -top-[48px] text-primary">
                <div className="w-[96px] h-[96px] rounded-full bg-white dark:bg-[#161616] dark:border dark:border-white/10 flex justify-center items-center shadow-md">
                  {item.icon}
                </div>
              </CardHeader>

              <CardContent className="flex flex-col items-center  justify-center text-center px-4 flex-grow">
                <CardTitle className="mb-2 text-xl">{item.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
