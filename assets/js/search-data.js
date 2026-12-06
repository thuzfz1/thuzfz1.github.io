// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Preprints and publications in reverse chronological order. An asterisk marks equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Education, research experience, publications, and honors.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-reward-generalization-in-rlhf-a-topological-perspective-appears-in-findings-of-acl-2025",
          title: 'Reward Generalization in RLHF: A Topological Perspective appears in Findings of ACL 2025....',
          description: "",
          section: "News",},{id: "news-started-my-ph-d-at-the-university-of-texas-at-austin-advised-by-prof-liu-leqi",
          title: 'Started my Ph.D. at The University of Texas at Austin, advised by Prof....',
          description: "",
          section: "News",},{id: "news-new-preprint-curriculum-learning-guided-progressive-distillation-in-large-language-models",
          title: 'New preprint: Curriculum Learning-Guided Progressive Distillation in Large Language Models.',
          description: "",
          section: "News",},{id: "news-new-preprint-with-the-uk-ai-security-institute-prism-x-a-study-of-personalised-fine-tuning-with-530-participants-from-52-countries",
          title: 'New preprint with the UK AI Security Institute: PRISM-X, a study of personalised...',
          description: "",
          section: "News",},{id: "news-new-preprint-collaborative-theory-of-mind-on-training-llms-to-anticipate-how-a-user-will-respond-and-to-revise-before-replying",
          title: 'New preprint: Collaborative Theory of Mind, on training LLMs to anticipate how a...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%65%72%65%6E%63%65%7A%66%7A@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Q86vH0AAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/thuzfz1", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
