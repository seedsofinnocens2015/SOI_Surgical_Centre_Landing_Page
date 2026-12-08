export const SURGICAL_CENTRES = [
  'Gurgaon',
  'Lucknow',
  'Delhi',
  'Noida',
  'Ghaziabad',
  'Meerut',
  'Kolkata',
];

export const SURGICAL_SPECIALTIES = [
  {
    slug: 'minimally-invasive-fertility-surgery',
    href: '/services/minimally-invasive-fertility-surgery',
    shortTitle: 'Minimally Invasive & Fertility Surgery',
    title: 'Advanced Minimally Invasive & Fertility-Enhancing Surgery',
    badge: 'Specialty 01',
    image: '/assets/img/Services/Laparoscopy.webp',
    summary:
      'Keyhole laparoscopic and microsurgical procedures aimed at addressing uterine, ovarian, and tubal conditions while supporting reproductive health.',
    intro:
      'Our Advanced Minimally Invasive & Fertility-Enhancing Surgery unit focuses on precision keyhole techniques designed to minimize tissue trauma, reduce post-operative discomfort, and support future reproductive goals where clinically appropriate.',
    procedures: [
      {
        id: 'complex-myomectomy',
        title: 'Complex Myomectomy',
        summary:
          'Surgical removal of single, multiple, or large uterine fibroids while carefully reconstructing the uterine wall to preserve uterine integrity.',
        details: [
          'Evaluated based on fibroid size, number, and location using imaging.',
          'Performed with multilayer suturing techniques tailored to future pregnancy planning where indicated.',
        ],
      },
      {
        id: 'endometriosis-excision',
        title: 'Endometriosis Excision',
        summary:
          'Targeted laparoscopic removal of endometriotic lesions and deep infiltrating implants to address pelvic pain and anatomical distortion.',
        details: [
          'Focused on careful excision around pelvic organs while protecting healthy ovarian tissue.',
          'Planned individually following clinical examination and imaging review.',
        ],
      },
      {
        id: 'laparoscopic-hysterectomy',
        title: 'Laparoscopic Hysterectomy',
        summary:
          'Minimally invasive removal of the uterus when clinically indicated for benign gynecological conditions not responsive to conservative management.',
        details: [
          'Uses small keyhole incisions compared with conventional open surgery.',
          'Discussed thoroughly with the patient after reviewing alternative options.',
        ],
      },
      {
        id: 'ovarian-cystectomy',
        title: 'Ovarian Cystectomy',
        summary:
          'Removal of benign ovarian cysts, including endometriomas or dermoid cysts, with attention to preserving healthy ovarian reserve.',
        details: [
          'Careful separation of the cyst wall from normal ovarian tissue.',
          'Management depends on cyst characteristics, symptoms, and fertility considerations.',
        ],
      },
      {
        id: 'tubal-microsurgery',
        title: 'Tubal Microsurgery',
        summary:
          'Delicate reconstructive procedures aimed at addressing localized fallopian tube blockages or restoring tubal patency in selected cases.',
        details: [
          'Assessed alongside diagnostic tubal evaluation and overall fertility factors.',
          'Suitability is determined by a specialist based on the site and extent of blockage.',
        ],
      },
      {
        id: 'adhesiolysis',
        title: 'Adhesiolysis',
        summary:
          'Gentle separation of pelvic or peritubal scar tissue (adhesions) resulting from prior surgery, infection, or endometriosis.',
        details: [
          'Aims to restore normal pelvic anatomy and organ mobility.',
          'Performed using fine minimally invasive instruments under magnified visualization.',
        ],
      },
      {
        id: 'microwave-ablation-adenomyosis',
        title: 'Microwave Ablation for Adenomyosis',
        summary:
          'Image-guided thermal ablation technique evaluated for select patients with symptomatic focal adenomyosis seeking a uterus-sparing approach.',
        details: [
          'Targets localized adenomyotic tissue while aiming to preserve surrounding uterine structure.',
          'Candidacy requires detailed specialist evaluation and imaging.',
        ],
      },
    ],
  },
  {
    slug: 'urogynecology',
    href: '/services/urogynecology',
    shortTitle: 'Urogynecology',
    title: 'Urogynecology',
    badge: 'Specialty 02',
    image: '/assets/img/Services/EndometrialandOvarianHealth.webp',
    summary:
      'Dedicated surgical evaluation and care for pelvic floor support conditions and urinary continence concerns affecting daily comfort and quality of life.',
    intro:
      'Pelvic floor disorders are common yet frequently under-discussed. Our Urogynecology unit offers private, respectful evaluation and structured surgical options when conservative measures are insufficient.',
    procedures: [
      {
        id: 'pelvic-organ-prolapse-repair',
        title: 'Pelvic Organ Prolapse Repair',
        summary:
          'Reconstructive pelvic floor surgery designed to restore anatomical support when the bladder, uterus, or vaginal walls descend.',
        details: [
          'Approach is selected based on prolapse severity, symptoms, and patient health profile.',
          'Includes pre-operative pelvic floor assessment and post-operative recovery guidance.',
        ],
      },
      {
        id: 'urinary-incontinence-surgery',
        title: 'Urinary Incontinence Surgery',
        summary:
          'Surgical support procedures considered for stress urinary incontinence when pelvic floor physiotherapy and non-surgical options do not provide adequate relief.',
        details: [
          'Preceded by clinical evaluation to distinguish the type and cause of leakage.',
          'Aims to support urethral stability during everyday physical activities.',
        ],
      },
    ],
  },
  {
    slug: 'diagnostic-operative-hysteroscopy',
    href: '/services/diagnostic-operative-hysteroscopy',
    shortTitle: 'Diagnostic & Operative Hysteroscopy',
    title: 'Diagnostic & Operative Hysteroscopy',
    badge: 'Specialty 03',
    image: '/assets/img/Services/Hysteroscopy.webp',
    summary:
      'Incision-free evaluation and targeted treatment inside the uterine cavity using a slim lighted telescope for polyps, septa, and adhesions.',
    intro:
      'Diagnostic & Operative Hysteroscopy allows direct visualization of the uterine cavity without external abdominal incisions, enabling both accurate diagnosis and targeted intrauterine treatment.',
    procedures: [
      {
        id: 'diagnostic-hysteroscopy',
        title: 'Diagnostic Hysteroscopy',
        summary:
          'Direct visual inspection of the cervical canal and uterine cavity to evaluate abnormal uterine bleeding, recurrent pregnancy loss, or suspected cavity abnormalities.',
        details: [
          'Provides clear visualization of the endometrial lining and tubal ostia.',
          'Typically planned as a short daycare evaluation.',
        ],
      },
      {
        id: 'hysteroscopic-polypectomy',
        title: 'Hysteroscopic Polypectomy',
        summary:
          'Targeted removal of endometrial or cervical polyps under direct hysteroscopic vision.',
        details: [
          'Avoids external incisions and allows precise removal from the polyp base.',
          'Tissue is routinely sent for histopathological evaluation.',
        ],
      },
      {
        id: 'endometrial-ablation',
        title: 'Endometrial Ablation',
        summary:
          'Procedure to reduce the thickness of the uterine lining in select patients experiencing heavy menstrual bleeding who do not desire future pregnancy.',
        details: [
          'Considered only after excluding pre-malignant conditions and confirming future fertility wishes.',
          'Discussed individually with your gynecologist as an alternative to major surgery.',
        ],
      },
      {
        id: 'septal-resection',
        title: 'Septal Resection',
        summary:
          'Hysteroscopic correction of a uterine septum (congenital dividing wall inside the uterus) to help restore normal uterine cavity shape.',
        details: [
          'Evaluated using ultrasound or MRI prior to scheduling the procedure.',
          'Performed under direct visualization to carefully preserve surrounding myometrium.',
        ],
      },
      {
        id: 'lysis-intrauterine-adhesions',
        title: "Lysis of Intrauterine Adhesions (Asherman's Syndrome)",
        summary:
          'Careful hysteroscopic separation of scar tissue bands inside the uterine cavity to help restore cavity volume and menstrual function.',
        details: [
          'Planned gently to protect the remaining healthy endometrium.',
          'Post-procedure follow-up and monitoring are tailored to individual healing.',
        ],
      },
    ],
  },
  {
    slug: 'obstetric-maternity-surgery',
    href: '/services/obstetric-maternity-surgery',
    shortTitle: 'Obstetric & Maternity Surgery',
    title: 'Obstetric & Maternity Surgery',
    badge: 'Specialty 04',
    image: '/assets/img/Services/MaternalandFetalMedicine.webp',
    summary:
      'Structured surgical care across pregnancy, delivery, and the postpartum period with coordinated maternal and fetal monitoring.',
    intro:
      'Our Obstetric & Maternity Surgery services provide timely, protocol-driven surgical support for planned deliveries, pregnancy-support procedures, and urgent obstetric situations.',
    procedures: [
      {
        id: 'cesarean-section',
        title: 'Cesarean Section (Elective & Emergency)',
        summary:
          'Planned or urgent surgical delivery performed when vaginal birth is not advisable or safe for mother or baby.',
        details: [
          'Coordinated obstetric, anesthesia, and neonatal team readiness.',
          'Includes clear pre-operative counseling for planned deliveries and structured postpartum follow-up.',
        ],
      },
      {
        id: 'cervical-cerclage',
        title: 'Cervical Cerclage',
        summary:
          'Placement of a supportive stitch around the cervix during pregnancy in selected cases of cervical insufficiency to help maintain pregnancy.',
        details: [
          'Recommended only after clinical history review and ultrasound cervical assessment.',
          'Follow-up monitoring continues throughout pregnancy until scheduled removal.',
        ],
      },
      {
        id: 'management-ectopic-pregnancy',
        title: 'Management of Ectopic Pregnancy',
        summary:
          'Timely surgical or coordinated care when a pregnancy implants outside the uterine cavity, prioritizing maternal safety.',
        details: [
          'Laparoscopic management is used where clinically suitable.',
          'Includes compassionate counseling and follow-up monitoring.',
        ],
      },
      {
        id: 'postpartum-surgical-care',
        title: 'Postpartum Surgical Care',
        summary:
          'Focused surgical evaluation and management for post-delivery complications such as perineal tears, wound healing concerns, or retained tissue.',
        details: [
          'Prompt assessment aimed at maternal comfort, infection prevention, and recovery.',
          'Coordinated post-discharge review with the care team.',
        ],
      },
      {
        id: 'laparoscopic-tubal-ligation',
        title: 'Laparoscopic Tubal Ligation',
        summary:
          'Minimally invasive permanent contraception procedure offered after thorough counseling for women who have completed their family.',
        details: [
          'Performed via small keyhole access with short recovery time.',
          'Pre-procedure counseling ensures informed consent and review of alternatives.',
        ],
      },
    ],
  },
  {
    slug: 'preventive-gynecology',
    href: '/services/preventive-gynecology',
    shortTitle: 'Preventive Gynecology',
    title: 'Preventive Gynecology',
    badge: 'Specialty 05',
    image: '/assets/img/Services/OpenSurgery.webp',
    summary:
      'Evidence-based screening and diagnostic sampling procedures supporting early detection and proactive management of women’s gynecological health.',
    intro:
      'Preventive Gynecology focuses on timely screening, accurate tissue evaluation, and early intervention before symptoms progress. Each diagnostic step is explained clearly before and after your visit.',
    procedures: [
      {
        id: 'colposcopy',
        title: 'Colposcopy',
        summary:
          'Magnified visual examination of the cervix, vagina, and vulva to evaluate abnormal screening results or cervical changes.',
        details: [
          'Outpatient evaluation using a specialized illuminated magnifying instrument.',
          'Helps guide targeted biopsy if any area requires closer laboratory review.',
        ],
      },
      {
        id: 'endometrial-biopsy',
        title: 'Endometrial Biopsy',
        summary:
          'Collection of a small tissue sample from the uterine lining to investigate irregular bleeding, postmenopausal bleeding, or thickened endometrium.',
        details: [
          'Quick outpatient diagnostic sampling sent for pathology analysis.',
          'Results help your gynecologist plan appropriate next steps.',
        ],
      },
      {
        id: 'pap-smear',
        title: 'Pap Smear',
        summary:
          'Routine cervical screening test to detect cellular changes on the cervix early as part of preventive women’s healthcare.',
        details: [
          'Recommended at regular intervals based on age and clinical guidelines.',
          'Simple, brief screening performed in a private clinical setting.',
        ],
      },
    ],
  },
];

