// Global event listener for the Explore button
document.getElementById("learnMoreBtn").addEventListener("click", () => {
  showCourses();
});

// Global variables for quiz state
let currentQuizCourse = null;
let currentQuestionIndex = 0;
let score = 0;

// Helper function to manage the body class for CSS state
function toggleDynamicView(isActive) {
    if (isActive) {
        document.body.classList.add('content-active');
    } else {
        document.body.classList.remove('content-active');
    }
}

// Make Home link always load the initial landing page (clearing the content)
document.getElementById("homeLink").addEventListener("click", (e) => {
  e.preventDefault(); 
  document.getElementById("content").innerHTML = ''; // CLEARS CONTENT to show static homepage sections
  selectedCourse = null; 
  currentQuizCourse = null; // Reset quiz state
  toggleDynamicView(false); // Hide dynamic content, show static home
});

// Full course data (Make sure to replace videoUrl links)
const courses = [
  { 
    id: 1, 
    category: "Programming",
    title: "Web Development", 
    description: "Learn HTML, CSS, and JS to build interactive websites. The foundational skills for the digital world.",
    // This is a placeholder video that is known to allow embedding
    videoUrl: "https://www.youtube.com/watch?v=kAiX0itnonM", 
    topics: [
      "Topic 1: HTML Structure and Semantics",
      "Topic 2: CSS Layout (Flexbox & Grid)",
      "Topic 3: JavaScript Basics (Variables & Loops)",
      "Topic 4: DOM Manipulation & Event Handling"
    ],
    quiz: [
        { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<title>"], answer: "<h1>" },
        { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Control Style System"], answer: "Cascading Style Sheets" },
        { question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg"], answer: "background-color" },
        { question: "In JavaScript, how do you declare a constant variable?", options: ["var", "let", "const", "variable"], answer: "const" },
        { question: "Which selector targets an element's ID?", options: [".class", "#id", "element", "*"], answer: "#id" }
    ]
  },
  { 
    id: 2, 
    category: "ICT Basics",
    title: "Cyber Security", 
    description: "Learn encryption, threat modeling, and ethical hacking. Protect digital assets and network infrastructure.",
    // This is a placeholder video that is known to allow embedding
    videoUrl: "https://youtu.be/s19BxFpoSd0?si=qmBGjfaQ9xHHhdLd", 
    topics: [
      "Topic 1: Introduction to Threat Modeling",
      "Topic 2: Network Security Fundamentals",
      "Topic 3: Penetration Testing Basics",
      "Topic 4: Essential Cryptography Concepts"
    ],
    quiz: [
        { question: "What is phishing?", options: ["A form of DDoS attack", "A technique to steal personal data", "A type of network firewall", "A secure encryption protocol"], answer: "A technique to steal personal data" },
        { question: "Which is a common type of malware?", options: ["Router", "Trojan Horse", "Firewall", "Modem"], answer: "Trojan Horse" },
        { question: "Encryption is the process of:", options: ["Hiding messages in images", "Converting readable data into unreadable code", "Blocking network traffic", "Detecting intruders"], answer: "Converting readable data into unreadable code" },
        { question: "A DDoS attack aims to:", options: ["Steal data", "Shut down a website/server", "Install malware", "Phish credentials"], answer: "Shut down a website/server" },
        { question: "What is a strong password requirement?", options: ["It should be your name", "It should be short", "It should use dictionary words", "It should contain mixed characters (symbols, numbers, cases)"], answer: "It should contain mixed characters (symbols, numbers, cases)" }
    ]
  },
  { 
    id: 3, 
    category: "Programming",
    title: "Full Stack Development", 
    description: "Master both frontend and backend development to build complete applications.",
    videoUrl: "https://youtu.be/LzMnsfqjzkA?si=1huKKG274D-rwtMc", // Placeholder
    topics: [
      "Module 1: Advanced Frontend Frameworks (React/Vue)",
      "Module 2: Server-Side Programming with Node.js and Express",
      "Module 3: REST APIs and Data Handling",
      "Module 4: Database Integration (MongoDB/PostgreSQL)"
    ],
    quiz: [
        { question: "Which database type is typically used for managing unstructured data?", options: ["SQL", "NoSQL", "MySQL", "PostgreSQL"], answer: "NoSQL" },
        { question: "What is the primary role of an API?", options: ["Styling a webpage", "Connecting different software systems", "Compiling code", "Managing user login"], answer: "Connecting different software systems" },
        { question: "Which HTTP method is typically used to CREATE new data?", options: ["GET", "PUT", "POST", "DELETE"], answer: "POST" },
        { question: "What is 'State' in frontend development?", options: ["The server location", "Data that changes over time", "A fixed background color", "The operating system"], answer: "Data that changes over time" },
        { question: "Which of these is a backend technology?", options: ["HTML", "React", "Node.js", "CSS"], answer: "Node.js" }
    ]
  },
  { 
    id: 4, 
    category: "Web Design",
    title: "UI/UX Design", 
    description: "Design beautiful, user-friendly interfaces with a focus on user experience research.",
    videoUrl: "https://youtu.be/c9Wg6Cb_YlU?si=xgULw-HQfzbUi8qx", // Placeholder
    topics: [
      "Lesson 1: User Research and Personas",
      "Lesson 2: Wireframing and Prototyping (Figma/Sketch)",
      "Lesson 3: Information Architecture",
      "Lesson 4: Building and Maintaining Design Systems"
    ],
    quiz: [
        { question: "What is the main purpose of a 'Wireframe'?", options: ["Adding final graphics", "Testing color schemes", "Outlining structure and layout", "Writing code"], answer: "Outlining structure and layout" },
        { question: "UX stands for:", options: ["User Exchange", "Unified Experience", "User Experience", "Universal XML"], answer: "User Experience" },
        { question: "What is a 'Persona' in UX design?", options: ["A legal document", "A fictional representation of a target user", "The CEO of the company", "A marketing survey"], answer: "A fictional representation of a target user" },
        { question: "Which tool is commonly used for prototyping digital interfaces?", options: ["CorelDraw", "Figma", "Terminal", "Excel"], answer: "Figma" },
        { question: "What is 'A/B Testing'?", options: ["Testing two different user groups simultaneously", "Comparing two versions of a design element", "Testing only accessibility", "Testing the speed of a website"], answer: "Comparing two versions of a design element" }
    ]
  },
  { 
    id: 5, 
    category: "Graphics",
    title: "Graphic Design (Photoshop)", 
    description: "Master digital image manipulation and composition for professional visual assets.",
    videoUrl: "https://youtu.be/hxB2ju_fvZI?si=Mj-ml0iU0gbg-cNu", // Placeholder
    topics: [
      "Section 1: Workspace and Layer Management",
      "Section 2: Selections and Masking Techniques",
      "Section 3: Photo Retouching and Restoration",
      "Section 4: Color Grading and Composition"
    ],
    quiz: [
        { question: "What does the term 'Raster' primarily refer to?", options: ["Vector graphics", "Image resolution", "Pixel-based images", "Drawing shapes"], answer: "Pixel-based images" },
        { question: "What is the purpose of a 'Layer Mask' in Photoshop?", options: ["To permanently delete pixels", "To hide or show parts of a layer non-destructively", "To add text effects", "To change file format"], answer: "To hide or show parts of a layer non-destructively" },
        { question: "What is the standard color mode for printing?", options: ["RGB", "HSB", "CMYK", "Grayscale"], answer: "CMYK" },
        { question: "Which Photoshop tool is best for removing dust spots and blemishes from a photo?", options: ["Brush Tool", "Crop Tool", "Spot Healing Brush Tool", "Pen Tool"], answer: "Spot Healing Brush Tool" },
        { question: "What is 'DPI' a measurement of?", options: ["Image size in centimeters", "Digital Photo Integrity", "Dots Per Inch (print resolution)", "Screen brightness"], answer: "Dots Per Inch (print resolution)" }
    ]
  },
  { 
    id: 6, 
    category: "Graphics",
    title: "Graphic Design (CorelDraw)", 
    description: "Learn vector graphics creation and professional layout for print and digital media.",
    videoUrl: "https://youtu.be/gBX6t60ig_w?si=HwiMsFxIfERkSeNF", // Placeholder
    topics: [
      "Chapter 1: Understanding Vector vs. Raster Graphics",
      "Chapter 2: Working with Shapes and Bézier Tools",
      "Chapter 3: Text Formatting and Typography",
      "Chapter 4: Preparing Files for Print and Web"
    ],
    quiz: [
        { question: "What is the key advantage of a vector graphic?", options: ["Better photo realism", "Smaller file size", "Scalability without quality loss", "Faster loading speed"], answer: "Scalability without quality loss" },
        { question: "What is a Bézier tool used for?", options: ["Editing photo exposure", "Creating smooth, curved lines", "Adding filters", "Exporting files"], answer: "Creating smooth, curved lines" },
        { question: "Which file format is best for transferring vector designs?", options: ["JPG", "PNG", "AI/EPS/SVG", "GIF"], answer: "AI/EPS/SVG" },
        { question: "What is a 'Node' in CorelDraw?", options: ["A layer group", "A point on a line or curve that can be edited", "A preset effect", "A color palette"], answer: "A point on a line or curve that can be edited" },
        { question: "What is 'Kerning' in typography?", options: ["The spacing between lines", "The spacing between characters/letters", "The size of the font", "The font style"], answer: "The spacing between characters/letters" }
    ]
  },
  { 
    id: 7, 
    category: "Graphics",
    title: "Illustration", 
    description: "Develop skills in digital painting, concept art, and character design.",
    videoUrl: "https://youtu.be/Ib8UBwu3yGA?si=hlbAsG3Bagdtuzp-", // Placeholder
    topics: [
      "Unit 1: Fundamentals of Perspective and Anatomy",
      "Unit 2: Digital Painting Techniques (Brushes and Textures)",
      "Unit 3: Character Concept and Design Flow",
      "Unit 4: Lighting, Shadow, and Mood Creation"
    ],
    quiz: [
        { question: "In art, 'Anatomy' primarily helps the illustrator with:", options: ["Color schemes", "Realistic drawing of human and animal forms", "Abstract art creation", "File compression"], answer: "Realistic drawing of human and animal forms" },
        { question: "What is 'Hatching' used for in drawing?", options: ["Adding color saturation", "Creating mood lighting", "Building value and shading using parallel lines", "Defining the horizon line"], answer: "Building value and shading using parallel lines" },
        { question: "The vanishing point is essential for which technique?", options: ["Symmetry", "Perspective drawing", "Color blending", "Texture mapping"], answer: "Perspective drawing" },
        { question: "What does 'Hue' refer to?", options: ["The lightness of a color", "The purity of a color", "The actual name of a color (e.g., red, blue)", "The color saturation"], answer: "The actual name of a color (e.g., red, blue)" },
        { question: "In digital art, what is 'A Clipping Mask'?", options: ["A tool for cropping photos", "A way to restrict one layer's visibility to the contents of another", "A type of brush", "A frame for the canvas"], answer: "A way to restrict one layer's visibility to the contents of another" }
    ]
  },
  { 
    id: 8, 
    category: "ICT Basics",
    title: "Data Science", 
    description: "Analyze data, build models, and visualize insights with Python and related libraries.",
    videoUrl: "https://youtu.be/ua-CiDNNj30?si=4XySFnMlOo6eio9H", // Placeholder
    topics: [
      "Module 1: Python for Data Analysis (Pandas, NumPy)",
      "Module 2: Data Visualization with Matplotlib and Seaborn",
      "Module 3: Introduction to Machine Learning",
      "Module 4: Practical Data Wrangling and Cleaning"
    ],
    quiz: [
        { question: "Which Python library is primarily used for efficient numerical operations and arrays?", options: ["Pandas", "Matplotlib", "NumPy", "Seaborn"], answer: "NumPy" },
        { question: "What is 'Data Wrangling'?", options: ["Generating random data", "The process of cleaning and transforming raw data", "Creating a database index", "Writing an SQL query"], answer: "The process of cleaning and transforming raw data" },
        { question: "Which type of chart is best for showing correlation between two variables?", options: ["Bar Chart", "Pie Chart", "Scatter Plot", "Line Chart"], answer: "Scatter Plot" },
        { question: "In Machine Learning, what is 'Training Data' used for?", options: ["Testing the final model", "Feeding the model to learn patterns", "Generating documentation", "Calculating the server load"], answer: "Feeding the model to learn patterns" },
        { question: "What is a 'Dataset'?", options: ["A single column of numbers", "A collection of related data points", "A programming function", "A server backup file"], answer: "A collection of related data points" }
    ]
  },
  { 
    id: 9, 
    category: "Programming",
    title: "Mobile App Development", 
    description: "Build native and cross-platform apps for iOS and Android using modern frameworks.",
    videoUrl: "https://youtu.be/blKkRoZPxLc?si=-Arft7MzoGKi8hH8", // Placeholder
    topics: [
      "Part 1: Introduction to Flutter/React Native",
      "Part 2: State Management and Routing",
      "Part 3: Working with APIs and External Data",
      "Part 4: Deployment to App Store and Google Play"
    ],
    quiz: [
        { question: "Flutter uses which programming language?", options: ["Java", "Swift", "Dart", "Kotlin"], answer: "Dart" },
        { question: "What is the main benefit of 'Cross-Platform' development?", options: ["It only runs on Android", "It requires two separate codebases", "Allows a single codebase to run on multiple platforms (iOS/Android)", "It is slower than web apps"], answer: "Allows a single codebase to run on multiple platforms (iOS/Android)" },
        { question: "Which term describes how an app manages data that changes over time?", options: ["Widget", "State Management", "Routing", "Build Context"], answer: "State Management" },
        { question: "What is an SDK?", options: ["Simple Data Key", "Software Development Kit", "Standard Design Kit", "Source Data Key"], answer: "Software Development Kit" },
        { question: "In mobile development, what is 'Hot Reload'?", options: ["Restarting the entire app", "Updating code changes instantly without restarting the app", "Loading data from the server", "A device overheating warning"], answer: "Updating code changes instantly without restarting the app" }
    ]
  },
  { 
    id: 10, 
    category: "Programming",
    title: "Game Development", 
    description: "Learn game design principles and implementation using Unity or Unreal Engine.",
    videoUrl: "https://youtu.be/EWv2jnhZErc?si=T3USlkk8utFKnKt4", // Placeholder
    topics: [
      "Lesson 1: Game Engine Basics and Environment Setup",
      "Lesson 2: Scripting (C# or C++) for Game Logic",
      "Lesson 3: Physics, Collisions, and Movement",
      "Lesson 4: UI/UX for Games and Asset Management"
    ],
    quiz: [
        { question: "Unity primarily uses which scripting language?", options: ["Python", "C#", "C++", "JavaScript"], answer: "C#" },
        { question: "What is a 'Collider' in game physics?", options: ["A tool for painting textures", "A component that defines the physical shape for interaction and impact detection", "A music file type", "A camera setting"], answer: "A component that defines the physical shape for interaction and impact detection" },
        { question: "What is the standard frame rate target for smooth gaming experiences?", options: ["15 FPS", "30 FPS", "60 FPS", "1 FPS"], answer: "60 FPS" },
        { question: "What does 'Asset Management' refer to?", options: ["Controlling game difficulty", "Organizing and importing all game elements (models, textures, sounds)", "Writing the game story", "Saving player progress"], answer: "Organizing and importing all game elements (models, textures, sounds)" },
        { question: "What is the purpose of a 'Game Loop'?", options: ["Drawing a single frame", "Continuously processing input, updating game state, and rendering", "Loading the main menu", "Quitting the game"], answer: "Continuously processing input, updating game state, and rendering" }
    ]
  }
];


const content = document.getElementById("content"); 
let selectedCourse = null;

/**
* Converts a standard YouTube watch URL to an embed URL.
* --- UPDATED to handle /shorts/ links ---
*/
function getEmbedUrl(url) {
  if (!url) return '';
  
  // Updated regex to include /shorts/
  const videoIdMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([^&?]+)/);
  
  if (videoIdMatch && videoIdMatch[1]) {
      return `https://www.youtube.com/embed/${videoIdMatch[1]}?autoplay=0&rel=0`;
  }
  return ''; 
}

function showCourses() {
selectedCourse = null;
toggleDynamicView(true); // Show dynamic content

// Group courses by category
const categories = courses.reduce((acc, course) => {
  const category = course.category || "Uncategorized";
  if (!acc[category]) {
    acc[category] = [];
  }
  acc[category].push(course);
  return acc;
}, {});

let html = `<h2>Explore Structured Courses by Category</h2>`;

// Generate HTML for each category group
for (const category in categories) {
  html += `
      <h3 style="text-align:center; color: var(--color-darker-gray); margin: 3rem 0 1.5rem;">${category}</h3>
      <div class="course-grid">
  `;
  categories[category].forEach(course => {
      html += `
        <div class="course-card">
          <p class="category">${course.category}</p>
          <h3>${course.title}</h3>
          <p>${course.description}</p>
          <button onclick="selectCourse(${course.id})">View Course</button>
        </div>
      `;
  });
  html += `</div>`;
}

content.innerHTML = html;
}

// Course Landing Page - shows buttons for Learn or Quiz
function selectCourse(id) {
  selectedCourse = courses.find(c => c.id === id);
  if (!selectedCourse) return;
  
  toggleDynamicView(true); // Show dynamic content

  const quizAvailable = selectedCourse.quiz && selectedCourse.quiz.length > 0;

  // Use SUCCESS color for the Quiz button to make it stand out
  const quizButton = quizAvailable
      ? `<button onclick="showQuizLanding(${selectedCourse.id})" class="action-btn quiz-btn" style="background-color: var(--color-success); margin-left: 1rem; min-width: 200px;">
              📝 Take Quiz (${selectedCourse.quiz.length} Qs)
          </button>`
      : `<button disabled class="action-btn disabled-btn" style="background-color: var(--color-border-light); color: #888; cursor: not-allowed; margin-left: 1rem; min-width: 200px;">
              Quiz Unavailable
          </button>`;

  content.innerHTML = `
    <div class="lesson-view" style="text-align: center;">
      <h2 style="margin-bottom: 0.5rem;">${selectedCourse.title}</h2>
      <p class="category" style="margin-bottom: 2rem;">${selectedCourse.category}</p>
      <p class="lesson-description">${selectedCourse.description}</p>
      
      <div class="action-area" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; margin-top: 3rem;">
          <button onclick="showLessonView(${selectedCourse.id})" class="action-btn learn-btn" style="min-width: 200px;">
              ▶️ View Lesson & Outline
          </button>
          ${quizButton}
      </div>
      
      <div style="margin-top: 4rem;">
          <button onclick="showCourses()" style="background-color: var(--color-border-light); color: var(--color-dark-gray); min-width: 200px;">← Back to Categories</button>
      </div>
    </div>
  `;
}

// Handles the display of the video and topics outline (the "Learn" section)
function showLessonView(id) {
  selectedCourse = courses.find(c => c.id === id);
  if (!selectedCourse) return;
  
  toggleDynamicView(true); // Show dynamic content

  // Convert the watch URL to an embed URL
  const embedSrc = getEmbedUrl(selectedCourse.videoUrl);
  
  // Generate HTML for topics list
  const topicsHtml = selectedCourse.topics && selectedCourse.topics.length > 0 
      ? selectedCourse.topics.map(topic => `<li>${topic}</li>`).join('')
      : '<li>No detailed outline available yet.</li>';

  // Show Quiz Button logic remains the same for the bottom button
  const quizButton = selectedCourse.quiz && selectedCourse.quiz.length > 0 
      ? `<button onclick="showQuizLanding(${selectedCourse.id})" style="background-color: var(--color-success); margin-left: 1rem;">Start Quiz (${selectedCourse.quiz.length} Qs)</button>`
      : `<button disabled title="Quiz coming soon!" style="background-color: var(--color-border-light); color: var(--color-dark-gray); cursor: not-allowed; margin-left: 1rem;">Quiz Unavailable</button>`;

  content.innerHTML = `
    <div class="lesson-view">
      <h2 style="text-align: left;">${selectedCourse.title}</h2>
      <p class="lesson-description" style="text-align: left;">${selectedCourse.description}</p>
      
      <div class="video-container">
          ${embedSrc ? `<iframe 
              src="${embedSrc}" 
              title="${selectedCourse.title} Video Lesson"
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen></iframe>` : `<p>No video preview available for this course yet.</p>`}
      </div>
      
      <h3>Course Outline:</h3>
      <ul class="topic-list">
          ${topicsHtml}
      </ul>
      
      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem;">
          <button onclick="selectCourse(${selectedCourse.id})">← Back to Course Options</button>
          ${quizButton}
      </div>
    </div>
  `;
}

document.getElementById("coursesLink").addEventListener("click", e => {
  e.preventDefault(); 
  showCourses();
});

document.getElementById("quizLink").addEventListener("click", e => {
  e.preventDefault(); 
  showAllQuizzes();
});


// --- QUIZ LOGIC IMPLEMENTATION ---

function showAllQuizzes() {
  toggleDynamicView(true); // Show dynamic content

  let html = `
      <div class="quiz-container">
          <h2>Test Your Knowledge: Available Quizzes</h2>
          <p style="margin-bottom: 2rem;">Select a course below to start a quiz simulation.</p>
          <div class="course-grid">
  `;
  
  const availableQuizzes = courses.filter(c => c.quiz && c.quiz.length > 0);

  if (availableQuizzes.length === 0) {
       html += `<p>No quizzes are currently available. Check back soon!</p>`;
  } else {
      availableQuizzes.forEach(course => {
          const quizCount = course.quiz.length;
          html += `
              <div class="course-card" style="width: 200px; padding: 1rem;">
                  <p class="category">${course.category}</p>
                  <h3 style="font-size: 1.2rem;">${course.title}</h3>
                  <p style="font-size: 0.9rem; margin-bottom: 1rem;">${quizCount} Questions</p>
                  <button onclick="showQuizLanding(${course.id})">Start Test</button>
              </div>
          `;
      });
  }

  html += `</div>`;
  html += `</div>`;
  content.innerHTML = html;
}

function showQuizLanding(courseId) {
  currentQuizCourse = courses.find(c => c.id === courseId);
  if (!currentQuizCourse || !currentQuizCourse.quiz || currentQuizCourse.quiz.length === 0) {
      // Display error message instead of alert
      content.innerHTML = `
          <div class="quiz-container">
              <h2>Quiz Error</h2>
              <p>Quiz data is unavailable for ${currentQuizCourse.title}.</p>
              <button onclick="showCourses()">Back to Courses</button>
          </div>
      `;
      return;
  }
  
  toggleDynamicView(true); // Show dynamic content

  content.innerHTML = `
      <div class="quiz-container">
          <h2>Quiz Simulation: ${currentQuizCourse.title}</h2>
          <p>This quiz contains **${currentQuizCourse.quiz.length}** questions designed to test your understanding of the core concepts.</p>
          <p style="font-weight: bold; margin-top: 1rem;">Good luck, David!</p>
          <button onclick="startQuiz()">Start Quiz Now</button>
          <button onclick="selectCourse(${courseId})" style="background-color: var(--color-border-light); color: var(--color-dark-gray); margin-top: 1rem; margin-left: 1rem;">← Back to Course Options</button>
      </div>
  `;
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  // toggleDynamicView(true) is already called in showQuizLanding, 
  // but keeping it here for safety doesn't hurt.
  renderQuiz(); 
}

function renderQuiz() {
  if (!currentQuizCourse || currentQuestionIndex >= currentQuizCourse.quiz.length) {
      showResult();
      return;
  }
  
  toggleDynamicView(true); // Show dynamic content

  const quizData = currentQuizCourse.quiz[currentQuestionIndex];
  
  let optionsHtml = '';
  quizData.options.forEach(option => {
      // Ensure options with single quotes are handled correctly by escaping them for the onclick attribute
      const escapedOption = option.replace(/'/g, "\\'");
      optionsHtml += `<button onclick="checkAnswer(this, '${escapedOption}')">${option}</button>`;
  });

  content.innerHTML = `
      <div class="quiz-container">
          <h2>${currentQuizCourse.title}</h2>
          <p style="margin-bottom: 1rem;">Question ${currentQuestionIndex + 1} of ${currentQuizCourse.quiz.length}</p>
          
          <div class="quiz-question">${quizData.question}</div>
          
          <div class="quiz-options">
              ${optionsHtml}
          </div>

          <div class="quiz-navigation">
              </div>
      </div>
  `;
}

function checkAnswer(button, selectedOption) {
  const correctAnswer = currentQuizCourse.quiz[currentQuestionIndex].answer;
  const isCorrect = (selectedOption === correctAnswer);

  // Disable all options after selection
  const options = document.querySelectorAll('.quiz-options button');
  options.forEach(btn => {
      btn.disabled = true;
      // Highlight the correct answer
      if (btn.textContent === correctAnswer) {
          btn.classList.add('correct');
      }
  });

  // Highlight the selected answer if it's incorrect
  if (!isCorrect) {
      button.classList.add('incorrect');
  } else {
      score++;
  }

  // Add a 'Next Question' button
  document.querySelector('.quiz-navigation').innerHTML = `
      <button onclick="nextQuestion()" style="margin-left: auto;">${currentQuestionIndex === currentQuizCourse.quiz.length - 1 ? 'See Results' : 'Next Question'} →</button>
  `;
}

function nextQuestion() {
  currentQuestionIndex++;
  renderQuiz();
}

function showResult() {
  toggleDynamicView(true); // Show dynamic content

  const totalQuestions = currentQuizCourse.quiz.length;
  const percentage = ((score / totalQuestions) * 100).toFixed(0);

  let feedback = "Excellent! You demonstrated a strong grasp of the material.";
  if (percentage < 50) {
      feedback = "Keep practicing! Review the video lessons for better results—structured learning takes time!";
  } else if (percentage < 80) {
      feedback = "Solid effort! You're almost there. Focus on a few key topics from the course outline.";
  }

  content.innerHTML = `
      <div class="quiz-container quiz-result">
          <h2>Quiz Complete!</h2>
          <p style="color: var(--color-darker-gray);">Course: ${currentQuizCourse.title}</p>
          
          <h3>Your Score: ${score} / ${totalQuestions}</h3>
          <p class="score-percentage" style="font-size: 2.5rem; font-weight: bold; color: ${percentage >= 70 ? 'var(--color-success)' : 'var(--color-error)'};">${percentage}%</p>
          
          <p>${feedback}</p>

          <button onclick="showQuizLanding(${currentQuizCourse.id})">Retake Quiz</button>
          <button onclick="showCourses()" style="background-color: var(--color-border-light); color: var(--color-dark-gray); margin-left: 1rem;">Back to Courses</button>
      </div>
  `;

  // Clear quiz state after showing results
  currentQuizCourse = null;
}