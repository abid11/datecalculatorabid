import type { Article } from './articles';

export const ARTICLES_PART_2: Article[] = [
  {
    slug: 'how-to-count-days-including-end-date',
    title: 'How to Count Days Including the End Date (Inclusive vs. Exclusive)',
    metaTitle: 'Count Days Including End Date (Inclusive vs Exclusive) | Date Calculator',
    description:
      'Learn the exact difference between inclusive and exclusive day counting so you never suffer off-by-one errors on leave requests, rentals, or contracts.',
    category: 'Fundamentals',
    publishedDate: 'December 28, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why January 1 to January 31 is 30 days in one formula and 31 days in another—and how to pick the exact convention every time.',
    relatedSlugs: [
      'how-to-calculate-days-between-dates',
      'planning-deadlines-with-a-date-calculator',
      'business-days-explained',
    ],
    calculatorMode: 'between',
    contentHtml: `
<p>Almost every disagreement over a date count traces back to the exact same issue: <strong>does the end date count as part of the range?</strong> This classic fencepost problem creates a persistent one-day gap between how hotels count nights, how employers count paid time off, and how software subtracts timestamps.</p>

<h2>Exclusive Counting: Elapsed Intervals</h2>
<p>When you subtract one date from another directly (<code>end − start</code>), you are measuring the <strong>elapsed 24-hour intervals</strong> between them. The start moment is included as the beginning of the journey, and the clock stops at midnight when the end date arrives.</p>
<ul>
  <li><strong>Example:</strong> <code>2026-01-01</code> to <code>2026-01-31</code> (exclusive) = <strong>30 days</strong>.</li>
  <li><strong>Same-day check:</strong> <code>2026-01-15</code> to <code>2026-01-15</code> (exclusive) = <strong>0 days</strong>.</li>
  <li><strong>Common uses:</strong> Hotel nights, interest accrual between statement dates, elapsed age in days, and days remaining until a deadline.</li>
</ul>

<h2>Inclusive Counting: Both Boundary Dates Active</h2>
<p>Inclusive counting adds <code>+1</code> to the calendar difference because both the starting calendar date and the ending calendar date are treated as complete active days in the set.</p>
<ul>
  <li><strong>Example:</strong> <code>2026-01-01</code> through <code>2026-01-31</code> (inclusive) = <strong>31 days</strong>.</li>
  <li><strong>Same-day check:</strong> <code>2026-01-15</code> through <code>2026-01-15</code> (inclusive) = <strong>1 day</strong>.</li>
  <li><strong>Common uses:</strong> Paid vacation leave (off Monday through Friday inclusive = 5 days), conference lengths, challenge trackers (a 30-day habit challenge), equipment day-rentals, and monthly passes valid through the final day of the month.</li>
</ul>

<h2>Quick Decision Table</h2>
<table>
  <thead>
    <tr>
      <th>Scenario</th>
      <th>Recommended Mode</th>
      <th>Example (Mon Jan 5 to Fri Jan 9, 2026)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Hotel stay (check-in to check-out)</td>
      <td>Exclude end date</td>
      <td>4 nights</td>
    </tr>
    <tr>
      <td>Paid time off request</td>
      <td>Include end date</td>
      <td>5 vacation days</td>
    </tr>
    <tr>
      <td>Multi-day workshop / summit</td>
      <td>Include end date</td>
      <td>5 conference days</td>
    </tr>
    <tr>
      <td>Loan interest elapsed days</td>
      <td>Exclude end date</td>
      <td>4 days elapsed</td>
    </tr>
    <tr>
      <td>Days until launch day</td>
      <td>Exclude end date</td>
      <td>4 days away</td>
    </tr>
  </tbody>
</table>

<h2>How Inclusive Mode Affects Business Days</h2>
<p>Be careful when switching the toggle on ranges that start or end on a weekend. Take <code>2026-01-01</code> (Thursday) to <code>2026-01-31</code> (Saturday):</p>
<ul>
  <li><strong>End date excluded:</strong> 30 calendar days total = <strong>22 business days</strong> + 8 weekend days.</li>
  <li><strong>End date included:</strong> 31 calendar days total = <strong>22 business days</strong> + 9 weekend days.</li>
</ul>
<p>Because January 31, 2026 falls on a Saturday, including it adds 1 weekend day rather than 1 business day. Conversely, when the end date is a Friday, including it increases both the total calendar day count and the business day count by 1.</p>

<h2>Avoid Ambiguity When Sharing Dates</h2>
<p>Whenever you send a timeline to colleagues, clients, or accounting teams, pair the date range with clear phrasing: write <em>“through January 31, inclusive (31 days)”</em> when both endpoints count, or <em>“from January 1 to January 31 (30 nights / elapsed days)”</em> when excluding the boundary.</p>

<h2>Quick Sanity Check Using Same-Day Inputs</h2>
<p>If you ever inherit a spreadsheet formula written by someone else and are unsure whether it counts inclusively or exclusively, run a two-second same-day test by entering identical dates for start and end (for example, <code>2026-01-15</code> and <code>2026-01-15</code>). If the formula outputs <strong>0</strong>, it measures elapsed intervals (end date excluded). If it outputs <strong>1</strong>, it counts inclusively. You can switch between both calculations instantly using the <strong>Include end date</strong> checkbox in our <a href="/?mode=between">Days Between Dates calculator</a>, and learn more about verifying raw spans in <a href="/blog/how-to-calculate-days-between-dates">how to calculate days between dates</a>.</p>
`,
  },
  {
    slug: 'planning-deadlines-with-a-date-calculator',
    title: 'Planning Deadlines With a Date Calculator: Backward Scheduling Guide',
    metaTitle: 'Planning Deadlines With a Date Calculator | Date Calculator',
    description:
      'Use backward scheduling, weekday checks, and realistic buffer intervals to plan project deadlines, launches, and filings without last-minute crunches.',
    category: 'Planning',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Work backward from your fixed target date using business-day arithmetic so review cycles and weekends never squeeze your final delivery week.',
    relatedSlugs: [
      'business-days-explained',
      'how-to-add-days-to-a-date',
      'countdown-planning-tips',
    ],
    calculatorMode: 'business',
    contentHtml: `
<p>Most missed deadlines are not caused by slow execution during the final week—they happen on day one when someone counts calendar days instead of working days, forgets a weekend cut-off, or schedules a critical approval on the day before launch. <strong>Backward scheduling</strong> with exact date math solves this by building milestones in reverse from a fixed target date.</p>

<h2>Step 1: Anchor the Final External Date</h2>
<p>Start with the immovable external commitment: a tax filing cut-off, a print vendor drop date, a product release window, or an academic submission deadline. Enter that date into our <a href="/?mode=business">Business Days Subtract tool</a> (select <strong>Subtract (−)</strong>) rather than adding loosely from today.</p>

<h2>Step 2: Map Workstreams in Business Days</h2>
<p>Internal drafting, stakeholder reviews, legal sign-off, and quality assurance almost always occur Monday through Friday. Working backward in <strong>business days</strong> automatically skips Saturdays and Sundays so you see the true latest start date for each phase.</p>
<p>Suppose your final deliverable must be live on <strong>Friday, May 15, 2026</strong>:</p>
<table>
  <thead>
    <tr>
      <th>Milestone</th>
      <th>Lead Time Required</th>
      <th>Calculated Start Date</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Launch / Final Delivery</td>
      <td>0 business days</td>
      <td>Friday, May 15, 2026</td>
    </tr>
    <tr>
      <td>Contingency buffer &amp; final QA</td>
      <td>−3 business days</td>
      <td>Tuesday, May 12, 2026</td>
    </tr>
    <tr>
      <td>Stakeholder review &amp; revisions</td>
      <td>−5 business days</td>
      <td>Tuesday, May 5, 2026</td>
    </tr>
    <tr>
      <td>Primary build / drafting phase</td>
      <td>−10 business days</td>
      <td>Tuesday, April 21, 2026</td>
    </tr>
    <tr>
      <td>Kickoff &amp; requirements lock</td>
      <td>−2 business days</td>
      <td>Friday, April 17, 2026</td>
    </tr>
  </tbody>
</table>
<p>Looking only at “20 days of work” might trick a planner into starting on April 25. Counting <strong>20 business days</strong> reveals that the project actually consumes 28 calendar days, pushing the true kickoff back to <strong>April 17, 2026</strong>. Explore this mechanic further in <a href="/blog/business-days-explained">business days explained</a>.</p>

<h2>Step 3: Separate Calendar Lead Times From Working Days</h2>
<p>Some dependencies operate on raw calendar time rather than working hours: shipping transit across timezones, concrete curing, DNS propagation, or mandatory statutory waiting periods (such as a 30-day notice window). For those tasks, switch to the <a href="/?mode=add">Add / Subtract Date tool</a> with calendar days instead of business days so weekends remain counted inside the waiting period.</p>

<h2>Step 4: Build Explicit Contingency Buffers</h2>
<p>A reliable rule of thumb for collaborative work is reserving <strong>15% to 20% of total working days</strong> as buffer right before the external deadline. On a 20-business-day schedule, setting aside 3 business days absorbs an unexpected reviewer absence, vendor delay, or regional public holiday without forcing weekend overtime.</p>

<h2>Step 5: Check Against Public Holidays</h2>
<p>After locking your milestone dates, scan each window once for local holidays, company shutdowns, and known team PTO. Shift any affected milestone back by one additional business day per holiday, then monitor the final launch date in our <a href="/?mode=countdown">Live Countdown calculator</a> so every teammate shares the exact same UTC milestone reference.</p>

<h2>Sample Pre-Deadline Review Checklist</h2>
<p>Before committing a schedule to stakeholders, run these four rapid sanity checks:</p>
<ul>
  <li><strong>No Friday launches without coverage:</strong> If a deliverable must go live on Friday afternoon, confirm weekend support exists or shift the launch back by one business day to Thursday.</li>
  <li><strong>Confirm external vendor cut-offs:</strong> Printers, couriers, and payment processors often require files 24 to 48 business hours ahead of their published completion date.</li>
  <li><strong>Separate approvals from drafting:</strong> Give reviewers their own dedicated business-day window instead of burying feedback inside the build phase.</li>
  <li><strong>Share ISO dates in writing:</strong> Writing <code>2026-05-15</code> avoids confusion between US (<code>05/15/2026</code>) and international (<code>15/05/2026</code>) date formats on global teams.</li>
</ul>
`,
  },
  {
    slug: 'days-in-each-month-guide',
    title: 'Days in Each Month: Complete Calendar Length Reference Guide',
    metaTitle: 'Days in Each Month Guide (28, 29, 30, 31 Days) | Date Calculator',
    description:
      'Complete table showing how many days are in every month of the year, cumulative day totals, easy memory tricks, and leap-year differences for February.',
    category: 'Calendar Reference',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'A clean reference table for all 12 months, cumulative ordinal days for fast mental math, and reliable mnemonics so you never guess 30 vs. 31.',
    relatedSlugs: [
      'leap-year-rules-explained',
      'how-to-calculate-days-between-dates',
      'how-to-add-days-to-a-date',
    ],
    calculatorMode: 'between',
    contentHtml: `
<p>Every accurate date calculation relies on knowing the exact length of each calendar month. Unlike metric units divided neatly into powers of ten, the Gregorian calendar alternates unevenly between 31-day, 30-day, and 28/29-day months. Keeping this reference handy speeds up mental date checks and helps double-check manual spreadsheets.</p>

<h2>Complete 12-Month Day Table</h2>
<p>The table below lists every month’s exact day count alongside cumulative year-end day totals for both common years (365 days) and leap years (366 days).</p>
<table>
  <thead>
    <tr>
      <th>#</th>
      <th>Month</th>
      <th>Days</th>
      <th>Cumulative (Common)</th>
      <th>Cumulative (Leap)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>January</td><td>31</td><td>31</td><td>31</td></tr>
    <tr><td>2</td><td>February</td><td>28 / 29</td><td>59</td><td>60</td></tr>
    <tr><td>3</td><td>March</td><td>31</td><td>90</td><td>91</td></tr>
    <tr><td>4</td><td>April</td><td>30</td><td>120</td><td>121</td></tr>
    <tr><td>5</td><td>May</td><td>31</td><td>151</td><td>152</td></tr>
    <tr><td>6</td><td>June</td><td>30</td><td>181</td><td>182</td></tr>
    <tr><td>7</td><td>July</td><td>31</td><td>212</td><td>213</td></tr>
    <tr><td>8</td><td>August</td><td>31</td><td>243</td><td>244</td></tr>
    <tr><td>9</td><td>September</td><td>30</td><td>273</td><td>274</td></tr>
    <tr><td>10</td><td>October</td><td>31</td><td>304</td><td>305</td></tr>
    <tr><td>11</td><td>November</td><td>30</td><td>334</td><td>335</td></tr>
    <tr><td>12</td><td>December</td><td>31</td><td>365</td><td>366</td></tr>
  </tbody>
</table>

<h2>How to Use Cumulative Day Totals</h2>
<p>Cumulative totals let you subtract dates months apart in seconds. To find how many days lie between March 1 and October 1 in a common year like 2026, simply subtract the day totals up to the end of the preceding months: <code>273 (end of Sep) − 59 (end of Feb) = 214 days</code>. To double-check any tricky span across leap years, use the <a href="/?mode=between">Days Between Dates calculator</a>.</p>

<h2>Two Classic Memory Tricks</h2>
<h3>1. The Knuckle Method</h3>
<p>Make a loose fist and read the knuckles and valleys across your index, middle, ring, and pinky fingers from left to right. Every raised knuckle equals a <strong>31-day month</strong>; every dip between knuckles equals a <strong>30-day month</strong> (except February, which has 28 or 29). When you reach July on your pinky knuckle, bounce back to the same pinky knuckle for August—giving both July and August 31 days—then continue through December.</p>

<h3>2. The Thirty Days Rhyme</h3>
<blockquote>“Thirty days hath September, April, June, and November; all the rest have thirty-one, except February alone, which has twenty-eight days clear, and twenty-nine in each leap year.”</blockquote>

<h2>Quarterly Totals Are Uneven</h2>
<p>Many people assume every calendar quarter contains 90 days. In reality, because most months have 31 days, quarters vary slightly in length:</p>
<ul>
  <li><strong>Q1 (Jan–Mar):</strong> 90 days in a common year, 91 days in a leap year.</li>
  <li><strong>Q2 (Apr–Jun):</strong> 91 days every year.</li>
  <li><strong>Q3 (Jul–Sep):</strong> 92 days every year.</li>
  <li><strong>Q4 (Oct–Dec):</strong> 92 days every year.</li>
</ul>
<p>That 2-day difference between Q1 and Q3/Q4 matters whenever you prorate quarterly budgets, software licenses, or daily-rate contracts.</p>

<h2>Half-Year Split and Mid-Year Check</h2>
<p>The first half of a common year (January through June) holds exactly <strong>181 days</strong> (182 in a leap year), whereas the second half (July through December) holds <strong>184 days</strong> every year. That is why July 2—not July 1—marks the true calendar midpoint of a 365-day year. Remember that every month length stays fixed year after year except February, making cumulative ordinal tables dependable tools for rapid project budgeting, billing proration, and travel planning. When adding months across uneven boundaries like January 31 to February, review our walkthrough on <a href="/blog/how-to-add-days-to-a-date">how to add days to a date</a> and confirm February’s rule in <a href="/blog/leap-year-rules-explained">leap year rules explained</a>.</p>
`,
  },
  {
    slug: 'how-to-calculate-a-due-date',
    title: 'How to Calculate a Due Date: Invoices, Pregnancy, and Projects',
    metaTitle: 'How to Calculate a Due Date Accurately | Date Calculator',
    description:
      'Step-by-step methods to calculate accurate due dates for Net 30/60/90 invoices, 280-day pregnancy estimates (Naegele’s rule), and multi-week project milestones.',
    category: 'Planning',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Whether you are calculating Net 30 invoice terms, estimating a 40-week pregnancy due date, or setting a filing deadline, exact day offsets remove guesswork.',
    relatedSlugs: [
      'how-to-add-days-to-a-date',
      'how-many-weeks-until-a-date',
      'planning-deadlines-with-a-date-calculator',
    ],
    calculatorMode: 'add',
    contentHtml: `
<p>The phrase “due date” shows up in completely different contexts—from hospital intake forms and freelance invoices to library books and legal notices—and each context follows its own exact counting rule. Adding the wrong offset (like substituting 3 months for 90 days or counting weekends on a bank deadline) introduces avoidable mistakes. Below are the three most common due date calculations with worked examples.</p>

<h2>1. Invoice Due Dates (Net 15, Net 30, Net 60, Net 90)</h2>
<p>Standard commercial invoice terms count exact calendar days starting the day after the invoice issue date:</p>
<ul>
  <li><strong>Net 30 example:</strong> Invoice issued on <code>2026-04-15</code> (Wednesday) + 30 days = <strong><code>2026-05-15</code> (Friday)</strong>.</li>
  <li><strong>Net 60 example:</strong> Invoice issued on <code>2026-04-15</code> + 60 days = <strong><code>2026-06-14</code> (Sunday)</strong>. Notice that because June 14 falls on a Sunday, payment processing typically settles on the next business day, Monday June 15.</li>
  <li><strong>Net 90 example:</strong> Invoice issued on <code>2026-01-01</code> + 90 days = <strong><code>2026-04-01</code> (Wednesday)</strong> in 2026 (common year), or March 31 in a leap year.</li>
</ul>
<p>You can compute any Net payment date directly using the <a href="/?mode=add">Add / Subtract Date calculator</a> with the exact day count selected.</p>

<h2>2. Pregnancy Due Date (280-Day Estimate / Naegele’s Rule)</h2>
<p>Standard clinical estimation calculates an Estimated Due Date (EDD) as <strong>280 calendar days (40 weeks)</strong> from the first day of the last menstrual period (LMP), assuming a regular 28-day cycle.</p>
<p><strong>Worked example:</strong> If LMP began on <code>2026-01-01</code> (Thursday), adding 280 days breaks down across the calendar as follows:</p>
<ul>
  <li>Remaining in January: 30 days (total 30)</li>
  <li>February 2026: 28 days (total 58)</li>
  <li>March: 31 days (total 89)</li>
  <li>April: 30 days (total 119)</li>
  <li>May: 31 days (total 150)</li>
  <li>June: 30 days (total 180)</li>
  <li>July: 31 days (total 211)</li>
  <li>August: 31 days (total 242)</li>
  <li>September: 30 days (total 272)</li>
  <li>Plus 8 days into October = <strong><code>2026-10-08</code> (Thursday)</strong>.</li>
</ul>
<p>Notice this matches the classic shortcut known as <strong>Naegele’s rule</strong> (add 9 months and 7 days: Jan 1 → Oct 1 → Oct 8). When crossing a leap-year February, adding exactly 280 days in UTC lands one day earlier than adding 9 months and 7 days—making exact day addition the cleaner reference. Always confirm medical estimates with a qualified healthcare clinician, since individual cycle lengths and ultrasound dating adjust the estimate.</p>

<h2>3. Notice Periods and Legal Deadlines</h2>
<p>Lease notices, insurance cancellation windows, and contract cure periods specify either <strong>calendar days</strong> or <strong>business days</strong>. Always read the exact wording:</p>
<ol>
  <li>If a contract says <em>“30 calendar days’ written notice,”</em> use our <a href="/?mode=add">Add / Subtract tool</a> to add 30 days.</li>
  <li>If it says <em>“10 business days,”</em> use the <a href="/?mode=business">Business Days Add tool</a> to skip weekends automatically, then adjust manually for any observed public holidays.</li>
</ol>

<h2>Why Exact Dates Beat “One Month From Today”</h2>
<p>Whenever a due date carries fees, interest, or compliance consequences, avoid vague relative wording like “due next month” or “due in four weeks.” Write the exact ISO date and weekday together—for example, <code>Friday, May 15, 2026</code>—so both sender and recipient catch weekend conflicts immediately and agree on the exact closing deadline. When counting whole weeks toward a long-horizon target, read <a href="/blog/how-many-weeks-until-a-date">how many weeks until a date</a> for clean integer-week conversion rules.</p>
`,
  },
  {
    slug: 'countdown-planning-tips',
    title: 'Countdown Planning Tips: Stay Ahead of Major Milestones',
    metaTitle: 'Countdown Planning Tips for Events & Deadlines | Date Calculator',
    description:
      'Practical countdown planning strategies for launches, exams, weddings, and trips—how to break long timelines into calm, predictable checkpoints.',
    category: 'Planning',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Turn overwhelming multi-month countdowns into steady weekly milestones with realistic buffers, UTC target anchors, and clear go/no-go dates.',
    relatedSlugs: [
      'how-many-weeks-until-a-date',
      'planning-deadlines-with-a-date-calculator',
      'business-days-explained',
    ],
    calculatorMode: 'countdown',
    contentHtml: `
<p>Watching a countdown timer drop from 90 days to 3 days can either keep a team wonderfully aligned or fuel avoidable panic. The difference lies in how you structure the space inside the countdown. Used well, a live <a href="/?mode=countdown">Countdown calculator</a> serves as a shared clock that breaks a distant date into calm, manageable horizons.</p>

<h2>1. Pin One Unambiguous Target Date (in UTC for Remote Teams)</h2>
<p>When collaborators work across New York, London, and Singapore, “deadline is Friday” can mean three different hours. Agreeing on one canonical date and timezone anchor—such as <code>00:00 UTC</code> on your target date—ensures everyone sees the exact same remaining days and hours without Daylight Saving Time confusion.</p>

<h2>2. Slice Long Countdowns Into Four Action Horizons</h2>
<p>Rather than treating every day identically, group tasks by how far out you are from the event:</p>
<ul>
  <li><strong>90 to 30 days out (Structure &amp; Deposits):</strong> Lock vendors, venues, scope boundaries, travel bookings, and long-lead supplies whose lead times exceed two weeks.</li>
  <li><strong>30 to 14 days out (Core Production):</strong> Complete major deliverables, invitations, practice exams, or feature freezes. Run a quick <a href="/?mode=between">business-day check</a> to verify how many actual working days remain.</li>
  <li><strong>14 to 3 days out (Review &amp; Rehearsal):</strong> Shift focus from creating new material to testing, proofreading, packing checklists, and confirming attendance or approvals.</li>
  <li><strong>Final 72 hours (Freeze &amp; Buffer):</strong> Stop making non-critical changes. Handle logistics, backups, rest, and final launch checks.</li>
</ul>

<h2>3. Measure Working Days Alongside Calendar Days</h2>
<p>A countdown showing “30 days remaining” looks generous—until you realize four weekends consume 8 of those days and an upcoming holiday removes another, leaving only <strong>21 working days</strong>. Pairing your live countdown with a <a href="/blog/business-days-explained">business-days count</a> prevents overpromising capacity during the final month.</p>

<h2>4. Set a Personal “Soft Deadline” Ahead of the Real Date</h2>
<p>For high-stakes milestones—university applications, product launches, conference talks, or international travel—pick an internal completion date <strong>3 to 7 days earlier</strong> than the hard external deadline. Treat that earlier date as the target you track in your countdown. When something unexpected happens, you resolve it calmly during your buffer rather than missing the real cut-off.</p>

<h2>5. Review Weekly, Not Hourly</h2>
<p>Live second-by-second countdowns shine on launch day, New Year’s Eve, or event mornings. During multi-month preparation, checking the clock once every Monday morning—recording both remaining days and <a href="/blog/how-many-weeks-until-a-date">whole weeks left</a>—protects your focus while keeping momentum steady.</p>

<h2>Keeping Countdowns Motivating Instead of Stressful</h2>
<p>Long countdowns feel discouraging when all energy focuses on the final target date. Pair your primary countdown with smaller intermediate targets—such as a draft-complete date, booking cut-off, or dress rehearsal—so progress registers every two or three weeks. You can paste any milestone straight into the <a href="/?mode=countdown">Live Countdown tool</a>, copy the formatted snapshot into your notes or team chat, and update expectations early whenever a scope change affects the timeline. Keeping every stakeholder anchored to one clear target date keeps preparation calm, transparent, and easy to adjust.</p>
<p>For practical rules on working backward from a hard external date without compressing review weeks, pair this checklist with our guide on <a href="/blog/planning-deadlines-with-a-date-calculator">planning deadlines with a date calculator</a>.</p>
`,
  },
];
