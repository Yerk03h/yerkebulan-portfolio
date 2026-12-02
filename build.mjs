// Generates index.html and the three project pages from one content object.
// Run:  node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const LINKEDIN = 'https://www.linkedin.com/in/yerkebulan-bekbatyr-36350b442';
const GITHUB = 'https://github.com/Yerk03h';
const NAME = 'Yerkebulan Bekbatyr';
const GH = (repo, path = '') => `https://github.com/Yerk03h/${repo}${path}`;

const projects = [
  {
    slug: 'hotel-arrivals', file: 'project-hotel.html', short: 'Hotel arrivals',
    name: 'Hotel arrivals',
    line: 'A seven-day forecast of daily arrivals for two Portuguese hotels.',
    repo: 'hotel-arrivals',
    previewImg: 'assets/hotel-forecast-errors.png', previewBg: 'white',
    previewAlt: 'Bar chart: forecast error for four methods; the adjusted forecast has the lowest error, 4.48 bookings per hotel-day.',
    previewCap: 'Forecast error, four methods',
    panel: { fig: '46.4%', figText: 'less forecasting error than counting the bookings a hotel already has.', rows: [
      ['Question', 'Can a hotel predict next week’s arrivals better than just counting its reservations?'],
      ['Data', '119,390 bookings at two Portuguese hotels, from 2015 to 2017.'],
      ['Method', 'Rebuilt each day’s booking list seven days earlier, then added expected cancellations and late bookings.'],
      ['Result', 'The average miss fell from 8.36 to 4.48 bookings per hotel per day.']] },
    title: 'How many bookings will arrive next week?',
    mono: { count: 46.4, dec: 1, suf: '%' },
    monoText: 'less forecasting error than simply counting the reservations the hotel already has.',
    question: {
      big: 'Seven days before an arrival date, can a hotel do better than just counting the reservations it already has?',
      body: ['Two things can still change in that last week: some reservations fall through, and other guests book at the last minute. A good forecast has to allow for both.']
    },
    data: {
      intro: 'Hotel Booking Demand, a public dataset of reservations at a city hotel in Lisbon and a resort hotel in the Algarve, Portugal. One row is one booking, with an arrival date between 1 July 2015 and 31 August 2017.',
      dl: [['Rows', '119,390'], ['Columns', '32'], ['Hotels', '2']],
      extra: 'An arrival means a booking that actually went ahead (its final status is checked out). A family with one reservation counts once.'
    },
    method: [
      '<b>Rewind the clock.</b> For every arrival date I rebuilt the list of reservations the hotel would have had seven days earlier, using only information that existed on that day.',
      '<b>Estimate who will show up.</b> For each hotel, customer type and booking lead time, I measured what share of reservations really arrived. Small groups are pulled toward the hotel average, so a few lucky or unlucky bookings cannot give an extreme estimate.',
      '<b>Estimate late bookings.</b> I averaged how many guests who booked in the final week still arrived, for the same hotel, month and weekday.',
      '<b>Add the parts.</b> Expected arrivals = reservations on hand, minus expected no-shows, plus expected late bookings.',
      '<b>Test it fairly.</b> I trained on bookings due through 30 November 2016 and tested on arrivals from 8 January to 31 August 2017, with a gap between the two so nothing leaks across. That gives 472 test hotel-days, and nothing was re-tuned on them.'
    ],
    result: {
      big: 'On days it had never seen, the forecast missed by 4.48 bookings on average, against 8.36 when only counting reservations on hand.',
      body: [
        'That is 46.4% less error. “Error” here is the mean absolute error: the average gap between forecast and actual arrivals, in bookings per hotel per day. Each added piece helped, as the chart shows.',
        '<b>A caution.</b> At the Lisbon hotel the model over-estimated both cancellations (1,265 expected, 648 real) and late bookings (2,903 expected, 2,310 real). The two mistakes nearly cancelled, so the total looked better than its parts.'
      ],
      plots: [
        { src: 'assets/hotel-forecast-errors.png', w: 1290, h: 568, bg: 'white',
          alt: 'Horizontal bar chart titled Which forecast came closest. Mean absolute error in bookings per hotel-day: calendar only 13.06, bookings on hand 8.36, add late bookings only 5.73, adjusted forecast 4.48.',
          cap: '<b>Key plot.</b> Which forecast came closest? Shorter bars are better. Horizontal axis: mean absolute error in bookings per hotel-day.' },
        { src: 'assets/hotel-monthly-errors.png', w: 1290, h: 568, bg: 'white',
          alt: 'Line chart of monthly error from January to August 2017. The adjusted forecast stays near 4 to 6 bookings; counting bookings on hand starts near 16 and falls to about 5.',
          cap: 'How the error changed through the test period (January to August 2017). The adjusted forecast helps most in winter, when late bookings matter most.' }
      ]
    },
    learned: 'I learned to check what information would really have existed on the day a forecast is made. Looking at cancellations and late bookings separately also showed me how a total that looks accurate can hide mistakes in both of its parts.',
    code: [
      ['Code on GitHub', GH('hotel-arrivals')],
      ['Main script (forecast.py)', GH('hotel-arrivals', '/blob/main/src/forecast.py')],
      ['Illustrated report (PDF)', GH('hotel-arrivals', '/blob/main/Hotel_Arrivals_Report.pdf')]
    ],
    dataLinks: [
      ['Data file in the repository', GH('hotel-arrivals', '/tree/main/data')],
      ['Original dataset and dictionary', 'https://github.com/rfordatascience/tidytuesday/tree/main/data/2020/2020-02-11']
    ],
    runNote: 'To run it: install the packages in requirements.txt, then run <b>python run.py</b>. The data file is included, so it works offline.',
    report: { pdf: GH('hotel-arrivals', '/blob/main/Hotel_Arrivals_Report.pdf'), pages: [['assets/report-hotel-a.jpg','Report page 1: research question and main result'],['assets/report-hotel-b.jpg','Report page 2: data and forecast design'],['assets/report-hotel-c.jpg','Report page 3: evaluation on later arrivals']] },
    credit: 'Data credit: Nuno Antonio, Ana de Almeida and Luís Nunes (2019), Hotel booking demand datasets, Data in Brief, volume 22, pages 41–49.'
  },
  {
    slug: 'covid-hospitalization', file: 'project-covid.html', short: 'COVID-19 hospitalization',
    name: 'COVID-19 hospitalization',
    line: 'Can age, sex and health conditions predict who is hospitalized, and how many does the model miss?',
    repo: 'Hospitalization-among-confirmed-COVID-19-cases-in-Mexico',
    previewImg: 'assets/covid-correlation.png', previewBg: 'white',
    previewAlt: 'Heatmap of correlations between 11 predictors and hospitalization; age has the strongest link at 0.41.',
    previewCap: 'Correlations with hospitalization',
    panel: { fig: '39.76%', figText: 'of hospitalized patients were found, even though 76.97% of cases were classified correctly.', rows: [
      ['Question', 'How well do age, sex and health conditions predict who is hospitalized?'],
      ['Data', '391,979 confirmed-case records from a public Mexican COVID-19 dataset.'],
      ['Method', 'Logistic regression with 11 predictors, tested on 30% of records held back.'],
      ['Result', 'Accuracy looked good, but the model missed 60.24% of hospitalized patients.']] },
    title: 'Which COVID-19 patients end up in hospital?',
    mono: { count: 39.76, dec: 2, suf: '%' },
    monoText: 'of hospitalized patients were found by a model that scores 76.97% accuracy.',
    question: {
      big: 'How well can age, sex and recorded health conditions predict whether a confirmed COVID-19 patient is hospitalized?',
      body: ['I also wanted to know the price of being wrong: how many hospitalized patients does the model fail to flag?']
    },
    data: {
      intro: 'A public Mexican COVID-19 dataset shared on Kaggle. One row is one patient record.',
      dl: [['Records', '1,048,575'], ['Variables', '21'], ['Rows used', '391,979']],
      extra: 'I kept confirmed cases with a recorded type of care. Of those, 71.61% were outpatients and 28.39% were hospitalized, so a model that always answers “outpatient” is already right 71.61% of the time. Any model has to beat that.'
    },
    method: [
      '<b>Logistic regression</b> turns a patient’s characteristics into a probability of hospitalization. I chose it because each coefficient can be read as how much a condition changes the odds.',
      '<b>Eleven predictors:</b> age, sex, and nine yes/no conditions (diabetes, hypertension, obesity, asthma, chronic lung disease, weakened immunity, heart disease, chronic kidney disease, tobacco use). “Unknown” answers were treated as missing, not as numbers.',
      '<b>A fair exam.</b> 70% of records for training and 30% for testing, with the same share of hospitalized patients in both. Missing values and the age scale were learned from the training records only.',
      '<b>Two models, three penalties.</b> A simple model (age and diabetes) against the full one, and three regularization strengths, a penalty that stops coefficients growing too large.',
      '<b>Two scores.</b> Accuracy (share of patients classified correctly) and recall (share of hospitalized patients the model actually flags), using a cut-off of 0.5.'
    ],
    result: {
      big: 'The full model classified 76.97% of 117,594 test patients correctly, but flagged only 39.76% of those who were hospitalized.',
      body: [
        'Always guessing “outpatient” scores 71.61%, so accuracy improved by only 5.36 points, while 60.24% of hospitalized patients were missed. With everything else equal, chronic kidney disease multiplied the odds of hospitalization by 2.85, being 16.46 years older by 2.42, and diabetes by 1.96.',
        '<b>Limits.</b> I compared regularization strengths on the test records, so a separate validation set would be cleaner. Lowering the cut-off would catch more patients at the cost of more false alarms.'
      ],
      meter: { total: '33,388', found: '13,275', missed: '20,113' },
      plots: [
        { src: 'assets/covid-correlation.png', w: 1400, h: 1077, bg: 'white', narrow: true,
          alt: 'Heatmap titled Correlations in the training data. The last column shows hospitalization: age 0.41, diabetes 0.26, hypertension 0.25, male 0.11, all other predictors below 0.13.',
          cap: '<b>Key plot.</b> Correlations in the training data. Red means two things rise together, blue means one falls as the other rises; each cell shows the value rounded to two decimals. Read the last column: age (0.41), diabetes (0.26) and hypertension (0.25) relate most to hospitalization.' }
      ]
    },
    learned: 'I learned to look at recall as well as accuracy when one outcome is much rarer than the other. The model missed 60.24% of hospitalized patients at the 0.5 cut-off, so before using it I would choose the cut-off on separate validation data.',
    code: [
      ['Code on GitHub', GH('Hospitalization-among-confirmed-COVID-19-cases-in-Mexico')],
      ['Analysis script (code_part.py)', GH('Hospitalization-among-confirmed-COVID-19-cases-in-Mexico', '/blob/main/code_part.py')],
      ['Illustrated report (PDF)', GH('Hospitalization-among-confirmed-COVID-19-cases-in-Mexico', '/blob/main/report.pdf')]
    ],
    dataLinks: [['Dataset on Kaggle (too large to store in the repository)', 'https://www.kaggle.com/datasets/meirnizri/covid19-dataset']],
    runNote: 'To run it: download the CSV, save it as <b>Covid Data.csv</b> next to the script, install pandas, NumPy, Matplotlib, seaborn and scikit-learn, then run <b>python3 code_part.py</b>.',
    report: { pdf: GH('Hospitalization-among-confirmed-COVID-19-cases-in-Mexico', '/blob/main/report.pdf'), pages: [['assets/report-covid-a.jpg','Report page 1: abstract'],['assets/report-covid-b.jpg','Report page 3: coefficients and odds ratios table'],['assets/report-covid-c.jpg','Report page 4: predictions and confusion matrix']] },
    credit: 'Data: Mexico COVID-19 patient dataset on Kaggle (meirnizri/covid19-dataset).'
  },
  {
    slug: 'footwear-pricing', file: 'project-flo.html', short: 'Footwear pricing',
    name: 'Footwear pricing',
    line: 'Prices scraped from a Kazakhstani shoe shop, and a linear model that estimates the listed price.',
    repo: 'FLO-Kazakhstan-Footwear-Pricing',
    previewImg: 'assets/flo-price-distribution.png', previewBg: 'dark',
    previewAlt: 'Histogram of shoe selling prices in tenge; most items cost between 5,000 and 30,000 with a long tail up to 100,000.',
    previewCap: 'Distribution of selling prices',
    panel: { fig: '93.57%', figText: 'of the differences in shoe prices were explained on items the model had never seen.', rows: [
      ['Question', 'Can a simple linear model predict a shoe’s listed price?'],
      ['Data', '6,338 shoe listings scraped from flo.com.kz, with prices in tenge.'],
      ['Method', 'Linear regression on original price, discount, brand, material and category.'],
      ['Result', 'On average the estimate was off by 2,224 KZT, about 11.45%.']] },
    title: 'Can a simple model predict what a shoe costs?',
    mono: { count: 93.57, dec: 2, suf: '%' },
    monoText: 'of the differences in shoe prices were explained on items the model had never seen.',
    question: {
      big: 'How do sale prices compare with original prices at FLO Kazakhstan, and how accurately can a straight-line (linear) model estimate the listed price?',
      body: ['A shop’s catalogue is full of discounts. I wanted to see how much of the final price is simply the original price, and how much brand, material and discount add.']
    },
    data: {
      intro: 'I collected the data from flo.com.kz with Python (requests and BeautifulSoup), keeping to the site’s request delays. One row is one footwear listing, priced in Kazakhstani tenge (KZT).',
      dl: [['Raw listings', '10,000'], ['Cleaned items', '6,338'], ['Cleaned fields', '26']],
      extra: 'Cleaning removed repeated rows caused by overlapping pages and filled missing original prices with the current price (no discount). I kept very expensive items, because they are real luxury products, not typing errors.'
    },
    method: [
      '<b>Linear regression (ordinary least squares)</b> estimates the price as a weighted sum of original price, discount, brand, material and category. It is simple enough that every weight can be explained.',
      '<b>Words to numbers.</b> Brand, material and category were turned into 0/1 columns, one column per option.',
      '<b>A fair exam.</b> 80% of the items (5,070) for training and 20% (1,268) for testing, shuffled with a fixed seed so the result can be repeated.',
      '<b>Avoiding a leak.</b> I created a “savings” column (original minus current price) and then removed it, because it hands the model the answer. Without any price information a model reached only 0.35 on the R² score or less.'
    ],
    result: {
      big: 'On 1,268 unseen items, estimates were off by 2,224 KZT on average, about 11.45%, and explained 93.57% of price differences.',
      body: [
        'That last figure is the R² score (0.9357): 1 would mean a perfect match, 0 no better than guessing the average. Most items cost 5,000 to 30,000 KZT. The mean (17,421) is above the median (13,990) because a few luxury items reach 99,990 KZT. Original price (correlation 0.88 with the listed price) and discount (−0.43) matter most.',
        '<b>Limit.</b> This estimates the displayed price; it does not prove a discount is a good deal.'
      ],
      dl: [['R² score', '0.9357'], ['Average miss', '2,224 KZT'], ['Test items', '1,268']],
      plots: [
        { src: 'assets/flo-price-distribution.png', w: 930, h: 714, bg: 'dark', narrow: true,
          alt: 'Histogram of selling prices in KZT for the cleaned listings, with the count of items on the vertical axis. The peak is near 8,000 and the tail reaches 100,000.',
          cap: '<b>Key plot.</b> Distribution of selling prices. Horizontal axis: price in tenge (KZT). Vertical axis: number of items. Most items sit between 5,000 and 30,000 KZT, with a long tail of expensive ones.' }
      ]
    },
    learned: 'I learned that a feature built from the answer can leak it into a model, and that an average error in tenge is easier to explain than R² alone. Next I would look at the expensive items separately, where errors are larger, and try tree-based models.',
    code: [
      ['Code on GitHub', GH('FLO-Kazakhstan-Footwear-Pricing')],
      ['Notebook (Jupyter)', GH('FLO-Kazakhstan-Footwear-Pricing', '/blob/main/techical%20part.zip/Bekbatyr_Yerkebulan_HW1.ipynb')],
      ['Illustrated report (PDF)', GH('FLO-Kazakhstan-Footwear-Pricing', '/blob/main/report.pdf')]
    ],
    dataLinks: [
      ['Raw and cleaned CSV files', GH('FLO-Kazakhstan-Footwear-Pricing', '/tree/main/techical%20part.zip')]
    ],
    runNote: 'To run it: open a terminal inside the <b>techical part.zip</b> folder, install the packages listed in the README, run <b>jupyter lab</b> and run the notebook from its EDA section down. Running from the very top scrapes live listings and needs internet.',
    report: { pdf: GH('FLO-Kazakhstan-Footwear-Pricing', '/blob/main/report.pdf'), pages: [['assets/report-flo-a.jpg','Report page 4: data cleaning and train/test split'],['assets/report-flo-b.jpg','Report page 5: model metrics and figures'],['assets/report-flo-c.jpg','Report page 6: limits and what did not work']] },
    credit: 'Data: collected by me from flo.com.kz for this analysis.'
  }
];

