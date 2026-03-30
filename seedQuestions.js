const dotenv = require('dotenv');
const connectDB = require('./utils/db');
const Question = require('./models/Question');

dotenv.config();

const QUIZ_QUESTIONS = [
    // ============== GENERAL CATEGORY ==============
    {
        question: 'What does HTML stand for?',
        options: ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language', 'High Tech Modern Language'],
        correctOption: 0,
        category: 'General',
        role: 'any'
    },
    {
        question: 'Which of the following is a programming language?',
        options: ['Python', 'Photoshop', 'Figma', 'Slack'],
        correctOption: 0,
        category: 'General',
        role: 'any'
    },
    {
        question: 'What is the purpose of version control systems?',
        options: ['Track code changes', 'Manage databases', 'Create websites', 'Design logos'],
        correctOption: 0,
        category: 'General',
        role: 'any'
    },
    {
        question: 'Which of the following is a relational database?',
        options: ['MongoDB', 'PostgreSQL', 'Redis', 'Elasticsearch'],
        correctOption: 1,
        category: 'General',
        role: 'any'
    },
    {
        question: 'What are the key responsibilities of a trainer?',
        options: ['Teaching, mentoring, and evaluating', 'Only grading', 'Only attendance', 'Administrative tasks'],
        correctOption: 0,
        category: 'General',
        role: 'trainer'
    },
    
    // ============== PROGRAMMING CATEGORY ==============
    {
        question: 'What is the output of console.log(2 + "2")?',
        options: ['22', '4', 'NaN', 'undefined'],
        correctOption: 0,
        category: 'Programming',
        role: 'any'
    },
    {
        question: 'Which of the following is a JavaScript framework?',
        options: ['React', 'Django', 'Laravel', 'Spring'],
        correctOption: 0,
        category: 'Programming',
        role: 'any'
    },
    {
        question: 'What does the "const" keyword do in JavaScript?',
        options: ['Declares a constant variable', 'Declares a function', 'Declares a class', 'Declares a constant function'],
        correctOption: 0,
        category: 'Programming',
        role: 'student'
    },
    {
        question: 'What is the time complexity of binary search?',
        options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
        correctOption: 0,
        category: 'Programming',
        role: 'student'
    },
    {
        question: 'How do you create a functional component in React?',
        options: ['Using a JavaScript function', 'Using a class', 'Using JSX only', 'Using HTML templates'],
        correctOption: 0,
        category: 'Programming',
        role: 'any'
    },
    {
        question: 'What does REST stand for?',
        options: ['Representational State Transfer', 'Remote Error State Transfer', 'Request Evaluation System Transfer', 'Resource Error State Transfer'],
        correctOption: 0,
        category: 'Programming',
        role: 'trainer'
    },
    {
        question: 'What is the purpose of npm in JavaScript?',
        options: ['Node Package Manager', 'Network Protocol Manager', 'Never Program Manually', 'New Programming Method'],
        correctOption: 0,
        category: 'Programming',
        role: 'student'
    },
    {
        question: 'Which array method returns a new array without modifying the original?',
        options: ['map()', 'push()', 'pop()', 'shift()'],
        correctOption: 0,
        category: 'Programming',
        role: 'student'
    },
    {
        question: 'What is the virtual DOM in React?',
        options: ['Browser memory', 'In-memory representation of UI', 'CSS framework', 'Bundle file'],
        correctOption: 1,
        category: 'Programming',
        role: 'student'
    },
    
    // ============== DESIGN CATEGORY ==============
    {
        question: 'In UI/UX design, what does UX stand for?',
        options: ['User Experience', 'User Exchange', 'Unified Experience', 'User Expertise'],
        correctOption: 0,
        category: 'Design',
        role: 'any'
    },
    {
        question: 'Which principle is fundamental to good UI design?',
        options: ['Simplicity', 'Complexity', 'Randomness', 'Distraction'],
        correctOption: 0,
        category: 'Design',
        role: 'any'
    },
    {
        question: 'What is the primary goal of wireframing?',
        options: ['To plan the layout and structure', 'To add colors and fonts', 'To create animations', 'To test interactions'],
        correctOption: 0,
        category: 'Design',
        role: 'student'
    },
    {
        question: 'What is a user persona in UX design?',
        options: ['A fictional representation of a target user', 'A design tool', 'A color scheme', 'A typography guide'],
        correctOption: 0,
        category: 'Design',
        role: 'any'
    },
    {
        question: 'What does accessibility in design mean?',
        options: ['Making design usable for everyone', 'Using expensive tools', 'Creating animations', 'Using bright colors'],
        correctOption: 0,
        category: 'Design',
        role: 'trainer'
    },
    {
        question: 'What is the purpose of color psychology in design?',
        options: ['Make colors bright', 'Influence user emotions and perception', 'Create shadows', 'Add borders'],
        correctOption: 1,
        category: 'Design',
        role: 'student'
    },
    {
        question: 'What is a design system?',
        options: ['Photoshop', 'Collection of reusable components and guidelines', 'Color palette', 'Font library'],
        correctOption: 1,
        category: 'Design',
        role: 'any'
    }
];

const seedQuestions = async () => {
    try {
        await connectDB();
        
        // Clear existing questions
        const deleted = await Question.deleteMany({});
        console.log(`🗑️  Cleared ${deleted.deletedCount} existing questions`);
        
        // Insert questions
        const inserted = await Question.insertMany(QUIZ_QUESTIONS);
        console.log(`\n✅ Successfully inserted ${inserted.length} questions!\n`);
        
        // Summary
        const categoryCounts = {};
        QUIZ_QUESTIONS.forEach(q => {
            categoryCounts[q.category] = (categoryCounts[q.category] || 0) + 1;
        });
        
        console.log('📊 Questions by Category:');
        Object.entries(categoryCounts).forEach(([cat, count]) => {
            console.log(`   • ${cat}: ${count} questions`);
        });
        
        console.log('\n🎓 Questions by Role:');
        const roleCounts = { 'any': 0, 'student': 0, 'trainer': 0 };
        QUIZ_QUESTIONS.forEach(q => {
            roleCounts[q.role]++;
        });
        Object.entries(roleCounts).forEach(([role, count]) => {
            console.log(`   • ${role}: ${count} questions`);
        });
        
        console.log('\n✨ Database seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding questions:', error.message);
        process.exit(1);
    }
};

seedQuestions();
