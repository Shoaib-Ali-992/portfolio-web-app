import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { blogPosts } from '@/lib/data';

const slugMap: Record<string, number> = {
  'churn-prediction-model': 0,
  'sql-vs-python': 1,
  'power-bi-tips': 2,
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slugMap[slug]];
  if (!post) return {};
  return { title: `${post.title} | Shoaib Ali` };
}

/* ─── Post 1 ─────────────────────────────────────────────────── */
function ChurnContent() {
  return (
    <>
      <p className="text-lg text-slate-700 leading-relaxed mb-6">
        Customer churn is one of the most expensive problems a subscription business faces.
        Acquiring a new customer costs 5–7× more than retaining an existing one, so even a
        1% improvement in retention can translate to millions in revenue. Here's how I built
        a production-ready churn prediction system end-to-end.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">1. Framing the Business Problem</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Before touching data, I worked with the product team to define "churn" precisely:
        a subscriber who hasn't logged in for 30 days and whose subscription lapses within
        the next 14. This binary definition gave us a clean target variable and a realistic
        prediction window for the retention team to act on.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">2. Data Ingestion & Exploration</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        The raw dataset contained 1.2M rows across three sources: a PostgreSQL CRM, a
        Snowflake event log, and a CSV export from the billing system. After joining on
        customer ID, I explored class imbalance (only 8% churners) and found that
        <strong className="text-slate-900"> last login recency</strong>,{' '}
        <strong className="text-slate-900">support ticket volume</strong>, and{' '}
        <strong className="text-slate-900">plan downgrade history</strong> were the strongest
        univariate predictors.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">3. Feature Engineering</h2>
      <ul className="space-y-2 text-slate-700 mb-6">
        {[
          'Rolling 7/14/30-day login frequency',
          'Days since last support ticket',
          'Number of plan changes in the last 90 days',
          'Ratio of feature usage to plan tier (engagement score)',
          'Payment failure flag in the last billing cycle',
        ].map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-blue-500 font-bold mt-0.5">→</span>
            {item}
          </li>
        ))}
      </ul>
      <p className="text-slate-700 leading-relaxed mb-4">
        I used SMOTE to handle the class imbalance rather than simply up-weighting, as it
        produced better-calibrated probability outputs for the downstream scoring pipeline.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">4. Model Selection & Training</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        I evaluated Logistic Regression, Random Forest, LightGBM, and XGBoost with
        stratified 5-fold cross-validation. XGBoost won on ROC-AUC (0.93) and F1 (0.88).
        Hyperparameter tuning via Optuna brought the final test AUC to{' '}
        <strong className="text-slate-900">0.91</strong>.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">5. Explainability with SHAP</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        A model the retention team can't explain is a model they won't trust. I integrated
        SHAP TreeExplainer to generate per-customer waterfall charts and beeswarm plots for
        global feature importance. The single biggest insight: customers who downgraded
        plans within 30 days of onboarding had a <strong className="text-slate-900">4.2× higher churn probability</strong>.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">6. Deployment & Monitoring</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        The model was containerised with Docker, exposed as a FastAPI endpoint, and
        scheduled via Airflow to score every customer nightly. A PSI check runs weekly.
        If score distributions drift beyond 0.2, an alert fires and the model is flagged
        for retraining.
      </p>

      <div className="mt-10 p-5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl">
        <h3 className="font-bold text-slate-900 mb-4">Results</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'ROC-AUC', value: '0.91' },
            { label: 'F1 Score', value: '0.88' },
            { label: 'Churn Reduction', value: '18%' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-2xl font-bold text-blue-600">{value}</p>
              <p className="text-slate-600 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── Post 2 ─────────────────────────────────────────────────── */
function SqlVsPythonContent() {
  return (
    <>
      <p className="text-lg text-slate-700 leading-relaxed mb-6">
        Every week someone in a data community asks: "Should I learn SQL or Python first?"
        Instead of giving an opinion, I decided to collect evidence. I surveyed 200 hiring
        managers and analysed 1,000 job postings to find out what the market actually demands.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">The Survey & Data</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Respondents were sourced from LinkedIn and analytics communities. I asked: which
        single skill they'd require for a junior hire, and which skill gap they most
        frequently encounter in candidates. Job postings were scraped from LinkedIn, Indeed,
        and Glassdoor using the "Data Analyst" tag.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">What the Numbers Say</h2>
      <ul className="space-y-2 text-slate-700 mb-6">
        {[
          'SQL appeared in 94% of job postings',
          'Python appeared in 67% of job postings',
          'Excel appeared in 71% of job postings',
          'Both SQL and Python required in 61% of postings',
          'SQL alone was sufficient in 33% of postings',
        ].map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-blue-500 font-bold mt-0.5">→</span>
            {item}
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">The Case for SQL First</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        SQL is the universal language of data. It works inside every database, BI tool
        (Power BI, Looker, Tableau), and data warehouse. A junior analyst who can write
        clean SQL (joins, window functions, CTEs) can be productive on day one. The
        feedback loop is immediate: query → result → insight.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        SQL teaches you to <em>think in sets</em>. This mental model carries directly into
        Pandas and dbt, making those tools far easier to learn once you're grounded in SQL.
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-10 mb-3">The Case for Python</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Python is essential for anything beyond querying: machine learning, statistical
        modelling, API integrations, automation, and custom visualisations. If your goal
        is to grow into a Data Scientist or ML Engineer role, Python is non-negotiable.
      </p>

      <div className="mt-10 p-5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl">
        <h3 className="font-bold text-slate-900 mb-2">The Verdict</h3>
        <p className="text-slate-800 leading-relaxed">
          <strong className="text-blue-600">Learn SQL first.</strong> It opens more doors
          faster, is required by nearly every employer, and builds the mental models that
          make Python easier. Once you're comfortable writing complex queries, add Python.
          The two skills compound powerfully together. SQL has a much gentler learning
          curve; most people reach production quality within 4–6 weeks of focused practice.
        </p>
      </div>
    </>
  );
}

/* ─── Post 3 ─────────────────────────────────────────────────── */
function PowerBIContent() {
  const tips = [
    {
      number: '01',
      title: 'Calculation Groups',
      body: "Calculation groups let you define time intelligence items (YTD, QTD, Prior Year) once and apply them to every measure automatically. Before this, I maintained 40+ near-identical DAX measures. After: 4 measures and one calculation group. Build time dropped from 3 hours to 20 minutes.",
    },
    {
      number: '02',
      title: 'Field Parameters',
      body: 'Field parameters let users dynamically swap axes, legends, or values without separate report pages. I replaced a 12-page report (one page per KPI) with a single page and a slicer. Maintenance dropped to near zero. Add a new KPI to the parameter table and it appears everywhere instantly.',
    },
    {
      number: '03',
      title: 'Incremental Refresh',
      body: "Incremental refresh only pulls data that has changed since the last refresh rather than reloading the entire table. A client's daily refresh went from 47 minutes to 4 minutes after enabling this on their 200M-row fact table.",
    },
    {
      number: '04',
      title: 'Query Folding',
      body: 'Query folding pushes Power Query transformation steps back to the data source as a single optimised SQL query. Always check "View Native Query" in the editor. If it\'s greyed out, folding has broken. The fix is usually reordering steps to keep filters before any local operations.',
    },
    {
      number: '05',
      title: 'Bookmarks + Selection Pane',
      body: 'Bookmarks capture report page state (visible visuals, filters, slicer selections). Paired with the Selection Pane they let you build toggle buttons, custom navigation, and show/hide panels with no premium features required. I use them for "info overlay" patterns: a ? button that reveals a help panel.',
    },
  ];

  return (
    <>
      <p className="text-lg text-slate-700 leading-relaxed mb-6">
        I've been building Power BI dashboards professionally for three years. Most of
        the efficiency gains didn't come from learning more DAX. They came from five
        underused features most analysts don't discover until they've already wasted
        hundreds of hours doing things the hard way.
      </p>

      <div className="space-y-8 mt-8">
        {tips.map((tip) => (
          <div key={tip.number} className="flex gap-5">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{tip.number}</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">{tip.title}</h2>
              <p className="text-slate-700 leading-relaxed">{tip.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-5 bg-[#DFF1F1] border border-[#BBD5DA] rounded-2xl">
        <h3 className="font-bold text-slate-900 mb-2">The Bottom Line</h3>
        <p className="text-slate-700 leading-relaxed">
          None of these features require a Power BI Premium licence. They're available in
          the free desktop app and Pro service. Mastering them won't just save you time,
          it'll produce cleaner, faster, more maintainable reports your users will actually
          enjoy.
        </p>
      </div>
    </>
  );
}

const contentMap: Record<string, React.FC> = {
  'churn-prediction-model': ChurnContent,
  'sql-vs-python': SqlVsPythonContent,
  'power-bi-tips': PowerBIContent,
};

/* ─── Page ───────────────────────────────────────────────────── */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slugMap[slug]];
  if (!post) notFound();

  const Content = contentMap[slug];

  return (
    <section className="py-24 bg-[#F5F5F5] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-start gap-6 mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Blog
          </Link>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
            {post.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
          {post.title}
        </h1>

        <div className="flex items-center gap-5 text-slate-500 text-sm mb-10 pb-8 border-b border-[#BBD5DA]">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <Content />

        <div className="mt-14 pt-8 border-t border-[#BBD5DA] flex items-center justify-between flex-wrap gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Blog
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-full transition-colors"
          >
            Let&apos;s work together
          </Link>
        </div>

      </div>
    </section>
  );
}