const head = (title, desc, css = 'styles.css') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#eaf1f8">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2312356b'/%3E%3Ctext x='32' y='44' font-family='Arial' font-weight='800' font-size='34' text-anchor='middle' fill='%23ffffff'%3EYB%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="cursor.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>`;

const PHONE = '+7 705 445 78 48', PHONE_HREF = 'tel:+77054457848', EMAIL = 'saulekar99@gmail.com';
const ICON = {
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3v-11zm6.5 0h3.8v1.6h.06c.53-1 1.84-2 3.8-2 4.06 0 4.8 2.67 4.8 6.14V20.5h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7v5.18h-4v-11z"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'
};
const CD = JSON.parse(readFileSync('charts-data.json', 'utf8'));
const fmt = (n) => Math.round(n).toLocaleString('en-US');

// Chart 1: forecast error by month (computed from results/daily_forecasts.csv of the hotel project)
const hotelChart = () => {
  const W = 360, H = 236, L = 40, R = 14, T = 52, B = 46, pw = W - L - R, ph = H - T - B, max = 18, n = CD.hotel.length;
  const x = (i) => L + (pw * i) / (n - 1), y = (v) => T + ph * (1 - v / max);
  const path = (k) => CD.hotel.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d[k]).toFixed(1)}`).join(' ');
  const yt = [0, 6, 12, 18].map((v) => `<text class="ct" x="${L - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('');
  const xt = CD.hotel.map((d, i) => `<text class="ct" x="${x(i).toFixed(1)}" y="${H - B + 17}" text-anchor="middle">${d.m}</text>`).join('');
  const dots = (k, cls) => CD.hotel.map((d, i) => `<circle class="${cls}" cx="${x(i).toFixed(1)}" cy="${y(d[k]).toFixed(1)}" r="3.5"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of the average forecast error per month in 2017. Counting bookings on hand starts near 16 bookings per hotel-day in January and falls to about 6 in August. The adjusted forecast stays between about 3 and 7.">
<text class="cti" x="0" y="16">Forecast error by month, 2017</text>
<text class="ct" x="0" y="34">Average miss, in bookings per hotel-day (lower is better)</text>
${yt}<line class="cax" x1="${L}" y1="${y(0)}" x2="${W - R}" y2="${y(0)}"/>
<path class="cl-muted" d="${path('onbooks')}"/><path class="cl-acc" d="${path('adj')}"/>${dots('onbooks', 'cd-muted')}${dots('adj', 'cd-acc')}
<text class="ctl" x="${(x(2) + 4).toFixed(1)}" y="${(y(CD.hotel[2].onbooks) - 12).toFixed(1)}">Bookings on hand</text>
<text class="ctl acc" x="${x(2).toFixed(1)}" y="${(y(CD.hotel[2].adj) + 26).toFixed(1)}">Adjusted forecast</text>
${xt}<text class="ct" x="${(L + pw / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle">Arrival month, 2017</text></svg>`;
};

