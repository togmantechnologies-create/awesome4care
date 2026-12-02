import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("articles")
      .withIndex("by_published", (q) => q.eq("published", true))
      .order("desc")
      .take(20);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
  },
});

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if already seeded
    const existing = await ctx.db.query("articles").take(1);
    if (existing.length > 0) return "already seeded";

    const articlesData = [
      {
        slug: "prepare-care-home-cqc-inspection",
        title: "How to Prepare Your Care Home for a CQC Inspection in 2024",
        excerpt: "A comprehensive guide covering the five key questions CQC inspectors ask, and practical steps to ensure your facility achieves an Outstanding rating.",
        body: `## What CQC Inspectors Look For\n\nCare Quality Commission (CQC) inspections assess five key questions: Is the service **Safe**? Is it **Effective**? Is it **Caring**? Is it **Responsive**? And is it **Well-led**?\n\nUnderstanding these pillars is the foundation of a successful inspection.\n\n## 1. Safety First\n\nEnsure all staff have up-to-date DBS checks and mandatory training. Medication management records must be meticulous. Infection control procedures should be visible and practised. Fire safety documentation must be current.\n\n## 2. Effective Care\n\nMaintain detailed, person-centred care plans for each resident. Staff should demonstrate clinical competency and continuing professional development (CPD). Outcomes should be measured and reviewed regularly.\n\n## 3. Caring Culture\n\nCQC inspectors will speak directly with residents and families. Dignity, respect, and privacy must be embedded in daily practice — not just policy documents.\n\n## 4. Responsive Services\n\nComplaints handling processes must be transparent. Residents' individual needs — including cultural, religious, and linguistic preferences — must be actively accommodated.\n\n## 5. Strong Leadership\n\nThe registered manager must demonstrate clinical and operational competence. Governance structures should show how quality is monitored and improved. Staff should feel supported, valued, and confident in their roles.\n\n## Pre-Inspection Checklist\n\n- Review all care plans for accuracy and person-centred language\n- Audit medication administration records for the past 3 months\n- Verify all staff DBS checks and training certificates\n- Check fire safety equipment servicing dates\n- Collate resident and family satisfaction feedback\n- Review any previous CQC recommendations and document actions taken\n\n## How Awesome4Care Can Help\n\nOur CQC readiness consulting service provides a mock inspection, gap analysis, and a 12-week improvement roadmap. Contact our team to book an assessment.`,
        category: "CQC Compliance",
        categoryColor: "bg-[#0284C7]",
        image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "Healthcare Compliance Experts",
        readTime: "8 min read",
        published: true,
      },
      {
        slug: "uk-care-workforce-crisis",
        title: "The UK Care Workforce Crisis: Solutions for NHS Trusts in 2024",
        excerpt: "Examining the root causes of the UK healthcare staffing crisis and practical workforce strategies that leading NHS trusts are implementing today.",
        body: `## The Scale of the Crisis\n\nThe UK health and social care sector faces a workforce deficit of over 150,000 roles. NHS trusts are spending billions on agency staff, while care homes struggle with chronic vacancies that directly impact quality of care.\n\n## Root Causes\n\n### 1. Post-Brexit Migration Patterns\nThe departure from the EU free movement framework removed a significant pipeline of care workers. While international recruitment has partially compensated, bureaucratic delays in visa processing continue to hamper timely deployment.\n\n### 2. Burnout and Retention\nThe COVID-19 pandemic accelerated burnout across the sector. Many experienced carers left the profession permanently. Retention — not just recruitment — is now the critical battlefield.\n\n### 3. Pay and Conditions\nThe care sector continues to compete with retail, hospitality, and other service industries for entry-level workers, often at a disadvantage in hourly rates and career clarity.\n\n## Strategies That Are Working\n\n### Grow Your Own Programmes\nSome NHS trusts are partnering with local colleges to create apprenticeship pipelines. Investing in domestic talent from secondary school level reduces dependency on international supply chains.\n\n### Flexible Working Models\nBank staff systems, annualised hours contracts, and enhanced part-time options have meaningfully improved retention in several acute trusts.\n\n### Accredited Fast-Track Training\nCompressed, intensive Care Certificate programmes — like those offered by Awesome4Care — can have qualified carers deployment-ready in weeks rather than months.\n\n## How Awesome4Care Supports NHS Trusts\n\nWe provide end-to-end workforce solutions: accredited training, DBS processing support, and direct placement into NHS and private sector roles. Contact our consulting team for a workforce audit.`,
        category: "Workforce Development",
        categoryColor: "bg-[#0D9488]",
        image: "https://images.unsplash.com/photo-1586534738560-438efdf1d205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "Workforce Strategy Consultants",
        readTime: "6 min read",
        published: true,
      },
      {
        slug: "loneliness-elderly-companion-care",
        title: "Understanding Loneliness in the Elderly: The Role of Companion Care",
        excerpt: "Research shows that loneliness is a major health risk for older adults. Discover how structured companion care services can meaningfully improve wellbeing.",
        body: `## Loneliness as a Health Crisis\n\nChronic loneliness is now recognised as a major public health issue in the UK. According to Age UK, over 2 million people aged 75 and over in England live alone. Research links prolonged loneliness to increased risk of dementia, heart disease, depression, and premature mortality.\n\n## What Is Companion Care?\n\nCompanion care is a structured, non-medical service providing social engagement, practical assistance, and emotional support. Unlike personal care, it focuses on connection — conversation, outings, shared activities, and simply being present.\n\nAt Awesome4Care, our companion carers are fully DBS-checked, insured, and trained in dignity and privacy standards, ensuring interactions are respectful and enriching.\n\n## The Benefits of Regular Companion Visits\n\n- **Improved mental health**: Regular meaningful conversation reduces anxiety and depressive symptoms\n- **Cognitive stimulation**: Engagement in activities and discussion helps maintain cognitive function\n- **Physical wellbeing**: Companions encourage gentle activity, hydration, and nutrition\n- **Family peace of mind**: Families gain reassurance that their loved one is not isolated\n- **Hospital avoidance**: Social engagement reduces crisis presentations linked to isolation\n\n## What Our Service Includes\n\nOur companion care packages are tailored to each client:\n\n- Daily check-in visits or scheduled weekly sessions\n- Escorting to medical appointments\n- Assistance with correspondence and phone calls\n- Shared leisure activities (walks, reading, puzzles, crafts)\n- Light meal preparation and companionship during eating\n\n## How to Arrange Companion Care\n\nContact our team for a free needs assessment. We match clients with companions based on shared interests, personality, and location, and can typically arrange a first visit within 48 hours.`,
        category: "Companion Care",
        categoryColor: "bg-[#16A34A]",
        image: "https://images.unsplash.com/photo-1765896387493-b473e1c0fb78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "Companion Care Specialists",
        readTime: "5 min read",
        published: true,
      },
      {
        slug: "duty-of-candour-guide",
        title: "Duty of Candour: What Every Care Provider Needs to Know",
        excerpt: "A plain-English breakdown of the statutory duty of candour, its implications for registered care providers, and how to build a culture of openness.",
        body: `## What Is the Duty of Candour?\n\nThe statutory duty of candour requires that healthcare and social care providers are open and transparent with people receiving care when things go wrong. It was introduced in England via Regulation 20 of the Health and Social Care Act 2008 (Regulated Activities) Regulations 2014.\n\n## Who Does It Apply To?\n\nAll providers registered with the CQC in England are bound by the duty of candour. This includes NHS trusts, independent hospitals, care homes, domiciliary care agencies, and dental practices.\n\n## What Must Providers Do?\n\nWhen a 'notifiable safety incident' occurs, providers must:\n\n1. **Notify** the affected person (or their representative) as soon as reasonably practicable\n2. **Apologise** — a genuine, written apology (note: an apology is not an admission of liability)\n3. **Investigate** — explain what happened and what is being done to prevent recurrence\n4. **Support** — offer practical support to the person and their family\n5. **Follow up** — provide a written record of the notification and the actions taken\n\n## What Counts as a 'Notifiable Safety Incident'?\n\nFor health service bodies: any unintended or unexpected incident that resulted in (or could have resulted in) death, severe harm, moderate harm, or prolonged psychological harm.\n\nFor social care providers: any unintended or unexpected incident that resulted in, or appears to have resulted in, the death of the person, severe harm, moderate harm, or prolonged psychological harm.\n\n## Building a Culture of Openness\n\nCompliance with the letter of the regulation is not enough. CQC inspectors assess whether candour is genuinely embedded in culture. Practical steps include:\n\n- Regular staff training on duty of candour obligations\n- Clear incident reporting pathways that feel psychologically safe\n- Leadership that models openness and non-blame responses to errors\n- Transparent communication with families throughout the care journey\n\n## How Awesome4Care Can Help\n\nOur consulting team can review your duty of candour policies, deliver staff training, and advise on documentation practices to ensure both compliance and genuine cultural alignment.`,
        category: "Policy & Regulation",
        categoryColor: "bg-[#005EB8]",
        image: "https://images.unsplash.com/photo-1573496267526-08a69e46a409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "Regulatory Affairs Consultants",
        readTime: "7 min read",
        published: true,
      },
      {
        slug: "care-certificate-employer-guide",
        title: "The Care Certificate Explained: A Complete Guide for Employers",
        excerpt: "Everything care employers need to know about the 15 standards of the Care Certificate, how to assess competency, and how to record completion properly.",
        body: `## What Is the Care Certificate?\n\nThe Care Certificate is a set of 15 nationally agreed standards that health and social care workers must meet before working unsupervised with service users. Introduced in 2015, it replaced the Common Induction Standards and the National Minimum Training Standards.\n\n## The 15 Standards\n\n1. Understand your role\n2. Your personal development\n3. Duty of care\n4. Equality and diversity\n5. Work in a person-centred way\n6. Communication\n7. Privacy and dignity\n8. Fluids and nutrition\n9. Awareness of mental health, dementia and learning disabilities\n10. Safeguarding adults\n11. Safeguarding children\n12. Basic life support\n13. Health and safety\n14. Handling information\n15. Infection prevention and control\n\n## Who Needs the Care Certificate?\n\nThe Care Certificate is designed for new care workers who are not already registered with a professional regulator (such as the NMC or HCPC). It applies in hospitals, care homes, domiciliary care agencies, and other CQC-regulated settings.\n\n## How Is Competency Assessed?\n\nThe Care Certificate is not a qualification — it is a record of demonstrated competency. Workers must be assessed in practice by a trained assessor. Online learning can contribute to knowledge, but workplace observation and sign-off is mandatory for most standards.\n\n## Recording and Documentation\n\nEmployers must maintain a signed Care Certificate for each worker who has completed it. CQC inspectors will request to see these records. Documentation should include:\n\n- The assessor's name, role, and signature\n- The date of assessment for each standard\n- Evidence of both knowledge and practice\n\n## How Long Does It Take?\n\nThe recommended timeframe is 12 weeks, but this is flexible. Some workers with prior experience may complete it more quickly. What matters is that all 15 standards are genuinely demonstrated.\n\n## Online Training Support\n\nAwesome4Care offers a comprehensive Care Certificate online training package (990 minutes of content) approved by CPD, covering all 15 standards. Visit our Online Training page to enrol for £30.`,
        category: "Training & Development",
        categoryColor: "bg-[#7C3AED]",
        image: "https://images.unsplash.com/photo-1517120026326-d87759a7b63b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "Training & Development Leads",
        readTime: "10 min read",
        published: true,
      },
      {
        slug: "integrating-international-healthcare-workers",
        title: "Integrating International Healthcare Workers into UK Care Settings",
        excerpt: "Best practices for ethical overseas recruitment, cultural onboarding, and regulatory compliance when welcoming international care professionals.",
        body: `## The International Care Workforce in the UK\n\nInternational recruitment has become a structural feature of the UK care workforce. The NHS employs professionals from over 190 countries, and the social care sector increasingly relies on workers from Africa, Asia, and the Philippines in particular.\n\nDone well, international recruitment strengthens care teams and brings invaluable diversity. Done poorly, it harms workers and undermines quality.\n\n## Ethical Recruitment Principles\n\nThe UK government maintains a code of practice for international recruitment that prohibits active recruitment from certain countries with critical healthcare workforce shortages. Providers must:\n\n- Only engage recruitment agencies that are accredited to the NHS Employers ethical recruiters list\n- Not recruit actively from countries on the WHO Health Workforce Support and Safeguards List\n- Provide transparent terms of employment before workers leave their home country\n- Never charge workers recruitment fees\n\n## Onboarding International Workers Effectively\n\n### Pre-Arrival Preparation\n- Provide comprehensive welcome packs covering UK work culture, local area information, and NHS/CQC context\n- Arrange temporary accommodation for at least the first 4 weeks\n- Assign a dedicated buddy or mentor from the existing workforce\n\n### First 90 Days\n- Complete the Care Certificate (or relevant professional registration requirements)\n- Cultural competency orientation — UK communication styles, patient dignity standards, professional boundaries\n- Wellbeing check-ins at 30, 60 and 90 days\n\n### Language and Communication\n- Clinical English language support should be offered where needed\n- Allow adjustment time; communication patterns in care settings differ markedly from everyday English\n\n## Regulatory Requirements\n\nAll internationally recruited care workers must have enhanced DBS clearance before working with vulnerable adults or children. Professional registration with the NMC, HCPC, or relevant body must be in place where applicable.\n\n## How Awesome4Care Supports International Recruitment\n\nWe provide compliant onboarding packages including Care Certificate training, mandatory training modules, DBS administration support, and ongoing CPD pathways for international recruits.`,
        category: "International Care",
        categoryColor: "bg-[#DC2626]",
        image: "https://images.unsplash.com/photo-1730295003911-460cbe6a3886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80",
        author: "Awesome4Care Editorial Team",
        authorRole: "International Workforce Specialists",
        readTime: "9 min read",
        published: true,
      },
    ];

    for (const article of articlesData) {
      await ctx.db.insert("articles", article);
    }
    return "seeded";
  },
});
