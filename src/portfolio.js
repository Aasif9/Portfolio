/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Asif Ali",
  title: "Hi, I'm Asif Ali",
  subTitle: emoji(
    "Product-oriented Android Developer with 2.5+ years of experience building scalable mobile apps using Kotlin and MVVM architecture, with strong AI integration and end-to-end product delivery expertise."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Aasif9",
  linkedin: "https://www.linkedin.com/in/asif-ali9/",
  gmail: "asifalidev9@gmail.com",
  gitlab: "https://leetcode.com/asifali5/",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "ANDROID DEVELOPER BUILDING SCALABLE, PRODUCTION-READY MOBILE APPS",
  skills: [
    emoji(
      "⚡ Build Android apps with Kotlin, MVVM, LiveData/Flow, and clean modular architecture"
    ),
    emoji(
      "⚡ Integrate Firebase, REST APIs, offline storage, and real-time notifications for market-ready products"
    ),
    emoji(
      "⚡ Develop AI-enabled features such as voice-to-task workflows and intelligent productivity tools"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Kotlin",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "C++",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Android",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "SQLite",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MySQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Gradle",
      fontAwesomeClassname: "fas fa-cogs"
    },
    {
      skillName: "Postman",
      fontAwesomeClassname: "fas fa-vial"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Jadavpur University",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "M.Tech in Computer Science Engineering",
      duration: "2023 - 2026"
    },
    {
      schoolName: "Aliah University",
      logo: require("./assets/images/aliahLogo.png"),
      subHeader: "B.Tech in Computer Science Engineering",
      duration: "2018 - 2022"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Android (Kotlin, MVVM, Jetpack)",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend Integration (Firebase, REST APIs)",
      progressPercentage: "85%"
    },
    {
      Stack: "Databases (Room, SQLite, Firestore, MySQL)",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Android Developer",
      company: "Matainja Technologies, Kolkata",
      companylogo: require("./assets/images/programmer.svg"),
      date: "Apr 2024 – Present",
      desc: "Built and shipped scalable Android applications with production reliability for real users.",
      descBullets: [
        "Developed a social commerce platform with Marketplace, Crowdfunding, and Mutual Trade modules, supporting 50K+ active users.",
        "Designed a modular data layer with Retrofit and Room for offline caching, reducing startup time by 40%.",
        "Built a rider delivery application in Kotlin + MVVM with real-time notifications, improving delivery efficiency by 15%."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "Innofied Solutions Pvt Ltd, Kolkata",
      companylogo: require("./assets/images/innofiedLogo.png"),
      date: "Aug 2023 – Dec 2023",
      desc: "Contributed to Android product performance, modernization, and real-time communication features.",
      descBullets: [
        "Optimized performance using Kotlin Coroutines, reducing app launch time by 35%.",
        "Refactored legacy Java code to Kotlin with MVVM, improving scalability and reducing complexity by 20%.",
        "Integrated Firebase Cloud Messaging (FCM) for real-time notifications."
      ]
    },
    {
      role: "Project Engineer Internship",
      company: "Wipro",
      companylogo: require("./assets/images/wr.png"),
      date: "March 2023 – May 2023",
      desc: "Developed interactive and responsive web layouts using HTML, CSS, and JavaScript while improving functionality through debugging and performance optimization by 25%."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on
const bigProjects = {
  title: " Projects",
  subtitle: "Some Android projects I have built",
  projects: [
    {
      image: require("./assets/images/googleAssistant.svg"),
      projectName: "Green Path Finder",
      projectDesc:
        "Android app that suggests healthier walking routes by minimizing pollution exposure using WAQI API, Maps SDK/OSM, and a Dijkstra-based routing strategy.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Aasif9"
        }
      ]
    },
    {
      image: require("./assets/images/jsFramework.svg"),
      projectName: "AI Task Planner",
      projectDesc:
        "Offline-first Kotlin notes app with Room DB and MVVM, enhanced with OpenAI-powered voice note conversion into structured tasks and actionable plans.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Aasif9"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};


const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-8240835756",
  email_address: "asifalidev9@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