// Chart 2: why accuracy alone misleads (numbers from the COVID-19 report)
const covidChart = () => {
  const W = 360, H = 232, bw = 300, rows = [['Always guess “outpatient”', 71.61, false], ['The model’s accuracy', 76.97, false], ['Hospitalized patients found', 39.76, true]];
  const bars = rows.map(([lab, v, hi], i) => {
    const y0 = 62 + i * 50;
    return `<text class="ctl${hi ? ' acc' : ''}" x="0" y="${y0}">${lab}</text><rect class="${hi ? 'cb-acc' : 'cb-muted'}" x="0" y="${y0 + 7}" width="${(bw * v / 100).toFixed(1)}" height="22"/><text class="ctv" x="${(bw * v / 100 + 8).toFixed(1)}" y="${y0 + 24}">${v}%</text>`;
  }).join('');
  const ticks = [0, 50, 100].map((v) => `<text class="ct" x="${bw * v / 100}" y="${H - 6}" text-anchor="${v === 0 ? 'start' : v === 100 ? 'end' : 'middle'}">${v}%</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart. Always guessing outpatient is right 71.61 percent of the time. The model is right 76.97 percent of the time. But it finds only 39.76 percent of the patients who were hospitalized.">
<text class="cti" x="0" y="16">Accuracy hides the misses</text>
<text class="ct" x="0" y="34">Share of cases, in percent (117,594 test patients)</text>
${bars}${ticks}</svg>`;
};

// Chart 3: distribution of shoe prices (computed from the cleaned FLO data)
const floChart = () => {
  const W = 360, H = 236, L = 40, R = 10, T = 52, B = 46, pw = W - L - R, ph = H - T - B, max = 1600, bins = CD.flo.bins, n = bins.length, slot = pw / n;
  const y = (v) => T + ph * (1 - v / max), span = 5000 * n;
  const bars = bins.map((v, i) => `<rect class="cb-acc" x="${(L + i * slot + 1).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(slot - 2).toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}"/>`).join('');
  const yt = [0, 500, 1000, 1500].map((v) => `<text class="ct" x="${L - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v)}</text>`).join('');
  const xt = [[0, '0'], [4, '20k'], [8, '40k'], [12, '60k']].map(([i, t]) => `<text class="ct" x="${(L + i * slot).toFixed(1)}" y="${H - B + 17}" text-anchor="start">${t}</text>`).join('');
  const mx = L + pw * (CD.flo.median / span);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram of the prices of ${fmt(CD.flo.n)} shoes in tenge. Most shoes cost between 5,000 and 20,000. The median price is ${fmt(CD.flo.median)}. A long tail of expensive shoes reaches almost 100,000.">
<text class="cti" x="0" y="16">Shoe prices, ${fmt(CD.flo.n)} listings</text>
<text class="ct" x="0" y="34">Number of shoes at each price</text>
${yt}${bars}<line class="cax" x1="${L}" y1="${y(0)}" x2="${W - R}" y2="${y(0)}"/>
<line class="cmed" x1="${mx.toFixed(1)}" y1="${T - 6}" x2="${mx.toFixed(1)}" y2="${y(0)}"/>
<text class="ctl" x="${(mx + 8).toFixed(1)}" y="${T + 6}">Median ${fmt(CD.flo.median)}</text>
${xt}<text class="ct" x="${(L + pw / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle">Price in tenge (KZT)</text></svg>`;
};
const CHARTS = { 'hotel-arrivals': hotelChart, 'covid-hospitalization': covidChart, 'footwear-pricing': floChart };
const infoHtml = (p) => `<div class="pchart">${CHARTS[p.slug]()}</div><div class="pfig">${p.panel.fig}</div><p class="pfigtext">${p.panel.figText}</p>${p.panel.rows.map(([k, v]) => `<p><b>${k}.</b> ${v}</p>`).join('')}`;

const foot = (home) => `
<footer class="foot" id="contact-foot">
  <div class="foot-top">
    <div class="invite">
      <p>Let’s talk<br>about data.</p>
      <a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener">Message me on LinkedIn <span class="arr" aria-hidden="true">→</span></a>
    </div>
    <div class="foot-contact">
      <div class="icons">
        <a class="ico" href="${LINKEDIN}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.linkedin}</a>
        <a class="ico" href="${GITHUB}" target="_blank" rel="noopener" aria-label="GitHub">${ICON.github}</a>
      </div>
      <a class="cline" href="${PHONE_HREF}">${ICON.phone}<span>${PHONE}</span></a>
      <a class="cline" href="mailto:${EMAIL}">${ICON.mail}<span>${EMAIL}</span></a>
    </div>
  </div>
  <div class="credits"><span>© 2026 Data science portfolio</span><span>SDS 307 Modern Regression Analysis</span></div>
</footer>
<script src="app.js" defer></script>
</body>
</html>`;

// ------------------------- Index -------------------------
const indexHtml = () => `${head(`${NAME} — Data Science Portfolio`, 'Portfolio of Yerkebulan Bekbatyr, third-year Statistics and Data Science student: forecasting and regression projects with code, data and plain-language write-ups.')}
<header class="hero">
  <nav class="nav" aria-label="Main">
    <a class="mark" href="#top">${NAME}</a>
    <ul>
      <li><a href="#work">Projects</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#contact-foot">Contact</a></li>
      <li><a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li>
    </ul>
  </nav>
  <div class="hero-body" id="top">
    <div class="hero-row">
      <h1 class="name" aria-label="${NAME}">
        <span class="line" aria-hidden="true"><span class="rise">Yerkebulan</span></span>
        <span class="line" aria-hidden="true"><span class="rise">Bekbatyr</span></span>
      </h1>
      <div class="hero-photo"><img src="assets/yerkebulan.jpg" width="1054" height="1280" alt="Portrait of ${NAME}" fetchpriority="high"></div>
    </div>
    <div class="hero-sub">
      <p class="rise-late">Third-year Statistics and Data Science student</p>
      <a class="btn rise-late" href="#work">See my projects <span class="arr" aria-hidden="true">↓</span></a>
    </div>
  </div>
</header>
<main>
<section class="about" id="about" aria-labelledby="about-h">
  <div class="grid">
    <h2 id="about-h" data-reveal>About me</h2>
    <div class="about-text">
      <p class="lead" data-reveal style="--d:80ms">I’m a third-year Statistics and Data Science student at SDU University, graduating in 2028.</p>
      <p data-reveal style="--d:160ms">I use regression and forecasting to answer practical questions, and I try to explain in plain words what makes a prediction useful. In my projects I ask one clear question, test the model on data it has not seen, and say honestly where it falls short.</p>
    </div>
  </div>
</section>

<section class="xp" aria-labelledby="xp-h">
  <div class="grid">
    <h2 id="xp-h" data-reveal>Where I study</h2>
    <div class="xp-rows">
      <div class="xp-row" data-reveal><h3>SDU University</h3><p class="soft">Bachelor’s degree in Statistics and Data Science, third year.</p></div>
    </div>
    <div class="edu-tiles">
      <div class="tile" data-reveal><span class="tv">3.3</span><span class="tl">GPA</span></div>
      <div class="tile" data-reveal style="--d:70ms"><span class="tv">2024–2028</span><span class="tl">Years of study</span></div>
      <div class="tile" data-reveal style="--d:140ms"><span class="tv">SDU Running Club</span><span class="tl">Member</span></div>
      <div class="tile" data-reveal style="--d:210ms"><span class="tv">SDU Table Tennis Club</span><span class="tl">Member</span></div>
    </div>
  </div>
</section>

<section class="work" id="work" aria-labelledby="work-h">
  <div class="grid">
    <h2 id="work-h" data-reveal>Selected projects</h2>
    <div class="work-list">
${projects.map((p, i) => `      <article class="proj" data-reveal style="--d:${i * 70}ms">
        <a class="proj-name" href="${p.file}">${p.name}</a>
        <p class="proj-line">${p.line}</p>
        <div class="proj-info">${infoHtml(p)}</div>
        <div class="proj-links">
          <a class="tlink" href="${p.file}">Read the project</a>
          <a class="tlink" href="${GH(p.repo)}" target="_blank" rel="noopener">Code on GitHub</a>
        </div>
      </article>`).join('\n')}
    </div>
    <aside class="work-preview">
      <div class="frame">
${projects.map((p) => `        <div class="info">${infoHtml(p)}<a class="tlink" href="${p.file}">Read the full project</a></div>`).join('\n')}
      </div>
    </aside>
  </div>
</section>

<section class="stats" aria-labelledby="stats-h">
  <div class="grid">
    <h2 id="stats-h" data-reveal>Results at a glance</h2>
    <div class="stat-grid">
      <div class="stat" data-reveal><div class="fig" data-count="46.4" data-dec="1" data-suf="%">46.4%</div><p><b>Less forecasting error</b> for hotel arrivals than counting bookings on hand: 8.36 down to 4.48 bookings per hotel-day.</p></div>
      <div class="stat" data-reveal style="--d:80ms"><div class="fig" data-count="76.97" data-dec="2" data-suf="%">76.97%</div><p><b>Accuracy</b> of the hospitalization model. It still flagged only 39.76% of patients who were hospitalized.</p></div>
      <div class="stat" data-reveal style="--d:160ms"><div class="fig" data-count="93.57" data-dec="2" data-suf="%">93.57%</div><p><b>Of price differences explained</b> by the footwear model on items it had not seen (R² = 0.9357).</p></div>
      <div class="stat" data-reveal><div class="fig" data-count="119390" data-sep>119,390</div><p><b>Hotel bookings</b> behind the arrivals forecast.</p></div>
      <div class="stat" data-reveal style="--d:80ms"><div class="fig" data-count="391979" data-sep>391,979</div><p><b>Patient records</b> analysed in the COVID-19 project.</p></div>
      <div class="stat" data-reveal style="--d:160ms"><div class="fig" data-count="6338" data-sep>6,338</div><p><b>Shoe listings</b> scraped and cleaned for the pricing project.</p></div>
    </div>
  </div>
</section>

<section class="skills" id="skills" aria-labelledby="skills-h">
  <div class="grid">
    <h2 class="word" id="skills-h" data-reveal>Skills</h2>
    <div class="bars" data-reveal style="--d:100ms">
      <details class="bar" open>
        <summary>Core skills <span class="plus" aria-hidden="true">+</span></summary>
        <ul class="plain">
          <li><span>Power BI</span></li>
          <li><span>Python</span></li>
          <li><span>SQL</span></li>
          <li><span>Statistics &amp; Probability</span></li>
          <li><span>Machine Learning</span></li>
          <li><span>Data Cleaning &amp; Feature Engineering</span></li>
          <li><span>Data Visualization</span></li>
          <li><span>Deep Learning &amp; AI</span></li>
          <li><span>MLOps &amp; Deployment</span></li>
        </ul>
      </details>
      <details class="bar">
        <summary>Programming and data <span class="plus" aria-hidden="true">+</span></summary>
        <ul>
          <li><span>Python</span><span>All three projects</span></li>
          <li><span>SQL</span><span>Querying data</span></li>
          <li><span>pandas</span><span>Cleaning and reshaping data</span></li>
          <li><span>NumPy</span><span>Calculations, odds ratios</span></li>
        </ul>
      </details>
      <details class="bar">
        <summary>Modeling and statistics <span class="plus" aria-hidden="true">+</span></summary>
        <ul>
          <li><span>Linear regression</span><span>Footwear pricing</span></li>
          <li><span>Logistic regression</span><span>COVID-19 hospitalization</span></li>
          <li><span>Forecasting</span><span>Hotel arrivals</span></li>
          <li><span>Regularization</span><span>Comparing three strengths</span></li>
          <li><span>Model evaluation</span><span>MAE, R², accuracy, recall</span></li>
        </ul>
      </details>
      <details class="bar">
        <summary>Libraries <span class="plus" aria-hidden="true">+</span></summary>
        <ul>
          <li><span>scikit-learn</span><span>Models, scaling, train/test splits</span></li>
          <li><span>statsmodels</span><span>Regression analysis</span></li>
          <li><span>Matplotlib and seaborn</span><span>Charts and heatmaps</span></li>
        </ul>
      </details>
      <details class="bar">
        <summary>Data collection <span class="plus" aria-hidden="true">+</span></summary>
        <ul>
          <li><span>requests and BeautifulSoup4</span><span>Scraping 10,000 shoe listings</span></li>
          <li><span>ThreadPoolExecutor</span><span>Faster, polite downloading</span></li>
        </ul>
      </details>
      <details class="bar">
        <summary>Working practice <span class="plus" aria-hidden="true">+</span></summary>
        <ul>
          <li><span>Jupyter notebooks</span><span>Analysis you can rerun</span></li>
          <li><span>Git and GitHub</span><span>Code, data and reports online</span></li>
          <li><span>Leakage checks</span><span>Fair, time-aware testing</span></li>
        </ul>
      </details>
    </div>
  </div>
</section>

</main>
${foot('index.html')}`;

// ------------------------- Project pages -------------------------
const projectHtml = (p, i) => {
  const next = projects[(i + 1) % projects.length];
  const m = p.mono;
  return `${head(`${p.name} — ${NAME}`, p.line)}
<header class="p-hero">
  <nav class="nav" aria-label="Main">
    <a class="mark" href="index.html">${NAME}</a>
    <ul>
      <li><a href="index.html#work">All projects</a></li>
      <li><a href="index.html#about">About</a></li>
      <li><a href="index.html#skills">Skills</a></li>
      <li><a href="index.html#contact-foot">Contact</a></li>
      <li><a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li>
    </ul>
  </nav>
  <h1 class="p-title rise-in">${p.title}</h1>
  <div class="p-fig">
    <div class="mono" data-count="${m.count}" data-dec="${m.dec}" data-suf="${m.suf}" aria-label="${m.count}${m.suf}">${m.count.toFixed(m.dec)}${m.suf}</div>
    <p class="lead soft">${p.monoText}</p>
  </div>
  <div class="p-actions">
    <a class="btn" href="${p.code[0][1]}" target="_blank" rel="noopener">View the code <span class="arr" aria-hidden="true">→</span></a>
    <a class="btn ghost" href="#data">See the data</a>
    <a class="btn ghost" href="#result">Jump to the result</a>
  </div>
</header>
<main>
<section class="psec" aria-labelledby="q-h"><div class="grid">
  <h2 id="q-h" data-reveal>Question</h2>
  <div class="body" data-reveal style="--d:80ms"><p class="big">${p.question.big}</p>${p.question.body.map((t) => `<p>${t}</p>`).join('')}</div>
</div></section>

<section class="psec" id="data" aria-labelledby="d-h"><div class="grid">
  <h2 id="d-h" data-reveal>Data</h2>
  <div class="body" data-reveal style="--d:80ms">
    <p>${p.data.intro}</p>
    <dl class="dl">${p.data.dl.map(([k, v]) => `<div data-reveal><dd>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>
    <p>${p.data.extra}</p>
    <div class="code-row">${p.dataLinks.map(([t, u]) => `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${t} <span class="arr" aria-hidden="true">↗</span></a>`).join('')}</div>
  </div>
</div></section>

<section class="psec" aria-labelledby="m-h"><div class="grid">
  <h2 id="m-h" data-reveal>Method</h2>
  <div class="body" data-reveal style="--d:80ms"><ul>${p.method.map((t, n) => `<li data-reveal style="--d:${n * 70}ms">${t}</li>`).join('')}</ul></div>
</div></section>

<section class="psec" id="result" aria-labelledby="r-h"><div class="grid">
  <h2 id="r-h" data-reveal>Main result</h2>
  <div class="body" data-reveal style="--d:80ms">
    <p class="big">${p.result.big}</p>
    ${p.result.dl ? `<dl class="dl">${p.result.dl.map(([k, v]) => `<div data-reveal><dd>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>` : ''}
    ${p.result.body.map((t) => `<p>${t}</p>`).join('')}
    ${p.result.meter ? `<div class="meter-wrap"><p><b>Hospitalized patients in the test set: ${p.result.meter.total}</b></p><div class="meter" role="img" aria-label="${p.result.meter.found} of ${p.result.meter.total} hospitalized patients were flagged; ${p.result.meter.missed} were missed"><div class="found">${p.result.meter.found}</div><div class="missed">${p.result.meter.missed}</div></div><div class="meter-cap"><span>Flagged: 39.76% (this is the recall)</span><span>Missed: 60.24%</span></div></div>` : ''}
  </div>
</div>
${p.result.plots.map((pl) => `<div class="plot${pl.narrow ? ' narrow' : ''}" data-reveal><figure class="${pl.bg === 'dark' ? 'dark' : ''}"><img src="${pl.src}" width="${pl.w}" height="${pl.h}" alt="${pl.alt}" loading="lazy"><figcaption>${pl.cap}</figcaption></figure></div>`).join('\n')}
</section>

<section class="psec" aria-labelledby="w-h"><div class="grid">
  <h2 id="w-h" data-reveal>The written report</h2>
  <div class="body" data-reveal style="--d:80ms"><p>Each project also has an illustrated report that explains the method and the results in full. Three pages are shown here; select one to open the whole PDF.</p></div>
</div>
<div class="report">${p.report.pages.map(([s, a], k) => `<a href="${p.report.pdf}" target="_blank" rel="noopener" data-reveal style="--d:${k * 90}ms"><img src="${s}" width="850" height="1100" alt="${a}" loading="lazy"></a>`).join('')}</div>
</section>

<section class="psec" aria-labelledby="l-h"><div class="grid">
  <h2 id="l-h" data-reveal>What I learned</h2>
  <div class="body" data-reveal style="--d:80ms"><p class="big">${p.learned}</p></div>
</div></section>

<section class="psec" aria-labelledby="c-h"><div class="grid">
  <h2 id="c-h" data-reveal>Code and reproducibility</h2>
  <div class="body" data-reveal style="--d:80ms">
    <p>${p.runNote}</p>
    <div class="code-row">${p.code.map(([t, u], k) => `<a class="btn${k ? ' ghost' : ''}" href="${u}" target="_blank" rel="noopener">${t} <span class="arr" aria-hidden="true">↗</span></a>`).join('')}</div>
    <p class="credit">${p.credit}</p>
  </div>
</div></section>
</main>
<a class="next" href="${next.file}"><span>${next.name} →</span><small>Next project</small></a>
${foot('index.html')}`;
};

writeFileSync('index.html', indexHtml());
projects.forEach((p, i) => writeFileSync(p.file, projectHtml(p, i)));
console.log('built', 1 + projects.length, 'pages');
