import type { CaseStudy, Media } from "./types";

// Media without a `src` shows as a labelled placeholder.
// To add the real file: put it in public/work/fora/ and set src: "/work/fora/<file>".
const slot = (label: string, ratio = 16 / 10, fit?: Media["fit"]): Media => ({
  label,
  ratio,
  bg: "#1E1E21",
  fit,
});

/** Real screen export in public/work/fora/, shown whole on the app's background colour */
const shot = (name: string, label: string, ratio = 4 / 5): Media => ({
  src: `/work/fora/${name}.jpg`,
  label,
  ratio,
  bg: "#F8F9FB",
  fit: "contain",
  inset: 6,
});

/** Screen recording in public/work/fora/, shown whole on its own light background */
const rec = (name: string, label: string, videoRatio: number, ratio = 4 / 5): Media => ({
  src: `/work/fora/${name}.mp4`,
  poster: `/work/fora/posters/${name}.jpg`,
  label,
  ratio,
  videoRatio,
  bg: "#F8F8FA",
  fit: "contain",
});

export const fora: CaseStudy = {
  slug: "fora",
  tags: ["Fintech", "Wealth management", "Web & mobile", "2021 – 2026"],
  title: "Fora",
  summary:
    "I led the vision for reimagining Kudy’s digital investment experience, designing a new platform that made it easier for high-net-worth clients to discover investment opportunities, invest, and manage their portfolios. Kudy is a global alternative investment manager providing financial services and investment solutions to high-net-worth individuals.",
  facts: [
    { label: "Role", value: "Lead Designer" },
    { label: "Team", value: "1 PM, 6 engineers" },
    { label: "Prototype / Live website", value: "Live Website", href: "https://www.kudy.io" },
    { label: "Year", value: "2021 – 2026" },
  ],
  hero: {
    src: "/videos/fora.mp4",
    poster: "/videos/posters/fora.jpg",
    ratio: 2202 / 1440,
    label: "Fora dashboard",
    bg: "#1E1E21",
  },
  short: {
    product:
      "Fora is Kudy’s digital investment platform, available across web and mobile. It gives clients a central place to manage their investments, from investing in Eurobonds and mutual funds to managing portfolios across different regions. Clients can also quickly discover investment opportunities, review transaction history, and track portfolio performance.",
    problem:
      "Kudy started as a private investment club, and for years an account manager handled everything for every client. As the company grew into a global fund manager, that stopped scaling. Clients waited on replies, and the team spent their days on requests clients could have done themselves.",
    outcome:
      "Since launch, more than 2,000 clients have signed up and use Fora, with over $4 million and ₦1.8 billion in transactions processed through the platform’s payment infrastructure. The platform also contributed to a 30% increase in user satisfaction and improved the speed and efficiency of operations.",
  },
  stats: [
    { value: "2,000+", label: "clients signed up and actively using Fora" },
    { value: "$4M+", label: "in dollar transactions processed" },
    { value: "₦1.8B+", label: "in naira transactions processed" },
    { value: "+30%", label: "in user satisfaction" },
  ],
  showcase: [
    {
      type: "statement",
      label: "Finding a fund",
      text: "Clients told us they struggled to discover which funds were available to them. I then designed a dedicated Funds page that brings all available investments into one place, with clear information to help clients understand and compare their options.",
    },
    {
      type: "grid",
      items: [
        { media: shot("funds-list", "Funds list"), caption: "Users can now see a list of available funds" },
        { media: shot("fund-detail", "Fund detail page"), caption: "A detailed page of what the fund is about" },
      ],
    },
    {
      type: "statement",
      label: "Investing",
      text: "Subscribing to a fund or selling out of one used to mean an email and a wait. Now clients do it in the app, in dollars or naira.",
    },
    {
      type: "grid",
      items: [
        { media: rec("buy-fund", "Subscribing to a fund", 826 / 1080), caption: "Subscribing to a Fund with all available payment options" },
        { media: rec("sell-fund", "Selling a fund", 970 / 1326), caption: "Users can easily sell a Fund without sending an email." },
      ],
    },
    {
      type: "statement",
      label: "The dashboard",
      text: "I kept the dashboard focused on what matters most: giving clients a clear view of how their money is performing.",
    },
    {
      type: "media",
      media: { src: "/work/fora/overview-web.jpg", label: "Fora overview dashboard on web", ratio: 2400 / 1800, bg: "#F8F9FB" },
      caption: "Recent transactions and portfolio balance are seen at a glance.",
    },
    {
      type: "statement",
      label: "Onboarding",
      text: "We brought KYC and compliance into the platform, allowing clients to complete identity checks and submit required documents digitally. The system also supported Kudy’s regulatory processes by maintaining records for PEP screening and other client compliance requirements.",
    },
    {
      type: "media",
      media: { src: "/work/fora/onboarding.mp4", poster: "/work/fora/posters/onboarding.jpg", label: "Onboarding and KYC on web", ratio: 1600 / 1000, bg: "#F8F8FA" },
      caption: "Collecting accurate information from users during onboarding",
    },
    {
      type: "media",
      media: { src: "/work/fora/pep-web.jpg", label: "Politically exposed persons form on web", ratio: 2000 / 1500, bg: "#F8F9FB" },
      caption: "In line with regulatory compliance, users can indicate if they are politically exposed persons",
    },
    {
      type: "statement",
      label: "Design system",
      text: "As Fora evolved across web and mobile, we needed a more consistent foundation that could scale with the growing product. I developed a design system that brought typography, colour, UI components, and interaction patterns into one cohesive visual language, making it easier to maintain consistency and move faster as new features and products were introduced.",
    },
    { type: "media", media: { src: "/work/fora/design-system.jpg", label: "Fora design system: typography, buttons and segmented control", ratio: 2400 / 1707, bg: "#FFFFFF" }, caption: "Typography, buttons, and segmented control." },
    { type: "media", media: { src: "/work/fora/design-system-2.jpg", label: "Fora design system: colours, date pickers, file upload and shadows", ratio: 2400 / 1707, bg: "#FFFFFF" }, caption: "Colours, date picker and more" },
    {
      type: "statement",
      label: "After launch",
      text: "Once the basics worked, we added two things the business had wanted for a while: referrals and Kudy Kredit.",
    },
    {
      type: "grid",
      items: [
        { media: shot("kudy-kredit", "Requesting a Kudy Kredit loan"), caption: "Users enter any amount and see how much they'll be paying back instantly" },
        { media: rec("withdraw", "Withdrawing to a saved bank account", 1000 / 1250), caption: "Quick withdrawals with saved bank accounts" },
      ],
    },
    { type: "statement", text: "More screens" },
    {
      type: "grid",
      items: [
        {
          media: rec("kai", "KAI, Kudy's AI agent, answering a question about funds", 558 / 992, 9 / 16),
          caption: "KAI: Kudy's in-house AI agent designed to help with client experience tasks.",
        },
        {
          media: shot("kyc-docs", "Compliance documents and their status", 9 / 16),
          caption: "Users can check the status of their KYC documents.",
        },
        {
          media: shot("transactions", "Transaction history", 9 / 16),
          caption: "Transaction history gives users visibility into their recent investment activity.",
        },
      ],
    },
  ],
  full: {
    title: "Making wealth creation accessible",
    standfirst:
      "How we took Kudy from a club where an account manager did everything to a platform 2,000+ clients use on their own.",
    chapters: [
      {
        id: "setting",
        title: "Context",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Kudy is an alternative investment manager licensed in Luxembourg and, since 2023, by Nigeria’s SEC. It gives clients access to investments such as Eurobonds and mutual funds across different currencies.",
              "But Kudy didn’t start this way. It began as a private investment club where each member was supported by an account manager. If you wanted to invest in a fund, withdraw money, or understand how an investment worked, you had to contact your account manager and wait for them to handle it.",
              "That model worked when Kudy had a small, closely connected group of clients. As the business grew, however, the account-manager model became a bottleneck. More clients meant more requests, longer response times, and an operations team spending much of its time handling tasks that could be managed digitally.",
              "I’ve been the lead designer on Fora since 2021, working closely with a product manager and engineering team to turn Kudy’s investment services into a connected digital experience across web and mobile. The platform launched in late 2021, giving clients more control over their investments while reducing the reliance on account managers for everyday tasks.",
            ],
          },
          { type: "media", media: { src: "/work/fora/devices.jpg", ratio: 2400 / 1056, label: "Fora on web and mobile, side by side", bg: "#F5F8FF" } },
        ],
      },
      {
        id: "research",
        title: "Research & competitive analysis",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I conducted a competitive analysis of investment platforms offering similar services, looking specifically at PiggyVest and Cowrywise. I analysed how they structure their investment products, communicate fund information, and enable users to manage their investments through their apps. This helped me identify opportunities to improve Kudy’s experience and address three key challenges:",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Limited fund information", body: "Clients had limited visibility into how funds worked and the details of each investment. This lack of information made it harder to understand their options and make informed investment decisions." },
              { title: "Friction around deposits and withdrawals", body: "Clients often had to go through an account manager to deposit or withdraw funds. This added unnecessary steps and made simple transactions dependent on another person." },
              { title: "Limited self-service", body: "As Kudy grew, relying on account managers for routine actions became difficult to scale. A self-service dashboard was needed to give clients more control over their accounts, reduce response times, and allow them to complete everyday investment tasks independently." },
            ],
          },
        ],
      },
      {
        id: "principles",
        title: "Product Decisions",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Before designing any screens, I worked out the decisions that would shape the whole product. Three of them mattered more than the rest.",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Funds should explain themselves", body: "Clients relied on their account manager to tell them what a fund invested in and whether it suited them. I wanted every fund to have its own page with enough detail to compare options and decide without asking anyone." },
              { title: "Moving money shouldn’t need a person", body: "Subscribing, selling and withdrawing all used to go through an account manager. I wanted clients to finish each one inside Fora, with every available payment option and saved bank accounts, so nothing depended on someone replying to an email." },
              { title: "The dashboard should be the first place clients go", body: "It was tempting to put everything on the dashboard. I kept it focused on how clients’ money is performing, with their portfolio balance and recent transactions at a glance, so it became where they checked first, not a fallback when their account manager was busy." },
            ],
          },
        ],
      },
      {
        id: "investing",
        title: "Investing, start to finish",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Most of what clients do in Fora comes down to three things: find a fund, put money in or take it out, and check how they're doing. I built the dashboard around those and kept everything else out of the way.",
              "Each fund has its own dedicated page, giving clients a clear view of what the fund invests in, its rate of return, and other key information they need to evaluate an opportunity. The goal was to make the information clear enough for clients to understand their options and make more informed investment decisions without relying on an account manager.",
              "Because Kudy serves clients investing across different markets, currencies, and regions, the experience also needed to support international transactions. I designed the investment flow around an integrated payment system that allows clients to deposit and withdraw funds while accounting for the different currencies used across the platform.",
            ],
          },
          {
            type: "grid",
            items: [
              { media: shot("funds-list", "Funds list"), caption: "A list of available Funds a user can invest in" },
              { media: shot("fund-detail", "Fund detail page"), caption: "All information needed to make an investment decision is shown to the user" },
            ],
          },
          {
            type: "grid",
            items: [
              { media: rec("buy-fund", "Subscribing to a fund", 826 / 1080), caption: "Access to multiple payment methods" },
              { media: rec("sell-fund", "Selling a fund", 970 / 1326), caption: "Users can sell their fund with a click of a button" },
            ],
          },
          { type: "media", media: { src: "/work/fora/overview-web.jpg", label: "Fora overview dashboard on web", ratio: 2400 / 1800, bg: "#F8F9FB" }, caption: "Recent transactions and portfolio balance are seen at a glance." },
        ],
      },
      {
        id: "onboarding",
        title: "Getting the paperwork out of the way",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Before clients can invest, they must complete regulatory KYC (Know Your Customer) checks and provide the necessary identity and compliance documents. These requirements vary across the regions in which Kudy operates. Previously, clients submitted their documents by email, leaving the operations team to review and process them manually.",
              "I designed a more structured digital onboarding experience that brought document submission and identity verification directly into the platform. Since onboarding is a client's first interaction with Fora, it was important to make the process straightforward while meeting Kudy's regulatory obligations.",
              "Beyond document collection, the system was designed to support compliance monitoring by maintaining client records, identifying politically exposed persons (PEPs), and helping flag suspicious activity and potential fraud patterns. This gave Kudy a more scalable approach to client verification, risk monitoring, and regulatory compliance.",
            ],
          },
          {
            type: "media",
            media: { src: "/work/fora/onboarding.mp4", poster: "/work/fora/posters/onboarding.jpg", label: "Onboarding and KYC on web", ratio: 1600 / 1000, bg: "#F8F8FA" },
            caption: "Collecting accurate information from users during onboarding",
          },
          {
            type: "media",
            media: { src: "/work/fora/pep-web.jpg", label: "Politically exposed persons form on web", ratio: 2000 / 1500, bg: "#F8F9FB" },
            caption: "In line with regulatory compliance, users can indicate if they are politically exposed persons",
          },
        ],
      },
      {
        id: "system",
        title: "Building the design system",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "As Fora grew across web and mobile, keeping track of every component by hand got messy quickly. I built a design system from scratch using atomic design: grids, side navigation, colour, type, segmented controls, cards and so on, each defined once and reused.",
              "It made my own work faster, but the bigger win was for the engineers. They were building from the same parts I was designing with, so there was less back and forth about spacing and states.",
            ],
          },
          { type: "media", media: { src: "/work/fora/design-system.jpg", label: "Fora design system: typography, buttons and segmented control", ratio: 2400 / 1707, bg: "#FFFFFF" }, caption: "Typography, buttons, and segmented control." },
          { type: "media", media: { src: "/work/fora/design-system-2.jpg", label: "Fora design system: colours, date pickers, file upload and shadows", ratio: 2400 / 1707, bg: "#FFFFFF" }, caption: "Colours, date picker and more" },
        ],
      },
      {
        id: "outcome",
        title: "What happened after launch",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "2,000+", label: "clients signed up and actively using Fora" },
              { value: "$4M+", label: "in dollar transactions processed" },
              { value: "₦1.8B+", label: "in naira transactions processed" },
              { value: "+30%", label: "in user satisfaction" },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "With onboarding and investing working without help, we had room to add more. We built a referral rewards programme and Kudy Kredit, which lets clients take out a loan backed by their own investment portfolio. Kudy Kredit also gave the business a new source of revenue.",
            ],
          },
          {
            type: "grid",
            items: [
              { media: shot("kudy-kredit", "Requesting a Kudy Kredit loan"), caption: "Kudy Kredit" },
              { media: rec("withdraw", "Withdrawing to a saved bank account", 1000 / 1250), caption: "Quick withdrawals with saved bank accounts" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        title: "Looking back",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Kudy's clients are mostly high-net-worth individuals and corporate clients, and a lot of them are older and don't spend their day in apps. Early on I leaned on patterns from consumer fintech that assume a younger, app-native user. I had to pull back from some of that and make things more explicit than I would for a typical consumer app.",
              "Building the design system from scratch was one of the most useful things I did on the project. Every feature after it was quicker to design and easier for the team to build, and I'd start one earlier next time.",
              "It also changed how I think about financial products in general. People are trusting you with their money, so I found myself asking of every screen whether it made the product feel more trustworthy or less.",
            ],
          },
        ],
      },
    ],
  },
};
