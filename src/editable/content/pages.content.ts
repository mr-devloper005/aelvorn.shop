import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Business listings and PDF documents',
      description: 'Discover business listings and read or download PDF documents, updated as new posts are published.',
      openGraphTitle: 'Business listings and PDF documents',
      openGraphDescription: 'Discover business listings and read or download PDF documents.',
      keywords: ['business listings', 'business directory', 'pdf library', 'documents'],
    },
    hero: {
      badge: 'Latest stories and visuals',
      title: ['A thoughtful home for', 'stories, visuals, and discovery.'],
      description: 'Explore fresh articles, image-led posts, and discoverable content across the platform through a calmer and clearer browsing experience.',
      primaryCta: { label: 'Read latest stories', href: '/article' },
      secondaryCta: { label: 'Explore visuals', href: '/image' },
      searchPlaceholder: 'Search stories, visuals, listings, and more',
      focusLabel: 'Focus',
      featureCardBadge: 'latest cover rotation',
      featureCardTitle: 'Latest posts shape the visual identity of the homepage.',
      featureCardDescription: 'Recent images and stories stay at the center of the experience without changing any core platform behavior.',
    },
    intro: {
      badge: 'About the platform',
      title: 'Built for reading, browsing, and connecting different kinds of content.',
      paragraphs: [
        'This site brings together article-style reading, visual browsing, and structured discovery so visitors can move naturally between different content types.',
        'Instead of separating stories, visuals, and supporting resources into disconnected surfaces, the platform keeps them connected in one place with consistent navigation and easier exploration.',
        'Whether someone starts with a story, an image-led post, a listing, or a resource page, they can keep discovering related content without friction.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Reading-first homepage with stronger emphasis on stories and imagery.',
        'Connected sections for articles, visuals, listings, and supporting resources.',
        'Cleaner browsing rhythm designed to make exploration feel easier.',
        'Lightweight interactions that keep the experience fast and readable.',
      ],
      primaryLink: { label: 'Browse articles', href: '/article' },
      secondaryLink: { label: 'See visuals', href: '/image' },
    },
    cta: {
      badge: 'Start exploring',
      title: 'Explore articles, visuals, and resources through one connected experience.',
      description: 'Move between articles, image-led posts, listings, and resources through one clearer and more connected visual system.',
      primaryCta: { label: 'Browse Articles', href: '/article' },
      secondaryCta: { label: 'Contact Sales', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'Our Story',
    title: 'Businesses and documents in one place.',
    description: `${slot4BrandConfig.siteName} brings business listings and PDF documents together in one place that is easy to search and browse.`,
    paragraphs: [
      'Each listing gathers the details a business has shared, such as its location, phone number and website.',
      'Each document has its own page with a description and a link to open or download the file.',
    ],
    values: [
      {
        title: 'Find it quickly',
        description: 'Search by keyword, or narrow the results by category and content type.',
      },
      {
        title: 'Keep what matters',
        description: 'Bookmark any post with the heart icon and come back to it later in the same browser.',
      },
      {
        title: 'Get in touch',
        description: 'Use the contact page for corrections, new listings or questions about a post.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Send us a message',
    description: 'Ask a question, suggest a listing or document, or report something that needs correcting.',
    formTitle: 'Your message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search posts, topics, categories, and content across the site.',
    },
    hero: {
      badge: 'Search the archive',
      title: 'Find stories, listings, visuals, and resources faster.',
      description: 'Use keywords, categories, and content types to discover posts from every active section of the site.',
      placeholder: 'Search by title, keyword or author',
    },
    resultsTitle: 'Latest searchable content',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Write a post draft.',
    },
    locked: {
      badge: 'Creator access',
      title: 'Log in to write',
      description: 'Drafts are kept in this browser, under the account you create here.',
    },
    hero: {
      badge: 'Write',
      title: 'Write a draft',
      description: 'Choose a content type and add the details. The draft is saved in this browser and is not published to the site.',
    },
    formTitle: 'Content details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Member access',
      title: 'Welcome back',
      description: 'Log in to write and save drafts. Accounts are kept in this browser only.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Site access',
      title: 'Create an account',
      description: 'An account lets you write and save drafts. It is kept in this browser only.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
