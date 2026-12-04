import type { CaseStudy, Media } from "./types";

// Clips are cut from the team's demo video; figures come from the final report.
const dir = "/work/an-urban-rose";
const VIDEO_BG = "#141414";

/** Silent phone clip from the demo (832 x 1040 crop), backdrop recoloured to #141414 */
const clip = (name: string, label: string, ratio = 1): Media => ({
  src: `${dir}/${name}.mp4`,
  poster: `${dir}/posters/${name}.jpg`,
  ratio,
  videoRatio: 832 / 1040,
  fit: "contain",
  bg: VIDEO_BG,
  label,
});

const figure = (name: string, ratio: number, label: string): Media => ({
  src: `${dir}/${name}.jpg`,
  ratio,
  label,
  bg: "#E6E6E6",
});

const slot = (label: string, ratio = 16 / 10): Media => ({ label, ratio, bg: "#1E1E21" });

export const anUrbanRose: CaseStudy = {
  slug: "an-urban-rose",
  tags: ["Sustainable fashion", "AI & AR", "Mobile web", "2025 – 2026"],
  title: "An Urban Rose",
  summary:
    "A small organic T-shirt brand sells mostly at pop-up events. We designed what happens when a shopper scans the tag: they try the tee on with AI, see why it costs £18, and find out where the cotton came from.",
  facts: [
    { label: "Role", value: "UI Designer" },
    { label: "Team", value: "1 PM, 3 researchers, 1 UX designer" },
    {
      label: "Prototype / Live website",
      value: "Prototype",
      href: "https://www.figma.com/proto/6tPmTEkyHCqin2hxBVhZSG/Urban-Rose-v2?node-id=291-8788&viewport=98%2C45%2C0.13&t=STPoUh0aLvjv8NXj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=291%3A8788&page-id=291%3A7190",
    },
    { label: "Year", value: "2025 – 2026" },
  ],
  hero: {
    src: "/videos/an-urban-rose.mp4",
    poster: "/videos/posters/an-urban-rose.jpg",
    ratio: 16 / 9,
    videoRatio: 966 / 1080,
    fit: "contain",
    bg: "#EFF1F5",
    label: "Scanning the QR code on an An Urban Rose hang tag",
  },
  short: {
    product:
      "An Urban Rose is a sustainable fashion brand specialising in organic cotton T-shirts, with most of its sales taking place at pop-up events. We designed a mobile-first web experience that shoppers can access by scanning a QR code on the product's hang tag, making it easier to explore the brand and engage with its products.",
    problem:
      "Many shoppers are interested in sustainable fashion, but price and convenience often influence their purchasing decisions. At pop-up events, these decisions happen quickly. Customers can't try products on, have limited time to explore, and are increasingly sceptical of sustainability claims. The challenge was to communicate the value of An Urban Rose's products in a way that felt authentic and engaging, helping shoppers make more informed choices without overwhelming them with information.",
    outcome:
      "The prototype achieved a System Usability Scale (SUS) score of 81.5, equivalent to an A grade, during moderated usability testing. Participants easily discovered the virtual try-on feature and found the sustainability claims credible. Several also independently explained the value behind the £18 price point, showing that the experience helped communicate the product's worth without requiring additional explanation.",
  },
  stats: [
    { value: "81.5", label: "System Usability Scale score (grade A)" },
    { value: "4.6/5", label: "how easily people found the virtual try-on" },
    { value: "4.2/5", label: "felt they could verify the sustainability claims" },
    { value: "80%", label: "rated it simple to use (2 out of 5 for complexity)" },
  ],
  showcase: [
    {
      type: "statement",
      label: "Scan the tag",
      text: "The experience begins with a QR code on the product's hang tag, taking shoppers directly to the mobile web experience in their phone's browser. This removes the need to download an app, keeping the journey quick and accessible for customers browsing at pop-up events.",
    },
    {
      type: "media",
      media: clip("landing", "Landing page after scanning the tag", 16 / 9),
      caption: "Scanning takes you straight to the brand and the try-on.",
    },
    {
      type: "statement",
      label: "Try it on",
      text: "Fit was one of the first concerns shoppers had when buying without trying the product on. I designed an AI-powered virtual try-on experience that lets customers select a T-shirt colour, take a photo, and preview how it looks on them before making a purchase.",
    },
    {
      type: "grid",
      items: [
        { media: clip("tryon", "Choosing a tee colour in the try-on"), caption: "Trying colours on with the live camera." },
        { media: clip("ai-shots", "AI generating shots of the shopper wearing the tee"), caption: "AI puts you in the tee in a few different scenes." },
      ],
    },
    {
      type: "statement",
      label: "Why £18?",
      text: "Price was the biggest barrier identified during research. To address this, I designed a side-by-side comparison showing the £18 An Urban Rose T-shirt alongside a typical £8 high-street alternative, helping shoppers understand the differences in quality, materials, and value behind the price.",
    },
    {
      type: "media",
      media: clip("compare", "Comparison of fast fashion and An Urban Rose", 16 / 9),
      caption: "Cost per wear, how long it lasts and fabric quality, side by side.",
    },
    {
      type: "statement",
      label: "The story",
      text: "I used a visual storytelling approach to show shoppers where the cotton comes from, how the T-shirts are made, and the communities behind the production process. This made the brand's sustainability story easier to understand through imagery rather than lengthy explanations.",
    },
    {
      type: "grid",
      items: [
        { media: clip("story", "Product story carousel"), caption: "The product story on your phone." },
        { media: clip("ar-story", "Product story playing in AR on the pop-up table"), caption: "The same story playing in AR on the display table at the pop-up." },
      ],
    },
    {
      type: "statement",
      label: "What didn't work",
      text: "Our initial try-on concept required users to hold their phones at arm's length to preview the T-shirt. Early testing revealed that this interaction felt awkward and impractical. Based on this feedback, we moved away from the original approach and introduced an AI-powered virtual try-on, creating a more natural and accessible experience.",
    },
    {
      type: "media",
      media: figure("explorations", 1468 / 1186, "Sprint 1 try-on explorations"),
      caption: "Sprint 1: the original AR try-on using the front camera.",
    },
    {
      type: "media",
      media: figure("merged-flow", 1682 / 1046, "Sprint 2 merged AI and AR flow"),
      caption: "Sprint 2: the flow we tested, from scanning the tag to the story.",
    },
  ],
  full: {
    title: "Making an £18 T-shirt make sense",
    standfirst:
      "A team of six, twelve weeks, and one question: how do you get someone at a pop-up to trust a sustainable brand enough to pay more?",
    chapters: [
      {
        id: "brief",
        title: "The Problem",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "An Urban Rose is a sustainable fashion brand specialising in organic cotton T-shirts, with most of its sales taking place at pop-up events. When we interviewed the founder, they explained how customers typically make purchasing decisions. Visitors, mostly aged 25–50, often decide quickly, influenced by the colours, the feel of the fabric, and the founder's ability to tell the story behind how each product is made.",
              "That personal interaction works when the founder is there to tell the story. But what happens when they aren't? Our challenge was to bridge the gap between consumers expressing an interest in sustainable fashion and actually choosing to buy it. Our research revealed a recurring value-action gap: people said they were willing to pay more for organic clothing, yet often chose an £8 high-street T-shirt over An Urban Rose's £18 alternative.",
              "This was a group project for the Digital Studio Practice module of my MSc at Kingston University. The brief challenged us to create a digital experience built around radical transparency, with a visual identity that felt urban rather than following conventional eco-friendly aesthetics. We also explored ways to give customers a greater role in the lifecycle of their products, from purchase through to what happens when they are no longer needed.",
            ],
          },
          {
            type: "points",
            heading: "What I did",
            items: [
              { title: "UI designer in a team of six", body: "Alongside a project manager, three researchers and a UX designer." },
              { title: "Early explorations", body: "Sketched the first try-on concepts with our project manager." },
              { title: "Try-on camera view", body: "Designed the mid-fidelity camera screen with the colour picker and size dropdown." },
              { title: "High-fidelity UI", body: "Designed the final interface." },
              { title: "Design system and spec", body: "Set up Figma tokens and wrote the developer handoff spec." },
            ],
          },
        ],
      },
      {
        id: "research",
        title: "Why people walk away",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Our research team conducted nine customer interviews in November, alongside an interview with the founder. After reviewing and coding the findings, five recurring barriers to buying sustainable clothing emerged:",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Fit", body: "People weren't sure how the tee would fit or look on them." },
              { title: "Trust", body: "Shoppers were sceptical of sustainability claims they had no way to check." },
              { title: "Price", body: "By far the most common one, with 23 coded mentions of high prices and no clear reason for them." },
              { title: "Awareness", body: "Marion had noticed customers don't know much about certifications unless they're shown in a really obvious way." },
              { title: "Style", body: "Some people worried sustainable clothes wouldn't match how they dress." },
            ],
          },
        ],
      },
      {
        id: "bets",
        title: "Our Approach",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "We followed a Lean UX approach, turning the barriers identified during research into testable hypotheses. Rather than trying to solve everything at once, we focused on small, targeted features that could validate our assumptions through prototyping and usability testing.",
              "Three hypotheses made it into the prototype:",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Virtual try-on would improve purchase confidence", body: "If shoppers could see how a T-shirt looked on them before buying, they would feel more confident about its fit and appearance. We set a target of at least 4 out of 5 for ease of discovering and confidence in using the try-on feature." },
              { title: "Supply chain transparency would build trust", body: "If we presented information about sourcing, production, wages, and certifications through visual storytelling, shoppers would find the sustainability claims more credible and be less likely to perceive them as greenwashing." },
              { title: "Product comparisons would communicate value", body: "If shoppers could compare An Urban Rose's T-shirts with conventional high-street alternatives across cost per wear, product lifespan, and environmental impact, they would better understand the reasoning behind the higher price." },
            ],
          },
          {
            type: "text",
            heading: "A fourth hypothesis: Customer testimonials",
            paragraphs: [
              "We also explored using customer testimonials to build confidence through social proof. However, due to time constraints, we couldn't include this feature in the prototype we tested.",
            ],
          },
        ],
      },
      {
        id: "sprint-1",
        title: "The first try-on didn't work",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Our initial concept was a straightforward AR try-on experience. I designed the mid-fidelity camera interface, which overlaid a virtual T-shirt on the user's front camera, with options to switch between T-shirts and tote bags and select different sizes and colours.",
              "Before investing in high-fidelity designs, three of us tested the concept ourselves. Two usability issues became immediately apparent. First, users had to hold their phones at arm's length to see the full T-shirt, while the camera angle remained awkwardly positioned around chest height. Second, the tote bag try-on offered little value. Unlike clothing, shoppers could easily assess a bag's appearance without needing an augmented reality experience.",
              "We explored a mirror-style interaction as an alternative, and all participants rated it 4 or 5 out of 5 for feeling natural.",
              "This feedback changed our approach. Rather than continuing with the original AR concept, we combined two technologies: AR allowed users to browse and switch between T-shirt colours, while AI generated images of them wearing their selected T-shirt. We also removed the tote bag feature, keeping the experience focused on the problem we were trying to solve.",
            ],
          },
          {
            type: "media",
            media: figure("explorations", 1468 / 1186, "Sprint 1 try-on explorations"),
            caption: "Our first explorations with the front camera.",
          },
          {
            type: "text",
            paragraphs: [
              "Testing on ourselves is obviously biased, and we knew that. But it caught a problem that would have cost us a lot more to find after building everything properly.",
            ],
          },
        ],
      },
      {
        id: "sprint-2",
        title: "Designing the high-fidelity version",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Once we had validated the direction, we moved on to designing the high-fidelity interface. The brief called for a visual identity that felt more urban than the conventional eco-friendly aesthetic. We kept the interface deliberately minimal, allowing the brand identity and product photography to take centre stage.",
              "As the design evolved, we moved away from text-heavy screens towards a more visual approach, using photography, icons, and concise copy to communicate key information. This was an important consideration for the pop-up environment, where shoppers make quick decisions and are unlikely to stop and read lengthy explanations.",
              "Together, we shaped the experience around a simple journey, starting with a QR code on the product hang tag and moving through the virtual try-on, AI-generated photos, price comparison, and product story. We also extended the experience beyond the mobile screen, using augmented reality on the pop-up display table to bring the brand's story to life.",
            ],
          },
          {
            type: "grid",
            items: [
              { media: clip("tryon", "Choosing a tee colour in the try-on"), caption: "Try-on and colours" },
              { media: clip("ai-shots", "AI generating shots of the shopper wearing the tee"), caption: "AI photos" },
            ],
          },
          {
            type: "grid",
            items: [
              { media: clip("compare", "Comparison of fast fashion and An Urban Rose"), caption: "Why the higher price?" },
              { media: clip("story", "Product story carousel"), caption: "The product story" },
            ],
          },
          {
            type: "media",
            media: figure("merged-flow", 1682 / 1046, "Sprint 2 merged AI and AR flow"),
            caption: "The full flow.",
          },
        ],
      },
      {
        id: "testing",
        title: "What testing showed us",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "We conducted six moderated usability sessions remotely via Microsoft Teams, each lasting approximately 30 minutes. Participants were asked to complete three key tasks while talking us through their thought processes:",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Try it on", body: "Find and use the virtual try-on feature to see how the T-shirt looks on them." },
              { title: "Understand the price", body: "Explore why the An Urban Rose T-shirt costs £18 compared to an £8 high-street alternative." },
              { title: "Evaluate the value", body: "Decide whether the product was worth the higher price based on the information presented." },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "After completing the tasks, participants filled in a questionnaire to share their feedback and evaluate the overall experience. This helped us assess usability, clarity, and whether the design addressed the barriers identified during research.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "81.5", label: "System Usability Scale score (grade A)" },
              { value: "4.6/5", label: "finding the virtual try-on" },
              { value: "4.33/5", label: "felt it avoided greenwashing" },
              { value: "4.2/5", label: "clarity of the environmental data" },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "Five of the six described the design as clean and modern, and people explained the price to us without being prompted. All three bets held up. But testing also found things that were broken:",
            ],
          },
          {
            type: "points",
            items: [
              { title: "Users got stuck in the product story", body: "Two of the six participants struggled to exit the story carousel, repeatedly tapping a back button that wasn't working. We classified this as a critical usability issue because it prevented users from navigating the experience." },
              { title: "AR performance was inconsistent on older devices", body: "Four participants experienced loading delays of between 3 and 8 seconds when accessing AR on phones over two years old. One participant eventually abandoned the try-on altogether." },
              { title: "The camera icon caused confusion", body: "One participant interpreted the camera icon as an option to take a photograph rather than an entry point to the virtual try-on. This highlighted the need for clearer visual cues and labelling." },
              { title: "Two buttons failed accessibility checks", body: "Our accessibility review identified two buttons that did not meet WCAG AA colour contrast requirements, making them harder to distinguish and potentially difficult for some users to read." },
              { title: "Users wanted a clearer price breakdown", body: "Two participants wanted to understand exactly where their money was going. Rather than seeing percentages alone, they wanted a breakdown in actual monetary values, such as £2.50 for labour and £3 for materials." },
            ],
          },
          {
            type: "quote",
            text: "All brands say this stuff, how do I know it's true?",
            by: "Participant 5, during testing",
          },
          {
            type: "text",
            paragraphs: [
              "Between 5 and 11 January we fixed what we could. We compressed the AR and image files to cut loading times, put the try-on button in the same place on every screen, and fixed the back button.",
            ],
          },
          {
            type: "media",
            media: figure("key-states", 1686 / 774, "Key interface states"),
            caption: "Key screens: browsing colours in AR, the AI try-on with the comparison, and the story.",
          },
        ],
      },
      {
        id: "system",
        title: "Making it buildable",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "To keep the screens consistent and give a developer something to work from, I set up Figma tokens for colour, typography, grids and component properties. I also wrote a design spec with exact measurements, spacing rules and every state each component can be in.",
            ],
          },
          {
            type: "grid",
            items: [
              { media: slot("Design system: colour and type tokens (Figma)", 4 / 3) },
              { media: slot("Design system: components and states", 4 / 3) },
            ],
          },
        ],
      },
      {
        id: "next",
        title: "What I'd do next",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The results were good, but I don't want to oversell them. We tested with six people, all aged 26 to 34 and already interested in sustainable fashion, so it was a small and fairly friendly group. Most of them had newer phones. Our Figma prototype faked the AR with still images, which hid the lag and tracking problems a real build would have. And a Teams call is nothing like standing at a pop-up with the music on and the fabric in your hands.",
              "If we kept going, I'd test with a wider range of people and phones, build the testimonials we never got to, and properly test the care, repair and recycling features that didn't make it into Sprint 2.",
              "The thing I'll remember most is Participant 5's question. Showing certifications and real sourcing helped, but people still wanted proof they could check, and real numbers in pounds would have done more than percentages did.",
            ],
          },
        ],
      },
    ],
  },
};
