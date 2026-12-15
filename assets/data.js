// Extracted by hand from the three publications. Page numbers are the journal page numbers.
// Each "ref" points to the passage, figure or table that supports the statement.

const HYPOTHESIS = {
  id: "BR",
  name: "Biotic resistance hypothesis",
  hik: "An ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity.",
  hikSource: "Hi Knowledge invasion biology hypothesis network, entry BR (v2020.hi-knowledge.org/invasion-biology)",
  origin: "Elton (1958), The Ecology of Invasions by Animals and Plants",
  // Values and counts taken from the annotated sheet (tab "Relevant papers", 170 entries for 154 papers).
  biodiversityMeasures: [["Number of native species", 138], ["Number of native functional groups", 15], ["Proxy", 13], ["Shannon index", 2], ["Native species evenness", 2]],
  resistanceMeasures: [["Number of exotic species", 65], ["Abundance of exotic species", 26], ["Establishment success", 23], ["Biomass of exotic species", 18], ["Cover of exotic species", 16], ["Survival of exotic individuals", 8], ["Other (recruitment, spread, growth, proxy, diversity)", 14]],
  // Entries whose habitat includes freshwater (alone or with terrestrial or marine): 20 entries, 19 papers.
  sheet: { total: 170, papers: 154, freshwater: 20, freshwaterPapers: 19, supported: 8, questioned: 8, undecided: 4 }
};

