import fashionSpiritPortal from '../assets/fashion-spirit-portal.gif'
import cvPdf from '../assets/CV.pdf'
import cvPreview from '../assets/previewCV-png.png'

export const siteContent = {
  brand: 'Davi.n3t',
  space: {
    intro: 'Welcome to Davin3t. This is my little part of the vast network we call the internet. In the digital realm we can create freely and express ourselves without the confines of social media. This is me on display in the boutique window for everyone to watch. This is me on stage where I direct the play. Now I encourage you to explore my digital world while also exploring your own innerworld.',
    portals: [
      {
        id: 'music',
        title: 'Digital shrine',
        summary: 'A room filled with the sounds I love, the people who inspire me, my interests and dearest distractions. What makes me, me? Why do I like the things I like? ',
        image: '/assets/portals/digiportal.gif',
      },
      {
        id: 'about',
        title: 'Work and Collaboration',
        summary: 'The central space for work, projects, creative direction, and who I am professionally.',
        image: '/assets/portals/n3tportal.gif',
      },
      {
        id: 'expression',
        title: 'Expression',
        summary: 'A place where all my expression is dispayed and up for interpretation. What did Davi feel here? Why did they post that? Why do they dress like that? ',
        image: fashionSpiritPortal,
      },
      {
        id: 'discord',
        short: 'Community',
        title: 'The Tribe',
        summary: 'A community for gamers, artists, and open-minded people to play, share ideas, and explore life together.',
        image: '/assets/portals/tribe-portal.svg',
      },
    ],
  },
  hero: {
    eyebrow: 'A personal digital space',
    title: 'Source consciousness, expressed through code.',
    description: 'I build thoughtful digital spaces for reflection, creativity, and meaningful connection.',
  },
  values: ['Creative technology', 'Spirituality', 'Community', 'Human-centered design'],
  projects: [
    { title: 'Gathering Garden', number: '01', description: 'A digital garden for gathering ideas, people, and small moments of wonder.', image: '/assets/projects/gathering-garden.jpg', href: 'https://kingtutz.github.io/gritsquare-grupp1-fe25/', github: 'https://github.com/Kingtutz/gritsquare-grupp1-fe25', type: 'Group project / styling and features' },
    { title: 'Reading List', number: '02', description: 'A thoughtful little interface for keeping the things I want to return to.', image: '/assets/projects/reading-list.jpg', href: 'https://davireads.netlify.app/', github: 'https://github.com/Davve420/fe25-js2-laslista-david-brolin', type: 'Interactive app / realtime database' },
    { title: 'MovieFinder', number: '03', description: 'A playful search experience where finding a story feels like opening a portal.', image: '/assets/projects/movie-finder.jpg', href: 'https://davve420.github.io/fe25-js-slutuppgift-david-brolin/', github: 'https://github.com/davve420/fe25-js-slutuppgift-david-brolin', type: 'JavaScript app / API integration' },
    { title: 'Solar Punk', number: '04', description: 'A hopeful visual world for imagining more sustainable futures.', image: '/assets/projects/solar-city.jpg', href: '/legacy/solarpunk.html', type: 'Ongoing visual world' },
    { title: 'FungiDiet', number: '05', description: 'A prototype web shop for a personal brand with a strange, black metal charm.', image: '/assets/projects/fungi-diet.png', href: 'https://fungidiet.netlify.app/', github: 'https://github.com/Davve420/Fungi.Diet', type: 'Prototype webshop' },
    { title: "Hornet's Silk & Songs", number: '06', description: 'A design-forward game fan page made as a visual experiment.', image: '/assets/projects/hornets-silk-songs.png', href: 'https://hornetsilksong.netlify.app/', github: 'https://github.com/Davve420/Hornet-HTMLdesign', type: 'Creative design page' },
    { title: 'PlushieWorld', number: '07', description: 'A playful React shopping demo with a soft, collectible world.', image: '/assets/projects/plushie-world.png', href: 'https://plushieworld.netlify.app/', github: 'https://github.com/Davve420/PlushieWorldClient', type: 'React shopping demo' },
    { title: 'Hangman', number: '08', description: 'A small browser game and an early exercise in interaction design.', image: '/assets/projects/hangman.jpg', href: '/legacy/hangman/index.html', type: 'Browser mini game' },
    { title: 'Time Capsule', number: '09', description: 'An archive from my first web era, kept as part of the journey.', image: '/assets/projects/time-capsule.jpg', href: '/legacy/FirstPage/index.html', type: 'First web era archive' },
    { title: 'Världsvän', number: '10', description: 'A travel inspiration experience for discovering places and finding the next destination.', image: '/assets/projects/world-friend.svg', href: 'https://varldsvan.netlify.app/', type: 'Travel discovery / React app' },
    
  ],
  about: {
    eyebrow: 'A personal space for conversation and creativity',
    title: 'A space to find your way back to yourself.',
    intro: "I'm David (Davi). I've had to learn how to stand strong, meet parts of myself that felt left behind, and keep making room to heal. I'm still in that process. I want to share what has helped me, listen to what life feels like for you, and leave room for you to find what feels true in your own experience.",
    quote: "I don't just build websites. I create digital experiences that bring ideas, identities and imagination to life.",
    support: {
      eyebrow: 'A conversation, not a course',
      title: 'Your story, at your pace.',
      intro: "I imagine these as open, human conversations about the things that feel difficult, the patterns you're trying to understand, and the parts of yourself you want to make room for.",
      anchor: 'Your suffering can be your bridge.',
      anchorContext: 'What has made you feel alone can also become a point of recognition with someone who understands.',
      approach: "I can listen and share pieces of my own path and what has helped me. Not as a formula or a set of answers for you, but as another perspective to explore together. You decide what you want to share and what feels useful to take away.",
      boundary: "This is an early idea, rooted in my lived experience—not therapy, counselling, or medical care. I'm exploring whether people would be interested; there is no course, program, or paid offer to book right now. Please don't include private or sensitive details in the interest form.",
    },
    supportSteps: [
      { title: 'You bring what is present', text: 'A struggle, a question, or simply a feeling you have been carrying. You choose where we begin.' },
      { title: 'I listen and share honestly', text: 'I can offer parts of my own story and the things that have helped me, while respecting that your experience is your own.' },
      { title: 'We reflect, without a script', text: 'We can notice what resonates and what you might want to explore next. No pressure to reach a breakthrough.' },
    ],
    frontendIntro: "I also care deeply about the way ideas take shape online. I study frontend development and enjoy bringing visual direction, interaction, and code together to build digital spaces with a distinct point of view.",
    identity: [
      {
        title: 'Design and development, together',
        text: 'I like moving between the visual and the technical: understanding why something should feel a certain way, then helping make it work in a browser.',
      },
      {
        title: 'A digital world of my own',
        text: 'My portfolio is also a creative project. It lets me explore how a personal identity can shape the way content is presented and experienced online.',
      },
      {
        title: 'Where I want to go',
        text: 'I want to create digital experiences for people, creators, and businesses—spaces that feel true to who they are, rather than like another ready-made template.',
      },
    ],
    approach: [
      { number: '01', title: 'Understand', text: 'Get to know the brief, the people, and what the experience needs to do.' },
      { number: '02', title: 'Explore', text: 'Try concepts and visual directions through color, typography, shape, and layout.' },
      { number: '03', title: 'Design & prototype', text: 'Shape the visual language and test how important interactions might work.' },
      { number: '04', title: 'Build & refine', text: 'Bring the idea to life with frontend code, then test and improve the result.' },
    ],
    skillGroups: [
      { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Responsive interfaces', 'Git & GitHub'] },
      { title: 'Design & interaction', items: ['UX/UI', 'Visual design', 'Layout & typography', 'Prototyping', 'Interaction design', 'Adobe Photoshop', 'Adobe Illustrator'] },
    ],
    opportunities: [
      { title: 'LIA placement', text: 'I am looking for a LIA placement where I can contribute to real work, learn from a team, and develop across the design-to-frontend process.', tag: 'Learning & work' },
      { title: 'Creative collaborations', text: 'I am open to working with people who want to shape a distinctive digital experience, from the first concept through to the finished build.', tag: 'Let’s make something' },
    ],
  },
  soundtrack: {
    label: 'Current soundtrack',
    title: 'Soft focus, late-night builds, warm synths, and cosmic drift.',
    description: 'Music is part of my creative environment. It helps me think, design, and build spaces that feel alive.',
    mood: 'Dreamy electronica / ambient / melodic house',
    link: 'https://open.spotify.com/',
  },
  socials: [
    { label: 'Instagram', mark: 'ig', href: 'https://www.instagram.com/dav1den/' },
    { label: 'TikTok', mark: 'tk', href: 'https://www.tiktok.com/@davin3t' },
    { label: 'Email', mark: '@', href: 'mailto:davidbrolin04@gmail.com' },
  ],
  credentials: [
    { title: 'My CV', image: cvPreview, href: cvPdf },
    { title: 'AI Certificate', image: '/assets/ai-certificate.png', href: '/assets/ai-certificate.png' },
  ],
}
