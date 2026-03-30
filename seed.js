const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Question = require('./models/Question');
const Course = require('./models/Course');
const Trainer = require('./models/Trainer');
const Lesson = require('./models/Lesson');
const Assessment = require('./models/Assessment');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');

dotenv.config();

const seedAll = async () => {
    try {
        await connectDB();
        
        console.log('🌱 Starting database seeding...');
        
        // Clean Up
        console.log('🗑️ Cleaning up old data...');
        await User.deleteMany({});
        await Question.deleteMany({});
        await Course.deleteMany({});
        await Trainer.deleteMany({});
        await Lesson.deleteMany({});
        await Assessment.deleteMany({});

        // =============== 0. CREATE ADMIN ACCOUNT ===============
        console.log('👑 Creating admin account...');
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash('admin123', salt);
        
        const adminUser = new User({
            name: 'Admin',
            email: 'admin@elearned.com',
            password: adminPassword,
            role: 'admin',
            status: 'approved',
            isVerified: true
        });
        await adminUser.save();
        console.log('✅ Admin account created: admin@elearned.com / admin123');

        // =============== 1. CREATE REAL TRAINERS ===============
        console.log('👨‍🏫 Creating real trainers...');
        
        const trainersData = [
            {
                name: 'John Smith',
                email: 'john.smith@trainer.com',
                password: 'trainer123',
                expertise: 'Web Development',
                bio: 'Full-stack developer with 5+ years experience in JavaScript, React, and Node.js',
                skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
                experience: '5 years',
                meetLink: 'https://meet.google.com/abc-defg-hij'
            },
            {
                name: 'Sarah Johnson',
                email: 'sarah.johnson@trainer.com',
                password: 'trainer123',
                expertise: 'UI/UX Design',
                bio: 'Creative designer specializing in user-centered design and modern UI frameworks',
                skills: ['Figma', 'UI Design', 'Prototyping', 'Design Systems'],
                experience: '4 years',
                meetLink: 'https://meet.google.com/klm-nopq-rst'
            },
            {
                name: 'Michael Chen',
                email: 'michael.chen@trainer.com',
                password: 'trainer123',
                expertise: 'Data Science',
                bio: 'Data scientist passionate about machine learning and data visualization',
                skills: ['Python', 'Machine Learning', 'Data Analysis', 'TensorFlow'],
                experience: '6 years',
                meetLink: 'https://meet.google.com/uvw-xyz-abc'
            },
            {
                name: 'Emma Wilson',
                email: 'emma.wilson@trainer.com',
                password: 'trainer123',
                expertise: 'Mobile Development',
                bio: 'iOS and Android developer creating beautiful mobile applications',
                skills: ['Swift', 'Kotlin', 'React Native', 'Mobile UI'],
                experience: '5 years',
                meetLink: 'https://meet.google.com/def-ghi-jkl'
            }
        ];

        const createdTrainers = [];
        for (const trainerData of trainersData) {
            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(trainerData.password, salt);

            // Create user
            const user = new User({
                name: trainerData.name,
                email: trainerData.email,
                password: hashedPassword,
                role: 'trainer',
                status: 'approved', // Seed trainers are pre-approved
                isVerified: true
            });
            await user.save();

            // Create trainer profile
            const trainer = new Trainer({
                userId: user._id,
                name: trainerData.name,
                email: trainerData.email,
                expertise: trainerData.expertise,
                bio: trainerData.bio,
                skills: trainerData.skills,
                experience: trainerData.experience,
                meetLink: trainerData.meetLink,
                isVerified: true,
                testScore: 85
            });
            await trainer.save();

            createdTrainers.push({ user, trainer });
            console.log(`✅ Created trainer: ${trainerData.name}`);
        }

        // =============== 2. CREATE COURSES ===============
        console.log('📚 Creating 3 default courses...');
        
        const coursesData = [
            {
                title: 'UI/UX Designer',
                description: 'Learn to design beautiful and user-friendly interfaces. Master wireframing, prototyping, and modern design tools.',
                category: 'Design',
                level: 'Intermediate',
                trainerIndex: 1,  // Sarah Johnson
                duration: '5 weeks'
            },
            {
                title: 'Data Analytics',
                description: 'Master data analysis with Python, SQL, and visualization tools. Learn to extract insights from data.',
                category: 'Data Science',
                level: 'Intermediate',
                trainerIndex: 2,  // Michael Chen
                duration: '8 weeks'
            },
            {
                title: 'Full Stack Developer',
                description: 'Become a complete full-stack developer! Learn frontend, backend, and database technologies.',
                category: 'Programming',
                level: 'Advanced',
                trainerIndex: 0,  // John Smith
                duration: '12 weeks'
            }
        ];

        const createdCourses = [];
        for (const courseData of coursesData) {
            const course = new Course({
                title: courseData.title,
                description: courseData.description,
                category: courseData.category,
                level: courseData.level,
                trainer: createdTrainers[courseData.trainerIndex].user._id,
                duration: courseData.duration,
                thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400'
            });
            await course.save();
            createdCourses.push(course);
            console.log(`✅ Created course: ${courseData.title}`);
        }

        // =============== 3. CREATE LESSONS ===============
        console.log('📖 Creating lessons for 3 courses...');
        
        const lessonsData = {
            0: [ // UI/UX Designer course
                { title: 'Design Fundamentals', content: 'Color theory, typography, and layout principles', videoUrl: 'https://www.youtube.com/embed/watch?v=NTfX3gD4xYs', order: 1 },
                { title: 'Figma Basics', content: 'Interface tour and basic design tools', videoUrl: 'https://www.youtube.com/embed/watch?v=dXQ7IHkTiMM', order: 2 },
                { title: 'Creating Components', content: 'Design systems and reusable components', videoUrl: 'https://www.youtube.com/embed/watch?v=C9cIvh9omlM', order: 3 },
                { title: 'Prototyping', content: 'Interactive prototypes and user testing', videoUrl: 'https://www.youtube.com/embed/watch?v=oKIghBvIC0s', order: 4},
                { title: 'User Research', content: 'Understanding user needs and pain points', videoUrl: 'https://www.youtube.com/embed/watch?v=QVtD-YtO84s', order: 5 }
            ],
            1: [ // Data Analytics course
                { title: 'Python Basics', content: 'Python fundamentals for data science', videoUrl: 'https://www.youtube.com/embed/watch?v=rfscVS0vtik', order: 1 },
                { title: 'Pandas & NumPy', content: 'Data manipulation libraries for analysis', videoUrl: 'https://www.youtube.com/embed/watch?v=vmEHCJofslg', order: 2 },
                { title: 'Data Visualization', content: 'Matplotlib, Seaborn, and Plotly', videoUrl: 'https://www.youtube.com/embed/watch?v=OC8jVVUjXUc', order: 3 },
                { title: 'Statistical Analysis', content: 'Applied statistics and hypothesis testing', videoUrl: 'https://www.youtube.com/embed/watch?v=CjTLN2E1dkU', order: 4 },
                { title: 'SQL for Data', content: 'Database queries and data retrieval', videoUrl: 'https://www.youtube.com/embed/watch?v=HXV3zeQKqGY', order: 5 }
            ],
            2: [ // Full Stack Developer course
                { title: 'Web Fundamentals', content: 'HTML, CSS, and JavaScript basics', videoUrl: 'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ', order: 1 },
                { title: 'React Basics', content: 'Components, hooks, and state management', videoUrl: 'https://www.youtube.com/embed/watch?v=TNhaISOUy6Q', order: 2 },
                { title: 'Node.js & Express', content: 'Building APIs and server-side applications', videoUrl: 'https://www.youtube.com/embed/watch?v=SccSCuHhOw0', order: 3 },
                { title: 'MongoDB Database', content: 'NoSQL database design and queries', videoUrl: 'https://www.youtube.com/embed/watch?v=4yqu8YF29D0', order: 4 },
                { title: 'Deployment', content: 'Deploying applications to production', videoUrl: 'https://www.youtube.com/embed/watch?v=lw9HXwJ2cBo', order: 5 }
            ]
        };

        for (const [courseIdx, lessons] of Object.entries(lessonsData)) {
            const courseId = createdCourses[parseInt(courseIdx)]._id;
            for (const lessonData of lessons) {
                const lesson = new Lesson({
                    courseId,
                    title: lessonData.title,
                    content: lessonData.content,
                    videoUrl: lessonData.videoUrl || '',
                    order: lessonData.order
                });
                await lesson.save();
            }
            console.log(`✅ Created ${lessons.length} lessons for course ${courseIdx}`);
        }

        // =============== 4. CREATE QUESTIONS ===============
        console.log('❓ Creating quiz questions...');
        
        const questionsData = [
            // Programming questions
            { question: "What does 'let' declare in JavaScript?", options: ["Global variable", "Block-scoped variable", "Constant", "Function"], correctOption: 1, category: "Programming", role: "student" },
            { question: "Which array method doesn't modify the original array?", options: ["map()", "push()", "pop()", "shift()"], correctOption: 0, category: "Programming", role: "student" },
            { question: "What is a React Hook?", options: ["CSS styling", "Function that uses React state", "Event handler", "Component type"], correctOption: 1, category: "Programming", role: "student" },
            { question: "How do you handle async code in JavaScript?", options: ["forEach", "map", "Promises/async-await", "setTimeout only"], correctOption: 2, category: "Programming", role: "student" },
            { question: "What is the virtual DOM?", options: ["Browser memory", "In-memory representation", "CSS framework", "Bundle file"], correctOption: 1, category: "Programming", role: "student" },
            
            // Design questions
            { question: "What is the purpose of color psychology in design?", options: ["Make colors bright", "Influence user emotions", "Create shadows", "Add borders"], correctOption: 1, category: "Design", role: "student" },
            { question: "What is a design system?", options: ["Photoshop", "Collection of reusable components", "Color palette", "Font library"], correctOption: 1, category: "Design", role: "student" },
            { question: "What does 'contrast' mean in design?", options: ["Brightness", "Difference between elements", "Transparency", "Saturation"], correctOption: 1, category: "Design", role: "student" },
            
            // Data answers
            { question: "What is Pandas used for?", options: ["Graphics", "Data manipulation", "Web server", "Game development"], correctOption: 1, category: "Data Science", role: "student" },
            { question: "Which is a supervised learning algorithm?", options: ["K-means", "Linear Regression", "DBSCAN", "PCA"], correctOption: 1, category: "Data Science", role: "student" },
            
            // Trainer questions
            { question: "What is the most important aspect of teaching?", options: ["Authority", "Student understanding", "Material coverage", "Discipline"], correctOption: 1, category: "Teaching", role: "trainer" },
            { question: "How should you structure a learning module?", options: ["Randomly", "Simple to complex", "By difficulty only", "Alphabetically"], correctOption: 1, category: "Teaching", role: "trainer" }
        ];

        await Question.insertMany(questionsData);
        console.log(`✅ Created ${questionsData.length} quiz questions`);

        // =============== 5. CREATE ASSESSMENTS (WEEKLY TESTS) ===============
        console.log('🧪 Creating weekly assessments...');
        
        const assessmentsData = [
            // ===== UI/UX Designer Course (7 weeks) =====
            {
                courseIdx: 0,
                weekNumber: 1,
                title: 'Design Fundamentals Quiz',
                questions: [
                    { question: "What is the primary purpose of color theory in design?", options: ["Aesthetics only", "Guide user emotions and perception", "Reduce file size", "Create shadows"], correctOption: 1, points: 1 },
                    { question: "Which color combination creates high contrast?", options: ["Similar hues", "Complementary colors", "Same color", "Grayscale"], correctOption: 1, points: 1 },
                    { question: "What is typography?", options: ["Font color", "Art of arranging letters", "Text size only", "Bold emphasis"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 2,
                title: 'Figma Basics Assessment',
                questions: [
                    { question: "What is a frame in Figma?", options: ["Group of colors", "Container for designs", "Text tool", "Export option"], correctOption: 1, points: 1 },
                    { question: "How do you create a vector shape in Figma?", options: ["Draw tool", "Import only", "Copy-paste", "Text box"], correctOption: 0, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 3,
                title: 'Component Creation Quiz',
                questions: [
                    { question: "What is a design component?", options: ["Image file", "Reusable design element", "Color palette", "Font file"], correctOption: 1, points: 1 },
                    { question: "What is a design system?", options: ["Operating system", "Set of reusable components", "Design software", "Color wheel"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 4,
                title: 'Prototyping Essentials',
                questions: [
                    { question: "What is interactive prototyping?", options: ["Static images", "Clickable design mockup", "Code only", "Written document"], correctOption: 1, points: 1 },
                    { question: "What is user testing?", options: ["Grading users", "Getting feedback from real users", "Fixed process", "Computer testing"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 5,
                title: 'User Research Methods',
                questions: [
                    { question: "What is user research?", options: ["Design trends", "Understanding user needs", "Personal opinion", "Guessing"], correctOption: 1, points: 1 },
                    { question: "Which is a user research method?", options: ["Assumption", "Interviews and surveys", "Copy competitors", "Random design"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 6,
                title: 'Design Accessibility Quiz',
                questions: [
                    { question: "What does accessibility mean in design?", options: ["Expensive", "Usable by everyone", "Pretty design", "Mobile only"], correctOption: 1, points: 1 },
                    { question: "What is alt text?", options: ["Alternative color", "Image description for screen readers", "Font alternative", "Layout option"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 0,
                weekNumber: 7,
                title: 'Design Portfolio Review',
                questions: [
                    { question: "What makes a good design portfolio?", options: ["Many projects", "Quality work with process", "Only theory", "No documentation"], correctOption: 1, points: 1 },
                    { question: "What should you document in design?", options: ["Nothing", "Problem, solution, results", "Only final design", "Secrets only"], correctOption: 1, points: 1 }
                ]
            },
            
            // ===== Data Analytics Course (7 weeks) =====
            {
                courseIdx: 1,
                weekNumber: 1,
                title: 'Python Fundamentals Quiz',
                questions: [
                    { question: "What are Python data types?", options: ["Only strings", "int, float, str, bool, list", "Only numbers", "Files only"], correctOption: 1, points: 1 },
                    { question: "What is a list in Python?", options: ["Ordered immutable", "Ordered mutable collection", "Always sorted", "Text file"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 2,
                title: 'Pandas & NumPy Assessment',
                questions: [
                    { question: "What is Pandas used for?", options: ["Graphics", "Data manipulation", "Web server", "Game engine"], correctOption: 1, points: 1 },
                    { question: "What is NumPy?", options: ["Number type", "Numerical computing library", "Web framework", "Database"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 3,
                title: 'Data Cleaning Quiz',
                questions: [
                    { question: "What is data cleaning?", options: ["Making data pretty", "Removing errors and inconsistencies", "Deleting all data", "Sorting only"], correctOption: 1, points: 1 },
                    { question: "What is a missing value in data?", options: ["Intentional gap", "Absent or null data", "Zero value", "Zero and null"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 4,
                title: 'Data Visualization Assessment',
                questions: [
                    { question: "What is data visualization?", options: ["Tables only", "Visual representation of data", "Charts only", "Manual diagrams"], correctOption: 1, points: 1 },
                    { question: "When should you use a bar chart?", options: ["Always", "Comparing categories", "Never", "Text display"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 5,
                title: 'Statistical Analysis Quiz',
                questions: [
                    { question: "What is descriptive statistics?", options: ["Creative writing", "Summarizing data", "Predicting future", "Hypothesis testing"], correctOption: 1, points: 1 },
                    { question: "What is mean in statistics?", options: ["Average", "Median", "Middle value", "Most frequent"], correctOption: 0, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 6,
                title: 'SQL for Data Queries',
                questions: [
                    { question: "What is SQL?", options: ["Programming language", "Structured Query Language", "Database only", "File format"], correctOption: 1, points: 1 },
                    { question: "What does SELECT do in SQL?", options: ["Updates data", "Retrieves data", "Deletes data", "Creates table"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 1,
                weekNumber: 7,
                title: 'Final Data Project Review',
                questions: [
                    { question: "What makes good data analysis?", options: ["Complex code", "Clear insights and documentation", "Large dataset only", "Minimum code"], correctOption: 1, points: 1 },
                    { question: "What should you include in analysis documentation?", options: ["Nothing", "Questions, methods, results, insights", "Only code", "Only results"], correctOption: 1, points: 1 }
                ]
            },
            
            // ===== Full Stack Developer Course (7 weeks) =====
            {
                courseIdx: 2,
                weekNumber: 1,
                title: 'Web Fundamentals Quiz',
                questions: [
                    { question: "What is HTML?", options: ["Programming language", "Markup language for structure", "CSS variant", "Database query"], correctOption: 1, points: 1 },
                    { question: "What is CSS?", options: ["Programming", "Styling and layout", "Markup", "Server script"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 2,
                title: 'React Basics Assessment',
                questions: [
                    { question: "What is a React component?", options: ["HTML page", "Reusable piece of UI", "CSS file", "Server route"], correctOption: 1, points: 1 },
                    { question: "What does useState do?", options: ["Creates function", "Manages component state", "Styles component", "Fetches data"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 3,
                title: 'Component Lifecycle Quiz',
                questions: [
                    { question: "What is useEffect?", options: ["Side effect management hook", "Component styling", "Data storage", "Routing"], correctOption: 0, points: 1 },
                    { question: "When should you use useEffect?", options: ["Always", "For side effects after render", "Never", "Only for styling"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 4,
                title: 'Node.js & Express Assessment',
                questions: [
                    { question: "What is Node.js?", options: ["Browser API", "JavaScript runtime for servers", "HTML format", "CSS library"], correctOption: 1, points: 1 },
                    { question: "What is Express?", options: ["Package format", "Web framework for Node.js", "Browser feature", "Data format"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 5,
                title: 'REST API Design Quiz',
                questions: [
                    { question: "What is REST?", options: ["Random method", "Representational State Transfer", "Database query", "Markup syntax"], correctOption: 1, points: 1 },
                    { question: "What is an API endpoint?", options: ["Computer port", "Server URL for requests", "Client browser", "Database connection"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 6,
                title: 'MongoDB Database Assessment',
                questions: [
                    { question: "What is MongoDB?", options: ["Relational database", "NoSQL document database", "File system", "Programming language"], correctOption: 1, points: 1 },
                    { question: "What is a collection in MongoDB?", options: ["Group of files", "Table equivalent", "Index", "Cache"], correctOption: 1, points: 1 }
                ]
            },
            {
                courseIdx: 2,
                weekNumber: 7,
                title: 'Deployment & Capstone Review',
                questions: [
                    { question: "What does deployment mean?", options: ["Testing code", "Moving app to production", "Writing code", "Debugging"], correctOption: 1, points: 1 },
                    { question: "What is a full stack application?", options: ["Only frontend", "Frontend + Backend + Database", "Backend only", "Database only"], correctOption: 1, points: 1 }
                ]
            }
        ];

        for (const assessmentData of assessmentsData) {
            const assessment = new Assessment({
                courseId: createdCourses[assessmentData.courseIdx]._id,
                weekNumber: assessmentData.weekNumber,
                title: assessmentData.title,
                questions: assessmentData.questions,
                totalPoints: assessmentData.questions.length,
                passingScore: 60
            });
            await assessment.save();
        }
        console.log(`✅ Created ${assessmentsData.length} weekly assessments`);

        // =============== 6. CREATE TEST STUDENT ===============
        console.log('👤 Creating test student...');
        
        const studentPassword = 'student123';
        const saltStudent = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(studentPassword, saltStudent);

        const studentUser = new User({
            name: 'Test Student',
            email: 'student@test.com',
            password: hashedPassword,
            role: 'student',
            isVerified: true
        });
        await studentUser.save();
        console.log('✅ Created test student');

        console.log('\n🎉 SEEDING COMPLETE!\n');
        console.log('📋 TEST CREDENTIALS:');
        console.log('   Trainer Email: john.smith@trainer.com | Password: trainer123');
        console.log('   Student Email: student@test.com | Password: student123');
        console.log('\n🌐 Google Meet Links (Use these for "Join Live Class"):');
        for (let i = 0; i < createdTrainers.length; i++) {
            console.log(`   ${createdTrainers[i].trainer.name}: ${createdTrainers[i].trainer.meetLink}`);
        }
        
        process.exit();
    } catch (err) {
        console.error('❌ SEED ERROR:', err);
        process.exit(1);
    }
};

seedAll();