export const SURGICAL_TREATMENT_GROUPS = [
  {
    label: 'Surgical Specialties',
    options: SURGICAL_SPECIALTIES.map((spec) => spec.title),
  },
  {
    label: 'Procedures',
    options: [
      ...SURGICAL_SPECIALTIES.flatMap((spec) => spec.procedures.map((proc) => proc.title)),
      'Other / General Consultation',
    ],
  },
];

export const SURGICAL_TREATMENTS = [
  ...SURGICAL_SPECIALTIES.map((spec) => spec.title),
  ...SURGICAL_SPECIALTIES.flatMap((spec) => spec.procedures.map((proc) => proc.title)),
  'Other / General Consultation',
];

export const SURGICAL_FACILITIES = [
  {
    title: 'Dedicated Laparoscopy & Hysteroscopy Setup',
    description:
      'Equipped operating suites designed for minimally invasive endoscopic visualization and keyhole gynecological procedures.',
  },
  {
    title: 'Daycare & Short-Stay Recovery Support',
    description:
      'Structured pre-operative assessment and post-operative recovery protocols tailored for patient comfort and safe discharge.',
  },
  {
    title: 'Multidisciplinary Clinical Coordination',
    description:
      'Seamless collaboration across gynecological surgeons, fertility specialists, anesthesiologists, and nursing care coordinators.',
  },
  {
    title: 'Transparent Counseling & Documentation',
    description:
      'Clear pre-procedure explanations, informed consent walkthroughs, and dedicated coordination for medical paperwork.',
  },
];

