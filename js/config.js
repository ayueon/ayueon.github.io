// Edit this file to change the site's own content. Nothing here is fetched from GitHub.
export const CONFIG = {
  user: "ayueon",
  identity: "Engineering Student",
  location: "India",
  tagline: "FUTURE IS NATURE",
  intro: "I'm interested in exploring the intersection of software, electronics and intelligent systems. I enjoy turning ideas into functional prototypes, experimenting with hardware and developing practical applications of AI.",
  interests: ["Artificial Intelligence", "Electronics", "Embedded Systems"],
  currently: "Building things and experimenting.",
  education: ["Engineering Student"],   // add degree / institution here
  achievements: [],                      // add real achievements here; left empty on purpose
  social: [],                            // e.g. { label: "LinkedIn", url: "https://..." }
  projects: [
    { n: "01", title: "AQI Prediction System", desc: "Machine-learning-based air quality prediction using historical environmental data.", tech: ["Python", "Pandas", "Random Forest", "Jupyter"], match: ["aqi", "air-quality"] },
    { n: "02", title: "Heavy Metal Water Detection", desc: "Exploring portable electrochemical sensing for detecting heavy metals in water.", tech: ["ESP32", "Sensors", "Embedded Systems", "IoT"], match: ["heavy", "water"] },
    { n: "03", title: "Digital Inclinometer", desc: "ESP32-based digital inclinometer using motion sensing and a browser-based interface.", tech: ["ESP32", "MPU6050", "HTML", "JavaScript"], match: ["inclinometer", "mpu6050"] },
    { n: "04", title: "Electronics R&D", desc: "Experiments involving microcontrollers, circuit design, PCB development and hardware prototyping.", tech: ["KiCad", "Arduino", "Embedded C++", "Electronics"], match: ["electronics", "pcb", "kicad"] }
  ],
  // [label, skillicons.dev id or null]
  tech: {
    "Programming languages": [["Python","py"],["C","c"],["C++","cpp"],["JavaScript","js"],["SQL","sqlite"]],
    "Embedded systems": [["Arduino","arduino"],["Raspberry Pi","raspberrypi"],["ESP32",null],["IoT",null]],
    "Electronics": [["KiCad",null],["PCB design",null],["Sensors",null],["Instrumentation",null]],
    "AI and machine learning": [["NumPy","numpy"],["Pandas","pandas"],["Scikit-learn","sklearn"],["Jupyter","jupyter"]],
    "Web development": [["HTML","html"],["CSS","css"],["JavaScript","js"]],
    "Tools and software": [["Git","git"],["GitHub","github"],["VS Code","vscode"],["Linux","linux"]]
  }
};
