import type { Article } from './articles';

export const ARTICLES_PART_1: Article[] = [
  {
    slug: 'how-to-calculate-days-between-dates',
    title: 'How to Calculate Days Between Dates Accurately',
    metaTitle: 'How to Calculate Days Between Dates Accurately | Date Calculator',
    description:
      'Learn the exact UTC method to calculate days between two dates without Daylight Saving Time bugs, with worked examples and month-length checks.',
    category: 'Fundamentals',
    publishedDate: 'December 28, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why manual date subtraction trips over uneven month lengths and DST transitions, and how UTC timestamps guarantee exact day counts.',
    relatedSlugs: [
      'how-to-count-days-including-end-date',
      'how-to-add-days-to-a-date',
      'days-in-each-month-guide',
    ],
    calculatorMode: 'between',
    contentHtml: `
<p>Counting the number of days between two calendar dates sounds effortless until the span crosses a 28-day February, a 31-day month boundary, or a Daylight Saving Time changeover. A single off-by-one mistake can alter invoice penalties, hotel charges, visa stays, or project timelines. This guide walks through the reliable manual method and explains why software should always rely on timezone-safe UTC arithmetic.</p>

<h2>Step 1: Choose Whether to Exclude or Include the End Date</h2>
<p>Before subtracting anything, decide which question you are actually answering. Most everyday comparisons measure <strong>elapsed 24-hour intervals</strong>, which excludes the end date. For example, checking into a hotel on January 1 and checking out on January 31 equals <strong>30 nights</strong>.</p>
<p>By contrast, schedules that treat both the opening and closing calendar days as active days—such as a 31-day monthly pass valid from January 1 through January 31—require an <strong>inclusive count</strong>, adding 1 to the difference. You can review both rules in detail inside our guide on <a href="/blog/how-to-count-days-including-end-date">counting days including the end date</a>.</p>

<h2>Step 2: Break the Span Into Whole Months and Remainder Days</h2>
<p>When counting by hand across calendar boundaries, avoid estimating months as 30 days. Instead, tally the days remaining in the starting month, add the exact lengths of every full month in between, and finally add the day number of the end date.</p>
<p>Let us work through two clear examples using our <a href="/?mode=between">Days Between Dates calculator</a> rules:</p>

<h3>Example A: Same Month (2026-01-01 to 2026-01-31)</h3>
<ul>
  <li>Start date: <code>2026-01-01</code> (Thursday)</li>
  <li>End date: <code>2026-01-31</code> (Saturday)</li>
  <li>Elapsed calculation (end date excluded): <code>31 - 1 = 30 days</code></li>
  <li>Converted to weeks: <code>4 weeks and 2 days</code> (since 4 × 7 = 28, leaving 2)</li>
  <li>Converted to hours and minutes: <code>720 hours</code>, or <code>43,200 minutes</code></li>
  <li>Business days (Monday–Friday): <code>22 business days</code> and <code>8 weekend days</code></li>
</ul>
<p>If you toggle <strong>Include end date</strong> on, the span rises to <strong>31 calendar days</strong>. Because January 31, 2026 is a Saturday, business days remain <strong>22</strong> while weekend days increase to <strong>9</strong>.</p>

<h3>Example B: Crossing Multiple Months (2026-01-15 to 2026-04-01)</h3>
<ul>
  <li>Days left in January after the 15th: <code>31 - 15 = 16 days</code></li>
  <li>Full month of February 2026 (common year): <code>28 days</code></li>
  <li>Full month of March 2026: <code>31 days</code></li>
  <li>Days in April up to the 1st: <code>1 day</code></li>
  <li>Total elapsed calendar days: <code>16 + 28 + 31 + 1 = 76 days</code></li>
</ul>
<p>Checking a 2024 span over the same dates would yield 77 days instead because 2024 is a leap year with 29 days in February. Review our <a href="/blog/days-in-each-month-guide">days in each month guide</a> and <a href="/blog/leap-year-rules-explained">leap year rules overview</a> whenever you work across February.</p>

<h2>Why Daylight Saving Time Breaks Naive Date Math</h2>
<p>Many spreadsheets and basic browser scripts create local midnight timestamps and divide the millisecond difference by <code>86,400,000</code> (the number of milliseconds in a standard 24-hour day). When a span crosses a spring-forward transition, that local calendar day contains only 23 hours; a fall-back transition creates a 25-hour day. Using <code>Math.floor</code> on a spring-forward difference can silently turn 30 days into 29.</p>
<blockquote>UTC timestamps contain zero Daylight Saving Time transitions, so every calendar day is guaranteed to be exactly 86,400,000 milliseconds long from year to year.</blockquote>

<h2>Expressing the Result in Useful Units</h2>
<p>Different decisions call for different units. Contract clauses typically cite raw calendar days or business days, payroll teams track whole weeks plus remainder days, and personal anniversaries look best in years, months, and days. Rather than guessing between them, use the <a href="/?mode=between">Days Between tool</a> to view calendar days, weeks + days, years/months/days, business days, hours, and minutes simultaneously, then copy the formatted line with one click.</p>
<p>When your goal shifts from measuring a gap to projecting a future deadline from a fixed start date, switch over to our companion walkthrough on <a href="/blog/how-to-add-days-to-a-date">how to add days to a date</a>.</p>
`,
  },
  {
    slug: 'how-to-add-days-to-a-date',
    title: 'How to Add Days, Weeks, Months, and Years to a Date',
    metaTitle: 'How to Add Days to a Date — Step-by-Step Guide | Date Calculator',
    description:
      'Step-by-step guide to adding or subtracting days, weeks, months, and years from any date, including month-end clamping and leap year handling.',
    category: 'Fundamentals',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Learn how to shift start dates forward or backward by exact days, weeks, or months—and why adding one month to January 31 requires special care.',
    relatedSlugs: [
      'how-to-calculate-days-between-dates',
      'planning-deadlines-with-a-date-calculator',
      'days-in-each-month-guide',
    ],
    calculatorMode: 'add',
    contentHtml: `
<p>Adding 30, 60, or 90 days to a starting date is one of the most frequent calendar tasks in finance, travel, healthcare, and software delivery. While it looks simple on a wall calendar, shifting by days behaves differently than shifting by months or years. Understanding that distinction keeps due dates, renewals, and expiration notices accurate.</p>

<h2>Adding Exact Days: The Forward Rollover Method</h2>
<p>To add a fixed number of days manually, fill up the remaining days in the current month, then walk through full subsequent months until the remaining balance fits cleanly inside a destination month.</p>

<h3>Example 1: 2026-01-01 + 30 Days</h3>
<ul>
  <li>Start date: <code>2026-01-01</code> (Thursday)</li>
  <li>Remaining days in January: <code>31 - 1 = 30 days</code></li>
  <li>Because 30 days fit completely inside January, you land directly on <strong><code>2026-01-31</code> (Saturday)</strong>.</li>
</ul>
<p>Notice that this matches the reverse check: the interval from <code>2026-01-01</code> to <code>2026-01-31</code> (end date excluded) is exactly 30 days. You can verify this immediately in the <a href="/?mode=add">Add / Subtract Date tool</a>.</p>

<h3>Example 2: 2026-01-01 + 90 Days</h3>
<ul>
  <li>Days remaining in January: <code>30 days</code> (cumulative: 30; left: 60)</li>
  <li>Full February 2026 (not a leap year): <code>28 days</code> (cumulative: 58; left: 32)</li>
  <li>Full March 2026: <code>31 days</code> (cumulative: 89; left: 1)</li>
  <li>Advance 1 day into April: <strong><code>2026-04-01</code> (Wednesday)</strong></li>
</ul>
<p>A common misconception is treating 90 days as “three months.” Three months after January 1 is April 1 in 2026 by coincidence because January (31) + February (28) + March (31) happens to equal 90. In a leap year like 2024 or 2028, those same three months sum to 91 days, so January 1 + 90 days lands on <strong>March 31</strong> instead.</p>

<h2>Adding Weeks and Subtracting Days</h2>
<p>Weeks are the easiest unit to shift because every week always contains exactly 7 days and always preserves the weekday. Adding 6 weeks equals adding <code>6 × 7 = 42 days</code>; if you start on a Tuesday, you always finish on a Tuesday. Subtracting days simply reverses the month-rollover process: walk backward to the first of the current month, then borrow from the exact length of the preceding month.</p>

<h2>The Month-End Clamping Rule</h2>
<p>When adding calendar months rather than fixed day counts, you eventually encounter a date that does not exist in the target month. For instance, what is <strong>January 31, 2026 plus 1 month</strong>? February 31 does not exist.</p>
<p>Two conventions exist across software:</p>
<ol>
  <li><strong>Overflowing into the next month</strong> (turning January 31 + 1 month into March 3), which surprises users expecting a February billing date.</li>
  <li><strong>Month-end clamping</strong> (capping the day to the last valid day of the target month), which places January 31 + 1 month on <strong>February 28, 2026</strong> in a common year, or <strong>February 29, 2024</strong> in a leap year.</li>
</ol>
<p>Our <a href="/?mode=add">Add / Subtract calculator</a> uses industry-standard month-end clamping and displays an explicit note whenever clamping occurs, so recurring subscription renewals and lease dates never skip straight into March.</p>

<h2>Invoice Terms: Net 30 vs. Calendar Month</h2>
<p>When issuing an invoice dated <code>2026-04-15</code> with <strong>Net 30</strong> terms, always add 30 exact days rather than “1 month.” April has 30 days, leaving 15 days in April plus 15 days in May, yielding <strong><code>2026-05-15</code> (Friday)</strong>. On a 31-day month like July, Net 30 lands one day earlier in August (August 14 rather than August 15). When your agreement specifically refers to working days instead of calendar days, switch to our <a href="/blog/business-days-explained">business days guide</a> or the <a href="/?mode=business">Business Days Add tool</a>.</p>
`,
  },
  {
    slug: 'business-days-explained',
    title: 'Business Days Explained: Counting Weekdays Without Weekends',
    metaTitle: 'Business Days Explained: How to Count Working Days | Date Calculator',
    description:
      'Understand how business days differ from calendar days, how shipping and SLA windows skip weekends, and how to account for regional public holidays.',
    category: 'Business',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why “5 business days” usually spans at least a full calendar week, and how to compute exact Mon–Fri timelines for contracts, payroll, and shipping.',
    relatedSlugs: [
      'planning-deadlines-with-a-date-calculator',
      'how-to-add-days-to-a-date',
      'how-to-calculate-days-between-dates',
    ],
    calculatorMode: 'business',
    contentHtml: `
<p>Almost every shipping confirmation, bank transfer receipt, and service-level agreement promises delivery in <strong>business days</strong> rather than calendar days. Confusing the two creates missed expectations—especially around weekends and long holiday stretches. This guide explains standard weekday math so you can translate between calendar days and business days reliably.</p>

<h2>What Counts as a Business Day?</h2>
<p>Under the standard international Monday-to-Friday workweek, a <strong>business day</strong> (also called a working day or weekday) is any Monday, Tuesday, Wednesday, Thursday, or Friday that is not an observed public holiday. Saturdays and Sundays are excluded. Because official public holidays differ by country, state, municipality, and employer, calculators that run globally count strictly Monday through Friday and let you subtract any local holidays that apply to your jurisdiction.</p>

<h2>The 5-to-7 Conversion Ratio</h2>
<p>Every complete 7-day calendar week contains exactly <strong>5 business days</strong> and <strong>2 weekend days</strong>. For quick mental estimates over multi-week periods, multiplying business days by <code>1.4</code> gives the approximate number of calendar days (and multiplying calendar days by <code>5/7 ≈ 0.714</code> estimates weekdays).</p>

<table>
  <thead>
    <tr>
      <th>Business Days</th>
      <th>Minimum Calendar Days</th>
      <th>Weekend Days Skipped (typical)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>5 business days</td>
      <td>7 calendar days</td>
      <td>2 weekend days</td>
    </tr>
    <tr>
      <td>10 business days</td>
      <td>14 calendar days</td>
      <td>4 weekend days</td>
    </tr>
    <tr>
      <td>20 business days</td>
      <td>28 calendar days</td>
      <td>8 weekend days</td>
    </tr>
    <tr>
      <td>30 business days</td>
      <td>42 calendar days</td>
      <td>12 weekend days</td>
    </tr>
  </tbody>
</table>

<h2>Worked Examples: Adding Business Days</h2>
<p>Consider a contract signed on <strong>Monday, March 2, 2026</strong> requiring delivery within <strong>10 business days</strong>:</p>
<ul>
  <li>Week 1 weekdays (5 days): March 3, 4, 5, 6, and Monday March 9 (skipping Saturday March 7 and Sunday March 8).</li>
  <li>Week 2 weekdays (5 days): March 10, 11, 12, 13, and Monday March 16 (skipping Saturday March 14 and Sunday March 15).</li>
  <li>Resulting due date: <strong><code>2026-03-16</code> (Monday)</strong> — 14 calendar days elapsed, 4 weekend days skipped.</li>
</ul>
<p>Now suppose an order is placed on <strong>Saturday, January 3, 2026</strong> with <strong>1 business day</strong> processing. Because Saturday and Sunday are not business days, counting skips Sunday January 4 and completes on <strong>Monday, January 5, 2026</strong> (2 calendar days spanned, 1 weekend day skipped).</p>

<h2>Counting Business Days Between Two Dates</h2>
<p>In the month span from <code>2026-01-01</code> (Thursday) to <code>2026-01-31</code> (Saturday), the exclusive count contains <strong>30 calendar days</strong>. Grouping those days shows 22 weekday working days (Jan 1–2, 5–9, 12–16, 19–23, 26–30) and 8 weekend days (Jan 3–4, 10–11, 17–18, 24–25). You can check any custom range in the <a href="/?mode=between">Days Between Dates calculator</a>, or project future weekday deadlines directly with the <a href="/?mode=business">Business Days Add calculator</a>.</p>

<h2>Handling Bank Holidays and Cut-Off Times</h2>
<p>When managing payroll runs, ACH transfers, or legal filing deadlines, perform two quick manual checks after calculating Monday–Friday business days:</p>
<ol>
  <li><strong>Regional public holidays:</strong> Add one extra business day for each observed holiday falling strictly inside the span (for instance, New Year’s Day, Independence Day, or bank holidays in your jurisdiction).</li>
  <li><strong>Daily cut-off hours:</strong> Many couriers and banks treat requests submitted after 2:00 PM or 5:00 PM local time as received on the following business morning.</li>
</ol>
<p>For broader timeline scheduling advice combining calendar buffers with milestone reviews, continue to <a href="/blog/planning-deadlines-with-a-date-calculator">planning deadlines with a date calculator</a>.</p>
`,
  },
  {
    slug: 'how-many-weeks-until-a-date',
    title: 'How Many Weeks Until a Date? Conversion Rules & Examples',
    metaTitle: 'How Many Weeks Until a Date? Exact Formula & Guide | Date Calculator',
    description:
      'Convert any calendar span into exact weeks and remaining days, understand the 52-weeks-per-year rule, and avoid rounding errors in scheduling.',
    category: 'Planning',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why a year is 52 weeks plus 1 day (not an even 52 weeks), and how to express any future target in clean weeks and remainder days.',
    relatedSlugs: [
      'countdown-planning-tips',
      'how-to-calculate-a-due-date',
      'how-to-calculate-days-between-dates',
    ],
    calculatorMode: 'countdown',
    contentHtml: `
<p>Thinking in <strong>weeks</strong> often feels far more actionable than staring at a raw day count. A marathon plan runs 16 weeks, an academic semester lasts 15 weeks, a software sprint cycle lasts 2 weeks, and pregnancy tracking uses 40 weeks. Knowing how to convert any date difference into exact weeks plus remainder days helps you pace recurring check-ins cleanly.</p>

<h2>The Exact Formula: Integer Division by 7</h2>
<p>First calculate the exact number of calendar days between your starting date and target date using UTC subtraction (or the <a href="/?mode=between">Days Between Dates tool</a>). Then split the result with integer division and remainder:</p>
<ul>
  <li><code>Whole weeks = floor(totalDays ÷ 7)</code></li>
  <li><code>Remaining days = totalDays mod 7</code></li>
</ul>
<p>For example, the span from <code>2026-01-01</code> to <code>2026-01-31</code> (end date excluded) is <strong>30 days</strong>. Dividing 30 by 7 gives 4 whole weeks (28 days) with <strong>2 days remaining</strong>, written cleanly as <strong>4w 2d</strong>. For a 90-day quarter, 90 ÷ 7 equals <strong>12 weeks and 6 days</strong> (since 12 × 7 = 84).</p>

<h2>Why a Year Is Not Exactly 52 Weeks</h2>
<p>Fifty-two multiplied by seven equals <strong>364 days</strong>—one day short of a common year (365 days) and two days short of a leap year (366 days). That extra 1 or 2 days is precisely why your birthday shifts forward by one weekday every common year and jumps two weekdays when crossing February 29.</p>
<table>
  <thead>
    <tr>
      <th>Period</th>
      <th>Total Days</th>
      <th>Weeks + Days</th>
      <th>Decimal Weeks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Standard month (30 days)</td>
      <td>30</td>
      <td>4w 2d</td>
      <td>4.29 weeks</td>
    </tr>
    <tr>
      <td>Long month (31 days)</td>
      <td>31</td>
      <td>4w 3d</td>
      <td>4.43 weeks</td>
    </tr>
    <tr>
      <td>Quarter (approximate)</td>
      <td>91</td>
      <td>13w 0d</td>
      <td>13.00 weeks</td>
    </tr>
    <tr>
      <td>Common year</td>
      <td>365</td>
      <td>52w 1d</td>
      <td>52.14 weeks</td>
    </tr>
    <tr>
      <td>Leap year</td>
      <td>366</td>
      <td>52w 2d</td>
      <td>52.29 weeks</td>
    </tr>
  </tbody>
</table>

<h2>Rounding Up vs. Rounding Down</h2>
<p>Whether to quote <code>12w 6d</code> as “12 weeks” or “13 weeks” depends on your context. For <strong>time remaining until a deadline</strong>, rounding down to whole completed weeks protects your buffer—you never want to assume you have an extra day you do not actually possess. For <strong>calendar booking or rental pricing</strong> billed weekly, providers almost always round up to cover the partial final week.</p>
<p>When managing a major milestone, try tracking the live remainder inside our <a href="/?mode=countdown">Live Countdown calculator</a>, which displays both the ticking days/hours/minutes/seconds and the equivalent weeks + days figure side by side. If you are converting 16, 20, or 40 weeks into a specific calendar date—such as training cycles or due dates—see our guide on <a href="/blog/how-to-calculate-a-due-date">how to calculate a due date</a>.</p>

<h2>Practical Weekly Planning Cadence</h2>
<p>One advantage of week-based thinking is that weekly reviews always fall on the same weekday. Rather than checking a countdown obsessively every morning, anchor milestone checkpoints to fixed weekly intervals—such as 12 weeks out, 8 weeks out, 4 weeks out, and 1 week out. For more pacing tactics, browse our <a href="/blog/countdown-planning-tips">countdown planning tips</a>.</p>

<h2>Common Pitfalls When Converting Days to Weeks</h2>
<p>Teams routinely lose one or two days when mixing loose mental estimates with exact calendar weeks:</p>
<ul>
  <li><strong>Assuming four weeks equals one month:</strong> Four weeks is strictly 28 days—matching only February in a common year. Across a 3-month span, “12 weeks” runs 6 to 8 days shorter than a true calendar quarter.</li>
  <li><strong>Mixing decimal weeks with days:</strong> Seeing <code>4.5 weeks</code> often tricks readers into thinking “4 weeks and 5 days.” In reality, <code>0.5</code> of a 7-day week is <strong>3.5 days</strong>, whereas 5 remainder days equals <code>0.71 weeks</code>.</li>
  <li><strong>Forgetting inclusive boundaries:</strong> A semester running Monday through Friday across 15 calendar weeks contains 14 weeks plus 5 days (103 inclusive days) rather than 105 days if the final weekend is excluded.</li>
</ul>
<p>Always store the underlying exact day count in schedules and translate into whole weeks plus remainder days strictly for human readability. That guarantees consistent arithmetic across spreadsheets, calendar invites, and billing exports.</p>
`,
  },
  {
    slug: 'leap-year-rules-explained',
    title: 'Leap Year Rules Explained: The 4, 100, and 400 Year Formula',
    metaTitle: 'Leap Year Rules Explained (4, 100, 400 Rule) | Date Calculator',
    description:
      'Discover why leap years exist, how the Gregorian 4/100/400 rule decides if a year has 366 days, and which century years skip February 29.',
    category: 'Calendar Reference',
    publishedDate: 'December 27, 2026',
    updatedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Every four years isn’t the whole story. Learn the exact three-part rule behind leap years and why 2000 was a leap year while 1900 and 2100 are not.',
    relatedSlugs: [
      'days-in-each-month-guide',
      'how-to-calculate-days-between-dates',
      'how-to-add-days-to-a-date',
    ],
    calculatorMode: 'between',
    contentHtml: `
<p>Earth takes slightly longer than 365 full rotations to complete one orbit around the Sun—roughly <strong>365.2422 solar days</strong>. If the calendar never compensated for that extra quarter-day, our seasons would drift backward by nearly a full month every century. Adding February 29 in leap years pulls the calendar back into alignment with the equinoxes and solstices.</p>

<h2>The Three-Part Gregorian Leap Year Rule</h2>
<p>Under the Gregorian calendar used internationally today, a year is a leap year (containing 366 days) when it satisfies the following formula:</p>
<ol>
  <li><strong>Divisible by 4:</strong> The year is a candidate leap year (for example, 2024, 2028, 2032).</li>
  <li><strong>Century exception (divisible by 100):</strong> If the year is divisible by 100, it is <em>not</em> a leap year—unless it also passes rule 3. That excludes 1700, 1800, 1900, and 2100.</li>
  <li><strong>400-year override (divisible by 400):</strong> Century years divisible by 400 <em>are</em> leap years. That keeps 1600, 2000, and 2400 at 366 days.</li>
</ol>
<blockquote>In code, the exact rule is one expression: <code>(year % 4 === 0 &amp;&amp; year % 100 !== 0) || year % 400 === 0</code>.</blockquote>

<h2>Why the 4-Year Rule Alone Isn’t Enough</h2>
<p>Adding one full day every 4 years gives an average year length of <strong>365.2500 days</strong>. Because the true tropical year is about 365.2422 days, adding a leap day every 4 years overcorrects by roughly <code>0.0078 days</code> (about 11 minutes and 14 seconds) per year. Over 400 years, that drift accumulates to just over 3 full extra days.</p>
<p>By dropping 3 leap days every 400 years (on century years not divisible by 400), the Gregorian calendar averages <code>365 + 97/400 = 365.2425 days</code> per year—accurate to within one single day every ~3,300 years.</p>

<h2>Quick Reference: Recent and Upcoming Years</h2>
<table>
  <thead>
    <tr>
      <th>Year</th>
      <th>Divisible by 4?</th>
      <th>Divisible by 100 / 400?</th>
      <th>Days in Year</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1900</td>
      <td>Yes</td>
      <td>100 only</td>
      <td>365</td>
      <td>Common year</td>
    </tr>
    <tr>
      <td>2000</td>
      <td>Yes</td>
      <td>Both 100 &amp; 400</td>
      <td>366</td>
      <td>Leap year</td>
    </tr>
    <tr>
      <td>2024</td>
      <td>Yes</td>
      <td>Neither</td>
      <td>366</td>
      <td>Leap year</td>
    </tr>
    <tr>
      <td>2026</td>
      <td>No</td>
      <td>Neither</td>
      <td>365</td>
      <td>Common year</td>
    </tr>
    <tr>
      <td>2028</td>
      <td>Yes</td>
      <td>Neither</td>
      <td>366</td>
      <td>Leap year</td>
    </tr>
    <tr>
      <td>2100</td>
      <td>Yes</td>
      <td>100 only</td>
      <td>365</td>
      <td>Common year</td>
    </tr>
  </tbody>
</table>

<h2>How Leap Years Affect Date Calculations</h2>
<p>Leap years shift three practical calculations you may encounter regularly:</p>
<ul>
  <li><strong>Multi-year spans:</strong> Counting days from <code>2024-01-01</code> to <code>2025-01-01</code> produces <strong>366 days</strong>, whereas <code>2026-01-01</code> to <code>2027-01-01</code> yields <strong>365 days</strong>. Test both directly in the <a href="/?mode=between">Days Between Dates calculator</a>.</li>
  <li><strong>90-day and 180-day deadlines:</strong> Fixed day offsets crossing February 29 finish one calendar day earlier than the same offset in a common year.</li>
  <li><strong>Anniversaries and contracts:</strong> When adding 1 year to February 29, 2024, month-end clamping resolves the result to <strong>February 28, 2025</strong> so the anniversary remains inside February.</li>
</ul>

<h2>Leap Days in Payroll, Billing, and Interest Calculations</h2>
<p>Financial systems treat leap years in different ways depending on their day-count convention. Daily proration formulas divide annual rates by <strong>366</strong> during a leap year and <strong>365</strong> during a common year (known as <em>Actual/Actual</em>), while some commercial banking agreements keep a fixed 360-day denominator year-round. Salaried employees paid monthly receive the same paycheck each February regardless of whether the month has 28 or 29 days, whereas hourly contractors naturally log an extra weekday shift whenever February 29 lands Monday through Friday (as it did on Thursday in 2024 and will again on Tuesday in 2028).</p>
<p>Check every month’s exact day count in our <a href="/blog/days-in-each-month-guide">days in each month guide</a>.</p>
`,
  },
];
