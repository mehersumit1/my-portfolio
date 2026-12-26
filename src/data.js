// All site content lives here. Empty strings are hidden until you fill them.
export const me = {
  name: 'Sumit Meher', email: 'mehersumit06@email.com',
  github: 'https://github.com/mehersumit1',
  linkedin: 'https://www.linkedin.com/in/sumit-meher-34a8222aa/',
  resume: 'Sumit_Resume.pdf',
  photo: 'profile.png', // e.g. 'profile.jpg' (put the file in public/)
}
export const interests = ['software development', 'artificial intelligence', 'machine learning', 'mobile apps']
export const skills = [
  ['Programming languages', ['Java', 'C', 'Python', 'SQL']],
  ['Frontend', ['React.js', 'Next.js']],
  ['Mobile', ['Flutter', 'Dart']],
  ['Backend', ['Node.js', 'Supabase']],
  ['Databases', ['MongoDB', 'SQL', 'Supabase']],
  ['AI and data', ['Machine learning', 'OCR', 'Data analytics']],
  ['Core computer science', ['Data structures and algorithms', 'Object-oriented programming']],
]
export const projects = [
  { name: 'CollExam', tag: 'College examination management platform', date: 'Oct 2025 – present', repo: '', demo: '', image: '',
    desc: 'A centralised mobile and web platform for managing college examination activities.',
    problem: 'Brings timetables, seating, question papers, results and study resources into one place.',
    built: ['Modules for exam timetables, seating arrangements, previous year papers and study resources', 'Separate Admin and Student panels with role-based access control', 'Secure voting for departmental elections and student governance', 'Result management, notifications and academic resource sharing'],
    tech: ['Flutter', 'Supabase'] },
  { name: 'PillSafe', tag: 'AI-based fake medicine detection', date: 'Feb 2026 – present', repo: '', demo: '', image: '',
    desc: 'An AI-powered medicine verification system that helps identify counterfeit medicines.',
    problem: 'Counterfeit medicines are a health risk. PillSafe checks label information to help verify them.',
    built: ['OCR to extract and analyse medicine label information', 'Machine learning models for medicine classification and validation', 'Scalable backend architecture for healthcare data', 'Public awareness through intelligent medicine verification'],
    tech: ['Python', 'Machine learning', 'OCR', 'MongoDB'] },
  { name: 'AI Public Grievance Resolver', tag: 'Government complaint management', date: 'Apr 2026 – present', repo: '', demo: '', image: '',
    desc: 'An intelligent platform for citizens to register and track complaints.',
    problem: 'Helps authorities categorise, prioritise and follow up on citizen complaints.',
    built: ['AI-based complaint categorisation and prioritisation', 'Real-time status tracking and notifications', 'Dashboards for citizens and government authorities', 'Automated workflows to speed up resolution'],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'AI/ML'] },
]
export const experience = [
  ['Virtual Intern, EduSkills (cohorts 10–15)', 'Completed data analytics and cloud virtual internships, worked on industry-oriented projects, and currently pursuing advanced cohort training.'],
  ['Hackathons', 'Participated in the Pragyantra and Prabal hackathons.'],
  ['Continued learning', 'Completed Red Hat and IoT programmes, and practise data structures and algorithms in Java on LeetCode.'],
]
export const education = [
  ['Aug 2023 – June 2027', 'B.Tech in Computer Science Engineering', 'Dnyanshree Institute of Engineering and Technology, Dr. Babasaheb Ambedkar Technological University (DBATU), Satara', ''],
  ['Aug 2022 – March 2023', 'Higher Secondary (12th)', 'Mumbai', ''], // 4th value: CGPA or percentage
]
export const certs = [['IBM', 'Data Analytics and Front-end Web Development'], ['TCS iON', 'Career Edge: Young Professional'], ['EduSkills', 'AWS IoT Cloud Engineer']]
