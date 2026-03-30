const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Question = require('./models/Question');
const Assessment = require('./models/Assessment');
const Trainer = require('./models/Trainer');
const Student = require('./models/Student');
const Enrollment = require('./models/Enrollment');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');

dotenv.config();

const seedDatabase = async () => {
    try {
        await connectDB();
        console.log('✅ Connected to MongoDB');

        // ============ CLEAR OLD DATA ============
        await Promise.all([
            User.deleteMany({}),
            Course.deleteMany({}),
            Lesson.deleteMany({}),
            Question.deleteMany({}),
            Assessment.deleteMany({}),
            Trainer.deleteMany({}),
            Student.deleteMany({}),
            Enrollment.deleteMany({})
        ]);
        console.log('✅ Cleared existing data');

        // ============ CREATE TRAINERS ============
        console.log('\n👨‍🏫 Creating trainers...');
        
        const trainersData = [
            {
                name: 'Sarah Johnson',
                email: 'sarah@trainer.com',
                password: 'trainer123',
                expertise: 'Web Development',
                bio: 'Full-stack developer with 5+ years of experience in building scalable web applications using modern technologies.',
                skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express'],
                experience: '5 years',
                meetLink: 'https://meet.google.com/abc-defg-hij'
            },
            {
                name: 'Michael Chen',
                email: 'michael@trainer.com',
                password: 'trainer123',
                expertise: 'UI/UX Design',
                bio: 'Creative designer specializing in user-centered design and beautiful user interfaces.',
                skills: ['Figma', 'UI Design', 'Prototyping', 'Design Systems', 'Wireframing'],
                experience: '4 years',
                meetLink: 'https://meet.google.com/klm-nopq-rst'
            },
            {
                name: 'Emma Wilson',
                email: 'emma@trainer.com',
                password: 'trainer123',
                expertise: 'Data Science & Python',
                bio: 'Data scientist passionate about machine learning, data visualization, and making data-driven decisions.',
                skills: ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'Tableau'],
                experience: '6 years',
                meetLink: 'https://meet.google.com/uvw-xyz-abc'
            }
        ];

        const trainerUsers = [];
        const trainerProfiles = [];

        for (const td of trainersData) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(td.password, salt);

            const user = await User.create({
                name: td.name,
                email: td.email,
                password: hashedPassword,
                role: 'trainer',
                status: 'approved',
                isVerified: true
            });

            const trainer = await Trainer.create({
                userId: user._id,
                name: td.name,
                email: td.email,
                expertise: td.expertise,
                bio: td.bio,
                skills: td.skills,
                experience: td.experience,
                meetLink: td.meetLink,
                isVerified: true,
                testScore: 90
            });

            trainerUsers.push(user);
            trainerProfiles.push(trainer);
            console.log(`✅ Created trainer: ${td.name}`);
        }

        // ============ CREATE SAMPLE STUDENTS ============
        console.log('\n👨‍🎓 Creating sample students...');
        
        const studentEmails = [
            'student1@example.com',
            'student2@example.com',
            'student3@example.com'
        ];

        const studentUsers = [];
        const studentProfiles = [];

        for (const email of studentEmails) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('student123', salt);

            const user = await User.create({
                name: email.split('@')[0],
                email,
                password: hashedPassword,
                role: 'student',
                status: 'approved',
                isVerified: true
            });

            const student = await Student.create({
                userId: user._id,
                email,
                assignedTrainer: trainerUsers[0]._id
            });

            studentUsers.push(user);
            studentProfiles.push(student);
            console.log(`✅ Created student: ${email}`);
        }

        // ============ CREATE COURSES WITH LESSONS ============
        console.log('\n📚 Creating courses with lessons...');
        
        const coursesData = [
            {
                title: 'Full Stack Web Development',
                description: 'Learn to build complete web applications from frontend to backend. Master HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
                category: 'Programming',
                level: 'Intermediate',
                trainer: trainerUsers[0]._id,
                duration: '12 weeks',
                lessons: [
                    {
                        title: 'Course Introduction & Web Fundamentals',
                        content: 'Get started with web development. Learn about the web stack, HTTP, and how the internet works. Set up your development environment.',
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        order: 1
                    },
                    {
                        title: 'HTML & CSS Basics',
                        content: 'Master HTML for structure and CSS for styling. Learn semantic HTML, flexbox, CSS grid, and responsive design principles.',
                        videoUrl: 'https://www.youtube.com/embed/mxjJXl7GOIA',
                        order: 2
                    },
                    {
                        title: 'JavaScript Fundamentals',
                        content: 'Dive into JavaScript. Learn variables, functions, loops, arrays, objects, DOM manipulation, and event handling.',
                        videoUrl: 'https://www.youtube.com/embed/PkZYb7F5hD0',
                        order: 3
                    },
                    {
                        title: 'React - Building Interactive UIs',
                        content: 'Learn React fundamentals including components, hooks, state management, props, and building single-page applications.',
                        videoUrl: 'https://www.youtube.com/embed/SccSCuHhOw0',
                        order: 4
                    }
                ]
            },
            {
                title: 'Modern UI/UX Design',
                description: 'Become a professional UI/UX designer. Learn design principles, Figma, prototyping, user research, and creating beautiful interfaces.',
                category: 'Design',
                level: 'Beginner',
                trainer: trainerUsers[1]._id,
                duration: '8 weeks',
                lessons: [
                    {
                        title: 'Design Fundamentals',
                        content: 'Understand the core principles of design: contrast, alignment, repetition, and proximity. Learn color theory and typography.',
                        videoUrl: 'https://www.youtube.com/embed/CjTLN2E1dkU',
                        order: 1
                    },
                    {
                        title: 'Introduction to Figma',
                        content: 'Get started with Figma. Learn the interface, tools, creating shapes, text, and basic design components.',
                        videoUrl: 'https://www.youtube.com/embed/TNhaISOUy6Q',
                        order: 2
                    },
                    {
                        title: 'Creating Design Systems',
                        content: 'Learn to create reusable components and design systems. Understand component variants and design tokens.',
                        videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY',
                        order: 3
                    },
                    {
                        title: 'User Research & Prototyping',
                        content: 'Conduct user research. Create prototypes and wireframes. Test your designs with real users.',
                        videoUrl: 'https://www.youtube.com/embed/rfscVS0vtik',
                        order: 4
                    }
                ]
            },
            {
                title: 'Data Science with Python',
                description: 'Master data science from basics to advanced. Learn Python, data analysis, machine learning, and data visualization.',
                category: 'Data Science',
                level: 'Advanced',
                trainer: trainerUsers[2]._id,
                duration: '16 weeks',
                lessons: [
                    {
                        title: 'Python Programming Essentials',
                        content: 'Master Python programming. Learn variables, data types, loops, functions, and object-oriented programming.',
                        videoUrl: 'https://www.youtube.com/embed/vmEHCJofslg',
                        order: 1
                    },
                    {
                        title: 'Data Manipulation with Pandas',
                        content: 'Learn Pandas library for data manipulation. Work with DataFrames, data cleaning, and data transformation.',
                        videoUrl: 'https://www.youtube.com/embed/OC8jVVUjXUc',
                        order: 2
                    },
                    {
                        title: 'Data Visualization',
                        content: 'Create compelling visualizations using Matplotlib, Seaborn, and Plotly. Learn to tell stories with data.',
                        videoUrl: 'https://www.youtube.com/embed/4yqu8YF29D0',
                        order: 3
                    },
                    {
                        title: 'Machine Learning Introduction',
                        content: 'Introduction to machine learning. Learn supervised vs unsupervised learning, preprocessing, and model evaluation.',
                        videoUrl: 'https://www.youtube.com/embed/dXQ7IHkTiMM',
                        order: 4
                    }
                ]
            }
        ];

        const createdCourses = [];

        for (const courseData of coursesData) {
            // Create course
            const course = await Course.create({
                title: courseData.title,
                description: courseData.description,
                category: courseData.category,
                level: courseData.level,
                trainer: courseData.trainer,
                duration: courseData.duration,
                thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400'
            });

            // Create lessons
            const lessonIds = [];
            for (const lessonData of courseData.lessons) {
                const lesson = await Lesson.create({
                    courseId: course._id,
                    title: lessonData.title,
                    content: lessonData.content,
                    videoUrl: lessonData.videoUrl,
                    order: lessonData.order
                });
                lessonIds.push(lesson._id);
            }

            // Update course with lesson IDs
            course.lessons = lessonIds;
            await course.save();

            createdCourses.push(course);
            console.log(`✅ Created course: ${courseData.title} with ${courseData.lessons.length} lessons`);
        }

        // ============ CREATE ASSESSMENTS ============
        console.log('\n📝 Creating assessments...');
        
        const assessmentsData = [
            {
                courseId: createdCourses[0]._id,
                title: 'Week 1: Web Fundamentals Assessment',
                description: 'Test your knowledge of HTML, CSS, and web basics',
                weekNumber: 1,
                questions: [
                    {
                        question: 'What does HTML stand for?',
                        options: ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup', 'Home Text Markup Language'],
                        correctOption: 0,
                        points: 1
                    },
                    {
                        question: 'Which CSS property is used for spacing inside an element?',
                        options: ['margin', 'padding', 'border', 'spacing'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is the correct syntax for the CSS box model?',
                        options: ['content → padding → border → margin', 'margin → border → padding → content', 'border → margin → padding → content', 'padding → content → margin → border'],
                        correctOption: 0,
                        points: 1
                    },
                    {
                        question: 'Which is NOT a semantic HTML element?',
                        options: ['<article>', '<section>', '<div>', '<header>'],
                        correctOption: 2,
                        points: 1
                    },
                    {
                        question: 'What is the default value of the position property?',
                        options: ['relative', 'absolute', 'static', 'fixed'],
                        correctOption: 2,
                        points: 1
                    }
                ],
                passingScore: 60
            },
            {
                courseId: createdCourses[0]._id,
                title: 'Week 2: JavaScript Basics Assessment',
                description: 'Test your JavaScript fundamentals',
                weekNumber: 2,
                questions: [
                    {
                        question: 'What is the output of console.log(2 + "2")?',
                        options: ['22', '4', 'NaN', 'undefined'],
                        correctOption: 0,
                        points: 1
                    },
                    {
                        question: 'Which keyword is used to declare a block-scoped variable?',
                        options: ['var', 'let', 'const', 'variable'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What does the map() function do?',
                        options: ['Modifies the original array', 'Returns a new array with transformed elements', 'Filters array elements', 'Sorts the array'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is a closure in JavaScript?',
                        options: ['A function that closes the browser', 'A function that has access to variables from its outer scope', 'A type of loop', 'A way to close connections'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is the difference between == and ===?',
                        options: ['There is no difference', '== checks value only, === checks type and value', '=== is faster', '== is more secure'],
                        correctOption: 1,
                        points: 1
                    }
                ],
                passingScore: 60
            },
            {
                courseId: createdCourses[1]._id,
                title: 'Week 1: Design Principles Assessment',
                description: 'Test your understanding of design fundamentals',
                weekNumber: 1,
                questions: [
                    {
                        question: 'What does "contrast" mean in design?',
                        options: ['Brightness level', 'Differences between elements to create visual interest', 'Color saturation', 'Font weight'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is the purpose of alignment in design?',
                        options: ['Make text bold', 'Create visual order and guide the eye', 'Increase font size', 'Add more colors'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'Which color combination creates high contrast?',
                        options: ['Similar hues', 'Complementary colors', 'Monochromatic colors', 'Analogous colors'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is a design system?',
                        options: ['A computer system for designers', 'Collection of reusable components and standards', 'A type of software', 'A design tool'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What does "white space" (negative space) help with?',
                        options: ['Making designs empty', 'Improving readability and focus', 'Reducing file size', 'Creating visual confusion'],
                        correctOption: 1,
                        points: 1
                    }
                ],
                passingScore: 60
            },
            {
                courseId: createdCourses[2]._id,
                title: 'Week 1: Python Basics Assessment',
                description: 'Test your Python knowledge',
                weekNumber: 1,
                questions: [
                    {
                        question: 'What is the correct way to create a list in Python?',
                        options: ['list = {1, 2, 3}', 'list = [1, 2, 3]', 'list = (1, 2, 3)', 'list = <1, 2, 3>'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'Which data type is used for decimal numbers?',
                        options: ['int', 'float', 'double', 'decimal'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What does len() function do?',
                        options: ['Returns data type', 'Returns length of an object', 'Creates a new list', 'Deletes elements'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'How do you create a dictionary in Python?',
                        options: ['dict = [key: value]', 'dict = {key: value}', 'dict = (key: value)', 'dict = <key: value>'],
                        correctOption: 1,
                        points: 1
                    },
                    {
                        question: 'What is the output of range(5)?',
                        options: ['0 to 4', '1 to 5', '0 to 5', '1 to 4'],
                        correctOption: 0,
                        points: 1
                    }
                ],
                passingScore: 60
            }
        ];

        for (const assessmentData of assessmentsData) {
            const assessment = await Assessment.create(assessmentData);
            console.log(`✅ Created assessment: ${assessmentData.title}`);
        }

        // ============ CREATE SAMPLE QUESTIONS FOR QUIZZES ============
        console.log('\n❓ Creating quiz question bank...');
        
        const questionsData = [
            // General category
            { question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup', 'Home Text Markup Language'], correctOption: 0, category: 'General', role: 'any' },
            { question: 'Which protocol is used for secure web communication?', options: ['HTTP', 'HTTPS', 'FTP', 'SMTP'], correctOption: 1, category: 'General', role: 'any' },
            { question: 'What is the internet?', options: ['A network of computers', 'A type of software', 'A browser', 'A website'], correctOption: 0, category: 'General', role: 'any' },
            { question: 'Which is NOT a programming language?', options: ['Python', 'Figma', 'JavaScript', 'Java'], correctOption: 1, category: 'General', role: 'any' },

            // Programming category
            { question: 'What is the output of console.log(2 + "2")?', options: ['22', '4', 'NaN', 'undefined'], correctOption: 0, category: 'Programming', role: 'any' },
            { question: 'Which of the following is a JavaScript framework?', options: ['React', 'Django', 'Laravel', 'Spring'], correctOption: 0, category: 'Programming', role: 'any' },
            { question: 'What does const do in JavaScript?', options: ['Declares a variable', 'Declares a constant', 'Declares a function', 'Declares an object'], correctOption: 1, category: 'Programming', role: 'student' },
            { question: 'What is the time complexity of binary search?', options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], correctOption: 0, category: 'Programming', role: 'student' },
            { question: 'What is the virtual DOM in React?', options: ['Browser memory', 'In-memory representation of UI', 'CSS framework', 'Static file'], correctOption: 1, category: 'Programming', role: 'student' },
            { question: 'What does npm stand for?', options: ['Node Package Manager', 'New Programming Method', 'Native Package Manager', 'Network Protocol Manager'], correctOption: 0, category: 'Programming', role: 'any' },

            // Design category
            { question: 'In UI/UX design, what does UX stand for?', options: ['User Experience', 'User Exchange', 'Unified Experience', 'User Expertise'], correctOption: 0, category: 'Design', role: 'any' },
            { question: 'Which principle helps create visual order?', options: ['Contrast', 'Alignment', 'Repetition', 'All of the above'], correctOption: 3, category: 'Design', role: 'any' },
            { question: 'What is the primary goal of wireframing?', options: ['Add colors', 'Plan layout and structure', 'Create animations', 'Choose fonts'], correctOption: 1, category: 'Design', role: 'student' },
            { question: 'What is a user persona?', options: ['A design tool', 'Real user profile', 'Fictional user representation', 'A color palette'], correctOption: 2, category: 'Design', role: 'student' },
            { question: 'What does white space do?', options: ['Wastes space', 'Improves readability', 'Adds colors', 'Creates clutter'], correctOption: 1, category: 'Design', role: 'any' }
        ];

        await Question.insertMany(questionsData);
        console.log(`✅ Created ${questionsData.length} quiz questions`);

        // ============ CREATE ENROLLMENTS ============
        console.log('\n📋 Creating student enrollments...');
        
        for (const student of studentUsers) {
            for (let i = 0; i < createdCourses.length; i++) {
                const enrollment = await Enrollment.create({
                    studentId: student._id,
                    courseId: createdCourses[i]._id,
                    trainerId: createdCourses[i].trainer,
                    progress: Math.floor(Math.random() * 50),
                    status: 'active',
                    completedLessons: [],
                    quizScores: [65, 72, 78]
                });
                console.log(`✅ Enrolled ${student.email} in ${createdCourses[i].title}`);
            }
        }

        // ============ CREATE ADMIN ============
        console.log('\n👑 Creating admin account...');
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash('admin123', salt);
        
        await User.create({
            name: 'Admin',
            email: 'admin@elearning.com',
            password: adminPassword,
            role: 'admin',
            status: 'approved',
            isVerified: true
        });
        console.log('✅ Admin account: admin@elearning.com / admin123');

        // ============ SUMMARY ============
        console.log('\n' + '='.repeat(50));
        console.log('🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY!');
        console.log('='.repeat(50));
        console.log('\n📊 Summary:');
        console.log(`  • Trainers created: ${trainerUsers.length}`);
        console.log(`  • Students created: ${studentUsers.length}`);
        console.log(`  • Courses created: ${createdCourses.length} (with 4 lessons each)`);
        console.log(`  • Assessments created: ${assessmentsData.length}`);
        console.log(`  • Quiz questions created: ${questionsData.length}`);
        
        console.log('\n🔐 Test Credentials:');
        console.log('  Admin:');
        console.log('    Email: admin@elearning.com');
        console.log('    Password: admin123');
        console.log('\n  Trainers:');
        trainersData.forEach(t => {
            console.log(`    ${t.name}: ${t.email} / trainer123`);
        });
        console.log('\n  Students:');
        studentEmails.forEach(e => {
            console.log(`    ${e} / student123`);
        });

        console.log('\n🚀 Next steps:');
        console.log('  1. Start backend: npm run dev');
        console.log('  2. Start frontend: npm run dev (in frontend folder)');
        console.log('  3. Login with any credentials above');
        console.log('  4. Explore courses, lessons, and assessments!');
        console.log('\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
};

seedDatabase();
