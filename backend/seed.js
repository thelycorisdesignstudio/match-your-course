const mongoose = require('mongoose');
require('dotenv').config();

const Course = require('./models/Course');

const MOCK_COURSES = [
  {
    title: 'CS50: Introduction to Computer Science',
    provider: 'Harvard',
    url: 'https://www.edx.org/course/introduction-computer-science-harvardx-cs50x',
    description: 'An introduction to the intellectual enterprises of computer science and the art of programming. This course teaches students how to think algorithmically and solve problems efficiently. Topics include abstraction, algorithms, data structures, encapsulation, resource management, security, software engineering, and web development.',
    teachingStyle: ['project-based'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['computer-science', 'programming', 'algorithms'],
    outcomes: ['Algorithmic thinking', 'C programming', 'Web development basics', 'Problem solving'],
    demandProfile: { cognitiveDepth: 65, motivationalClarity: 55, socialLearningAffinity: 60, challengeAppetite: 70, interestCoherence: 50 }
  },
  {
    title: 'Machine Learning',
    provider: 'Stanford',
    url: 'https://www.coursera.org/learn/machine-learning',
    description: 'This course provides a broad introduction to machine learning, datamining, and statistical pattern recognition. Topics include supervised learning, unsupervised learning, best practices in machine learning, and building intelligent systems.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Advanced',
    prerequisites: ['Linear algebra', 'Probability', 'Programming experience'],
    domainTags: ['machine-learning', 'artificial-intelligence', 'data-science'],
    outcomes: ['Build ML models', 'Understand supervised/unsupervised learning', 'Apply ML best practices'],
    demandProfile: { cognitiveDepth: 90, motivationalClarity: 75, socialLearningAffinity: 40, challengeAppetite: 85, interestCoherence: 80 }
  },
  {
    title: 'The Science of Well-Being',
    provider: 'Yale',
    url: 'https://www.coursera.org/learn/the-science-of-well-being',
    description: 'In this course you will engage in a series of challenges designed to increase your own happiness and build more productive habits. Professor Laurie Santos reveals misconceptions about happiness and identifies the activities scientifically proven to make us happier.',
    teachingStyle: ['discussion-heavy'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'small-group',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['psychology', 'well-being', 'personal-development'],
    outcomes: ['Understand happiness science', 'Build productive habits', 'Evidence-based well-being strategies'],
    demandProfile: { cognitiveDepth: 35, motivationalClarity: 70, socialLearningAffinity: 75, challengeAppetite: 30, interestCoherence: 60 }
  },
  {
    title: 'Learning How to Learn',
    provider: 'McMaster University',
    url: 'https://www.coursera.org/learn/learning-how-to-learn',
    description: 'This course gives you easy access to the invaluable learning techniques used by experts in art, music, literature, math, science, sports, and many other disciplines. Using the latest research in neuroscience and cognitive psychology.',
    teachingStyle: ['self-paced'],
    cognitiveDemand: ['systems-thinking', 'narrative'],
    socialStructure: 'solo',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['learning-science', 'neuroscience', 'study-skills', 'meta-learning'],
    outcomes: ['Effective study techniques', 'Understanding memory', 'Overcoming procrastination', 'Meta-learning skills'],
    demandProfile: { cognitiveDepth: 45, motivationalClarity: 80, socialLearningAffinity: 20, challengeAppetite: 25, interestCoherence: 70 }
  },
  {
    title: 'Introduction to Philosophy',
    provider: 'MIT',
    url: 'https://www.edx.org/course/introduction-to-philosophy',
    description: 'Explore the big questions of existence, knowledge, values, reason, mind, and language. This course covers major philosophical traditions and teaches critical reasoning and argumentation skills.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'large-cohort',
    difficulty: 'Intermediate',
    prerequisites: [],
    domainTags: ['philosophy', 'critical-thinking', 'humanities', 'ethics'],
    outcomes: ['Critical argumentation', 'Philosophical reasoning', 'Ethical analysis', 'Clear thinking'],
    demandProfile: { cognitiveDepth: 75, motivationalClarity: 55, socialLearningAffinity: 55, challengeAppetite: 60, interestCoherence: 65 }
  },
  {
    title: 'Data Science: Foundations',
    provider: 'Johns Hopkins University',
    url: 'https://www.coursera.org/specializations/data-science-foundations-r',
    description: 'Launch your career in data science. A foundational introduction covering R programming, statistical inference, data analysis, and reproducible research. Build practical skills through hands-on projects.',
    teachingStyle: ['project-based'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: ['Basic statistics', 'Some programming'],
    domainTags: ['data-science', 'statistics', 'R-programming', 'analytics'],
    outcomes: ['R programming', 'Statistical analysis', 'Data visualization', 'Reproducible research'],
    demandProfile: { cognitiveDepth: 72, motivationalClarity: 65, socialLearningAffinity: 50, challengeAppetite: 65, interestCoherence: 70 }
  },
  {
    title: 'Creative Writing Specialization',
    provider: 'Wesleyan University',
    url: 'https://www.coursera.org/specializations/creative-writing',
    description: 'This specialization covers elements of three major creative writing genres: short story, narrative essay, and memoir. You will master the techniques that good writers use to compose a bracing story.',
    teachingStyle: ['project-based'],
    cognitiveDemand: ['creative', 'narrative'],
    socialStructure: 'small-group',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['creative-writing', 'literature', 'storytelling', 'arts'],
    outcomes: ['Short story writing', 'Narrative techniques', 'Peer workshop skills', 'Creative voice development'],
    demandProfile: { cognitiveDepth: 40, motivationalClarity: 65, socialLearningAffinity: 70, challengeAppetite: 35, interestCoherence: 55 }
  },
  {
    title: 'Introduction to Psychology',
    provider: 'Yale',
    url: 'https://www.coursera.org/learn/introduction-psychology',
    description: 'What are people most afraid of? What do our dreams mean? Are we natural-born racists? What makes us happy? This course tries to answer these and other fascinating questions about the human mind.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['narrative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['psychology', 'cognitive-science', 'behavioral-science'],
    outcomes: ['Understanding human behavior', 'Cognitive processes', 'Social psychology basics', 'Research methods'],
    demandProfile: { cognitiveDepth: 50, motivationalClarity: 55, socialLearningAffinity: 50, challengeAppetite: 35, interestCoherence: 45 }
  },
  {
    title: 'Financial Markets',
    provider: 'Yale',
    url: 'https://www.coursera.org/learn/financial-markets-global',
    description: 'An overview of the ideas, methods, and institutions that permit human society to manage risks and foster enterprise. Taught by Nobel Prize winner Robert Shiller, covering banking, insurance, securities, and futures.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Intermediate',
    prerequisites: ['Basic math'],
    domainTags: ['finance', 'economics', 'markets', 'investing'],
    outcomes: ['Financial literacy', 'Market understanding', 'Risk management concepts', 'Investment principles'],
    demandProfile: { cognitiveDepth: 68, motivationalClarity: 70, socialLearningAffinity: 45, challengeAppetite: 55, interestCoherence: 72 }
  },
  {
    title: 'Algorithms Specialization',
    provider: 'Stanford',
    url: 'https://www.coursera.org/specializations/algorithms',
    description: 'Learn to think like a computer scientist. Master the fundamentals of the design and analysis of algorithms. Covers divide-and-conquer, sorting, searching, graph algorithms, and NP-completeness.',
    teachingStyle: ['self-paced'],
    cognitiveDemand: ['quantitative', 'systems-thinking'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: ['Programming proficiency', 'Basic discrete math'],
    domainTags: ['algorithms', 'computer-science', 'data-structures', 'complexity'],
    outcomes: ['Algorithm design', 'Complexity analysis', 'Graph algorithms', 'Dynamic programming'],
    demandProfile: { cognitiveDepth: 92, motivationalClarity: 60, socialLearningAffinity: 20, challengeAppetite: 90, interestCoherence: 85 }
  },
  {
    title: 'Design Thinking for Innovation',
    provider: 'University of Virginia',
    url: 'https://www.coursera.org/learn/uva-darden-design-thinking-innovation',
    description: 'Provides an overview of design thinking and works with a model containing four key questions and several tools to help you understand design thinking as a problem solving approach.',
    teachingStyle: ['project-based', 'cohort-based'],
    cognitiveDemand: ['creative', 'systems-thinking'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: [],
    domainTags: ['design-thinking', 'innovation', 'business', 'creativity'],
    outcomes: ['Design thinking methodology', 'Innovation frameworks', 'Creative problem solving', 'Prototyping skills'],
    demandProfile: { cognitiveDepth: 55, motivationalClarity: 72, socialLearningAffinity: 80, challengeAppetite: 55, interestCoherence: 60 }
  },
  {
    title: 'Introduction to Artificial Intelligence',
    provider: 'Stanford',
    url: 'https://www.coursera.org/learn/introduction-to-ai',
    description: 'Explore the foundations of AI including search algorithms, knowledge representation, machine learning, natural language processing, robotics, and computer vision. Build intelligent agents.',
    teachingStyle: ['lecture-heavy', 'project-based'],
    cognitiveDemand: ['systems-thinking', 'quantitative'],
    socialStructure: 'large-cohort',
    difficulty: 'Advanced',
    prerequisites: ['Programming', 'Linear algebra', 'Probability'],
    domainTags: ['artificial-intelligence', 'computer-science', 'machine-learning', 'robotics'],
    outcomes: ['AI fundamentals', 'Search algorithms', 'Knowledge representation', 'Intelligent agent design'],
    demandProfile: { cognitiveDepth: 88, motivationalClarity: 70, socialLearningAffinity: 45, challengeAppetite: 82, interestCoherence: 78 }
  },
  {
    title: 'The Art of Negotiation',
    provider: 'University of Michigan',
    url: 'https://www.coursera.org/learn/negotiation-skills',
    description: 'Learn how to be a principled and persuasive negotiator. This course covers the four key steps of a successful negotiation, psychological tools, and strategies for handling difficult situations.',
    teachingStyle: ['discussion-heavy', 'cohort-based'],
    cognitiveDemand: ['narrative', 'creative'],
    socialStructure: 'small-group',
    difficulty: 'Intermediate',
    prerequisites: [],
    domainTags: ['negotiation', 'communication', 'business', 'leadership'],
    outcomes: ['Negotiation strategies', 'Persuasion techniques', 'Conflict resolution', 'Principled bargaining'],
    demandProfile: { cognitiveDepth: 45, motivationalClarity: 75, socialLearningAffinity: 85, challengeAppetite: 50, interestCoherence: 55 }
  },
  {
    title: 'Quantum Mechanics for Scientists and Engineers',
    provider: 'Stanford',
    url: 'https://www.edx.org/course/quantum-mechanics-for-scientists-and-engineers',
    description: 'A rigorous first course in quantum mechanics covering wave functions, Schrödinger equation, quantum states, operators, measurement theory, angular momentum, and applications to atoms and molecules.',
    teachingStyle: ['lecture-heavy'],
    cognitiveDemand: ['quantitative'],
    socialStructure: 'solo',
    difficulty: 'Advanced',
    prerequisites: ['Calculus', 'Linear algebra', 'Classical mechanics'],
    domainTags: ['quantum-mechanics', 'physics', 'mathematics', 'engineering'],
    outcomes: ['Quantum theory fundamentals', 'Wave mechanics', 'Mathematical physics', 'Quantum problem solving'],
    demandProfile: { cognitiveDepth: 95, motivationalClarity: 55, socialLearningAffinity: 15, challengeAppetite: 95, interestCoherence: 90 }
  },
  {
    title: 'Social Psychology',
    provider: 'Wesleyan University',
    url: 'https://www.coursera.org/learn/social-psychology',
    description: 'Ever wonder why people do what they do? This course explores how thoughts, feelings, and behaviors are influenced by others. Covers conformity, persuasion, group dynamics, prejudice, and aggression.',
    teachingStyle: ['lecture-heavy', 'discussion-heavy'],
    cognitiveDemand: ['narrative', 'systems-thinking'],
    socialStructure: 'large-cohort',
    difficulty: 'Beginner',
    prerequisites: [],
    domainTags: ['social-psychology', 'behavioral-science', 'sociology'],
    outcomes: ['Understanding social influence', 'Group dynamics', 'Prejudice and discrimination awareness', 'Research methodology'],
    demandProfile: { cognitiveDepth: 48, motivationalClarity: 55, socialLearningAffinity: 65, challengeAppetite: 30, interestCoherence: 50 }
  }
];

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/match-your-course', {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB');

    // Clear existing courses
    const deleted = await Course.deleteMany({});
    console.log(`Cleared ${deleted.deletedCount} existing courses`);

    // Insert mock courses
    const courses = await Course.insertMany(MOCK_COURSES);
    console.log(`Seeded ${courses.length} courses successfully`);

    // Log summary
    courses.forEach(c => {
      console.log(`  ✓ ${c.title} (${c.provider}) - ${c.difficulty}`);
    });

    await mongoose.connection.close();
    console.log('\nSeed complete. Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
