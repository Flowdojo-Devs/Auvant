// Sample content until the articles come from Sanity.
export const CATEGORIES = ["Capital Structure", "M&A", "Restructuring", "AI Finance"];

const AUTHORS = {
  james: { name: "James Okafor", photo: "/images/insights/authors/james.webp" },
  elena: { name: "Elena Marchetti", photo: "/images/insights/authors/elena.webp" },
  priya: { name: "Priya Raman", photo: "/images/insights/authors/priya.webp" },
};

const SAMPLES = [
  ["M&A", "Synergies that survive the first 100 days", "Which savings show up on schedule, which slip, and how to price the difference before you sign.", "james", 7, "Nov 17, 2026"],
  ["Capital Structure", "The 2028 refinancing wall, and why it matters now", "Over a third of our clients’ debt comes due in a single year. Boards that start now get to choose their window.", "elena", 8, "Nov 12, 2026"],
  ["M&A", "What boards miss in mid-market valuations", "Five assumptions that quietly move the price, and how to test them before you vote.", "james", 6, "Nov 5, 2026"],
  ["AI Finance", "How we review every AI answer before the board sees it", "Inside the partner review step behind Auvant Intelligence.", "james", 5, "Oct 29, 2026"],
  ["Capital Structure", "Refinancing in a higher-for-longer market", "When to move on maturities, and when waiting is the cheaper option.", "elena", 7, "Oct 22, 2026"],
  ["Restructuring", "Covenant headroom: the early-warning metric", "Why the headroom trend tells you more than the covenant itself.", "elena", 6, "Oct 15, 2026"],
  ["Restructuring", "Building one version of the numbers", "What changes when the CFO and the advisor work in the same live model.", "priya", 5, "Oct 8, 2026"],
  ["M&A", "Case study: a listed industrial cuts leverage by a full turn", "How a carve-out, a refinancing and a buyback fit into one plan.", "james", 9, "Oct 1, 2026"],
  ["Restructuring", "When to call your lenders before they call you", "The early conversations that keep your options open when ratios start to drift.", "elena", 5, "Sep 24, 2026"],
].map(([category, title, excerpt, author, minutes, date], i) => ({
  category,
  title,
  excerpt,
  author: AUTHORS[author],
  minutes,
  date,
  image: `/images/insights/article-${i + 1}.webp`,
  link: "#",
}));

// The design lists 50 results; the nine samples repeat to fill them.
export const ARTICLES = Array.from({ length: 50 }, (_, i) => ({ ...SAMPLES[i % SAMPLES.length], id: i }));
