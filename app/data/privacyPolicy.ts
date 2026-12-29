export const LEGAL_EFFECTIVE_DATE = "May 26, 2026";
export const LEGAL_LAST_UPDATED = "December 29, 2026";
export const LEGAL_COMPANY_NAME = "Sharkship";
export const LEGAL_COMPANY_LEGAL = "Sharkship Technologies Pvt. Ltd.";
export const LEGAL_WEBSITE = "https://ewb.sharkship.in";
export const LEGAL_SUPPORT_EMAIL = "support@sharkship.in";
export const LEGAL_OFFICE_ADDRESS =
  "3rd Floor, Enkay Square, Plot No. 448A, Udyog Vihar, Phase 5, Sector 19, Gurgaon, Haryana, 122016";

export const MOBILE_APP_POLICY_EFFECTIVE_DATE = "December 29, 2026";
export const MOBILE_APP_POLICY_LAST_UPDATED = "December 29, 2026";

export type PolicyLink = { label: string; href: string };

/**
 * One item in a policy block. A plain string renders as a paragraph; the
 * object forms cover the richer layouts used by the mobile app policy.
 */
export type PolicyBodyItem =
  | string
  | { subheading: string }
  | { lead: string; text: string }
  | { list: string[]; ordered?: boolean }
  | { table: { columns: [string, string]; rows: [string, string][] } }
  | { links: PolicyLink[] };

export type PolicyContentBlock = {
  heading: string;
  paragraphs: PolicyBodyItem[];
};

export type PolicySectionData = {
  id: string;
  title: string;
  content: PolicyContentBlock[];
};

export const policyMeta = {
  documentTitle:
    "Privacy Policy, Terms & Conditions and Cookie Policy",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  lastUpdated: LEGAL_LAST_UPDATED,
  website: LEGAL_WEBSITE,
  supportEmail: LEGAL_SUPPORT_EMAIL,
  companyLegal: LEGAL_COMPANY_LEGAL,
};

export const policyPreamble: string[] = [
  `This Privacy Policy, Terms & Conditions, and Cookie Policy ("Policy Framework") govern the access, use, operation, administration, and legal management of the Sharkship E-Way Bill Platform ("Platform"), operated by ${LEGAL_COMPANY_LEGAL} ("${LEGAL_COMPANY_NAME}", "Company", "we", "our", or "us").`,
  "The Platform has been developed specifically for GST-registered enterprises, transport operators, fleet owners, consignors, consignees, logistics stakeholders, and authorized commercial entities requiring secure, technology-enabled E-Way Bill management, workflow automation, compliance administration, and transport documentation support within the Indian GST ecosystem.",
  "This document is intended to establish a legally aligned operational framework governing the collection, processing, storage, use, disclosure, and protection of information associated with the use of Sharkship's E-Way Bill services, APIs, dashboards, integrations, and associated digital infrastructure.",
  "By accessing, registering, browsing, integrating, or using the Platform, users acknowledge that they have read, understood, and agreed to the terms set forth under this Policy Document.",
];

