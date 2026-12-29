// Closing deadlines are IST (UTC+05:30). `status: 'closed'` in the data is a
// manual override that always wins (e.g. a tender withdrawn early or already
// awarded); otherwise status is derived from closingDate + closingTime, so an
// active tender moves to closed on its own the moment the deadline passes.
const IST_OFFSET = '+05:30';

export const isTenderClosed = (tender, now = new Date()) => {
    if (tender.status === 'closed') return true;
    const time = (tender.closingTime || '23:59 IST').replace(/\s*IST\s*$/i, '');
    return now >= new Date(`${tender.closingDate}T${time}:00${IST_OFFSET}`);
};

export const getTenderStatus = (tender, now) =>
    isTenderClosed(tender, now) ? 'closed' : 'active';

// A tender is awarded when it names an awardee (`awardedTo`), carries a bid
// award document (`bidAward`), or is simply flagged `awarded: true` — the last
// covers an award that is public before the awardee name or document is.
export const isTenderAwarded = (tender) =>
    Boolean(tender.awarded || tender.awardedTo || tender.bidAward);

// `publishedDate` is optional: the date the notice went out, shown on the card
// so bidders can see the notice period. It has no bearing on open/closed.

export const tenders = [
    {
        id: 'tender-017',
        status: 'active',
        title: 'Engagement of a Law Firm for Legal Retainer Services',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the Engagement of a Law Firm for Legal Retainer Services, conforming to the scope of work in Annexure A. Bodhan AI seeks a law firm for day-to-day legal advice on contracts and partnerships (NDAs, MoUs, data processing, SaaS, cloud and model-hosting agreements), AI model, API and data licensing, intellectual property, public procurement, Section 8 company and CSR matters, and employment and HR policies, together with a reviewed set of standard templates within 60 days of award. The engagement is a fixed monthly retainer covering up to 10 documents a month, with unit rates for additional reviews, fresh drafts, formal opinions and copyright or trademark filings, for one year, extendable by up to one year. Bids will be evaluated on a Quality cum Cost Based System (70% technical, 30% financial), with a minimum qualifying technical score of 80%. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids), exclusive of taxes and duties, by 12th January 2027, 4:00 PM via the Bodhan AI website. Pre-bid queries may be sent to tenders@bodhan.ai by 31st December 2026, 5:00 PM. EMD of 2% of the estimated value applies; eligible MSEs and DPIIT-recognised startups may submit a Bid Securing Declaration instead.',
        publishedDate: '2026-12-23',
        closingDate: '2027-01-12',
        closingTime: '16:00 IST',
        documents: [
            {
                name: 'Engagement of a Law Firm for Legal Retainer Services Tender Document',
                url: '/tenders/tender-017-legal-retainer-services.pdf',
                previewUrl: '/tenders/tender-017-legal-retainer-services.pdf',
            },
        ],
    },
    {
        id: 'tender-016',
        status: 'active',
        title: 'Engagement of a Law Firm for DPDP Act Compliance',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the Engagement of a Law Firm for DPDP Act Compliance, conforming to the scope of work in Annexure A. Bodhan AI seeks a law firm to advise on and document the compliance of its products and operations with the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. Stage 1 (firm order) covers Bodhan AI\'s foundations and the Bodhan Classrooms product: data inventory, roles and legal basis, children\'s data and parental consent, notices and rights, processor contracts, governance policies, a Data Protection Impact Assessment and readiness briefings, to be accepted by 30th April 2027. Stage 2 offers four optional, separately priced product modules. The contract is for one year, extendable by up to one year. Bids will be evaluated on a Quality cum Cost Based System (70% technical, 30% financial), with a minimum qualifying technical score of 80%. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids), exclusive of taxes and duties, by 12th January 2027, 4:00 PM via the Bodhan AI website. Pre-bid queries may be sent to tenders@bodhan.ai by 31st December 2026, 5:00 PM. EMD of 2% of the estimated value applies; eligible MSEs and DPIIT-recognised startups may submit a Bid Securing Declaration instead.',
        publishedDate: '2026-12-23',
        closingDate: '2027-01-12',
        closingTime: '16:00 IST',
        documents: [
            {
                name: 'Engagement of a Law Firm for DPDP Act Compliance Tender Document',
                url: '/tenders/tender-016-dpdp-act-compliance.pdf',
                previewUrl: '/tenders/tender-016-dpdp-act-compliance.pdf',
            },
        ],
    },
    {
        id: 'tender-015',
        status: 'active',
        title: 'Empanelment of Technology Services Partners for Managed Product Teams and Senior Specialist Roles',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the Empanelment of Technology Services Partners for Managed Product Teams and Senior Specialist Roles, conforming to the eligibility criteria, scope of work and evaluation criteria in Annexure A. Bodhan AI seeks established technology services companies with a proven software product engineering and AI-driven delivery practice to partner in two ways, bid as separate Lots: Lot 1, a self-managed team to run and evolve the TutorBot and YuvaMitra AI products; and Lot 2, senior specialists (Technical Architect, Programme Manager, and Product Owner / Product Manager roles) working inside Bodhan AI\'s own teams. Empanelment is for a minimum of 12 months, extendable on performance, and is not restricted to the current Lots. Work is on-site at IIT Madras Research Park, Chennai. Bids will be evaluated on a Quality cum Cost Based System, with a minimum qualifying technical score of 75%. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (separate Technical and Financial bids for each Lot), exclusive of taxes and duties, by 5th January 2027, 4:00 PM via the Bodhan AI website. Pre-bid queries may be sent to tenders@bodhan.ai. EMD of 3% of the Lot\'s estimated value applies; eligible MSEs and DPIIT-recognised startups may submit a Bid Securing Declaration instead.',
        publishedDate: '2026-12-11',
        closingDate: '2027-01-05',
        closingTime: '16:00 IST',
        documents: [
            {
                name: 'Empanelment of Technology Services Partners Tender Document',
                url: '/tenders/tender-015-technology-services-partners.pdf',
                previewUrl: '/tenders/tender-015-technology-services-partners.pdf',
            },
        ],
    },
    {
        id: 'tender-014',
        status: 'active',
        title: 'Empanelment for Bodhan Brand and Demo Films',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for Empanelment for Bodhan Brand and Demo films, conforming to the Scope of Work in Annexure A. Agencies are invited to propose creative, technical and commercial approaches for three assignments: an animated Tutor Bot product demonstration series for teachers and students; an HR and employer branding film of about 4 to 5 minutes, shot over 2 to 3 days at IIT Madras, Chennai; and a national AI Literacy film with accompanying reels, filmed across 28 states with one visit per state. Each assignment requires its own proposed scope, execution plan, deliverables and itemised quotation. Bids will be evaluated on a Quality cum Cost Based System (70% technical, 30% financial), with a minimum qualifying technical score of 70%. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids), exclusive of taxes and duties, by 29th December 2026, 3:00 PM via the Bodhan AI website. Pre-bid queries may be sent to tenders@bodhan.ai by 23rd December 2026, 3:00 PM. EMD of 3% of the tender value applies; eligible MSEs and DPIIT-recognised startups may submit a Bid Securing Declaration instead.',
        publishedDate: '2026-12-09',
        closingDate: '2026-12-29',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'Empanelment for Bodhan Brand and Demo Films Tender Document',
                url: '/tenders/tender-014-brand-and-demo-films.pdf',
                previewUrl: '/tenders/tender-014-brand-and-demo-films.pdf',
            },
        ],
    },
    {
        id: 'tender-013',
        status: 'active',
        title: 'Compute and Storage Services',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for Compute and Storage Services, conforming to the Technical Specification in Annexure A, Sections 1 to 4. The requirement covers cloud virtual machines, object storage (300 TB), disk volumes, managed databases and L40S GPU nodes, hosted entirely in data centres located in India, to support Bodhan\u2019s Indian-language AI programmes and data collection initiatives. Service levels include 99.95% availability for inference and 99% for training, 99.9999% data durability, defined recovery objectives, 48-hour security patching, 180-day audit log retention and a real-time utilisation and service-level dashboard. Unit prices must hold for at least 36 months, with billing monthly on actual usage. Bids will be evaluated on a Quality cum Cost Based System (70% technical, 30% financial). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids), exclusive of taxes and duties, by 11th January 2027, 3:00 PM via the Bodhan AI website. EMD of 3% of the tender value applies.',
        publishedDate: '2026-12-07',
        closingDate: '2027-01-11',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'Compute and Storage Services Tender Document',
                url: '/tenders/tender-013-compute-and-storage-services.pdf',
                previewUrl: '/tenders/tender-013-compute-and-storage-services.pdf',
            },
            {
                name: 'Corrigendum No. 1 to Compute and Storage Services',
                url: '/tenders/tender-013-corrigendum-1.pdf',
                previewUrl: '/tenders/tender-013-corrigendum-1.pdf',
            },
        ],
    },
    {
        id: 'tender-012',
        status: 'active',
        title: 'Video Translation of Educational Content',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for Video Translation of Educational Content, conforming to the specifications in Annexure A. The current engagement is AI/ML-led video translation into English of 333 hours of JEE preparation video content provided by the Ministry of Education, covering video transcription, translation, voice-over and subtitling, with optional proofreading and editing. The work may be extended in batches over a 36-month contract period (6,000 to 8,000 hours), and may later cover all 22 Scheduled Languages. Bids will be evaluated on a Quality cum Cost Based System (70% technical, 30% financial). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids in separate sealed covers), exclusive of taxes and duties, by 9th December 2026, 3:00 PM via the Bodhan AI website or as a hard copy received at the Bodhan office, IIT Madras Research Park, Chennai. EMD of 3% of the tender value applies.',
        publishedDate: '2026-12-02',
        closingDate: '2026-12-09',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'Video Translation of Educational Content Tender Document',
                url: '/tenders/tender-012-video-translation-educational-content.pdf',
                previewUrl: '/tenders/tender-012-video-translation-educational-content.pdf',
            },
        ],
    },
    {
        id: 'tender-011',
        status: 'active',
        title: 'Empanelment / Procurement of Cloud Infrastructure, GPU Computing, AI Services, Enterprise Software and Specialised Computing Solutions',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the Empanelment / Procurement of Cloud Infrastructure, GPU Computing, AI Services, Enterprise Software and Specialised Computing Solutions, conforming to the specifications in Annexure A. The engagement covers payment and billing administration of Bodhan’s software and cloud subscriptions, and billing administration of its Google Cloud Platform account, as set out in the Scope of Work and Schedule A. Bids will be evaluated on a Quality cum Cost Based System (80% technical, 20% financial), and the top three bidders may be empanelled. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids in separate sealed covers), exclusive of taxes and duties, by 15th December 2026, 4:00 PM via the Bodhan AI website or as a hard copy received at the Bodhan office, IIT Madras Research Park, Chennai.',
        publishedDate: '2026-12-01',
        closingDate: '2026-12-15',
        closingTime: '16:00 IST',
        documents: [
            {
                name: 'Empanelment / Procurement of Cloud Infrastructure, GPU Computing, AI Services, Enterprise Software and Specialised Computing Solutions Tender Document',
                url: '/tenders/tender-011-cloud-infrastructure-gpu-ai-services.pdf',
                previewUrl: '/tenders/tender-011-cloud-infrastructure-gpu-ai-services.pdf',
            },
        ],
    },
    {
        id: 'tender-010',
        status: 'active',
        title: 'Concurrent Evaluation Services for the Bodhan AI Literacy Programme for Teachers',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for Concurrent Evaluation Services for the Bodhan AI Literacy Programme for Teachers, conforming to the specifications in the Technical Specification Document (Annexure III, Sections 1\u20134). Bodhan seeks an independent Monitoring, Evaluation and Learning (MEL) provider to design and deliver a utilisation-focused, mixed-methods concurrent evaluation across the programme\u2019s Validation, Pilot and National Roll-out phases \u2014 covering Baseline, Midline and Endline rounds, multi-state field data collection, qualitative research, quality assurance and DPDP-compliant data governance, over a 12-month period. As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted under a two-bid system (Technical and Financial bids in separate sealed covers), exclusive of taxes and duties, by 12th October 2026, 3:00 PM via the Bodhan AI website or as a hard copy received at the Bodhan office, IIT Madras Research Park, Chennai.',
        publishedDate: '2026-09-23',
        closingDate: '2026-10-12',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'Concurrent Evaluation Services Tender Document',
                url: '/tenders/tender-010-concurrent-evaluation-services.pdf',
                previewUrl: '/tenders/tender-010-concurrent-evaluation-services.pdf',
            },
        ],
    },
    {
        id: 'tender-009',
        status: 'closed',
        title: 'AI Literacy Tutorial for 22 languages Localisation',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the localisation of the Bodhan AI Literacy Program from the approved English master into 22 Indian languages \u2014 45 videos per language, 990 localised video outputs in total, delivered in four tranches and completed by 15th October 2026. Bidders must quote commercials inclusive of GST for translation and localisation, native-language linguistic QC, voiceover production, demo re-creation and screen recording, editing and post-production, and project management. Full scope, responsibilities, production workflow and delivery specifications are set out in the Statement of Work. Bids must be submitted by 17th September 2026, 3:00 PM via the Bodhan AI website.',
        publishedDate: '2026-09-04',
        closingDate: '2026-09-17',
        closingTime: '15:00 IST',
        awarded: true,
        documents: [
            {
                name: 'AI Literacy Tutorial Localisation \u2014 Statement of Work',
                url: 'https://docs.google.com/document/d/1GuMYuzs15k1o_O_-ST6q31sRAQM5D07i/export?format=pdf',
                previewUrl: 'https://docs.google.com/document/d/1GuMYuzs15k1o_O_-ST6q31sRAQM5D07i/preview',
            },
        ],
    },
    {
        id: 'tender-008',
        status: 'closed',
        title: 'Appointment of Recruitment Consultant Agency for Bodhan AI',
        description:
            'Bodhan AI seeks to appoint a strategic Recruitment Consultant Agency that can identify, attract, and onboard world-class talent across India.',
        closingDate: '2026-08-18',
        closingTime: '17:30 IST',
        awardedTo: 'Stackrank Search Labs Pvt Ltd',
        documents: [
            {
                name: 'Appointment of Recruitment Consultant Agency Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1i_Y5tm9VjL4DZ94eMgbKjJ7PJT_m2o-y',
                previewUrl: 'https://drive.google.com/file/d/1i_Y5tm9VjL4DZ94eMgbKjJ7PJT_m2o-y/preview',
            },
        ],
    },
    {
        id: 'tender-007',
        status: 'closed',
        title: 'Appointment of Event Management & Experiential Agency',
        description: 'Event Strategy and Experience Design',
        closingDate: '2026-07-21',
        closingTime: '15:00 IST',
        awarded: true,
        documents: [
            {
                name: 'Appointment of Event Management & Experiential Agency Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1B_gfoMHtAUSgsT6pBowUfITr7DQ1v65w',
                previewUrl: 'https://drive.google.com/file/d/1B_gfoMHtAUSgsT6pBowUfITr7DQ1v65w/preview',
            },
        ],
    },
    {
        id: 'tender-006',
        status: 'closed',
        title: 'Agency on Retainer for Public Relations',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for Appointment of Event Management & Experiential Agency for Bodhan AI" Document (Annexure III). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted by 17th July 2026, 5:00 PM via the Bodhan AI website or as a hard copy received at the Bodhan office, IIT Madras Research Park, Chennai.',
        closingDate: '2026-07-21',
        closingTime: '15:00 IST',
        awardedTo: 'Footprint Global Communication',
        documents: [
            {
                name: 'Agency on Retainer for Public Relations Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1Lg5Y2ytjBp0jrrM4-0WPxNWyoYxM4uzS',
                previewUrl: 'https://drive.google.com/file/d/1Lg5Y2ytjBp0jrrM4-0WPxNWyoYxM4uzS/preview',
            },
        ],
    },
    {
        id: 'tender-001',
        status: 'closed',
        title: 'GPU & Storage Services',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for GPU & Storage Services conforming to the specifications in the Technical Specification Document (Annexure III). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be submitted by 14th March 2026, 3:00 PM via the Bodhan AI website or as a hard copy received at the Bodhan office, IIT Madras Research Park, Chennai.',
        closingDate: '2026-03-20',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'GPU Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1flMcgNNDPmpHUDmM1KaWpwsg8ONyNwvq',
                previewUrl: 'https://drive.google.com/file/d/1flMcgNNDPmpHUDmM1KaWpwsg8ONyNwvq/preview',
            },
        ],
        bidAward: {
            name: 'GPU & Storage Services - Bid Award',
            url: '/tenders/tender-001-bid-award.pdf',
            previewUrl: '/tenders/tender-001-bid-award.pdf',
        },
    },
    {
        id: 'tender-002',
        status: 'closed',
        title: 'Procurement of Laptops',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for the Procurement of Laptops conforming to the specifications in the Technical Specification Document (Annexure III). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be exclusive of taxes and duties, with applicable tax percentages indicated separately. Sealed bids may be submitted by post, courier, or dropped in the tender box at IITM Bodhan-AI Foundation, IIT Madras Research Park, E1-14, 1st Floor, Kanagam Rd, Taramani, Chennai – 600113, before the due date and time.',
        closingDate: '2026-03-20',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'Laptop Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1aQNnTj_JUacz9qzYgX7sXBeRUQeUJDpY',
                previewUrl: 'https://drive.google.com/file/d/1aQNnTj_JUacz9qzYgX7sXBeRUQeUJDpY/preview',
            },
        ],
        bidAward: {
            name: 'Procurement of Laptops - Bid Award',
            url: '/tenders/tender-002-bid-award.pdf',
            previewUrl: '/tenders/tender-002-bid-award.pdf',
        },
    },
    {
        id: 'tender-003',
        status: 'closed',
        title: 'OCR Data Collection',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for OCR Data Collection conforming to the specifications in the Technical Specification Document (Annexure III, Sections 1–4). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be exclusive of taxes and duties, with applicable tax percentages indicated separately. Sealed bids may be submitted by post, courier, or dropped in the tender box at IITM Bodhan-AI Foundation, IIT Madras Research Park, E1-14, 1st Floor, Kanagam Rd, Taramani, Chennai – 600113, before the due date and time.',
        closingDate: '2026-03-20',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'OCR Data Collection Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1cndQEuecJ59JFk5GEQrZbKfLuCRy_r9u',
                previewUrl: 'https://drive.google.com/file/d/1cndQEuecJ59JFk5GEQrZbKfLuCRy_r9u/preview',
            },
        ],
        bidAward: {
            name: 'OCR Data Collection - Bid Award',
            url: '/tenders/tender-003-bid-award.pdf',
            previewUrl: '/tenders/tender-003-bid-award.pdf',
        },
    },
    {
        id: 'tender-004',
        status: 'closed',
        title: 'ASR Data Collection',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for ASR for Children Data Collection and Transcription conforming to the specifications in the Technical Specification Document (Annexure III). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be exclusive of taxes and duties, with applicable tax percentages indicated separately. Sealed bids may be submitted by post, courier, or dropped in the tender box at IITM Bodhan-AI Foundation, IIT Madras Research Park, E1-14, 1st Floor, Kanagam Rd, Taramani, Chennai – 600113, before the due date and time.',
        closingDate: '2026-03-20',
        closingTime: '15:00 IST',
        documents: [
            {
                name: 'ASR Children Data Collection Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1kepMnQERxhr5lMZWm_g-UJiZGsqVE5Tm',
                previewUrl: 'https://drive.google.com/file/d/1kepMnQERxhr5lMZWm_g-UJiZGsqVE5Tm/preview',
            },
        ],
        bidAward: {
            name: 'ASR Data Collection - Bid Award',
            url: '/tenders/tender-004-bid-award.pdf',
            previewUrl: '/tenders/tender-004-bid-award.pdf',
        },
    },
    {
        id: 'tender-005',
        status: 'closed',
        title: 'TTS Data Collection',
        description:
            'On behalf of the IITM Bodhan-AI Foundation, offers are invited for TTS Data Collection conforming to the specifications in the Technical Specification Document (Annexure III). As per Government of India order, only Class-I and Class-II Local Suppliers are eligible to participate. Bids must be exclusive of taxes and duties, with applicable tax percentages indicated separately. Sealed bids may be submitted by post, courier, or dropped in the tender box at IITM Bodhan-AI Foundation, IIT Madras Research Park, E1-14, 1st Floor, Kanagam Rd, Taramani, Chennai – 600113, before the due date and time.',
        closingDate: '2026-03-20',
        closingTime: '15:00 IST',
        awardedTo: 'AIVanta Technologies LLP',
        documents: [
            {
                name: 'TTS Data Collection Tender Document',
                url: 'https://drive.google.com/uc?export=download&id=1AfZ8NdXCTcNfwOOzQ447E8Ar2Xuhe49n',
                previewUrl: 'https://drive.google.com/file/d/1AfZ8NdXCTcNfwOOzQ447E8Ar2Xuhe49n/preview',
            },
            {
                name: 'Corrigendum to TTS Data Collection',
                url: 'https://drive.google.com/uc?export=download&id=1awNWle8fW64vtmDq-O-vcSnYSJjMjWv8',
                previewUrl: 'https://drive.google.com/file/d/1awNWle8fW64vtmDq-O-vcSnYSJjMjWv8/preview',
            },
        ],
    },
];
