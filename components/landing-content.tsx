"use client";
import { FaQuoteLeft } from "react-icons/fa";
import { Avatar } from "@radix-ui/react-avatar";
import { Description } from "@radix-ui/react-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// const testimonials = [
//     {
//         name: 'Joel',
//         avatar: 'J',
//         title: 'Software Engineer',
//         description: "This is the best application I've ever used!",
//       },
//       {
//         name: 'Antonio',
//         avatar: 'A',
//         title: 'Designer',
//         description: 'I use this daily for generating new photos!',
//       },
//       {
//         name: 'Mark',
//         avatar: 'M',
//         title: 'CEO',
//         description:
//           'This app has changed my life, cannot imagine working without it!',
//       },
//       {
//         name: 'Mary',
//         avatar: 'M',
//         title: 'CFO',
//         description:
//           'The best in class, definitely worth the premium subscription!',
//       },
// ];

const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      designation: "Product Manager at TechCorp",
      description: "Working with this team has been an absolute pleasure. Their attention to detail and commitment to excellence is unmatched. I couldn't be happier with the results!",
      avatar: "S"
    },
    {
      id: 2,
      name: "Michael Chen",
      designation: "CEO of Innovation Hub",
      description: "The level of professionalism and creativity they bring to the table is exceptional. They transformed our vision into reality with remarkable precision.",
      avatar: "M"
    },
    {
      id: 3,
      name: "Emma Williams",
      designation: "Marketing Director at GlobalTech",
      description: "I'm thoroughly impressed with their innovative approach and dedication. They exceeded our expectations in every way possible.",
      avatar: "E"
    }
  ];

export const LandingContent = () => {
    return ( 
        // <div className="px-10 pb-20">
        //     <h2 className="text-center text-white text-4xl font-extrabold mb-10">
        //         Testimonials
        //     </h2>
        //     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        //         {testimonials.map((item) => (
        //             <Card key={item.description} className="bg-[#192339] border-none text-white">
        //             <CardHeader>
        //                 <CardTitle className="flex items-center gap-x-2">
        //                     <p className="text-lg">{item.name}</p>
        //                     <p className="text-zinc-400 text-sm">{item.title}</p>
        //                 </CardTitle>
        //                 <CardContent className="pt-4 px-0">
        //                     {item.description}
        //                 </CardContent>
        //             </CardHeader>
        //             </Card>
        //         ))}
        //     </div>
        // </div>
        <div className="px-10 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover why clients love working with us through their testimonials
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-gray-800 rounded-xl border border-gray-700 hover:border-indigo-500 p-6 transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-12 w-12 rounded-full bg-indigo-600 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    {testimonial.avatar}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.designation}</p>
                </div>
              </div>

              <div className="relative">
                <FaQuoteLeft className="text-indigo-600 text-2xl mb-4" aria-hidden="true" />
                <p className="text-gray-300 leading-relaxed text-sm">{testimonial.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
     );
};