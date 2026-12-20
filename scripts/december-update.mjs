export const reviewUrl = 'https://auraofintelligence.github.io/Redlands_draft_ES2026-2031/council-review.html';
export const manuscript = 'choosing-infinity-v37';
export const pdf = 'downloads/choosing-infinity-v37.pdf';
export const additions = '2026-12-21';

export function electionSnapshot(eventUrl) {
  return `<article class="count-update" id="count">
    <p class="eyebrow">Mayoral by-election · 21 December 2026</p>
    <h2>Where the count stands</h2>
    <p>Voting closed on 12 December. When checked on 21 December, the Electoral Commission of Queensland (ECQ) had published first preferences and had yet to show a result from distributing preferences.</p>
    <p>At 1.09 pm on 18 December, Julie Talty had 19,861 first preferences (21.72%) and Melissa Millar had 14,923 (16.32%) out of 91,461 formal votes across 12 candidates. No one had a majority. This is a dated snapshot. Only ECQ can confirm the result.</p>
    <p>Voters had until 6 pm on 12 December to complete their ballots. The deadline for ECQ to receive them is 5 pm Queensland time on 22 December. <a href="${eventUrl}">Check the postal timetable</a>.</p>
    <p><a href="https://results.elections.qld.gov.au/RCCMayor2026/059">Latest ECQ results ↗</a> · <a href="https://results.elections.qld.gov.au/RCCMayor2026/059/preference">Preference distribution ↗</a></p>
  </article>`;
}

export function decemberFeatures({eventUrl, documentUrl, cover}) {
  return `<section class="section civic-update" id="council">
    <article class="review-intro">
      <p class="eyebrow">Council review · Released 17 December 2026</p>
      <h2>Who sees a repair through?</h2>
      <p class="lead">Deloitte found that at least 19 of Council’s 30 services involve more than one team. When a job changes hands, who checks the work is finished?</p>
      <p>Follow a footpath repair from the first call to the works budget. Explore nine proposed changes, the estimates behind them and the separate review of how elected representatives work together.</p>
      <div class="actions"><a class="button" href="${reviewUrl}">How Redland City Council works ↗</a></div>
      <p><a href="${reviewUrl}#services">Find your service</a> · <a href="${reviewUrl}#money">Check the cost estimates</a></p>
    </article>
    ${electionSnapshot(eventUrl)}
  </section>
  <section class="section book-feature" id="manuscript">
    <figure><a href="${pdf}"><img src="${cover.thumbnailSrc}" width="${cover.thumbnailWidth}" height="${cover.thumbnailHeight}" loading="lazy" alt="Read Choosing Infinity as a PDF"></a>
    <figcaption><a href="credits.html#image-${manuscript}">GenAI cover illustration</a></figcaption></figure>
    <div><p class="eyebrow">Working manuscript · Version 37 · December 2026</p>
    <h2>Choosing Infinity</h2>
    <p class="book-subtitle">A Fair Go in the Age of Superintelligence</p>
    <p class="lead">What could a community do if a local repairer, a student and a university researcher could share their tools and knowledge?</p>
    <p>Luke Nathan Hayes explores how people can shape the systems they use. He wrote the manuscript to be read aloud. Follow the chapters in order or pick a subject and use the links to explore the work behind it.</p>
    <div class="actions"><a class="button" href="${pdf}">Read the PDF · 150 pages</a><a class="button outline" href="${documentUrl}">Read and comment in Google Docs ↗</a></div></div>
  </section>`;
}