export const SPECIALIZED_CONDITIONS = [
  {
    icon: '01',
    title: 'Uterine Fibroids & Adenomyosis',
    description:
      'Evaluation and fertility-conscious surgical options including complex myomectomy and targeted uterine procedures.',
  },
  {
    icon: '02',
    title: 'Endometriosis & Ovarian Cysts',
    description:
      'Minimally invasive laparoscopic excision and cystectomy planned with attention to pelvic anatomy and ovarian health.',
  },
  {
    icon: '03',
    title: 'Intrauterine Polyps, Septum & Adhesions',
    description:
      'Diagnostic and operative hysteroscopic procedures to inspect and treat uterine cavity concerns without external incisions.',
  },
  {
    icon: '04',
    title: 'Pelvic Floor & Continence Concerns',
    description:
      'Structured urogynecological assessment and reconstructive surgical care for prolapse and urinary incontinence.',
  },
  {
    icon: '05',
    title: 'Obstetric & Pregnancy Surgical Needs',
    description:
      'Coordinated surgical care including cesarean delivery, cervical cerclage, ectopic pregnancy care, and postpartum support.',
  },
  {
    icon: '06',
    title: 'Preventive Screening & Diagnostics',
    description:
      'Outpatient cervical and endometrial screening including Pap smear, colposcopy, and endometrial biopsy.',
  },
];

export const DAYCARE_BENEFITS = [
  'Minimally Invasive Keyhole Options Where Indicated',
  'Focused Pre-Operative Counseling & Evaluation',
  'Coordinated Daycare & Short-Stay Monitoring',
  'Multidisciplinary Gynecological & Fertility Support',
  'Dedicated Care Coordinator Assistance',
];

export function slugifyProcedure(title = '') {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
