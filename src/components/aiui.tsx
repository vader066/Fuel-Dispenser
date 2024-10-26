// import React from 'react';
// import { 
//   Github, 
//   Linkedin, 
//   Twitter, 
//   Code2, 
//   Database, 
//   Layout, 
//   Server, 
//   Terminal,
//   Cpu,
//   Globe,
//   Mail
// } from 'lucide-react';

// function SkillCard({ icon: Icon, title, items }: { icon: React.ElementType, title: string, items: string[] }) {
//   return (
//     <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//       <div className="flex items-center gap-3 mb-4">
//         <Icon className="w-6 h-6 text-indigo-600" />
//         <h3 className="font-bold text-lg text-gray-800">{title}</h3>
//       </div>
//       <div className="flex flex-wrap gap-2">
//         {items.map((item) => (
//           <span 
//             key={item}
//             className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
//           >
//             {item}
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// }

// function App() {
//   const skills = [
//     {
//       icon: Code2,
//       title: "Languages",
//       items: ["TypeScript", "JavaScript", "Python", "Go", "Rust"]
//     },
//     {
//       icon: Layout,
//       title: "Frontend",
//       items: ["React", "Next.js", "Tailwind CSS", "Vue", "Redux"]
//     },
//     {
//       icon: Server,
//       title: "Backend",
//       items: ["Node.js", "Express", "NestJS", "Django", "FastAPI"]
//     },
//     {
//       icon: Database,
//       title: "Databases",
//       items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"]
//     },
//     {
//       icon: Terminal,
//       title: "DevOps",
//       items: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"]
//     },
//     {
//       icon: Cpu,
//       title: "Tools",
//       items: ["Git", "VS Code", "Vim", "Postman", "Figma"]
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
//       {/* Hero Section */}
//       <div className="container mx-auto px-4 py-20">
//         <div className="max-w-4xl mx-auto text-center mb-20">
//           <div className="mb-8">
//             <img 
//               src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces"
//               alt="Developer Profile"
//               className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg border-4 border-white"
//             />
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
//               Alex Thompson
//             </h1>
//             <h2 className="text-xl text-indigo-600 font-semibold mb-6">
//               Full Stack Developer & DevOps Engineer
//             </h2>
//             <p className="text-gray-600 text-lg leading-relaxed mb-8">
//               Passionate about building scalable applications and creating exceptional user experiences. 
//               With 8+ years of experience in full-stack development, I specialize in React, Node.js, 
//               and cloud technologies.
//             </p>
            
//             {/* Social Links */}
//             <div className="flex justify-center gap-4">
//               {[
//                 { icon: Github, href: "#", label: "GitHub" },
//                 { icon: Linkedin, href: "#", label: "LinkedIn" },
//                 { icon: Twitter, href: "#", label: "Twitter" },
//                 { icon: Globe, href: "#", label: "Website" },
//                 { icon: Mail, href: "#", label: "Email" }
//               ].map(({ icon: Icon, href, label }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   className="p-2 text-gray-600 hover:text-indigo-600 transition-colors"
//                   aria-label={label}
//                 >
//                   <Icon className="w-6 h-6" />
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Skills Grid */}
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
//             Skills & Technologies
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {skills.map((skill) => (
//               <SkillCard key={skill.title} {...skill} />
//             ))}
//           </div>
//         </div>

//         {/* Work Experience */}
//         <div className="max-w-4xl mx-auto mt-20">
//           <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
//             Work Experience
//           </h2>
//           <div className="space-y-8">
//             {[
//               {
//                 role: "Senior Full Stack Developer",
//                 company: "TechCorp Solutions",
//                 period: "2020 - Present",
//                 description: "Leading development of cloud-native applications and microservices architecture."
//               },
//               {
//                 role: "DevOps Engineer",
//                 company: "Innovation Labs",
//                 period: "2018 - 2020",
//                 description: "Implemented CI/CD pipelines and managed cloud infrastructure for large-scale applications."
//               },
//               {
//                 role: "Frontend Developer",
//                 company: "Creative Digital",
//                 period: "2016 - 2018",
//                 description: "Developed responsive web applications using React and modern frontend technologies."
//               }
//             ].map((job) => (
//               <div key={job.role} className="bg-white rounded-xl p-6 shadow-lg">
//                 <h3 className="font-bold text-xl text-gray-800">{job.role}</h3>
//                 <div className="text-indigo-600 font-medium mb-2">{job.company}</div>
//                 <div className="text-gray-500 text-sm mb-3">{job.period}</div>
//                 <p className="text-gray-600">{job.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App