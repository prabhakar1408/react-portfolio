const logotext = "PRABHAKAR";
const meta = {
    title: "Prabhakar Jha",
    description: "I'm Prabhakar Jha, B.Tech CSE student passionate about backend development, scalable systems, and full-stack applications",
};

const introdata = {
    title: "I'm Prabhakar Jha",
    animated: {
        first: "I'm a Backend Developer",
        second: "I build Full Stack Applications",
        third: "I create scalable systems",
    },
    description: "Enthusiastic and detail-oriented B.Tech (CSE, 3rd Year) student with strong foundations in DSA, OS, DBMS, OOP, and CN. Passionate about backend development, scalable systems, and full-stack applications.",
    your_img_url: "/prapic.jpg",
};

const dataabout = {
    title: "About Me",
    aboutme: "I'm a B.Tech (CSE, 3rd Year) student at Gurukula Kangri (Deemed University) with a CGPA of 7.5/10. I have hands-on experience in React.js, Node.js, and REST API development. I'm certified in Cloud Computing (IBM) and Software DEvelopment intern at YugaYatra retail company. I'm passionate about building scalable backend systems and creating full-stack applications that solve real-world problems.",
};
const worktimeline = [{
    jobtitle: "B.Tech in Computer Science & Engineering",
    where: "Gurukula Kangri (Deemed University)",
    date: "2023 - 2027 (ongoing)",
},
{
    jobtitle: "CBSE Class XII",
    where: "SSVM, Meerut",
    date: "2022 (69%)",
},
{
    jobtitle: "CBSE Class X",
    where: "SSVM, Meerut",
    date: "2020 (79%)",
},
];

const skills = [{
    name: "JavaScript",
    value: 85,
},
{
    name: "Python",
    value: 80,
},
{
    name: "React.js",
    value: 75,
},
{
    name: "Node.js",
    value: 80,
},
{
    name: "MongoDB",
    value: 75,
},
{
    name: "DSA",
    value: 80,
},
{
    name: "Java",
    value: 70,
},
{
    name: "C++",
    value: 75,
},
];

const services = [{
    title: "Backend Development",
    description: "Building robust and scalable backend systems using Node.js, Express, MongoDB, and REST APIs with JWT authentication.",
},
{
    title: "Full Stack Applications",
    description: "Developing end-to-end web applications using React.js for frontend and Node.js for backend with seamless integration.",
},
{
    title: "Database Design",
    description: "Designing efficient database schemas, implementing indexing strategies, and working with MongoDB, MySQL, and SQLite.",
},
];

const dataportfolio = [{
    img: "https://cdn.pixabay.com/photo/2018/06/27/07/45/college-student-3500990_1280.jpg",
    description: "",
    link: "https://shreyatutor.vercel.app",
},
    , {
    img: "https://imgs.search.brave.com/AQi2lNbLoo2KqU4Q_LseZkFJ2NVAoaFY0mMpEZJDdzU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1Lzg1LzUwLzQ2/LzM2MF9GXzU4NTUw/NDY1Ml9teDJFNXpZ/M1NaeE9FOXlqdUhB/clVJTVdGd2VBZ0hZ/Ni5qcGc",
    description: "",
    link: "https://freshora.netlify.app/",
}
];

const contactConfig = {
    YOUR_EMAIL: "Prabhakarjha1408@gmail.com",
    YOUR_FONE: "+91 7417963162",
    description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out to me.",
    // EmailJS Configuration - Send emails directly from frontend using your Gmail
    // Setup instructions:
    // 1. Go to https://www.emailjs.com/ and create a free account
    // 2. Add Gmail service: Email Services > Add New Service > Gmail
    // 3. Connect your Gmail account (prabhakarjha1408@gmail.com)
    // 4. Create two email templates:
    //    - Template 1 (Notification): Send to yourself when form is submitted
    //    - Template 2 (Thank You): Send to the customer as confirmation
    // 5. Copy your Service ID, Template IDs, and Public Key
    // 6. Paste them below
    EMAILJS_SERVICE_ID: "service_hbnb4xi", // Your EmailJS Service ID
    EMAILJS_TEMPLATE_ID_NOTIFICATION: "template_47ly25t", // Template ID for notification email to you
    EMAILJS_TEMPLATE_ID_THANKYOU: "template_u9hqdww", // Template ID for thank you email to customer
    EMAILJS_PUBLIC_KEY: "7xG5io0PxMtY8iUsh", // Your EmailJS Public Key
};

const socialprofils = {
    github: "https://github.com/prabhakar1408",
    facebook: "https://www.facebook.com/share/17m4gg2RDL/",
    linkedin: "https://linkedin.com/in/prabhakarjha2",
    instagram: "https://www.instagram.com/prabhakar__jha?igsh=MXQ1NmU2M21ldTg1ag==",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};