const STUDIES = [
  {
    id: "lennon",
    short: "Lennon et al. 2003",
    cite: "Lennon, J. T., Smith, V. H. & Dzialowski, A. R. (2003). Invasibility of plankton food webs along a trophic state gradient. Oikos 103: 191-203.",
    doi: "10.1034/j.1600-0706.2003.12260.x",
    system: "Zooplankton in indoor mesocosms",
    invader: "Daphnia lumholtzi (water flea from Africa, Asia and Australia)",
    design: "Experiment",
    setting: "Lab (24 indoor tanks, 300 l)",
    hik: { verdict: "Questioned", biodiversity: "Number of native species", resistance: "Establishment success" },
    verdict: "contradicts",
    H: {
      summary: "The authors expected nutrient enrichment to make communities easier to invade, partly because enrichment lowers diversity and low-diversity communities should resist less.",
      detail: "Biotic resistance enters as a secondary prediction. The main question is whether trophic state (nutrient supply) controls invasion. Diversity is the route: more nutrients, fewer species, weaker resistance.",
      refs: [
        { where: "p. 192, Introduction (last paragraph)", what: "Prediction that nutrient enrichment would facilitate invasion by D. lumholtzi." },
        { where: "p. 199, Discussion, 'Trophic state, food web structure and invasion success'", what: "Links the prediction to the diversity-invasibility hypothesis (Elton 1958; Naeem et al. 2000)." }
      ]
    },
    O: {
      summary: "Native diversity is not set directly. A nutrient gradient (low, medium, high phosphorus) changes the community, and diversity is then measured as the Shannon-Wiener index on zooplankton biomass.",
      biodiversity: "Shannon-Wiener index (H') of zooplankton biomass, plus total zooplankton biomass and community composition (PCA)",
      resistance: "Presence or absence of D. lumholtzi over six weeks (generalised estimating equations)",
      manipulated: "Nutrient supply (3 levels, 8 tanks each); invader added to 12 of 24 tanks (100 animals per tank)",
      refs: [
        { where: "p. 192, Methods, 'Trophic state treatments'", what: "Three nutrient levels: ambient, target TP 50 and 75 ug/l." },
        { where: "p. 193, Methods, 'Zooplankton inoculations'", what: "100 D. lumholtzi added to four tanks per nutrient level; low inoculum to mimic a natural invasion." },
        { where: "p. 193, Methods, sampling", what: "Presence-absence is the criterion for invasion success; detection probability 87% (column) and >99% (bucket)." },
        { where: "p. 194, Statistical analyses", what: "Diversity calculated from biomass with the Shannon-Wiener index." },
        { where: "p. 196, Results, Eq. (3) and Fig. 4", what: "Species richness alone ranged only from 4 to 8 species, so diversity changes mainly reflect shifts in dominance." }
      ]
    },
    C: {
      summary: "A single source pond, constant 24 C, no fish. Enrichment let one native cladoceran, Chydorus sphaericus, take over: 45-87% of biomass, near-monocultures at high phosphorus.",
      factors: ["Nutrient supply (trophic state)", "Dominance by Chydorus sphaericus", "Six-week duration", "No fish predators"],
      refs: [
        { where: "p. 192, Methods, 'Mesocosm facility'", what: "24 indoor cattle tanks, 300 l, 24 +/- 1 C, 16:8 light cycle." },
        { where: "p. 195, Results, Eq. (2)", what: "C. sphaericus made up 45-87% of total zooplankton biomass by the end." },
        { where: "p. 196, Fig. 3", what: "C. sphaericus biomass and relative biomass rise with total phosphorus." }
      ]
    },
    E: {
      summary: "Opposite to the diversity prediction: the invader was found in low-nutrient, low-biomass, high-diversity tanks and was mostly absent from high-nutrient, low-diversity tanks dominated by Chydorus.",
      stance: "Contradicts the diversity version; consistent with resistance by one dominant species",
      keyResult: "Diversity was only a marginal predictor (P = 0.065); the community axis PC1 predicted presence (time x PC1, P = 0.028).",
      refs: [
        { where: "p. 197, Results, 'D. lumholtzi invasion success'", what: "Marginal effects of biomass (P = 0.079) and diversity (P = 0.065); D. lumholtzi found more often in communities with low biomass and high diversity." },
        { where: "p. 197, Fig. 5 and p. 198, Fig. 6", what: "PCA 'invasion axis': absent where C. sphaericus and Simocephalus dominate." },
        { where: "p. 199, Discussion", what: "'The high-nutrient, low-diversity communities were most resistant'; the authors attribute this to species identity." }
      ]
    }
  },
  {
    id: "dzialowski",
    short: "Dzialowski et al. 2007",
    cite: "Dzialowski, A. R., Lennon, J. T. & Smith, V. H. (2007). Food web structure provides biotic resistance against plankton invasion attempts. Biological Invasions 9: 257-267.",
    doi: "10.1007/s10530-006-9030-8",
    system: "Zooplankton in indoor mesocosms",
    invader: "Daphnia lumholtzi (the same invader as Lennon et al. 2003)",
    design: "Experiment",
    setting: "Lab (24 indoor tanks, about 300 l)",
    hik: { verdict: "Supported", biodiversity: "Number of native species", resistance: "Establishment success" },
    verdict: "supports",
    H: {
      summary: "Establishment should rise as the biomass and diversity of the native zooplankton community fall. A predator and extra nutrients were expected to help the invader.",
      detail: "Here biotic resistance is the main question, framed as resistance through species interactions (competition and predation) in the whole food web.",
      refs: [
        { where: "p. 258, Introduction (last paragraph)", what: "Prediction: establishment increases with declining biomass and diversity of native zooplankton." },
        { where: "p. 261, Table 1", what: "Each possible outcome is mapped in advance to an interpretation (competition, predation, no resistance)." }
      ]
    },
    O: {
      summary: "The native community is removed or kept directly. Filtered water gives a Low Zooplankton treatment; native zooplankton are added back for the Ambient treatment, with or without a predator.",
      biodiversity: "Treatment level (LZ vs AZ vs IP), checked as cladoceran biomass and zooplankton species richness",
      resistance: "Establishment: present on the final date at a density above the stocking density (0.05 per litre)",
      manipulated: "Food web (3 levels) x nutrients (2 levels), 4 tanks each; 15 adult invaders per tank",
      refs: [
        { where: "p. 259, Methods, 'Food web manipulations'", what: "LZ, AZ and AZ + Notonecta predator (IP); native species list." },
        { where: "p. 259, Methods, 'Daphnia lumholtzi additions'", what: "15 adults per tank (0.05 per litre) to mimic a small natural propagule." },
        { where: "p. 260, Statistical analyses", what: "Establishment defined as increasing when rare and persisting to the end." },
        { where: "p. 263, Fig. 2", what: "Cladoceran biomass and zooplankton richness by treatment." }
      ]
    },
    C: {
      summary: "Same invader, region and kind of tanks as Lennon et al. 2003, but four weeks instead of six, an added predator treatment and two nutrient levels.",
      factors: ["Presence of a native community at all", "Invertebrate predator (Notonecta)", "Nutrient supply (2 levels)", "Four-week duration"],
      refs: [
        { where: "p. 259, Methods", what: "Indoor mesocosm facility, about 24 C, source pond water filtered at 80 um." },
        { where: "p. 260, 'Mesocosm sampling'", what: "Four weeks of sampling." },
        { where: "p. 265, Discussion", what: "Predator and nutrients changed the community but not establishment." }
      ]
    },
    E: {
      summary: "Clear support: the invader never appeared in any of the 16 tanks with a native community, and established in 4 of 8 tanks where the community had been removed.",
      stance: "Supports resistance by the native community (biomass and diversity together)",
      keyResult: "Establishment depended on food web treatment (G2 = 10.52, P = 0.005), not on nutrients (P = 1.0).",
      refs: [
        { where: "p. 261, Results, 'Establishment of D. lumholtzi'", what: "No establishment in AZ or IP; 4 of 8 LZ tanks established." },
        { where: "p. 264, Fig. 3 and Fig. 4", what: "Established tanks sit at low native cladoceran biomass." },
        { where: "p. 264, Discussion", what: "The authors note they cannot tell whether biomass, diversity or both caused resistance, and cite Lennon et al. 2003." }
      ]
    }
  },
  {
    id: "capers",
    short: "Capers et al. 2007",
    cite: "Capers, R. S., Selsky, R., Bugbee, G. J. & White, J. C. (2007). Aquatic plant community invasibility and scale-dependent patterns in native and invasive species richness. Ecology 88(12): 3135-3143.",
    doi: "10.1890/06-1911.1",
    system: "Submerged and floating-leaved aquatic plants",
    invader: "Eight invasive plants, e.g. Myriophyllum spicatum, Cabomba caroliniana",
    design: "Observational survey",
    setting: "Field (103 Connecticut lakes, 2004-2005)",
    hik: { verdict: "Questioned", biodiversity: "Number of native species", resistance: "Number of exotic species" },
    verdict: "contradicts",
    H: {
      summary: "If native plants resist invasion, native and invasive richness should be negatively related in small plots, even if they are positively related over large areas.",
      detail: "The study tests the scale-dependent version of the hypothesis: resistance by competition between neighbours at small scales, swamped by environmental heterogeneity at large scales.",
      refs: [
        { where: "p. 3135, Introduction", what: "The small-scale negative pattern is read as competitive exclusion of invaders." },
        { where: "p. 3136, Introduction (questions)", what: "Questions at plot, lake and county scale, and on native density separately from richness." }
      ]
    },
    O: {
      summary: "Nothing is manipulated. Plants are recorded in 2 m circles along transects; native and invasive richness are correlated at three scales, and logistic regression tests native presence and density.",
      biodiversity: "Native species richness (plot, lake, county) and native density (abundance score 1-5 of the most abundant native)",
      resistance: "Invasive species richness, and the probability that each invasive species occurs in a plot",
      manipulated: "None (observational); 5,644 plots, 2,980 with native plants",
      refs: [
        { where: "p. 3136, Methods, 'Surveys'", what: "Transects with 10 plots, one transect per 24 ha; abundance scored 1-5." },
        { where: "p. 3137, Methods, 'Analysis'", what: "Correlations at three scales; logistic regression on presence (n = 5644) and density (n = 2980)." }
      ]
    },
    C: {
      summary: "Natural lakes, not tanks. The authors argue that waves, ice, boats and water-level changes keep these plant communities from reaching the crowded state where competition would matter.",
      factors: ["Spatial scale (plot, lake, county)", "Disturbance and stress", "Native plant density", "Lake chemistry (pH, alkalinity)"],
      refs: [
        { where: "p. 3136, Introduction", what: "Disturbance may keep aquatic plant communities from equilibrium." },
        { where: "p. 3138, Results, 'Beta diversity'", what: "Turnover not explained by environmental heterogeneity." },
        { where: "p. 3140, Discussion", what: "Conditions with little disturbance and stress are uncommon in the surveyed lakes." }
      ]
    },
    E: {
      summary: "No resistance from richness at any scale; native presence even went with more invaders. But dense native stands lowered the chance of three of eight invasive species.",
      stance: "Contradicts the richness version; partial support for a density version",
      keyResult: "Lake-scale correlation r = 0.006 (P = 0.96, n = 63); density reduced occurrence of 3 invasives (Table 1).",
      refs: [
        { where: "p. 3137, Results", what: "Correlated in 23 of 60 lakes: negative in 16, positive in 7." },
        { where: "p. 3139, Fig. 2", what: "No correlation at plot, lake or county scale." },
        { where: "p. 3140, Table 1, and p. 3141, Fig. 3", what: "Native presence raised the odds of five invasives; density lowered three." }
      ]
    }
  }
];

