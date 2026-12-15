# Biotic resistance in freshwater: one hypothesis, three studies

**Live application:** https://usmanasghar40.github.io/ecoaire-biotic-resistance/

An interactive comparison of how three freshwater studies interpret, operationalise and test the **biotic resistance hypothesis** (BR): *an ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity* (Hi Knowledge invasion biology hypothesis network).

Built for the TIB EcoAIRE candidate screening task (Ref. 44/2026).

## What the application shows

| Section | What you can do |
|---|---|
| 1. The hypothesis | Read the hypothesis and see how the Hi Knowledge expert sheet codes its 170 entries and the 20 freshwater ones. |
| 2. The three studies | Citations, DOIs, the expert sheet's coding and my reading of each study. |
| 3. H-O-C-E comparison | A table of Hypothesis, Operationalisation, Context and Evidence for each study. Click a cell for the exact pages, figures and tables in the paper; filter by dimension. |
| 4. From idea to variables | A diagram and table of what each study measured as biodiversity and as resistance, and its verdict. |
| 5. Measurement or meaning | Six differences between the studies, labelled as differences in measurement or in meaning, with a short synthesis. |
| 6. A sharper hypothesis | A refined "matched resistance" hypothesis with five predictions, the evidence for and against each, and a proposed test. |

## The three publications

1. Lennon, J. T., Smith, V. H. & Dzialowski, A. R. (2003). Invasibility of plankton food webs along a trophic state gradient. *Oikos* 103: 191–203. https://doi.org/10.1034/j.1600-0706.2003.12260.x
2. Dzialowski, A. R., Lennon, J. T. & Smith, V. H. (2007). Food web structure provides biotic resistance against plankton invasion attempts. *Biological Invasions* 9: 257–267. https://doi.org/10.1007/s10530-006-9030-8
3. Capers, R. S., Selsky, R., Bugbee, G. J. & White, J. C. (2007). Aquatic plant community invasibility and scale-dependent patterns in native and invasive species richness. *Ecology* 88(12): 3135–3143. https://doi.org/10.1890/06-1911.1

Hypothesis source: Hi Knowledge, invasion biology hypothesis network, entry "Biotic resistance hypothesis", and its annotated spreadsheet (Jeschke & Heger, *Invasion Biology: Hypotheses and Evidence*, CABI 2018).

## Screenshots

Opening view and the hypothesis:

![Overview](screenshots/overview.png)

H-O-C-E comparison (click any cell to see the pages, figures and tables it comes from):

![H-O-C-E comparison](screenshots/comparison.png)

From the idea to the variables:

![Variables](screenshots/variables.png)

Differences in measurement and in meaning:

![Differences](screenshots/differences.png)

A sharper version of the hypothesis:

![Refined hypothesis](screenshots/hypothesis.png)

## Methodology (one page)

**Choice of hypothesis.** Biotic resistance is one of the most tested hypotheses in the network, and the annotated sheet shows how many different measures studies use for both "biodiversity" and "resistance". This makes it a good case for separating measurement from meaning.

**Choice of studies.** From the 20 sheet entries whose habitat includes freshwater, three were chosen to differ as much as possible while staying comparable:
- two experiments with the **same invader** (*Daphnia lumholtzi*), from the **same research group**, with **opposite verdicts** (Lennon et al. 2003, questioned; Dzialowski et al. 2007, supported);
- one **field survey** of a different group of organisms (aquatic plants in 103 lakes) that tests the hypothesis at several spatial scales (Capers et al. 2007, questioned).

**Extraction.** Each paper was read in full. For each one, the four dimensions of the task were filled in:
- **H** – the claim the study makes about BR, in its own framing;
- **O** – what was manipulated, how native biodiversity was measured and how resistance was measured;
- **C** – the ecological and experimental conditions that shape the result;
- **E** – what the evidence shows and whether it supports, contradicts or is neutral towards BR.

Every statement is linked to a journal page and, where relevant, a figure or table. Wording is paraphrased; numbers are copied from the papers. The expert sheet's own coding is shown next to each study, so the reader can compare the two.

**Measurement versus meaning.** A difference was labelled *measurement* when the studies address the same version of the hypothesis with different yardsticks (index, response variable, design, scale). It was labelled *meaning* when the studies point to a different mechanism or stage of invasion, so that they are in effect testing different hypotheses.

**Main finding.** Once measurement is set aside, the studies point to three different sources of resistance: the identity of a dominant species, the presence of a native community, and native density. None clearly supports resistance by species richness itself.

**Limits.** Three studies cannot represent the 20 freshwater entries. The verdicts are my reading of each paper; where they differ from the expert sheet's coding, both are shown.

## Repository structure

```
index.html          page structure
assets/data.js      all extracted content, with page references
assets/app.js       rendering and interactions (no framework, no build step)
assets/style.css    layout and colours
screenshots/        images used in this README
```

The site is static and runs entirely in the browser. To run it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Use of AI tools

I used Claude (Anthropic), through Claude Code, in this task.


- **Code.** Claude wrote the website code (HTML, CSS, JavaScript) and the script that counts the Hi Knowledge spreadsheet entries.
- **Text.** Claude helped draft the text of the site and this README.

The choice of hypothesis and studies, and the final content, are mine. Section 6 is a synthesis for discussion, not a tested result.
