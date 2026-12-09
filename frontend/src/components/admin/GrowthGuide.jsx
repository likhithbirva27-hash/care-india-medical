const BLOCKS = [
  { title: "1. Before spending on ads", items: [
    "Add your real WhatsApp number and Google Analytics ID so every enquiry and WhatsApp tap is tracked.",
    "Create a Google Business Profile and verify it with your office address.",
    "Submit the website to Google Search Console after it is live on your own domain.",
    "Reply to every enquiry quickly — speed of response is the biggest driver of conversion in medical tourism.",
  ] },
  { title: "2. Google Ads — start small", items: [
    "Begin with Search campaigns only, one per country group (e.g. Bangladesh, Nepal, Gulf, Africa).",
    "Target intent keywords such as \"knee replacement in India\", \"heart surgery cost India\", \"best hospital in India for cancer\".",
    "Send each ad group to the matching treatment page, not the home page.",
    "Use the enquiry form submission (generate_lead event) and WhatsApp clicks as conversions.",
    "Set a daily budget you are comfortable with, review search terms weekly and add negative keywords (jobs, free, course, MBBS).",
  ] },
  { title: "3. Social media", items: [
    "Facebook & Instagram matter most in Bangladesh, Nepal, Myanmar and Africa; use Click-to-WhatsApp ads.",
    "Post patient-journey explainers: how the visa works, what to pack, what a hospital stay looks like (with consent only).",
    "Share short doctor Q&A videos from partner hospitals, always in line with hospital and regulatory rules.",
    "Join diaspora and health community groups and answer questions helpfully rather than selling.",
  ] },
  { title: "4. Scale when enquiries begin", items: [
    "Look at which country and treatment combinations convert, then raise budget only on those.",
    "Add local-language versions of the best pages (Bengali, Nepali, Arabic, French for West Africa).",
    "Build referral relationships with local doctors and agents in your strongest countries.",
  ] },
];

export const GrowthGuide = () => (
  <div className="grid gap-4 md:grid-cols-2" data-testid="growth-guide">
    {BLOCKS.map((b) => (
      <div key={b.title} className="rounded-2xl border border-[var(--line)] bg-white p-6">
        <h3 className="font-display text-xl text-[var(--navy)]">{b.title}</h3>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
          {b.items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--teal)]" />{i}</li>)}
        </ul>
      </div>
    ))}
  </div>
);
