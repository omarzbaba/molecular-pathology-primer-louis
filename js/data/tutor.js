/* The scripted tutor: one entry per step, keyed "<moduleId>:<stepIndex>".
   say = what the tutor says as the step opens; do = actions with the real controls;
   ask = a think-first question with a model answer; next = the bridge to the next step. */
(function (MP) {
  'use strict';
  MP.data.tutor = {
    "start:0": {
      "say": "Welcome, {name}. I will be beside you for the next ninety minutes, one small step at a time. By the end you should be able to choose a molecular test, protect the specimen for it, and read the report that comes back. First, a look at the one molecule behind it all.",
      "do": ["Drag the DNA model to turn it.", "Slide Temperature slowly from 37 up to 95 °C and read the caption each time it changes.", "Notice which base pairs loosen first."],
      "ask": { "q": "Before you slide it: what do you expect heat to do to the two strands?", "a": "It breaks the hydrogen bonds, so the strands separate into two single strands. The A-T pairs, held by two bonds, open before the G-C pairs, held by three." },
      "next": "When you are ready, press Next and I will show you the single idea that most of these tests share."
    },
    "start:1": {
      "say": "Here is the idea to hold onto. Heat pulls the strands apart, and cooling lets each strand find its partner again. Many of the tests in this primer, such as PCR, FISH and microarray, offer the patient's DNA a short known sequence and asks whether it finds a match. Then look at the five questions a test can answer.",
      "do": ["Read the card on the idea once, slowly.", "Read the five questions on the second card.", "Pick the one you expect to meet most often on service."],
      "ask": { "q": "Why is a short known sequence a useful tool for finding one gene among three billion bases?", "a": "It sticks only where the sequence is complementary, so it picks out one place and ignores the rest. That specificity is what PCR primers and FISH probes depend on." },
      "next": "Next, a quick look at how the session is laid out, so you always know where you are."
    },
    "start:2": {
      "say": "This is your map. Every stop has the same rhythm: Learn, then Try it, then Check, with Go deeper as an optional extra. The plan adds up to about ninety minutes, and skipping the 'if time allows' activities brings it to about an hour. Nothing under On your own is required.",
      "do": ["Run your eye down the stops and their planned minutes.", "Find the three level tags: Core, Next level and Preview.", "Try the arrow keys, or use Next and Back at the bottom."],
      "ask": { "q": "Which tag marks what every student should own, and which marks fellow territory?", "a": "Core is what every student should own, Next level is what you will see on service, and Preview is fellow territory." },
      "next": "One last step before we begin: the eight things you should be able to do by the end."
    },
    "start:3": {
      "say": "These eight objectives are the whole session on one screen, one for each stop. They are mapped from the American Board of Pathology's molecular content outline. Each ring fills as you answer that objective's questions, so you can see where you stand at a glance.",
      "do": ["Read the eight titles in order.", "Pick out the one that sounds least familiar to you."],
      "ask": { "q": "Which objective is about telling germline from somatic and handling uncertainty?", "a": "Objective 6, Interpret the report: tell germline from somatic, use the tier languages, and handle uncertainty." },
      "next": "Let us begin with the language of the field: how a gene becomes a protein, and how a change gets its name."
    },

    "s1:0": {
      "say": "{name}, this first stop takes about 12 minutes and has one objective: trace a gene to its protein, name the six kinds of alteration, and read a variant name. A gene is a recipe written in four letters. Watch how that recipe gets read, three letters at a time.",
      "do": ["Follow the diagram from the top row down: DNA, then mRNA, then protein.", "Notice the introns drop out between the DNA row and the mRNA row."],
      "ask": { "q": "If translation reads three bases per amino acid, how many amino acids does a stretch of 30 coding bases specify?", "a": "Ten. Each codon of three bases specifies one amino acid." },
      "next": "Now you will change a real gene yourself and watch its name write itself."
    },
    "s1:1": {
      "say": "This is the real BRAF sequence around codon 600, with the amino acid written under each codon. Change something and the DNA name and the protein name appear on their own. Predict first, then look. The prediction is where the learning happens.",
      "do": ["Tap Missense. Read the c. and p. names and see which amino acid changed.", "Tap Silent, then Nonsense. Compare the amino acid row under each.", "Tap Frameshift and notice the dashed codons downstream, all misread. Then tap In-frame deletion and notice the codons after it are unchanged.", "Tap Reference, then tap one base yourself, and tap it again to cycle through its alternatives."],
      "ask": { "q": "Before you tap Nonsense: what do you expect to happen to the protein after the changed codon?", "a": "The changed codon becomes a stop signal, so translation halts and the protein is cut short, typically a loss of function. In the lab, the codons after the stop fade." },
      "next": "Next, the six families of alteration, and two ideas about where a variant lives and how it acts."
    },
    "s1:2": {
      "say": "Now zoom out. Every alteration you will meet falls into one of six kinds, and each needs a test that was built to see it. Then two questions to put to any variant: is it germline or somatic, and does the gene act as an accelerator or as a brake?",
      "do": ["Read the six cards and note the test listed on each.", "Notice which kinds do not list sequencing at all.", "Read the germline and somatic card, then the accelerator and brake card."],
      "ask": { "q": "A tumor suppressor needs both copies lost. Why does inheriting one faulty copy raise the risk of cancer?", "a": "Every cell already carries the first hit, so only one more hit is needed to lose both copies." },
      "next": "Now let us see what has stuck, with the take-aways and a checkpoint question."
    },
    "s1:3": {
      "say": "Let us lock this stop in. Read the four take-aways slowly, then answer the checkpoint. If you can say why each wrong option is wrong, you have it.",
      "do": ["Read Carry this away, then look away and recall each point.", "Answer the checkpoint, and read the explanation even if you were right."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Three bases make a codon and one amino acid, a change is named at the DNA (c.) and protein (p.) level, and the six kinds of alteration decide which test to choose. Germline variants are in every cell and heritable, while somatic ones live in the tumor only. Oncogenes need one activating hit; tumor suppressors need both copies lost." },
      "next": "Next is an optional drawer with extra detail. Open it now or save it for later."
    },
    "s1:4": {
      "say": "This drawer is optional, so take only what interests you. The genome numbers are for orientation. The naming rules let you read any report. The inheritance patterns will come back to help you in the last stop.",
      "do": ["Skim the five genome numbers.", "Read the naming rules table and find what the parentheses in p.(...) mean.", "Glance at the inheritance table: dominant against recessive."],
      "ask": { "q": "In p.(Val600Glu), what do the parentheses tell you?", "a": "That the protein change is predicted from the DNA change rather than measured on the protein itself." },
      "next": "On to stop two: before any test can work, the specimen has to arrive in good condition."
    },

    "s2:0": {
      "say": "This stop takes about 8 minutes, with one objective: choose the tube and fixative, avoid acid decalcification, and estimate tumor cellularity. Many molecular failures begin before the specimen ever reaches the molecular laboratory. So the pathologist's first job is protecting the tissue.",
      "do": ["Read the three cards: Tube, Fixative, Decalcification.", "Say aloud which tube suits PCR and which suits karyotype.", "Note which fixatives still allow testing and which do not."],
      "ask": { "q": "A vertebral biopsy of metastatic cancer is about to be decalcified. What should be decided before the cassette is closed?", "a": "Whether strong acid will be used. Hold back a piece that is not decalcified, ask for EDTA decalcification, or send the aspirate or clot section instead." },
      "next": "Next you will practise estimating how much of a slide is actually tumor."
    },
    "s2:1": {
      "say": "Tumor cellularity caps your signal, so it is worth learning to estimate it. Count nuclei, not area. The large purple nuclei with pink cytoplasm are tumor. The small lymphocytes and elongated stromal cells are not.",
      "do": ["Look at the field and judge the share of nuclei that are large, purple tumor nuclei.", "Set Your estimate of tumor nuclei, then click Check my estimate.", "Read the allele fraction and the verdict, then click New field and try again."],
      "ask": { "q": "Suppose a field is 40% tumor nuclei. At what allele fraction should a heterozygous mutation in every tumor cell appear?", "a": "About 20%, half the tumor fraction, because each tumor cell carries the mutation on only one of its two copies." },
      "next": "Now the take-aways and the checkpoint for this stop."
    },
    "s2:2": {
      "say": "A short consolidation. The checkpoint here is a practical one, the kind of decision you will face at the grossing bench. Read the four take-aways first, then answer it.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the reasoning."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "EDTA goes with PCR and heparin with karyotype, and formalin is fine but strong acid decalcification is not. Tumor cellularity caps the signal, so a heterozygous mutation in a sample with 20% tumor nuclei appears in only about 10% of the DNA. On a small biopsy, plan first and spend sections sparingly." },
      "next": "Next is an optional drawer on specimen types and nucleic-acid quality."
    },
    "s2:3": {
      "say": "Optional again. This drawer gives you a quick table of specimen types, a note on why RNA is fragile, and the cheapest trick for raising sensitivity. Dip in where it helps.",
      "do": ["Scan the specimen table for the row that fits a lung core biopsy.", "Find the row for saliva and read when it is not suitable.", "Read the note on the wards about circling the densest area."],
      "ask": { "q": "How can a pathologist raise the allele fraction of a tumor-poor block without changing the assay?", "a": "Circle the densest tumor area on the slide so the laboratory scrapes only that region. This is called macrodissection." },
      "next": "On to stop three: how one molecule becomes a billion copies."
    },

    "s3:0": {
      "say": "{name}, this stop takes about 10 minutes, with one objective: explain PCR, reverse transcription and real-time PCR, and read a Ct value. PCR is the workhorse. Two primers bracket the target, a heat-stable polymerase copies it, and every cycle doubles the product.",
      "do": ["Press Play and watch the first three cycles in detail.", "Read the caption at each temperature: 95, 60 and 72 degrees.", "Hover over the chart and read the number of copies at different cycles.", "Press Reset, then use Step to move one stage at a time."],
      "ask": { "q": "Starting from one molecule, roughly how many copies after 30 cycles if every cycle doubles the product?", "a": "About a billion. Two to the thirtieth power is just over a billion." },
      "next": "Next, two variations on the theme: starting from RNA, and counting as you copy."
    },
    "s3:1": {
      "say": "Two variations. If your target is RNA, reverse transcriptase first copies it into DNA, and then PCR proceeds as usual. If you want a number, fluorescence is read every cycle, and the cycle where the signal crosses a fixed threshold is the Ct.",
      "do": ["Read the Do not confuse note on RT-PCR and real-time PCR.", "Say aloud what RT-qPCR combines."],
      "ask": { "q": "A laboratory wants to measure BCR::ABL1 transcript. Which two methods does it combine, and why?", "a": "Reverse transcription, because the target is RNA, and real-time PCR, because it wants a number. Together that is RT-qPCR." },
      "next": "Now you will see for yourself how the starting amount sets the Ct."
    },
    "s3:2": {
      "say": "The faint curves are a ten-fold dilution series, and the highlighted curve is yours. Watch where it crosses the threshold line. Low Ct means a lot of target, and about 3.3 cycles separate each ten-fold step.",
      "do": ["Drag Starting copies of the target down toward the lowest end and watch the Ct move.", "Hover over the chart to read the signal at any cycle.", "Click No-template control and read what it says about a flat line."],
      "ask": { "q": "If you start with ten times more target, does the Ct go up or down, and by about how much?", "a": "Down, by about 3.3 cycles. A ten-fold difference is about 3.3 doublings, and each doubling takes one cycle." },
      "next": "Now the take-aways and a checkpoint on reading a Ct."
    },
    "s3:3": {
      "say": "Let us consolidate. Read the four take-aways, then answer the checkpoint on two patients with different Ct values. Remember which direction Ct runs before you choose.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the explanation."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Each cycle denatures, anneals and extends, so the target doubles and thirty cycles is about a billion-fold. Primers give PCR its specificity, but a variant under a primer can stop that copy from amplifying. Low Ct means a lot of target, about 3.3 cycles for every ten-fold, and every run carries a positive, a no-template negative and an internal control." },
      "next": "Next is an optional drawer on the PCR family, contamination and an animation."
    },
    "s3:4": {
      "say": "This drawer is optional. The table shows how many different methods are built on the same cycle. The contamination note explains why laboratories are laid out the way they are. The animation is about ninety seconds.",
      "do": ["Scan the PCR family table for fragment sizing, real-time and reverse transcription.", "Read the contamination pitfall.", "Click the video to load the 90-second animation."],
      "ask": { "q": "Why do laboratories keep reagent preparation, specimen preparation and amplification in separate rooms?", "a": "One run produces a billion potential contaminants for the next, so work flows in one direction and amplified product is never carried backwards." },
      "next": "On to stop four: from copying DNA to reading it."
    },

    "s4:0": {
      "say": "This stop takes about 10 minutes, with one objective: compare Sanger with NGS, and use depth, allele fraction and limit of detection. Sequencing answers 'what exactly is the change?'. Sanger reads one fragment with great accuracy. NGS reads millions of fragments at once and counts them.",
      "do": ["Compare the two cards line by line, especially the row Sees a variant when.", "Walk through the four steps: library, enrich, sequence, analyze."],
      "ask": { "q": "A variant is present in only about 5% of the DNA. Which method is more likely to see it, and why?", "a": "NGS, which sees variants at roughly 2 to 5% of the DNA. Sanger needs the variant in about 15 to 20% of the DNA." },
      "next": "Next you will watch reads pile up over a variant and see the allele fraction move."
    },
    "s4:1": {
      "say": "Each grey bar is one read laid against the reference. The share of reads that carry the variant is the variant allele fraction. At high depth the picture shows only a sample of reads, so use the Observed line. Depth is how many reads cover the position. Reads are sampled at random, so a shallow run can miss a real variant.",
      "do": ["Keep Somatic, in every tumor cell, and lower Tumor purity. Watch Expected VAF fall.", "Raise Sequencing depth, then tap Resample a few times.", "Switch to Germline and change the purity again. What happens to the VAF?", "Try Somatic, in a subclone at a low depth."],
      "ask": { "q": "If you switch the variant to Germline and drop the purity to 10%, will the VAF fall with it?", "a": "No. A germline heterozygous variant is in every cell, so it stays near 50% whatever the purity. In tumor-only sequencing, that number is the clue." },
      "next": "Now the take-aways and the checkpoint on allele fraction."
    },
    "s4:2": {
      "say": "Time to consolidate. Read the four take-aways, then work the checkpoint. It needs one small piece of arithmetic that you have already practised in the pileup, so take your time with it.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the reasoning."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Sanger suits one known target and NGS suits many genes and low-level variants. Depth is the number of reads over a position, and VAF is variant reads divided by all reads, about half the tumor fraction for a heterozygous somatic mutation, while about 50% whatever the tumor content suggests germline. NGS does not see everything: repeat expansions, large rearrangements and some copy-number changes need a specific design or a different test." },
      "next": "Next is an optional drawer with a Sanger trace to read and two animations."
    },
    "s4:3": {
      "say": "Optional. This drawer compares panel, exome and genome, previews two ideas you will meet later, and lets you read a real-looking Sanger trace. Try the trace if you have a minute: it is a good test of your eye.",
      "do": ["Read the Panel, exome or genome table.", "In the chromatogram reader, choose Sample 2 and tap the base where two peaks overlap.", "Then choose Sample 3 and decide whether you would sign it out."],
      "ask": { "q": "In a Sanger trace, what does a heterozygous variant look like?", "a": "Two overlapping peaks of different colours at one position, each about half the usual height." },
      "next": "On to stop five: changes too large for sequencing and too small for a microscope."
    },

    "s5:0": {
      "say": "{name}, this stop takes about 10 minutes, with one objective: match karyotype, FISH, microarray and sequencing to the lesion each can detect. Some alterations are too large for sequencing to notice and too small for a microscope. The skill is matching the tool to the size and kind of change.",
      "do": ["Read the three cards and note what each tool is best at.", "Pick out the tool that needs dividing cells, and the one that is blind to balanced rearrangements."],
      "ask": { "q": "Which tool needs living, dividing cells, and what does that mean for how you send the specimen?", "a": "Karyotype. Send fresh tissue in the right medium, not formalin." },
      "next": "Next you will put one lesion in front of every test and see which ones can see it."
    },
    "s5:1": {
      "say": "Each bar shows the range of sizes a technology can detect, on a log ruler from one base to the whole genome. The blue line marks the size of your lesion, where it has one. Make your prediction first, then read the verdict beside each test: Yes, Depends or No.",
      "do": ["Tap One base changed, then A balanced translocation, and watch the verdicts change.", "Tap A 3-megabase deletion and note which tests say Yes.", "Tap A silenced promoter and count how many tests say No.", "Tap A repeat expansion and compare the Sanger and NGS verdicts."],
      "ask": { "q": "Which test suits a repeat expansion, and why not a standard NGS panel?", "a": "PCR with fragment sizing, sometimes with Southern blotting. Short sequencing reads cannot span a long run of repeats." },
      "next": "If time allows, a short exercise on reading FISH signals comes next."
    },
    "s5:2": {
      "say": "This one is marked 'if time allows', but it is the quickest way to learn FISH patterns. Choose a probe design, study its normal and abnormal nuclei, then call five in a row. A break-apart probe splits when its gene is rearranged, and a fusion probe brings two colours together.",
      "do": ["Under Probe design, start with Break-apart and compare the Normal and Abnormal nuclei.", "Click Letter the signals if colour alone is hard to read.", "Call nuclei with Normal and Abnormal until you reach five in a row.", "Switch to Dual fusion, Amplification and Deletion and repeat."],
      "ask": { "q": "With a break-apart probe, what does a rearranged gene look like?", "a": "One fused signal, plus a red and a green that have moved apart. One copy of the gene is rearranged." },
      "next": "Now the take-aways and the checkpoint on what a microarray can miss."
    },
    "s5:3": {
      "say": "Let us consolidate. Read the four take-aways, then answer the checkpoint. If you hesitate, picture the lesion, then ask whether anything is gained or lost.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the explanation."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Match the test to the lesion: PCR or sequencing for a base or a few, FISH or microarray for a gene-sized gain or loss, and karyotype or microarray for a whole chromosome. A balanced translocation moves DNA without losing any, so karyotype, FISH and RNA-based tests see it and a microarray does not. Karyotyping needs living dividing cells, and a break-apart FISH probe splits while a fusion probe brings two colours together." },
      "next": "Next is an optional drawer on karyotype shorthand, probe designs and an animation."
    },
    "s5:4": {
      "say": "Optional. Here you can learn to read karyotype shorthand, which looks cryptic until you know the grammar, and see the probe designs side by side. Then watch the animation if you want to see a probe find its target.",
      "do": ["Decode t(9;22)(q34;q11.2) with the karyotype table.", "Read the Arms and bands note.", "Compare the probe designs table with what you saw in the FISH simulator."],
      "ask": { "q": "What does 17p13 tell you about where a band sits?", "a": "It is on the short arm of chromosome 17, near the tip, because bands are numbered outward from the centromere." },
      "next": "On to stop six: how to read a molecular report, and what it cannot tell you."
    },

    "s6:0": {
      "say": "This stop takes about 10 minutes, with one objective: tell germline from somatic, use the tier languages, and handle uncertainty. Finding a variant is the easy part. The skill is deciding what it means and stating what the test could not see. The report below has the same eight parts every time.",
      "do": ["Tap marker 1, then work through the markers in order up to 8.", "At marker 4, compare each VAF with the 40% tumor content.", "At marker 5, note how Tier I differs from Tier III."],
      "ask": { "q": "With 40% tumor, which of the two variants in the results table looks out of place, and why?", "a": "The second, at 48%. It is higher than this tumor could supply, so it may be germline. The first, at 22%, fits a heterozygous mutation in every tumor cell, which would sit near half of 40%." },
      "next": "Next, the two tier languages, and why an uncertain variant should not drive a decision on its own."
    },
    "s6:1": {
      "say": "Two languages for classifying variants: five tiers for inherited variants and four for tumor variants. The VUS, and its tumor-side equivalent Tier III, both mean unknown, and unknown is not a diagnosis. And a negative result has edges that you must be able to name.",
      "do": ["Read the five germline tiers, then the four tumor tiers.", "Match the VUS to its tumor equivalent, Tier III.", "Read the VUS pitfall, then the note on why a negative has edges."],
      "ask": { "q": "A report says negative. Name the things that negative depends on.", "a": "The genes covered, the kinds of alteration the test can detect, and its limit of detection. A sample with too little tumor can also be falsely negative." },
      "next": "Now the take-aways and a checkpoint on a variant of uncertain significance."
    },
    "s6:2": {
      "say": "Let us consolidate. The checkpoint is a situation you will see on service, so answer it as if the patient were in front of you. Read the four take-aways first.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the explanation, especially the wrong options."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "There are two tier languages, five for germline variants and four for tumor variants, and a VUS means unknown, so never act on it alone. Compare the VAF with the tumor content: about 50% in a tumor-only test may be germline and may deserve counseling and a confirmatory test. Always read the limitations: what was covered, what cannot be seen, and how low the test can go." },
      "next": "Next is an optional drawer on how variants are judged and on liquid biopsy."
    },
    "s6:3": {
      "say": "Optional. This drawer shows the kinds of evidence behind a classification, and then a caution about liquid biopsy that is worth knowing early. Take what is useful.",
      "do": ["Read the four evidence cards.", "Find which database collects inherited variants and which collects tumor variants.", "Read the liquid biopsy note."],
      "ask": { "q": "A plasma test is negative for a mutation. Does that exclude it, and what is the back-up?", "a": "No. Tumor DNA in plasma can be scarce, so tissue remains the back-up. Also, ageing blood cells acquire their own mutations, called clonal hematopoiesis, which a plasma test can mistake for tumor variants." },
      "next": "On to stop seven: nine results in cancer that change what happens next."
    },

    "s7:0": {
      "say": "{name}, this stop takes about 10 minutes, with one objective: link nine core results to the action each one triggers. In oncology a result does one of three things. It names the disease, predicts its behavior, or picks the drug. Ask which job each row is doing.",
      "do": ["Read down the Result column and say each result aloud.", "For each row decide which job it does: name the disease, predict behavior or pick a drug. Some rows do two.", "Stop at PML::RARA and read its What it changes cell twice."],
      "ask": { "q": "Which row of the table says the result defines the disease and that its level monitors response?", "a": "BCR::ABL1. It defines chronic myeloid leukemia, selects a tyrosine-kinase inhibitor such as imatinib, and its transcript level monitors response." },
      "next": "Next, mismatch-repair staining, where the pattern of loss points to the gene."
    },
    "s7:1": {
      "say": "Mismatch-repair proteins work in pairs, MLH1 with PMS2 and MSH2 with MSH6, so the pattern of loss points to the gene. Brown nuclei have kept the protein and blue nuclei have lost it. The small dark lymphocytes always stain, which proves the stain worked.",
      "do": ["Tap MLH1 + PMS2 lost and read the pattern and the next step.", "Tap MSH2 + MSH6 lost and compare the next step.", "Tap PMS2 alone, then MSH6 alone.", "Tap the tiles yourself to make an odd combination, such as MLH1 alone."],
      "ask": { "q": "If MLH1 and PMS2 are both lost in a colorectal cancer, what is the commonest explanation, and what is the next test?", "a": "Most are sporadic, from silencing of the MLH1 promoter by methylation. If BRAF V600E is present, it is almost certainly sporadic. If not, test MLH1 promoter methylation. If that is absent too, refer for germline testing." },
      "next": "Now the take-aways and a checkpoint on the one emergency in this stop."
    },
    "s7:2": {
      "say": "Let us consolidate. The checkpoint involves a patient who is bleeding, so think about what has to happen first, and not only the diagnosis. Read the take-aways first.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the explanation."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Ask whether a biomarker is doing diagnosis, prognosis or prediction. A fusion can define a disease, BCR::ABL1 for chronic myeloid leukemia and PML::RARA for acute promyelocytic leukemia, which is an emergency: start all-trans retinoic acid on suspicion while PML::RARA is confirmed. Mismatch-repair proteins work in pairs, MLH1 with PMS2 and MSH2 with MSH6, so the pattern of loss points to the gene." },
      "next": "Next is an optional drawer on monitoring leukemia, clonality and the full atlas."
    },
    "s7:3": {
      "say": "Optional. The figure shows what good response to treatment looks like on a log scale, and the clonality note explains a test you will hear about on service. The atlas links are there for later.",
      "do": ["Read the figure: each gridline is a ten-fold fall.", "Find where the curve crosses the major molecular response line.", "Read the clonality note."],
      "ask": { "q": "What is a major molecular response in BCR::ABL1 monitoring?", "a": "A level of 0.1% or less on the International Scale, which is a 3-log reduction." },
      "next": "On to the last stop: what the same tools tell us beyond cancer."
    },

    "s8:0": {
      "say": "This last stop takes about 7 minutes, with one objective: recognise inherited-disease, drug-response and infection questions, and the rules of consent. The same tools answer three everyday questions. Read the three cards, then the notes beneath them.",
      "do": ["Read Inherited disease and name the reasons to test: diagnostic, predictive, carrier, and prenatal or newborn.", "Read Drug response and match each enzyme to its drug.", "Read Infection: detect, quantify, type, resist.", "Finish with the pitfall note and The human side."],
      "ask": { "q": "A healthy relative asks to be tested for the Huntington disease gene. What kind of testing is that, and what comes first?", "a": "Predictive testing, which follows informed consent and counseling." },
      "next": "Now the take-aways and the last checkpoint."
    },
    "s8:1": {
      "say": "Last consolidation. The checkpoint asks you to interpret a positive PCR in context. Before you choose, think about who was tested and why.",
      "do": ["Read Carry this away, then recall each point without looking.", "Answer the checkpoint and read the explanation."],
      "ask": { "q": "Explain the four take-aways back to me in your own words.", "a": "Name the indication before you order: diagnostic, predictive, carrier, prenatal or newborn. Recognise the three pharmacogenes CYP2D6, CYP2C19 and CYP2C9, and the four jobs of molecular microbiology: detect, quantify, type and resist. Get consent before predictive testing, and remember that GINA covers health insurance and employment but not life, disability or long-term-care insurance." },
      "next": "Next is an optional drawer on repeat expansions and the reference tables."
    },
    "s8:2": {
      "say": "Optional. This drawer lets you slide a repeat count and watch the category change. The note beneath explains anticipation. A link to the reference tables sits at the bottom.",
      "do": ["Choose FMR1 · CGG and drag Number of repeats from low to high.", "Switch Gene to HTT · CAG and find the reduced-penetrance zone.", "Read the anticipation note."],
      "ask": { "q": "Before you slide it: roughly how many CGG repeats make a full mutation in FMR1, and what happens to the gene?", "a": "More than 200. The expansion is methylated and the gene is silenced, so its protein is not made." },
      "next": "On to the wrap-up: two cases that put the whole session to work."
    },

    "wrap:0": {
      "say": "Well done for getting here, {name}. This last part takes about 8 minutes. Two cases, and the rule is simple: decide what you would do before you open each answer. Then you will see ten things to keep.",
      "do": ["Read the first case, Three small cores, and answer decision 1 aloud.", "Click Show the reasoning and compare.", "Repeat for each decision, then do the same with Colon cancer at 42."],
      "ask": { "q": "Before the cases: what decides whether a negative molecular result can be trusted?", "a": "The specimen, including how much tumor it contained, the scope of the test, and its limit of detection." },
      "next": "Next, the ten things worth keeping and a few questions to carry onto service."
    },
    "wrap:1": {
      "say": "Here are the ten things to keep and five questions to ask on service. You leave able to ask the molecular laboratory a precise question.",
      "do": ["Read the ten things to keep and pick the one you would have missed this morning.", "Skim the five questions worth asking on service.", "With ten spare minutes, try the question bank or open one case in the case lab."],
      "ask": { "q": "Which single trick underlies PCR, FISH and microarray?", "a": "Complementary strands find each other. A primer or a probe finds its match in the patient's DNA." },
      "next": "Everything under On your own is optional: case lab, question bank, atlas, reference tables and glossary, whenever you are curious."
    }
  };
})(window.MP);