// The core analysis: which differences are only about measurement, and which change what the hypothesis means.
const DIFFERENCES = [
  {
    kind: "meaning",
    title: "What 'biodiversity' is supposed to do",
    text: "Lennon et al. find that one dominant species, not diversity, keeps the invader out. Dzialowski et al. find that an intact native community keeps it out, without being able to say whether biomass or diversity is responsible. Capers et al. find no effect of richness, but an effect of density. These are three different mechanisms: species identity, community presence, and crowding.",
    studies: ["lennon", "dzialowski", "capers"]
  },
  {
    kind: "meaning",
    title: "Resistance to arrival or to spread",
    text: "Dzialowski et al. read resistance as a barrier at establishment: the invader was never seen in tanks with native zooplankton. Capers et al. study invaders already present in most lakes, so their resistance is about where, within a lake, an invader can grow.",
    studies: ["dzialowski", "capers"]
  },
  {
    kind: "measurement",
    title: "Diversity index",
    text: "Lennon et al. use the Shannon index on biomass, which mixes richness and dominance; richness alone varied only from 4 to 8 species. Capers et al. count species. Dzialowski et al. compare treatments and check richness. The Hi Knowledge sheet codes all three as 'number of native species'.",
    studies: ["lennon", "dzialowski", "capers"]
  },
  {
    kind: "measurement",
    title: "Measure of resistance",
    text: "Presence over time (Lennon), establishment above stocking density at the end (Dzialowski), and invasive richness or occurrence probability in plots (Capers). A tank can count as 'invaded' under one rule and not under another.",
    studies: ["lennon", "dzialowski", "capers"]
  },
  {
    kind: "measurement",
    title: "Experiment versus survey",
    text: "The two plankton studies manipulate communities, so they can speak about cause. The lake survey can only show association; the authors note that natives and invasives may simply like the same places.",
    studies: ["dzialowski", "lennon", "capers"]
  },
  {
    kind: "measurement",
    title: "Scale",
    text: "Tanks of 300 litres against plots of about 3 square metres, whole lakes and counties. Capers et al. show that the answer can change with the scale at which richness is counted.",
    studies: ["capers"]
  }
];