export const policySections: PolicySectionData[] = [
  {
    id: "privacy-policy",
    title: "SECTION I – PRIVACY POLICY",
    content: [
      {
        heading: "Introduction",
        paragraphs: [
          "Sharkship recognizes the importance of protecting business-sensitive information, operational shipment data, invoice-level transactional information, and user credentials associated with E-Way Bill generation and GST-related transport compliance activities.",
          "The Company is committed to maintaining commercially reasonable administrative, technical, organizational, and security safeguards to ensure that information processed through the Platform remains protected against unauthorized access, disclosure, alteration, misuse, or unlawful processing.",
          "This Privacy Policy describes the categories of information collected through the Platform, the purpose for which such information is processed, the legal and operational basis for such processing, and the rights and obligations applicable to users of the Platform.",
          "The Platform operates primarily as a technology intermediary facilitating E-Way Bill workflow automation, API-based integrations, transporter coordination, compliance reporting, and dashboard-based operational management.",
        ],
      },
      {
        heading: "Scope of the Platform",
        paragraphs: [
          "The Sharkship Platform is specifically designed for E-Way Bill and GST transportation compliance operations and includes services such as E-Way Bill generation, bulk EWB processing, transporter assignment, Part-A and Part-B update management, invoice synchronization, movement tracking, compliance alerts, validity management, operational dashboards, analytics, and API-enabled workflow automation.",
          "The Platform may additionally facilitate integrations with ERP systems, accounting software, transport management systems, government-authorized E-Way Bill APIs, GST systems, and enterprise workflow environments.",
          "The Company does not operate as a transporter, goods broker, consignor, consignee, customs authority, tax authority, or logistics carrier unless separately specified under an independent commercial agreement.",
        ],
      },
      {
        heading: "Information Collected",
        paragraphs: [
          "In the course of operating the Platform and delivering E-Way Bill related services, Sharkship may collect, process, store, transmit, and maintain various categories of information.",
          "Such information may include GST registration details, legal business names, trade names, billing addresses, state codes, transporter IDs, vehicle numbers, invoice references, product descriptions, HSN codes, invoice values, consignment details, movement documentation, transport routes, distance information, dispatch locations, delivery locations, validity timelines, and shipment movement records.",
          "The Company may additionally collect operational information associated with user access and authentication, including usernames, mobile numbers, email addresses, login credentials, IP addresses, browser information, device identifiers, session logs, audit records, system activity logs, API request logs, and user interaction analytics.",
          "Where integrations are enabled by the customer, the Platform may receive invoice-level information, shipment records, transporter details, accounting references, and GST workflow data from third-party ERP systems or enterprise software environments.",
          "The Company does not intentionally collect personal sensitive information unrelated to the operation of the E-Way Bill Platform.",
        ],
      },
      {
        heading: "Purpose of Data Processing",
        paragraphs: [
          "Information collected through the Platform is processed solely for legitimate business, operational, compliance, security, and technical purposes associated with E-Way Bill services.",
          "The Company may use collected information for E-Way Bill generation, transporter coordination, vehicle assignment updates, invoice synchronization, dashboard reporting, bulk EWB processing, compliance monitoring, system analytics, audit management, API integrations, customer support operations, fraud detection, technical troubleshooting, operational optimization, service improvement, account authentication, notification delivery, system monitoring, and regulatory compliance obligations.",
          "Information may additionally be processed to maintain platform security, prevent unauthorized activities, monitor suspicious behavior, investigate operational anomalies, and maintain service continuity.",
          "The Company does not sell customer operational data, GST information, or E-Way Bill transaction data to unrelated third parties.",
        ],
      },
      {
        heading: "Legal Basis for Processing",
        paragraphs: [
          "The Company processes information on the basis of contractual necessity, legitimate business interests, operational compliance requirements, customer-authorized integrations, regulatory obligations, and system security requirements.",
          "By using the Platform, the user authorizes the Company to process operational and transactional information required for the lawful functioning of E-Way Bill related workflows.",
          "Where legally required, users are responsible for obtaining necessary internal approvals, consents, or authorizations from their employees, vendors, transporters, contractors, or representatives before providing information through the Platform.",
        ],
      },
      {
        heading: "Data Sharing and Disclosure",
        paragraphs: [
          "Sharkship may disclose or transmit information only where operationally necessary for the delivery of E-Way Bill related services.",
          "Such disclosures may occur with GSTN systems, NIC E-Way Bill infrastructure, government-authorized APIs, cloud infrastructure providers, enterprise integration partners, cybersecurity vendors, technical support providers, legal advisors, regulatory authorities, or law enforcement agencies where disclosure is required under applicable law, legal process, judicial order, or governmental direction.",
          "The Company may additionally disclose information in connection with fraud prevention, security investigations, system abuse detection, operational incidents, legal claims, or enforcement of contractual rights.",
          "The Company does not commercially exploit, trade, lease, monetize, or resell customer shipment information, invoice data, transporter records, or E-Way Bill transaction information to unrelated third parties.",
        ],
      },
      {
        heading: "Data Security Framework",
        paragraphs: [
          "The Company maintains commercially reasonable technical and organizational safeguards intended to protect information processed through the Platform.",
          "Such measures may include encrypted communication channels, SSL-based security protocols, secure server infrastructure, role-based access management, account authentication controls, session management systems, firewall protections, audit logging, activity monitoring systems, data access restrictions, vulnerability monitoring, backup systems, and infrastructure-level security controls.",
          "Although the Company adopts commercially accepted security protocols and infrastructure safeguards, no electronic platform, cloud environment, communication network, or internet transmission mechanism can guarantee absolute operational security or uninterrupted protection against evolving cybersecurity risks.",
          "Users acknowledge and accept the inherent risks associated with internet-based data transmission and cloud infrastructure environments.",
        ],
      },
      {
        heading: "User Responsibilities",
        paragraphs: [
          "Users shall remain solely responsible for ensuring the accuracy, legality, completeness, authenticity, and regulatory validity of all invoices, GST records, transporter details, shipment information, and operational data submitted through the Platform.",
          "Users are responsible for maintaining the confidentiality of login credentials, passwords, OTP access, API tokens, integration credentials, and internal access permissions.",
          "Users shall ensure that transporter information, vehicle details, invoice data, GST records, and E-Way Bill information submitted through the Platform remain accurate and compliant with applicable laws.",
          "The Company shall not be liable for operational losses, penalties, shipment delays, tax disputes, compliance actions, or enforcement proceedings arising from incorrect, incomplete, misleading, unauthorized, or fraudulent information submitted by users.",
        ],
      },
      {
        heading: "Data Retention",
        paragraphs: [
          "The Company may retain operational records, audit logs, E-Way Bill transaction records, invoice references, API activity records, support communications, and associated operational information for periods considered necessary for compliance, audit management, operational continuity, dispute resolution, fraud prevention, regulatory obligations, legal defense, analytics, or customer support.",
          "Retention timelines may vary depending on applicable laws, contractual obligations, operational requirements, or government regulations.",
          "The Company reserves the right to retain anonymized or aggregated operational analytics data for internal business analysis and system improvement purposes.",
        ],
      },
      {
        heading: "Cross-System Integrations",
        paragraphs: [
          "The Platform may support integrations with ERP systems, transport management systems, accounting software, enterprise databases, API aggregators, and third-party workflow environments.",
          "Users acknowledge that external integrations may involve independent systems operated by third parties beyond the operational control of Sharkship.",
          "The Company shall not be liable for interruptions, delays, errors, data mismatches, API failures, synchronization failures, or operational disruptions arising from third-party software environments, government infrastructure, internet connectivity issues, or external integration dependencies.",
        ],
      },
      {
        heading: "Intellectual Property and Data Ownership",
        paragraphs: [
          `The Platform, including its software architecture, dashboards, APIs, user interfaces, reporting systems, workflow structures, operational logic, trademarks, branding elements, visual layouts, documentation, and proprietary technologies remain the exclusive intellectual property of ${LEGAL_COMPANY_LEGAL}.`,
          "Customers retain ownership over their underlying invoice data, GST information, and operational shipment records submitted through the Platform.",
          "Nothing under this Policy Document shall be interpreted as transferring ownership rights of the Platform or proprietary systems to users.",
        ],
      },
      {
        heading: "Limitation of Liability",
        paragraphs: [
          "The Platform functions strictly as a technology facilitation and workflow management system intended to support E-Way Bill processing, GST logistics compliance, operational coordination, and enterprise-level transportation documentation activities.",
          "The Company does not guarantee uninterrupted availability, error-free operation, continuous API functionality, government portal uptime, or uninterrupted access to third-party integrations.",
          "Sharkship shall not be liable for direct, indirect, incidental, consequential, regulatory, operational, commercial, or financial losses arising from government portal failures, GST system downtime, E-Way Bill rejection, shipment detention, incorrect user submissions, tax disputes, invoice mismatches, transporter disputes, internet failures, or unauthorized access caused by user negligence.",
          "To the maximum extent permitted under applicable law, the aggregate liability of the Company shall not exceed the fees paid by the customer for the specific services giving rise to the claim.",
        ],
      },
      {
        heading: "Policy Modifications",
        paragraphs: [
          "The Company reserves the right to amend, modify, update, revise, or replace this Privacy Policy periodically to reflect changes in operational practices, legal obligations, regulatory requirements, infrastructure architecture, or platform functionality.",
          "Updated versions shall become effective upon publication on the official Platform or website.",
          "Continued use of the Platform following publication of updated policies shall constitute acceptance of such revisions.",
        ],
      },
    ],
  },
  {
    id: "mobile-app-privacy-policy",
    title: "SECTION II – PRIVACY POLICY (MOBILE APPLICATIONS)",
    content: [
      {
        heading: "Sharkship eWayBill Mobile App",
        paragraphs: [
          { lead: "Effective date:", text: MOBILE_APP_POLICY_EFFECTIVE_DATE },
          { lead: "Last updated:", text: MOBILE_APP_POLICY_LAST_UPDATED },
          {
            lead: "Operated by:",
            text: `${LEGAL_COMPANY_LEGAL} ("Sharkship", "we", "our", "us")`,
          },
          { lead: "Website:", text: LEGAL_WEBSITE },
          { lead: "Support and privacy contact:", text: LEGAL_SUPPORT_EMAIL },
        ],
      },
      {
        heading: "1. About this policy",
        paragraphs: [
          'This Privacy Policy explains what personal data the Sharkship eWayBill mobile app (the "App") collects, why we collect it, who we share it with, how long we keep it, and the choices and rights you have. It applies to the App on Android and iOS.',
          "The App is a companion to the Sharkship E-Way Bill platform for GST-registered businesses, transporters and logistics teams. The platform as a whole (including the web application and APIs) is also covered by our Privacy Policy, Terms & Conditions and Cookie Policy (Sections I, III and IV on this page). If anything in this section conflicts with those sections for the App, this section applies to the App.",
          "By creating an account or using the App you confirm that you have read this policy and consent to the processing described in it. If you do not agree, please do not use the App.",
        ],
      },
      {
        heading: "2. Information we collect",
        paragraphs: [
          { subheading: "2.1 Information you give us" },
          {
            table: {
              columns: ["What", "When and why"],
              rows: [
                [
                  "Account and identity details: name, email address, mobile number, company name, GSTIN, and your role in your organisation",
                  "When you register or sign in, and when you edit your profile. Used to create and run your account and to identify your organisation.",
                ],
                [
                  "One-time passwords (OTPs) sent to your mobile number or email",
                  "Used only to verify that you own that number or email, and to sign you in.",
                ],
                [
                  "E-Way Bill portal (API) credentials: the E-Way Bill API username and password for your GSTIN",
                  "Entered during registration. We send them over an encrypted connection to our servers to verify them and to fetch your GST details, and we later use them to act on the E-Way Bill system on your instruction (for example, generating or updating an e-way bill). The App itself does not keep your portal password on your device after registration.",
                ],
                [
                  "E-way bill and shipment data: consignor and consignee GSTINs, names and addresses, invoice numbers, dates and values, product descriptions and HSN codes, quantities, transporter IDs, vehicle numbers, distances, routes, e-way bill and consolidated e-way bill numbers, multi-vehicle and Part-B details, delivery status",
                  "When you create, extend, cancel, update, consolidate or look up e-way bills. Used to carry out those actions and to show your dashboards and lists.",
                ],
                [
                  "Warehouse details: warehouse names and addresses",
                  "When you add or edit warehouses.",
                ],
                [
                  "Profile photo (optional)",
                  "If you choose to add or change your profile picture. The photo is resized on your device (up to 800 × 800 pixels) before it is uploaded.",
                ],
                [
                  "Messages to us",
                  "If you email or call us from the Contact Us screen, we keep that correspondence to help you. The App only opens your email or phone app; it does not send the message itself.",
                ],
              ],
            },
          },
          { subheading: "2.2 Information we get from other systems" },
          "When you provide your GSTIN and E-Way Bill API credentials, we receive business details linked to that GSTIN (such as legal and trade name, address, state and registration status) from the GST / E-Way Bill systems operated by the Government of India and its authorised service providers. We also receive status updates for e-way bills you manage.",
          { subheading: "2.3 Information collected automatically" },
          {
            lead: "Usage analytics.",
            text: "We use PostHog (see section 5) to understand how the App is used and to fix problems. PostHog receives:",
          },
          {
            list: [
              "your user ID, name, email address and mobile number (so we can recognise you across sessions and help you with support requests);",
              "app lifecycle events (installed, updated, opened, sent to background);",
              "the screens you visit and actions you take, such as signing in or out, opening dashboard cards, adding or creating an e-way bill (including the e-way bill number you type when adding an existing one, and any error message if it fails), creating a warehouse, and opening the profile, terms, privacy and contact screens;",
              "standard device and app properties that the analytics SDK attaches to events, such as operating system and version, device model, app version, language, screen size and network type, and your IP address as seen by PostHog's servers.",
            ],
          },
          "We have not turned on session replay (screen recording) and we do not use analytics for advertising.",
          {
            lead: "Technical and security logs.",
            text: "Our servers log API requests, timestamps, IP addresses, error details and account activity to keep the service secure and working.",
          },
          {
            lead: "App updates.",
            text: "The App can receive small code updates over the air through Shorebird. To check for an update, the App sends technical details such as the app's release version, platform and processor type; it does not send your personal data.",
          },
          {
            lead: "Fonts.",
            text: "The App downloads its text fonts from Google Fonts when needed. Google therefore receives your IP address and basic device information with that request, as it would for any internet request.",
          },
          { subheading: "2.4 Information stored on your device" },
          "To keep you signed in, the App stores the following in its private storage area on your device: your access token, user ID, name, email address, mobile number, GSTIN, role, profile-picture link, and the list of organisations linked to your number. This is deleted when you log out. Uninstalling the App also removes it. If you export a list to Excel, the file is saved to a location you choose on your device and stays there until you delete it.",
          { subheading: "2.5 What the App does not collect" },
          "The App does not collect or access your location, contacts, microphone, SMS messages, advertising ID, or your photo library as a whole (see section 3). It does not collect Aadhaar, PAN, driving-licence, bank, card or UPI information. Some of those items are collected only when you use other parts of the Sharkship platform, such as the web application, and are covered by the platform policy (Section I on this page).",
        ],
      },
      {
        heading: "3. Device permissions",
        paragraphs: [
          {
            table: {
              columns: ["Permission", "How the App uses it"],
              rows: [
                [
                  "Internet / network",
                  "To connect to Sharkship servers and the E-Way Bill system. The App also checks whether your device is online so that it can show a helpful message when it is not.",
                ],
                [
                  "Camera (optional)",
                  'Only if you choose "Take photo" when setting a profile picture. The App asks for permission at that moment. Photos are not taken in the background.',
                ],
                [
                  "Photos (optional)",
                  'If you choose "Gallery", the App opens your device\'s system photo picker. The App receives only the single image you select, not your whole library.',
                ],
                [
                  "Files",
                  "When you export to Excel, the App uses your device's file-save dialog so you choose where the file goes, and then offers to open it in another app.",
                ],
              ],
            },
          },
          "You can withdraw camera permission at any time in your device settings. The App will continue to work, but you will not be able to take a profile photo.",
        ],
      },
      {
        heading: "4. How we use your information",
        paragraphs: [
          "We use personal data to:",
          {
            list: [
              "create and secure your account, verify you by OTP, and keep you signed in;",
              "verify your E-Way Bill API credentials and GSTIN, and generate, update, extend, cancel, consolidate and track e-way bills on your instruction;",
              "show your dashboards, lists, warehouses and exports;",
              "provide customer support and respond to your requests;",
              "understand how the App is used, find and fix bugs, and improve it;",
              "detect and prevent fraud, misuse and security incidents;",
              "meet our legal, tax, audit and regulatory obligations and respond to lawful requests.",
            ],
          },
          "We rely on your consent (given when you register and use the App) and on the other lawful uses permitted by Indian law, such as performing the service you asked for, complying with the law and protecting against fraud. We do not use your data for automated decisions that have legal effect on you, and we do not use it to show you third-party advertising.",
        ],
      },
      {
        heading: "5. Who we share information with",
        paragraphs: [
          "We do not sell or rent your personal data. We share it only as follows.",
          {
            table: {
              columns: ["Recipient", "What they receive and why"],
              rows: [
                [
                  "Government E-Way Bill / GST systems (NIC, GSTN and authorised providers)",
                  "E-way bill details and your portal credentials, so that e-way bills can be generated and managed. These systems are run by the government and are governed by their own policies.",
                ],
                [
                  "PostHog Inc. (analytics, US cloud: us.i.posthog.com)",
                  "The analytics data described in section 2.3. PostHog acts on our behalf. See posthog.com/privacy.",
                ],
                [
                  "Cloud hosting providers",
                  "Hosting and storage of the data you submit, so the service can run.",
                ],
                [
                  "Shorebird",
                  "App release and platform details to deliver app updates (section 2.3). No personal data.",
                ],
                [
                  "Google (Google Fonts)",
                  "Your IP address and basic device information when fonts are downloaded.",
                ],
                [
                  "Other users in your organisation",
                  "If your account belongs to an organisation, other authorised users there may see the e-way bills, warehouses and activity of that organisation according to their role.",
                ],
                [
                  "Professional advisers, auditors and insurers",
                  "Where needed to protect our legal rights or run our business, under confidentiality duties.",
                ],
                [
                  "Authorities",
                  "Courts, tax or regulatory bodies and law enforcement, where the law or a valid legal order requires it.",
                ],
                [
                  "A successor business",
                  "If Sharkship is involved in a merger, acquisition or sale of assets, your data may transfer to the new owner, who must honour this policy.",
                ],
              ],
            },
          },
        ],
      },
      {
        heading: "6. Where your data is processed",
        paragraphs: [
          "Sharkship's data is hosted with our cloud hosting providers. Our analytics provider, PostHog, stores data in the United States. Your data may therefore be processed outside India. We use providers that apply appropriate security measures, and we transfer data only where Indian law permits.",
        ],
      },
      {
        heading: "7. How long we keep your data",
        paragraphs: [
          {
            list: [
              "Account details are kept while your account is active and are deleted within 30 days of a verified deletion request (section 9).",
              "E-way bill and invoice-related records are kept for the period required under GST, tax and audit rules, because businesses must keep such records and because they may be needed to resolve disputes.",
              "Server and security logs are kept only for as long as needed to keep the service secure and working.",
              "Analytics data is kept in PostHog only for as long as needed to understand and improve the App.",
              "Profile photos are deleted with your account.",
            ],
          },
          "After these periods we delete the data or make it anonymous. We may keep anonymised or aggregated information that cannot identify you. Some records must be kept by law even after you delete your account.",
        ],
      },
      {
        heading: "8. Your rights and choices",
        paragraphs: [
          "Under Indian law, including the Digital Personal Data Protection Act, 2023 as it comes into force, you can:",
          {
            list: [
              "Access the personal data we hold about you and a summary of how it is used;",
              "Correct or update inaccurate or incomplete data (you can edit your name from the Profile screen, or write to us for other fields);",
              "Ask us to erase your personal data (see section 9);",
              "Withdraw consent for processing that depends on your consent, such as analytics, by writing to us. Withdrawing consent for processing that is essential to the service may mean we can no longer provide the service;",
              "Nominate another person to exercise your rights if you die or become unable to do so;",
              "Complain to us (section 12) and, if you are not satisfied, to the Data Protection Board of India once it is operational.",
            ],
          },
          `To use these rights, email ${LEGAL_SUPPORT_EMAIL} from the email address registered on your account. We may ask you to confirm your identity before we act, and we will reply within the period in section 12.`,
        ],
      },
      {
        heading: "9. Deleting your account and data",
        paragraphs: [
          "You can ask us to delete your Sharkship account and the personal data linked to it at any time.",
          {
            ordered: true,
            list: [
              `Email ${LEGAL_SUPPORT_EMAIL} from your registered email address with the subject line "Account deletion request" and mention the mobile number and GSTIN on your account.`,
              "We will confirm your identity and acknowledge your request within 3 working days.",
              "We will delete or anonymise your account within 30 days, subject to the exceptions below, and confirm by email.",
            ],
          },
          {
            lead: "What is deleted:",
            text: "your profile (name, email, mobile number, profile photo), your sign-in access, and analytics data linked to your user ID.",
          },
          {
            lead: "What we may keep:",
            text: "e-way bill and invoice-related records and audit logs that we are required or entitled to keep under GST, tax, audit or other laws, or that are needed to resolve a dispute, for the period in section 7. These are no longer used for anything else.",
          },
          "If you only want to remove the data stored on your device, log out from the Profile screen or uninstall the App. Logging out does not delete your account.",
        ],
      },
      {
        heading: "10. Security",
        paragraphs: [
          "We protect your data with measures that include encrypted connections (HTTPS) between the App and our servers, OTP-based sign-in, access tokens that are cleared from your device when you log out, role-based access within organisations, and restricted access to our systems. You can help by keeping your phone locked, never sharing OTPs, passwords or API credentials, and logging out on shared devices.",
          "No system is completely secure. If a personal data breach affects you, we will notify you and the authorities as the law requires.",
        ],
      },
      {
        heading: "11. Children",
        paragraphs: [
          "The App is built for businesses and is not meant for anyone under 18. We do not knowingly collect data from children. If you think a child has given us personal data, contact us and we will delete it.",
        ],
      },
      {
        heading: "12. Contact and Grievance Officer",
        paragraphs: [
          "For privacy questions, requests or complaints, contact our Grievance Officer:",
          { lead: "Email:", text: LEGAL_SUPPORT_EMAIL },
          {
            lead: "Address:",
            text: `${LEGAL_COMPANY_LEGAL}, ${LEGAL_OFFICE_ADDRESS}`,
          },
          "We will acknowledge complaints within 48 hours and aim to resolve them within 30 days of receiving them.",
        ],
      },
      {
        heading: "13. Changes to this policy",
        paragraphs: [
          'We may update this policy when the App, our practices or the law change. We will post the new version at this address with a new "Last updated" date and, for material changes, tell you in the App or by email. If you keep using the App after a change takes effect, that means you accept the updated policy, unless the law requires us to ask for your consent again.',
        ],
      },
    ],
  },
  {
    id: "terms-conditions",
    title: "SECTION III – TERMS & CONDITIONS",
    content: [
      {
        heading: "Acceptance of Terms",
        paragraphs: [
          "These Terms & Conditions govern access to and use of the Sharkship E-Way Bill Platform.",
          "By registering, integrating, accessing, or using the Platform, the user agrees to be legally bound by these Terms.",
          "If a user does not agree with these Terms, such user must discontinue use of the Platform immediately.",
        ],
      },
      {
        heading: "Nature of Services",
        paragraphs: [
          "The Platform provides technology-enabled E-Way Bill workflow management solutions intended for GST-related logistics and transportation compliance activities.",
          "The Company's services may include E-Way Bill generation, transporter assignment, invoice synchronization, API integrations, movement tracking, dashboard reporting, compliance notifications, bulk EWB operations, analytics, and workflow automation.",
          "The Company does not independently verify the authenticity, commercial validity, ownership rights, tax accuracy, transporter credentials, shipment contents, invoice legitimacy, or regulatory correctness of user-provided information submitted through the Platform.",
          "The Company does not provide legal, taxation, accounting, or financial advisory services. Users are advised to independently consult qualified professionals regarding statutory compliance obligations, GST applicability, taxation matters, or regulatory interpretation requirements.",
        ],
      },
      {
        heading: "User Eligibility",
        paragraphs: [
          "Users accessing the Platform represent and warrant that they possess the legal authority, operational authorization, and lawful rights necessary to use the services.",
          "Users shall ensure that all registrations, GST credentials, transporter details, invoice records, and operational information submitted through the Platform remain accurate and legally compliant.",
          "Corporate users shall remain responsible for activities performed by their employees, contractors, agents, representatives, and authorized users operating under their accounts.",
        ],
      },
      {
        heading: "Account Registration and Security",
        paragraphs: [
          "Users may be required to create operational accounts, authenticate access credentials, verify mobile numbers, and configure organizational permissions.",
          "Users are solely responsible for safeguarding passwords, OTP access, authentication credentials, API keys, integration tokens, and access permissions.",
          "The Company reserves the right to suspend, restrict, investigate, or terminate accounts where unauthorized access, suspicious activities, misuse, security threats, or policy violations are detected.",
        ],
      },
      {
        heading: "Compliance Obligations",
        paragraphs: [
          "Users acknowledge that E-Way Bill generation and GST compliance activities are governed by applicable tax laws, transportation regulations, and governmental requirements.",
          "Users remain solely responsible for ensuring compliance with GST regulations, E-Way Bill rules, invoice accuracy, transporter compliance requirements, documentation obligations, and movement validity requirements.",
          "The Company acts solely as a technology platform provider and does not assume responsibility for user compliance failures.",
        ],
      },
      {
        heading: "Restrictions on Use",
        paragraphs: [
          "Users shall not engage in activities involving fraudulent invoice generation, unauthorized transporter usage, forged documentation, tax evasion practices, system abuse, credential misuse, API manipulation, unauthorized automation, cybersecurity attacks, data scraping, reverse engineering, or unlawful access attempts.",
          "Users shall not use the Platform for activities inconsistent with applicable laws, regulatory requirements, public policy, or governmental compliance frameworks.",
          "The Company reserves the right to investigate suspicious activities and cooperate with regulatory or law enforcement authorities where legally required.",
        ],
      },
      {
        heading: "Subscription and Commercial Terms",
        paragraphs: [
          "Certain services, integrations, dashboards, APIs, or enterprise workflows may operate on subscription-based pricing structures.",
          "Commercial pricing, feature access, usage limitations, integration capacity, support coverage, and billing structures may vary depending on customer plans, commercial agreements, or enterprise arrangements.",
          "Unless otherwise specified in writing, payments made to the Company shall remain non-refundable.",
          "The Company reserves the right to revise pricing structures, operational plans, or subscription features periodically.",
        ],
      },
      {
        heading: "Service Availability",
        paragraphs: [
          "The Company shall use commercially reasonable efforts to maintain operational availability of the Platform.",
          "However, uninterrupted availability cannot be guaranteed due to scheduled maintenance, infrastructure upgrades, cybersecurity incidents, external integration dependencies, internet failures, force majeure events, or government portal interruptions.",
          "Users acknowledge that services dependent upon GSTN systems, NIC infrastructure, government APIs, telecom networks, cloud infrastructure, or internet service providers may experience delays, interruptions, authentication failures, or temporary downtime beyond the operational control of the Company.",
        ],
      },
      {
        heading: "Suspension and Termination",
        paragraphs: [
          "The Company reserves the right to take temporary or permanent corrective actions where system abuse, unauthorized access attempts, suspicious API behavior, fraudulent invoice activity, regulatory non-compliance, payment defaults, infrastructure threats, cybersecurity incidents, or misuse of E-Way Bill workflows are identified.",
          "The Company reserves the right to suspend, restrict, disable, investigate, or terminate user access where fraud, misuse, policy violations, suspicious activities, cybersecurity risks, regulatory concerns, payment defaults, or operational threats are identified.",
          "Termination or suspension may occur without prior notice where immediate action is necessary to protect system integrity, infrastructure security, legal compliance, or operational continuity.",
        ],
      },
      {
        heading: "Disclaimer of Warranties",
        paragraphs: [
          'The Platform, APIs, integrations, operational dashboards, and associated digital services are provided strictly on an "as-is" and "as-available" basis without any representation of uninterrupted availability or guaranteed operational continuity.',
          "The Company disclaims all warranties, representations, and guarantees, whether express, implied, statutory, or otherwise, including warranties relating to uninterrupted availability, merchantability, fitness for a particular purpose, non-infringement, operational continuity, data accuracy, or error-free functionality.",
          "Users acknowledge and agree that operational reliance on the Platform, including automated workflows, API-based integrations, and external system dependencies, shall remain at the user's independent commercial and compliance risk.",
        ],
      },
      {
        heading: "Indemnification",
        paragraphs: [
          `Users agree to indemnify, defend, and hold harmless ${LEGAL_COMPANY_LEGAL}, its directors, officers, employees, affiliates, consultants, infrastructure providers, and representatives against claims, liabilities, losses, penalties, damages, expenses, or legal proceedings arising from user misconduct, regulatory violations, fraudulent activities, data misuse, compliance failures, or unauthorized platform usage.`,
        ],
      },
      {
        heading: "Governing Law and Jurisdiction",
        paragraphs: [
          "These Terms shall be interpreted and enforced in accordance with the laws of India.",
          "Any dispute arising from or relating to the Platform, services, policies, commercial arrangements, or operational usage shall be subject to the exclusive jurisdiction of the competent courts located in Delhi, India.",
        ],
      },
      {
        heading: "Force Majeure",
        paragraphs: [
          "The Company shall not be held responsible for delays, interruptions, service failures, data transmission issues, operational disruptions, or inability to perform obligations resulting from events beyond reasonable control, including government restrictions, GSTN outages, NIC system downtime, cyber incidents, natural disasters, telecom failures, internet outages, infrastructure failures, labor disputes, regulatory changes, power disruptions, or force majeure events.",
        ],
      },
      {
        heading: "Grievance and Compliance Contact",
        paragraphs: [
          "Users may contact the designated compliance or grievance support team for concerns relating to data handling, account access, operational disputes, policy interpretation, or platform-related grievances.",
          `Official Website: ${LEGAL_WEBSITE}`,
          `Official Support Email: ${LEGAL_SUPPORT_EMAIL}`,
        ],
      },
    ],
  },
  {
    id: "cookie-policy",
    title: "SECTION IV – COOKIE POLICY",
    content: [
      {
        heading: "Introduction to Cookies",
        paragraphs: [
          "The Sharkship Platform may use cookies, session identifiers, local storage technologies, analytics scripts, and related tracking mechanisms to support authentication, operational continuity, system optimization, security management, and user experience enhancement.",
          "Cookies are small data files stored on user devices that assist in maintaining session continuity, remembering operational preferences, monitoring system performance, and improving platform functionality.",
        ],
      },
      {
        heading: "Operational Use of Cookies",
        paragraphs: [
          "Cookies and related technologies may be used to maintain authenticated sessions, prevent unauthorized access, monitor user activity, analyze traffic patterns, improve dashboard performance, optimize system responsiveness, maintain operational continuity, and support infrastructure security.",
          "The Company may additionally use cookies for analytics, troubleshooting, infrastructure diagnostics, feature optimization, and fraud prevention activities.",
        ],
      },
      {
        heading: "Third-Party Technologies",
        paragraphs: [
          "Certain analytics tools, infrastructure services, monitoring systems, cloud providers, or embedded integrations may independently utilize cookies or related tracking technologies.",
          "Such third-party technologies remain governed by their respective policies and operational frameworks.",
          "The Company does not exercise direct operational control over third-party cookie policies.",
        ],
      },
      {
        heading: "Cookie Controls",
        paragraphs: [
          "Users may configure browser settings to reject, disable, restrict, or delete cookies.",
          "However, disabling cookies may affect authentication continuity, dashboard functionality, operational workflows, session management, or overall platform performance.",
          "By continuing to browse, access, or use the Platform, users consent to the use of cookies and related technologies in accordance with this Cookie Policy unless restricted through browser or device settings.",
        ],
      },
    ],
  },
  {
    id: "general-provisions",
    title: "SECTION V – GENERAL PROVISIONS",
    content: [
      {
        heading: "Severability",
        paragraphs: [
          "If any provision under this Policy Document is determined to be invalid, unlawful, unenforceable, or inconsistent with applicable law, the remaining provisions shall continue in full force and effect.",
        ],
      },
      {
        heading: "Entire Agreement",
        paragraphs: [
          "This Policy Document constitutes the complete understanding between the Company and users regarding the use of the Platform unless supplemented by separate enterprise agreements, commercial contracts, API agreements, or written service arrangements.",
        ],
      },
      {
        heading: "Contact Information",
        paragraphs: [
          `For legal, compliance, operational, customer support, grievance handling, policy-related communication, or regulatory coordination associated with the Sharkship E-Way Bill Platform, users may contact:`,
          LEGAL_COMPANY_LEGAL,
          `Email: ${LEGAL_SUPPORT_EMAIL}`,
          `For operational support, legal communication, compliance coordination, or policy-related inquiries associated with the Sharkship E-Way Bill Platform, users may contact the Company through the official communication channels mentioned above. The official E-Way Bill platform is accessible through ${LEGAL_WEBSITE}.`,
          `Website: ${LEGAL_WEBSITE}`,
        ],
      },
      {
        heading: "Final Acknowledgement",
        paragraphs: [
          "This Policy Framework has been prepared to establish a legally aligned, operationally structured, and compliance-oriented governance mechanism for the use of the Sharkship E-Way Bill Platform.",
          "The document is intended to support enterprise onboarding, commercial deployment, operational transparency, GST workflow governance, and responsible handling of E-Way Bill related business information.",
          "By accessing, registering, integrating, browsing, or continuing to use the Sharkship E-Way Bill Platform, users expressly acknowledge that they have reviewed, understood, and accepted this Privacy Policy, Terms & Conditions, and Cookie Policy in their entirety.",
          "Users further acknowledge that the Platform functions as a technology-enabled E-Way Bill workflow management system intended to facilitate GST transportation documentation, shipment movement coordination, invoice-linked compliance processing, and related enterprise workflow activities.",
          "Continued access to or use of the Platform shall constitute ongoing acceptance of all legal obligations, operational responsibilities, compliance requirements, and contractual conditions contained within this Policy Framework.",
          "The user further acknowledges that continued use of the Platform constitutes ongoing acceptance of all operational, legal, compliance, and contractual obligations contained herein.",
        ],
      },
    ],
  },
];

export const policyTocItems = policySections.map((section) => ({
  id: section.id,
  title: section.title,
}));
