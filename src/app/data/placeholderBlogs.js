/**
 * Editorial placeholder article cards shown ONLY when src/app/data/blogs.json
 * has no approved published articles yet.
 *
 * To publish real articles later, add approved article objects to:
 *   src/app/data/blogs.json -> { "blogs": [ ... ] }
 * Once blogs.json contains entries, these placeholder previews are hidden automatically.
 */
export const PLACEHOLDER_BLOG_ARTICLES = [
  {
    slug: 'understanding-minimally-invasive-laparoscopy',
    title: 'Understanding Minimally Invasive Laparoscopy in Gynecology',
    category: 'Treatment Guides',
    image: '/assets/img/Services/Laparoscopy.webp',
    date: 'Placeholder Preview',
    readTime: 'Editorial Draft',
    author: 'Seeds of Innocence Editorial Desk',
    excerpt:
      'Placeholder preview card demonstrating how patient education articles on laparoscopic procedures will appear once reviewed and approved.',
    isPlaceholder: true,
    outlineSections: [
      {
        heading: 'Article Overview (Placeholder)',
        body: 'This section will contain approved, doctor-reviewed overview copy explaining what diagnostic and operative laparoscopy involves and when specialists may evaluate it.',
      },
      {
        heading: 'Questions to Discuss During Consultation (Placeholder)',
        body: 'This section will outline practical questions patients can ask their gynecological surgeon regarding preparation, recovery expectations, and follow-up.',
      },
      {
        heading: 'Next Steps & Clinical Guidance',
        body: 'Approved medical content is pending final clinical sign-off. Individual treatment suitability should always be discussed directly with a qualified doctor.',
      },
    ],
  },
  {
    slug: 'preparing-for-hysteroscopy-evaluation',
    title: 'What to Expect Before & After Diagnostic Hysteroscopy',
    category: "Women's Health",
    image: '/assets/img/Services/Hysteroscopy.webp',
    date: 'Placeholder Preview',
    readTime: 'Editorial Draft',
    author: 'Seeds of Innocence Editorial Desk',
    excerpt:
      'Placeholder preview card for upcoming patient guidance on hysteroscopic evaluation, pre-visit preparation, and post-procedure care.',
    isPlaceholder: true,
    outlineSections: [
      {
        heading: 'Purpose of This Guide (Placeholder)',
        body: 'Once finalized by our clinical editorial team, this article will describe how diagnostic and operative hysteroscopy help inspect the uterine cavity without external incisions.',
      },
      {
        heading: 'Pre-Procedure & Follow-Up Checklist (Placeholder)',
        body: 'Structured pre-visit preparation notes, daycare discharge reminders, and symptom tracking guidance will be placed here upon approval.',
      },
      {
        heading: 'Clinical Note',
        body: 'This preview exists to demonstrate the reusable article template. Please consult a qualified specialist for personalized medical advice.',
      },
    ],
  },
  {
    slug: 'preventive-gynecology-screening-guide',
    title: 'Routine Preventive Gynecology Screenings: Key Tests Explained',
    category: 'Treatment Guides',
    image: '/assets/img/Services/OpenSurgery.webp',
    date: 'Placeholder Preview',
    readTime: 'Editorial Draft',
    author: 'Seeds of Innocence Editorial Desk',
    excerpt:
      'Placeholder preview card introducing preventive screening topics such as Pap smears, colposcopy, and endometrial biopsy.',
    isPlaceholder: true,
    outlineSections: [
      {
        heading: 'Screening Overview (Placeholder)',
        body: 'Approved educational content will explain the role of routine cervical screening and diagnostic tissue sampling in preventive women’s healthcare.',
      },
      {
        heading: 'Scheduling With Your Specialist (Placeholder)',
        body: 'Guidance on screening frequency and interpreting reports with a qualified gynecologist will be added after clinical review.',
      },
      {
        heading: 'Editorial Notice',
        body: 'Placeholder article layout only — not published clinical guidance. Discuss screening intervals with a qualified doctor.',
      },
    ],
  },
];

export function getPlaceholderBlogBySlug(slug) {
  return PLACEHOLDER_BLOG_ARTICLES.find((item) => item.slug === slug) || null;
}
