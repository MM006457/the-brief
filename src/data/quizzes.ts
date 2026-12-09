// Weekly quizzes, one per issue number.
// To add next week's: copy the block for issue 1, change `issue` to 2, and write 3 questions.
// `answer` is the position of the correct option, counting from 0 (first option = 0).

export const quizzes = [
  {
    issue: 1,
    title: "The price of control",
    questions: [
      {
        q: "DoorDash agreed to pay 26% above Instacart's share price. What is that extra amount paying for?",
        options: [
          "Control of the whole company",
          "Instacart's existing debt",
          "A guarantee that the deal is profitable",
          "Approval from competition regulators",
        ],
        answer: 0,
        why: "A share price values a tiny slice of a company. Buying all of it gives you control of strategy and costs, and shareholders want a reward before they sell.",
      },
      {
        q: "A buyer pays a premium, but the synergies turn out to be worth less than that premium. What happened?",
        options: ["The deal created value", "The buyer overpaid", "The buyer avoided tax", "The deal became a stock deal"],
        answer: 1,
        why: "A deal only creates value if the synergies are worth more than the premium. If not, the buyer has overpaid, which happens more often than you'd think.",
      },
      {
        q: "Why does paying mostly in cash send a confident signal?",
        options: [
          "Cash deals can't be blocked by regulators",
          "Cash deals are always cheaper",
          "The buyer commits real money instead of handing over its own shares",
          "Instacart shareholders keep a share of future gains",
        ],
        answer: 2,
        why: "Paying in cash shows the buyer believes the deal is worth it. The seller gets certainty, but gives up any upside if the combined company does well.",
      },
    ],
  },
  {
    issue: 2,
    title: "Shoppers, sellers and rule-makers",
    questions: [
      {
        q: "More Brits plan to shop Black Friday, yet UK spending is forecast to fall 32% to £9.9bn. What best explains the gap?",
        options: [
          "Retailers are offering smaller discounts",
          "Shoppers are hunting for deals but spending less per basket",
          "Most Black Friday sales have moved to January",
          "Online shopping has stopped being counted",
        ],
        answer: 1,
        why: "Footfall is up but baskets have shrunk. With energy bills and rates rising, people buy what they needed anyway and skip the extras.",
      },
      {
        q: "The Bank of England raised Bank Rate to 4% in November, its first rise since 2023. Why does that hit Black Friday?",
        options: [
          "It makes imported goods cheaper",
          "Higher mortgage and loan costs leave households less to spend",
          "It forces retailers to close on Black Friday",
          "It cuts the price of energy",
        ],
        answer: 1,
        why: "Higher rates push up mortgage and borrowing costs. Every extra pound spent on repayments is a pound that doesn't reach the shops.",
      },
      {
        q: "Metro Bank launched a formal sale process with no buyer lined up. Why might a board choose to sell at this moment?",
        options: [
          "The bank is about to run out of money",
          "Regulators ordered the sale",
          "Its turnaround is proven, but the share price hasn't fully caught up",
          "UK law requires banks to sell every five years",
        ],
        answer: 2,
        why: "Selling after a recovery locks in gains while the story is strongest. A buyer may pay up for profits that the share price hasn't priced in yet.",
      },
      {
        q: "In the US AI debate, what would federal 'preemption' do?",
        options: [
          "Ban AI models above a certain size",
          "Let each state set its own AI rules",
          "Replace state AI laws with one national rulebook",
          "Hand AI regulation to the EU",
        ],
        answer: 2,
        why: "Preemption means a national law overrides state laws on the same subject. Supporters say one rulebook cuts compliance costs; governors want room to act themselves.",
      },
    ],
  },
  {
    issue: 3,
    title: "Who's really paying?",
    questions: [
      {
        q: "In the Thames Water rescue plan, who loses the most?",
        options: [
          "Senior (Class A) lenders",
          "Junior (Class B) lenders",
          "The original shareholders",
          "Ofwat",
        ],
        answer: 2,
        why: "Shareholders sit at the bottom of the capital structure, so they're wiped out first. Class B lenders lose everything they're owed, and senior lenders take a 40% haircut in exchange for ownership.",
      },
      {
        q: "Why would Thames Water's senior lenders accept writing off 40% of what they're owed?",
        options: [
          "The law forces them to",
          "Special administration could leave them with even less, years later",
          "They're paid back by the government instead",
          "A haircut increases their interest payments",
        ],
        answer: 1,
        why: "A certain loss now beats an uncertain, bigger one later. In return, the lenders end up owning the company.",
      },
      {
        q: "Around three-quarters of Revolut's revenue comes from fees rather than interest. What does that make it most sensitive to?",
        options: [
          "Interest rate cuts",
          "How much customers spend, travel and trade",
          "The price of its shares",
          "UK banking regulation only",
        ],
        answer: 1,
        why: "Fee income comes from activity: card taps, currency swaps, trading and paid plans. When money is tight, people do less of all of it.",
      },
      {
        q: "Monzo earns heavily from the balances in customer accounts and from lending. What happens to that income if interest rates fall?",
        options: [
          "It rises, because people borrow more",
          "It stays the same",
          "It shrinks, because the bank earns less on deposits",
          "It moves to fee income automatically",
        ],
        answer: 2,
        why: "A bank earns the gap between what it pays on deposits and what it earns by lending or holding them. Lower rates squeeze that gap.",
      },
      {
        q: "Paramount paid Warner Bros. Discovery shareholders about $31 a share in cash. Why is a cash deal seen as a stronger signal than an all-stock deal?",
        options: [
          "Cash deals are always cheaper",
          "The buyer commits real money and takes all the risk",
          "Cash deals don't need regulatory approval",
          "Sellers keep a share of future gains",
        ],
        answer: 1,
        why: "Paying cash shows conviction. In an all-stock deal the seller's investors become shareholders, so the risk is shared.",
      },
      {
        q: "SpaceX's $250bn purchase of xAI was the largest deal ever recorded. What makes that figure harder to rely on than Paramount's $110bn?",
        options: [
          "It was paid in euros",
          "It was blocked by regulators",
          "It was all-stock, between companies with the same owner, and the price wasn't published",
          "It hasn't completed yet",
        ],
        answer: 2,
        why: "No cash changed hands, Musk sat on both sides and the value came from reports. A disclosed cash price is much easier to verify.",
      },
    ],
  },
  {
    issue: 4,
    title: "The twelve days of Briefmas",
    questions: [
      {
        q: "🎄 On the first day of Briefmas, markets priced about 80% for a December rate hike. What did 64 of 65 economists in a Reuters poll expect instead?",
        options: [
          "A rate cut before Christmas",
          "A hold in December and a hike in February 2027",
          "Two hikes in a row",
          "The Bank to stop meeting until spring",
        ],
        answer: 1,
        why: "Traders bet the Bank strikes before Christmas; economists think it waits until February. One side is about to be wrong.",
      },
      {
        q: "⛽ Headline inflation hit 3.6%, but core inflation stayed at 2.8%. What does that gap tell the Bank of England?",
        options: [
          "Prices are rising evenly across the economy",
          "The pressure is mostly from volatile items like fuel",
          "Wages are falling",
          "The Bank has already won the fight against inflation",
        ],
        answer: 1,
        why: "Core inflation strips out volatile items like fuel and food. A calm core suggests a fuel shock rather than prices rising everywhere, which is the case for patience.",
      },
      {
        q: "🎁 You swap £100 for 100 stablecoins. The issuer puts your £100 into government bonds. Who keeps the interest?",
        options: [
          "You do",
          "The Bank of England",
          "The issuer",
          "Nobody: the bonds pay no interest",
        ],
        answer: 2,
        why: "That's the stablecoin business model, and the Bank's rules ban issuers from paying holders interest. It's a bank's model without being a bank.",
      },
      {
        q: "🏦 Why does the Bank of England worry about people moving savings into stablecoins?",
        options: [
          "Banks would have fewer deposits to lend out as mortgages and loans",
          "Stablecoins are illegal in the UK",
          "It would push the pound up too fast",
          "It would stop people using cards",
        ],
        answer: 0,
        why: "Deposits fund lending. Every pound that leaves a bank for a stablecoin is a pound that can't fund a mortgage or a business loan.",
      },
      {
        q: "⚽ Bezos's group paid about £2bn for 38% of Liverpool, bought from its existing owners. Where does the £2bn go?",
        options: [
          "Into Liverpool's transfer budget",
          "To Fenway Sports Group, the selling owner",
          "To the Premier League",
          "To the Independent Football Regulator",
        ],
        answer: 1,
        why: "It's a secondary sale: the money goes to whoever sells the shares. Only a primary sale of new shares would put cash into the club itself.",
      },
    ],
  },
];
