import { Practical } from '../types/practical';

export const PRACTICALS: Practical[] = [
  {
    id: 1,
    numberLabel: 'Practical No. 1',
    title: 'Study and Comparison of Major Cloud Service Providers and Cloud Service Models',
    manualSubtitle: 'Practical No. 1 – Comparative Study of Cloud Providers and Service Models',
    shortDescription:
      'Compare AWS, Microsoft Azure, and GCP across IaaS, PaaS, and SaaS models, monthly cost estimates, and key selection criteria using the CampusConnect case study.',
    txtFilename: 'Practical_01_Cloud_Service_Providers.txt',
    keywords: [
      'AWS',
      'Microsoft Azure',
      'GCP',
      'Google Cloud Platform',
      'IaaS',
      'PaaS',
      'SaaS',
      'CampusConnect',
      'cost comparison',
      'Entra ID',
      'App Service',
      'EC2',
      'Compute Engine',
    ],
    sections: [
      {
        id: 'p1-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To compare AWS, Microsoft Azure and GCP in relation to service models, suitable services, management responsibility and estimated cost.',
          },
        ],
      },
      {
        id: 'p1-case',
        category: 'requirements',
        title: 'Case Summary: CampusConnect',
        copyLabel: 'Copy Case Summary',
        blocks: [
          {
            type: 'paragraph',
            text: 'A student-support portal for ~2,000 students: notices, student requests, document uploads and a faculty dashboard. Demand peaks during admissions and exams, records must be secure, spending must be predictable, and the small IT team prefers managed services.',
          },
        ],
      },
      {
        id: 'p1-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Open a web browser and review the CampusConnect case requirements: ~2,000 students, seasonal admission/exam traffic spikes, secure records, predictable monthly budget, and a small IT team.',
              },
              {
                num: '2',
                text: 'Open the official service documentation portals for AWS (aws.amazon.com/ec2, docs.aws.amazon.com), Microsoft Azure (learn.microsoft.com/azure), and Google Cloud Platform (cloud.google.com/docs) to identify equivalent IaaS, PaaS, SaaS, and identity/security services.',
              },
              {
                num: '3',
                text: 'Record the provider services, identity features, and source URLs in Observation Table A: Provider and Service Comparison.',
              },
              {
                num: '4',
                text: 'Open each provider pricing listing/calculator (AWS Asia Pacific Mumbai, Azure Central India, GCP Mumbai asia-south1), select a 2 vCPU / 4 GB Linux VM running 730 hours/month with 50–64 GB SSD storage, and record the indicative monthly costs and exclusions in Observation Table B.',
              },
              {
                num: '5',
                text: 'Compare AWS, Azure, and GCP across Ease of management, Scalability, Security features, Service fit, and Estimated cost in the Comparison on Key Criteria table.',
              },
              {
                num: '6',
                text: 'Write the CampusConnect cloud provider and service model recommendation and answer the case-based observation questions.',
              },
            ],
          },
        ],
      },
      {
        id: 'p1-observation',
        category: 'observation',
        title: 'Observation Tables & Key Criteria Comparison',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            title: 'Observation Table A: Provider and Service Comparison',
            headers: [
              'Provider',
              'IaaS service',
              'PaaS service',
              'Relevant SaaS service',
              'Useful security / identity feature',
              'Evidence URL / source',
            ],
            rows: [
              [
                'AWS',
                'EC2',
                'Elastic Beanstalk',
                'Amazon WorkDocs / Amazon Connect (or Microsoft 365 / Google Workspace for notices and email)',
                'IAM, Amazon Cognito, KMS, Security Groups',
                'aws.amazon.com/ec2 ; docs.aws.amazon.com (accessed: 21 Oct 2026)',
              ],
              [
                'Microsoft Azure',
                'Azure Virtual Machines',
                'Azure App Service',
                'Microsoft 365 (Teams, SharePoint)',
                'Microsoft Entra ID (SSO, MFA, RBAC), Key Vault',
                'learn.microsoft.com/azure ; azure.microsoft.com/pricing (accessed: 21 Oct 2026)',
              ],
              [
                'Google Cloud Platform',
                'Compute Engine',
                'App Engine / Cloud Run',
                'Google Workspace (Gmail, Drive, Classroom)',
                'Cloud IAM, Identity Platform, Cloud KMS',
                'cloud.google.com/docs ; cloud.google.com/pricing (accessed: 21 Oct 2026)',
              ],
            ],
          },
          {
            type: 'table',
            title: 'Observation Table B: Cost Comparison (indicative, 1 month)',
            headers: [
              'Provider',
              'Region',
              'Workload assumptions',
              'Estimated monthly cost',
              'Items excluded / assumptions',
            ],
            rows: [
              [
                'AWS',
                'Asia Pacific (Mumbai)',
                '1 × t3.medium (2 vCPU, 4 GB), Linux, 730 hrs, 50 GB gp3',
                '≈ USD 37 (VM ≈ 32.7 at $0.0448/hr + disk ≈ 4–5)',
                'Data transfer out, backups/snapshots, load balancer, taxes, support plan',
              ],
              [
                'Azure',
                'Central India',
                '1 × B2s (2 vCPU, 4 GB), Linux, 730 hrs, 64 GB managed SSD',
                '≈ USD 38 (VM ≈ 32.7 at $0.0448/hr + disk ≈ 5)',
                'Bandwidth, backup, public IP, load balancer, taxes, support plan',
              ],
              [
                'GCP',
                'Mumbai (asia-south1)',
                '1 × e2-medium (2 vCPU shared, 4 GB), Linux, 730 hrs, 50 GB balanced PD',
                '≈ USD 35 (VM ≈ 29.4 at $0.0402/hr + disk ≈ 5–6)',
                'Egress, snapshots, load balancer, taxes; sustained-use discount not counted',
              ],
            ],
            footerNote:
              'Rates checked 21 Oct 2026 against published rate listings (DoiT/Holori for AWS, Azure Retail Prices data for Azure, gcloud-compute.com for GCP); disk figures are approximations.',
          },
          {
            type: 'paragraph',
            text: 'All three are within roughly 10% of each other, so price alone does not separate them.',
          },
          {
            type: 'table',
            title: 'Comparison on Key Criteria',
            headers: ['Criterion', 'AWS', 'Azure', 'GCP'],
            rows: [
              [
                'Ease of management',
                'Very broad catalogue; steeper learning curve',
                'Familiar portal; strong fit if the college already uses Microsoft 365',
                'Clean console; simpler service set',
              ],
              [
                'Scalability',
                'Mature autoscaling',
                'VM scale sets, App Service autoscale',
                'Managed instance groups, Cloud Run scales to zero',
              ],
              [
                'Security features',
                'Most granular IAM; large compliance coverage',
                'Entra ID integration is a major strength',
                'Strong default encryption, simple IAM',
              ],
              [
                'Service fit',
                'Excellent',
                'Excellent for education/Microsoft environments',
                'Good, especially for containers and Workspace',
              ],
              ['Estimated cost', 'Mid', 'Mid', 'Slightly lowest'],
            ],
          },
        ],
      },
      {
        id: 'p1-recommendation',
        category: 'results',
        title: 'Recommendation (≈180 words)',
        copyLabel: 'Copy Recommendation',
        blocks: [
          {
            type: 'paragraph',
            text: 'For CampusConnect I recommend Microsoft Azure using the PaaS model (Azure App Service with Azure SQL Database and Blob Storage). First, the college has a small IT team, and PaaS removes operating-system patching, runtime updates and most capacity management, so staff focus on content and access rules. Second, Microsoft Entra ID gives single sign-on, multi-factor authentication and role-based access for students and faculty, which directly meets the secure-access requirement and is often already available in colleges through Microsoft 365. Third, App Service autoscaling handles admission and exam peaks while a spending budget and alerts keep monthly cost predictable. Fourth, the three providers are within about 10% on cost, so service fit and operational effort should decide. AWS or GCP would also work; if the college already uses Google Workspace, GCP with Cloud Run is an equally defensible choice. Final figures must be confirmed with each provider’s calculator on the date of submission.',
          },
        ],
      },
      {
        id: 'p1-viva',
        category: 'viva',
        title: 'Case-Based Observation Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              {
                num: '6',
                question: 'Which service model best suits a college with a small IT team?',
                answer:
                  'PaaS. The provider manages the OS, patching, runtime and scaling, leaving the team to manage only code, configuration and data. IaaS demands more administration effort; SaaS gives little customisation for a custom portal.',
              },
              {
                num: '7',
                question: 'Which workload characteristics change the monthly cost?',
                answer:
                  'VM size and count; hours running (24×7 vs scheduled); storage volume and type; backup retention; outbound data transfer (document downloads); database tier; load balancer and public IPs; region; reserved vs on-demand pricing; and traffic peaks during admissions and exams.',
              },
              {
                num: '8',
                question: 'IaaS, PaaS or SaaS for each component?',
                bullets: [
                  {
                    lead: 'Document storage',
                    text: 'PaaS-style managed object storage (Blob/S3/Cloud Storage) – durable, cheap, access-controlled, no server to manage.',
                  },
                  {
                    lead: 'Student login',
                    text: 'Managed identity service (Entra ID / Cognito / Identity Platform) – a PaaS/SaaS-like service; building your own login on a VM is a security risk.',
                  },
                  {
                    lead: 'Public-facing portal',
                    text: 'PaaS (App Service / Elastic Beanstalk / App Engine) – autoscaling and minimal admin. IaaS only if the application has unusual OS needs.',
                  },
                ],
              },
              {
                num: '9',
                question: 'Two risks of choosing on lowest price alone.',
                answer:
                  '(a) Hidden costs and poor fit – egress, support, backup and licensing charges can erase the saving, and a cheaper service may lack needed features such as identity integration. (b) Lock-in and skills gap – a provider the team cannot operate well leads to misconfiguration, security gaps and higher long-term cost; migration later is expensive.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    numberLabel: 'Practical No. 2',
    title: 'Cloud Readiness Assessment and Enterprise Cloud Planning Exercise',
    manualSubtitle: 'Practical No. 2 – Cloud Readiness Assessment and Migration Roadmap',
    shortDescription:
      'Assess enterprise cloud readiness, classify workloads using the 6 Rs, score readiness dimensions, build a phased roadmap, and evaluate migration risks.',
    txtFilename: 'Practical_02_Cloud_Readiness_Assessment.txt',
    keywords: [
      'cloud readiness',
      '6 Rs',
      'Retain',
      'Rehost',
      'Replatform',
      'Repurchase',
      'Retire',
      'workload inventory',
      'scorecard',
      'phased roadmap',
      'risk register',
      'XYZ Retail',
      'RTO',
      'RPO',
    ],
    sections: [
      {
        id: 'p2-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To assess readiness for cloud adoption, classify workloads with the 6 Rs, identify risks and prepare a phased roadmap.',
          },
        ],
      },
      {
        id: 'p2-goals',
        category: 'requirements',
        title: 'Business Goals and Constraints (Task 10)',
        copyLabel: 'Copy Requirements',
        blocks: [
          {
            type: 'paragraph',
            leadLabel: 'Goals',
            text: 'better availability, improved recovery, controlled spending, handle festival-sale peaks.',
          },
          {
            type: 'paragraph',
            leadLabel: 'Constraints',
            text: 'billing outage cannot be long; legacy billing app with unconfirmed vendor support; limited cloud skills; weekly manual backups only; customer and transaction data must be protected; hardware replacement is costly.',
          },
        ],
      },
      {
        id: 'p2-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Open the XYZ Retail enterprise case brief and list all business goals and operational constraints (Task 10).',
              },
              {
                num: '2',
                text: 'Inventory every current workload/asset (Billing application, MySQL database, Invoice file server, Public website, Old unused reporting tool), note its issues and criticality, and classify each using the 6 R strategies (Retain, Rehost, Replatform, Repurchase, Retire) in Task 11.',
              },
              {
                num: '3',
                text: 'Evaluate Business, Technical, Operational/skills, Security/compliance, and Financial/cost readiness on a 1–5 scale, calculate the overall average score (2.6 / 5), and document gaps in Observation Table A (Task 12).',
              },
              {
                num: '4',
                text: 'Build the four-phase adoption roadmap (1. Assess, 2. Plan and pilot, 3. Migrate, 4. Optimise and govern) with key activities, deliverables, and exit conditions in Observation Table B (Task 13).',
              },
              {
                num: '5',
                text: 'Identify technical, operational, security, and financial risks, assign Likelihood/Impact ratings, and define mitigations and owners in Observation Table C (Task 14).',
              },
              {
                num: '6',
                text: 'Draft the final phased Cloud Adoption Recommendation (Task 15) and complete all case-based observation questions.',
              },
            ],
          },
        ],
      },
      {
        id: 'p2-inventory',
        category: 'procedure',
        title: 'Workload Inventory (Task 11)',
        copyLabel: 'Copy Workload Inventory',
        blocks: [
          {
            type: 'table',
            headers: [
              'Workload / asset',
              'Current issue or dependency',
              'Criticality',
              'Initial 6 R option',
              'Reason / information still needed',
            ],
            rows: [
              [
                'Billing application',
                'Legacy; vendor compatibility not confirmed',
                'High',
                'Retain (short term), then Rehost after testing',
                'Cannot confirm OS support, so do not move blind. Need vendor statement, licence terms, dependency list, test result on a new OS. Rehost to a VM is the lowest-change path; later consider Repurchase (SaaS billing)',
              ],
              [
                'MySQL database',
                'Supports billing; weekly backups',
                'High',
                'Replatform',
                'Move to a managed MySQL service (RDS / Azure Database for MySQL / Cloud SQL) for automated backups and failover. Need MySQL version, size, and app compatibility',
              ],
              [
                'Invoice file server',
                'Access control and recovery need review',
                'Medium',
                'Replatform',
                'Move to cloud object storage or managed file share with versioning, encryption and role-based access. Need data volume and access patterns',
              ],
              [
                'Public website',
                'Mostly static; traffic rises during promotions',
                'Low/Medium',
                'Replatform (or Repurchase)',
                'Host on static hosting + CDN, which scales for promotions at low cost. Need CMS details',
              ],
              [
                'Old unused reporting tool',
                'Rarely used; owner not identified',
                'Low',
                'Retire (after owner check)',
                'No business owner. Confirm with stakeholders, archive its data, then decommission',
              ],
            ],
            footerNote:
              'Assumption: no workload is refactored now; the effort and risk are not justified for a five-store retailer.',
          },
        ],
      },
      {
        id: 'p2-observation',
        category: 'observation',
        title: 'Observation Tables: Readiness Scorecard, Roadmap & Risk Register',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            title: 'Observation Table A: Cloud Readiness Scorecard (Task 12)',
            headers: ['Dimension', 'Score (1–5)', 'Evidence from the case', 'Gap / action required'],
            rows: [
              [
                'Business readiness',
                '4',
                'Clear goals: availability, recovery, cost control; management supports change',
                'Approved budget and success metrics not stated; define them',
              ],
              [
                'Technical readiness',
                '2',
                'Legacy billing app, OS support unconfirmed; single server room; slow at peaks',
                'Application and dependency assessment; compatibility testing; network/bandwidth check (not stated)',
              ],
              [
                'Operational / skills readiness',
                '2',
                'IT team has limited cloud experience',
                'Training, certification, or a managed-service partner; runbooks',
              ],
              [
                'Security and compliance readiness',
                '2',
                'Customer and transaction data must be protected, but access control on file server needs review; no encryption or IAM details given',
                'Data classification, IAM design, encryption, audit logging; check applicable data-protection obligations',
              ],
              [
                'Financial / cost readiness',
                '3',
                'Wants controlled spending; hardware replacement is expensive, so cloud is attractive',
                'No cost baseline or cloud estimate; build TCO comparison and budget alerts',
              ],
              [
                'Overall assessment',
                '2.6 / 5 – Partially ready',
                'Strong business case but weak technical, skills and security readiness',
                'Proceed with assessment and a low-risk pilot, not a full migration. The score alone is not approval to migrate',
              ],
            ],
            footerNote: 'Average of (4+2+2+2+3)/5 = 2.6.',
          },
          {
            type: 'table',
            title: 'Observation Table B: Phased Adoption Roadmap (Task 13)',
            headers: ['Phase', 'Key activities', 'Deliverable / evidence', 'Exit condition'],
            rows: [
              [
                '1. Assess',
                'Inventory assets and dependencies; confirm billing vendor support; classify data; baseline current cost and performance; skills assessment',
                'Asset inventory, dependency map, readiness report, cost baseline',
                'Stakeholders approve scope, 6 R decisions and budget',
              ],
              [
                '2. Plan and pilot',
                'Select provider and region; design landing zone (IAM, network, tagging, budgets); train staff; pilot the public website and backups',
                'Architecture design, migration plan, successful pilot report',
                'Pilot meets performance, security and cost targets; rollback tested',
              ],
              [
                '3. Migrate',
                'Replicate database; move invoice storage; test billing app on cloud VM; cut over in a low-sales window; keep on-premises as fallback',
                'Migration runbook, test results, cutover log',
                'Billing works in cloud; data verified; agreed stabilisation period with no major incidents',
              ],
              [
                '4. Optimise and govern',
                'Right-size resources; set budget alerts; review access; monitor; test recovery; decommission old hardware and retired tools',
                'Monthly cost report, access review, DR test record',
                'KPIs met for 2–3 consecutive months; governance owners assigned',
              ],
            ],
          },
          {
            type: 'table',
            title: 'Observation Table C: Risk and Mitigation Register (Task 14)',
            headers: ['Risk', 'Likelihood', 'Impact', 'Mitigation / contingency', 'Owner'],
            rows: [
              [
                'Data exposure or unauthorised access',
                'M',
                'H',
                'Least-privilege IAM, MFA, encryption at rest and in transit, private storage by default, logging and periodic access review',
                'Security lead / IT manager',
              ],
              [
                'Billing downtime during migration',
                'M',
                'H',
                'Pilot first, rehearse cutover, migrate in a low-traffic window, keep on-premises system as fallback, defined rollback point',
                'Migration lead',
              ],
              [
                'Unexpected cloud charges',
                'M',
                'M',
                'Budgets and alerts, tagging, right-sizing, auto-shutdown for test systems, monthly cost review',
                'Finance / IT manager',
              ],
              [
                'Insufficient staff skills',
                'H',
                'M',
                'Training and certification, vendor or partner support during migration, documented runbooks',
                'IT manager',
              ],
              [
                'Backup or recovery failure',
                'M',
                'H',
                'Automated daily backups plus transaction-log backups, off-site copy, scheduled restore tests, documented RTO/RPO',
                'Operations lead',
              ],
              [
                'Billing app unsupported on new OS',
                'M',
                'H',
                'Obtain vendor confirmation, test in isolated environment, otherwise retain or repurchase',
                'Application owner',
              ],
            ],
          },
        ],
      },
      {
        id: 'p2-recommendation',
        category: 'results',
        title: 'Cloud Adoption Recommendation (Task 15)',
        copyLabel: 'Copy Recommendation',
        blocks: [
          {
            type: 'paragraph',
            text: 'XYZ Retail should adopt the cloud in phases rather than in one move. Start with backups and the public website, which give immediate benefits in recovery and festival-peak handling with little risk. Replatform the MySQL database and invoice storage to managed services for automated backup, encryption and role-based access. Treat the billing application carefully: confirm vendor support, test on a cloud VM, and rehost only when tests pass and a rollback exists. Retire the unused reporting tool after the owner check. This balances availability (managed services, redundancy), security (IAM, encryption, logging), cost (pay-per-use with budget alerts, no hardware refresh) and migration effort (minimal change, no early refactoring). Success should be measured by agreed indicators (see Q20), and the readiness gaps in skills and security must be closed before the billing cutover.',
          },
        ],
      },
      {
        id: 'p2-viva',
        category: 'viva',
        title: 'Case-Based Observation Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              {
                num: '16',
                question: 'Which workload should be piloted first, and why?',
                answer:
                  'The public website (with backups as a parallel quick win). It is low/medium criticality, mostly static, and sees seasonal traffic spikes, so it demonstrates cloud scaling and cost behaviour while a failure would not stop billing.',
              },
              {
                num: '17',
                question: 'Migrate the billing application immediately?',
                answer:
                  'No. Checks required: written vendor confirmation of supported OS and cloud/virtualisation; licence terms for cloud use; dependencies (database, printers, store connections, file shares); test run on a new OS in an isolated environment; performance and latency from the five stores; security and access review; rollback plan; and a cutover window outside festival sales.',
              },
              {
                num: '18',
                question: 'Backup and recovery improvements before migration.',
                answer:
                  'Replace weekly manual backups with automated daily (or more frequent) backups; add database transaction/binary-log backups; keep an off-site or cloud copy; encrypt backups; define RTO and RPO; write a recovery runbook; and perform a test restore. These also act as a fallback during migration.',
              },
              {
                num: '19',
                question: 'Workloads retained or retired.',
                answer:
                  'Retire: the old reporting tool, because it is rarely used and has no identified owner (confirm, archive data, decommission). Retain (for now): the billing application until vendor compatibility is confirmed, since moving it without evidence risks a long outage that management cannot tolerate.',
              },
              {
                num: '20',
                question: 'Two measurable success indicators.',
                answer:
                  '(1) Availability of billing ≥ 99.9% per month with recovery within the agreed RTO (e.g. ≤ 4 hours) and data-loss window within the RPO (e.g. ≤ 15 minutes–1 hour). (2) Monthly cloud spend within ±10% of the approved budget, with festival-peak response times staying within target and no unplanned billing outage during migration.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    numberLabel: 'Practical No. 3',
    title: 'Creation and Management of Virtual Machines and Cloud Storage Services',
    shortDescription:
      'Launch and configure an Amazon EC2 virtual machine and create, upload, version, and manage objects in Amazon S3.',
    txtFilename: 'Practical_03_Virtual_Machines_and_Cloud_Storage.txt',
    keywords: [
      'EC2',
      'S3',
      'AMI',
      't2.micro',
      't3.micro',
      'key pair',
      'EBS',
      'Security Group',
      'Bucket Versioning',
      'httpd',
      'Apache',
    ],
    sections: [
      {
        id: 'p3-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To create and manage a virtual machine using Amazon EC2 and to create and manage cloud storage using Amazon S3.',
          },
        ],
      },
      {
        id: 'p3-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'Amazon EC2 (Elastic Compute Cloud) provides resizable virtual servers called instances. Each instance is launched from an Amazon Machine Image (AMI) and is defined by an instance type (vCPU/RAM combination), storage (EBS volumes), and a security group (virtual firewall). Amazon S3 (Simple Storage Service) is an object storage service organized into buckets, offering high durability, versioning, and configurable storage classes (Standard, Infrequent Access, Glacier).',
          },
        ],
      },
      {
        id: 'p3-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'subheading',
            text: 'Part A: Launching and managing an EC2 Virtual Machine',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Sign in to the AWS Management Console and select your working region (e.g., Asia Pacific - Mumbai).',
              },
              {
                num: '2',
                text: "Navigate to Services > EC2 > Instances, and click 'Launch Instance'.",
              },
              {
                num: '3',
                text: "Enter a name for the instance, e.g., 'MyFirstVM'.",
              },
              {
                num: '4',
                text: "Under 'Application and OS Images (AMI)', select Amazon Linux 2023 (Free tier eligible).",
              },
              {
                num: '5',
                text: "Under 'Instance type', select t2.micro / t3.micro (Free tier eligible).",
              },
              {
                num: '6',
                text: "Under 'Key pair', click 'Create new key pair', give it a name, keep RSA and .pem format, then download and safely store the key pair file.",
              },
              {
                num: '7',
                text: "Under 'Network settings', allow SSH traffic from 'My IP' and allow HTTP traffic from the internet.",
              },
              {
                num: '8',
                text: "Keep storage at the default 8 GiB gp3 volume, then click 'Launch Instance'.",
              },
              {
                num: '9',
                text: "Once the instance state shows 'Running' and status checks pass, select it and click 'Connect' to open a session using EC2 Instance Connect (browser-based) or SSH using the downloaded key.",
              },
              {
                num: '10',
                text: 'Run basic Linux commands (uname -a, df -h) to verify the instance is working, then optionally install a web server: sudo yum install -y httpd && sudo systemctl start httpd.',
                command: 'uname -a && df -h\nsudo yum install -y httpd && sudo systemctl start httpd',
              },
              {
                num: '11',
                text: "Copy the instance's Public IPv4 address and open it in a browser to view the default Apache page (after step above).",
              },
              {
                num: '12',
                text: 'Select the instance, click Instance State > Stop, and later Instance State > Terminate to release resources when done.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Part B: Creating and Managing Cloud Storage with Amazon S3',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '13',
                text: "Navigate to Services > S3 and click 'Create bucket'.",
              },
              {
                num: '14',
                text: 'Enter a globally unique bucket name (e.g., mycloudlab-yourname-2026) and choose the same region used for EC2.',
              },
              {
                num: '15',
                text: "Keep 'Block all public access' enabled (recommended default) and click 'Create bucket'.",
              },
              {
                num: '16',
                text: "Open the bucket, click 'Upload', add a sample file (e.g., a text file or image), and upload it.",
              },
              {
                num: '17',
                text: 'Click on the uploaded object and note its Object URL and Size, Storage class (Standard).',
              },
              {
                num: '18',
                text: "Go to bucket Properties tab, enable 'Bucket Versioning', then upload a new version of the same file and observe both versions listed under the object.",
              },
              {
                num: '19',
                text: "Download the file back to your system using the 'Download' button to verify integrity.",
              },
              {
                num: '20',
                text: "Optionally, delete the object and demonstrate recovering a previous version using the 'Versions' view.",
              },
              {
                num: '21',
                text: 'Delete the test bucket (empty it first) once the practical is complete, to avoid storage charges.',
              },
            ],
          },
        ],
      },
      {
        id: 'p3-observation',
        category: 'observation',
        title: 'Observation',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Resource', 'Name / ID', 'Region', 'Status'],
            rows: [
              [
                'EC2 Instance',
                'MyFirstVM (t2.micro, Amazon Linux 2023)',
                'Asia Pacific (Mumbai) [ap-south-1]',
                'Launched, Running (2/2 checks passed), Apache HTTP tested, Stopped & Terminated',
              ],
              [
                'Key Pair',
                'MyFirstVM-Key (RSA, .pem)',
                'Asia Pacific (Mumbai) [ap-south-1]',
                'Created and downloaded .pem key file for SSH connection',
              ],
              [
                'S3 Bucket',
                'mycloudlab-demo-2026',
                'Asia Pacific (Mumbai) [ap-south-1]',
                'Created with Block All Public Access; versioning enabled, object uploaded, restored & deleted',
              ],
            ],
          },
        ],
      },
      {
        id: 'p3-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, a virtual machine was successfully launched and configured on Amazon EC2, and an S3 bucket was created to upload, version, and manage objects in cloud storage.',
          },
        ],
      },
      {
        id: 'p3-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is an AMI and what does it contain?' },
              { question: 'What is the difference between EBS and S3?' },
              { question: 'What is a security group and how does it differ from a network ACL?' },
              { question: 'What is the purpose of a key pair in EC2?' },
              { question: 'What are S3 storage classes and when would you use each?' },
              { question: 'Why is it important to terminate unused EC2 instances?' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    numberLabel: 'Practical No. 4',
    title: 'Cloud Migration Strategy Analysis Using Real-World Case Studies',
    shortDescription:
      'Analyse real-world enterprise cloud migration case studies, compare 6R strategies, and synthesize common best practices.',
    txtFilename: 'Practical_04_Cloud_Migration_Strategy.txt',
    keywords: [
      'cloud migration',
      '6R',
      'case studies',
      'Netflix',
      'Capital One',
      'Assess',
      'Mobilize',
      'Migrate',
      'Optimize',
      'pilot migration',
    ],
    sections: [
      {
        id: 'p4-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To analyse real-world enterprise cloud migration case studies and identify the strategy, drivers, challenges and outcomes of each.',
          },
        ],
      },
      {
        id: 'p4-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'Studying real migrations helps in understanding how the 6R strategies (Rehost, Replatform, Refactor, Repurchase, Retire, Retain) are applied in practice, and what organizational, technical and operational challenges are commonly faced. Typical migration phases followed by enterprises are: Assess, Mobilize/Plan, Migrate & Modernize, and Operate/Optimize.',
          },
        ],
      },
      {
        id: 'p4-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: "Open a web browser and select two or three real-world case studies of enterprises that migrated to a public cloud (e.g., Netflix to AWS, Capital One to AWS, a well-known company's migration to Azure or GCP).",
              },
              {
                num: '2',
                text: 'For each case study, research and note: the business driver for migration, the strategy used (rehost/replatform/refactor etc.), the timeline, key technical decisions, challenges faced, and measurable outcomes (cost savings, performance, scalability).',
              },
              {
                num: '3',
                text: 'Fill in the comparative case-study table below.',
              },
              {
                num: '4',
                text: 'Identify at least three common lessons/best practices that apply across the case studies.',
              },
              {
                num: '5',
                text: 'Summarize how these lessons apply to planning and executing a phased enterprise cloud migration.',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-observation',
        category: 'observation',
        title: 'Case Study Comparison & Common Lessons Learned',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            title: '4.1 Case Study Comparison Table',
            headers: ['Parameter', 'Case Study 1', 'Case Study 2'],
            rows: [
              ['Organization', 'Netflix', 'Capital One'],
              [
                'Cloud Provider Chosen',
                'Amazon Web Services (AWS)',
                'Amazon Web Services (AWS)',
              ],
              [
                'Primary Driver',
                'Eliminate single points of failure after a major 2008 database outage and achieve global streaming scalability',
                'Modernize legacy banking infrastructure, increase engineering agility, and exit on-premises data centers',
              ],
              [
                'Migration Strategy (6R)',
                'Refactor (re-architected monolithic applications into cloud-native microservices)',
                'Replatform & Refactor (migrated core platforms to cloud-native microservices, containers, and serverless)',
              ],
              [
                'Key Challenge Faced',
                'Transitioning a high-traffic stateful monolith to distributed microservices without disrupting live streaming',
                'Meeting strict financial regulatory compliance, security governance, and large-scale staff cloud training',
              ],
              [
                'Outcome / Benefit Achieved',
                'High availability (99.99%+), elastic global scaling for millions of concurrent streams, and faster feature delivery',
                'Closed all 8 on-premises data centers by 2020, improved disaster recovery, and accelerated software releases',
              ],
            ],
          },
          {
            type: 'subheading',
            text: '4.2 Common Lessons Learned (sample points to guide analysis)',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Migration is as much an organizational change effort as a technical one - staff training matters.',
              },
              {
                text: 'Starting with a pilot/non-critical workload reduces risk before migrating core systems.',
              },
              {
                text: 'Automation (IaC, CI/CD) significantly reduces migration time and human error.',
              },
              {
                text: 'Cost visibility tools should be adopted early to avoid budget overruns post-migration.',
              },
              {
                text: 'A clear rollback plan is essential in case a migrated workload underperforms.',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, real-world cloud migration case studies were analysed to understand the practical application of migration strategies, common challenges, and best practices for enterprise cloud migration.',
          },
        ],
      },
      {
        id: 'p4-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What are the typical phases of an enterprise cloud migration?' },
              {
                question:
                  'Give an example of a real company that migrated to the cloud and the strategy it used.',
              },
              { question: 'What common challenges do enterprises face during migration?' },
              { question: 'Why is a pilot migration recommended before a full-scale migration?' },
              { question: 'How does automation help reduce migration risk?' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    numberLabel: 'Practical No. 5',
    title: 'Implementation of Infrastructure as Code (IaC) Using Basic Automation Tools',
    shortDescription:
      'Provision, update, and delete AWS EC2 and Security Group infrastructure declaratively using an AWS CloudFormation YAML template.',
    txtFilename: 'Practical_05_Infrastructure_as_Code.txt',
    keywords: [
      'IaC',
      'Infrastructure as Code',
      'CloudFormation',
      'YAML',
      'Stack',
      'ec2-template.yaml',
      'CREATE_COMPLETE',
      'UPDATE_COMPLETE',
      'declarative',
    ],
    sections: [
      {
        id: 'p5-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To implement Infrastructure as Code by provisioning AWS resources using an AWS CloudFormation template.',
          },
        ],
      },
      {
        id: 'p5-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: "Infrastructure as Code (IaC) is the practice of managing and provisioning infrastructure through machine-readable definition files rather than manual configuration. Benefits include repeatability, version control, faster provisioning, and reduced configuration drift. AWS CloudFormation is AWS's native IaC service: a JSON/YAML template describes the desired resources, and CloudFormation creates, updates, or deletes them as a single unit called a Stack.",
          },
        ],
      },
      {
        id: 'p5-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Sign in to the AWS Management Console, select your working region (e.g., Asia Pacific - Mumbai), navigate to Services > EC2 > Key Pairs, click \'Create key pair\', enter a name (e.g., \'IaCKeyPair\'), keep RSA and .pem format, and click \'Create key pair\' to download the key.',
              },
              {
                num: '2',
                text: 'Open a text editor on your computer and create a file named ec2-template.yaml with the YAML template content shown below (verify ImageId matches a current Amazon Linux AMI ID in EC2 > AMI Catalog for your chosen region).',
              },
              {
                num: '3',
                text: 'In the AWS Management Console, navigate to Services > CloudFormation.',
              },
              {
                num: '4',
                text: "Click 'Create stack' > 'With new resources (standard)'.",
              },
              {
                num: '5',
                text: "Under 'Specify template', choose 'Upload a template file', click 'Choose file', select ec2-template.yaml, and click Next.",
              },
              {
                num: '6',
                text: "Enter a Stack name (e.g., MyFirstIaCStack), select the key pair created in Step 1 (e.g., 'IaCKeyPair') for the KeyPairName parameter, and click Next.",
              },
              {
                num: '7',
                text: "Leave stack options at default and click Next, review the configuration, and click 'Submit'.",
              },
              {
                num: '8',
                text: 'Observe the stack status change from CREATE_IN_PROGRESS to CREATE_COMPLETE in the Events tab.',
              },
              {
                num: '9',
                text: "Open the 'Resources' tab of the stack to see the EC2 instance and Security Group that were automatically created, and view the Outputs tab for the InstancePublicIP.",
              },
              {
                num: '10',
                text: "Modify ec2-template.yaml (e.g., change InstanceType from t2.micro to t3.micro), select the stack, click 'Update' > 'Replace existing template' > 'Upload a template file', upload the revised template, submit, and observe the UPDATE_COMPLETE status.",
              },
              {
                num: '11',
                text: "Once done, select the stack and click 'Delete' to automatically remove all resources created by the template (and delete the test key pair under EC2 > Key Pairs if no longer needed).",
              },
            ],
          },
        ],
      },
      {
        id: 'p5-code',
        category: 'code',
        title: '5.1 Sample CloudFormation Template (ec2-template.yaml)',
        copyLabel: 'Copy YAML Template',
        blocks: [
          {
            type: 'code',
            title: 'ec2-template.yaml',
            language: 'yaml',
            code: `AWSTemplateFormatVersion: '2010-09-09'
Description: Simple IaC template - EC2 instance with a Security Group

Parameters:
  KeyPairName:
    Type: AWS::EC2::KeyPair::KeyName
    Description: Name of an existing EC2 KeyPair

Resources:
  LabSecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: Allow SSH and HTTP
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: 22
          ToPort: 22
          CidrIp: 0.0.0.0/0
        - IpProtocol: tcp
          FromPort: 80
          ToPort: 80
          CidrIp: 0.0.0.0/0

  LabInstance:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: t2.micro
      KeyName: !Ref KeyPairName
      ImageId: ami-0f5ee92e2d63afc18
      SecurityGroups:
        - !Ref LabSecurityGroup
      Tags:
        - Key: Name
          Value: IaC-Lab-Instance

Outputs:
  InstancePublicIP:
    Description: Public IP address of the instance
    Value: !GetAtt LabInstance.PublicIp`,
            note: 'Note: The ImageId is region-specific; replace it with a current Amazon Linux AMI ID for your chosen region, available from the EC2 > AMI Catalog page.',
          },
        ],
      },
      {
        id: 'p5-observation',
        category: 'observation',
        title: 'Observation',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['CloudFormation Item', 'Resource / Parameter Value', 'Observed Status'],
            rows: [
              [
                'Stack Name',
                'MyFirstIaCStack (KeyPairName: IaCKeyPair)',
                'CREATE_IN_PROGRESS → CREATE_COMPLETE',
              ],
              [
                'LabSecurityGroup',
                'AWS::EC2::SecurityGroup (SSH port 22 & HTTP port 80)',
                'Created automatically as part of stack Resources',
              ],
              [
                'LabInstance',
                'AWS::EC2::Instance (Tag: IaC-Lab-Instance; t2.micro → t3.micro)',
                'Provisioned and updated via stack Update → UPDATE_COMPLETE',
              ],
              [
                'Stack Output & Cleanup',
                'InstancePublicIP (!GetAtt LabInstance.PublicIp)',
                'Output displayed; all resources removed on Delete → DELETE_COMPLETE',
              ],
            ],
          },
        ],
      },
      {
        id: 'p5-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, Infrastructure as Code was implemented using AWS CloudFormation, and an EC2 instance with a security group was provisioned, updated, and deleted through a version-controllable template rather than manual console steps.',
          },
        ],
      },
      {
        id: 'p5-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is Infrastructure as Code and what problems does it solve?' },
              { question: 'What is a CloudFormation template and what is a Stack?' },
              { question: 'Name other popular IaC tools besides CloudFormation.' },
              {
                question: 'What happens to the created resources when a CloudFormation stack is deleted?',
              },
              { question: 'What is the difference between declarative and imperative IaC approaches?' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 6,
    numberLabel: 'Practical No. 6',
    title: 'Configuration and Monitoring of Cloud Resources and Services',
    shortDescription:
      'Monitor EC2 metrics using Amazon CloudWatch, build a custom dashboard, configure high-CPU alarms, and test email notifications via Amazon SNS.',
    txtFilename: 'Practical_06_Cloud_Resource_Monitoring.txt',
    keywords: [
      'CloudWatch',
      'metrics',
      'CPUUtilization',
      'NetworkIn',
      'dashboard',
      'alarm',
      'SNS',
      'HighCPUAlarm',
      'MyCloudLabDashboard',
    ],
    sections: [
      {
        id: 'p6-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To configure and monitor AWS cloud resources using Amazon CloudWatch metrics, dashboards, and alarms.',
          },
        ],
      },
      {
        id: 'p6-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: "Amazon CloudWatch is AWS's monitoring and observability service. It collects metrics (e.g., CPUUtilization, NetworkIn/Out) and logs from AWS resources, allows creation of custom dashboards for visualization, and can trigger alarms that notify administrators or automatically take action (e.g., via Auto Scaling or SNS) when a threshold is breached.",
          },
        ],
      },
      {
        id: 'p6-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: "Sign in to the AWS Management Console, select your working region (e.g., Asia Pacific - Mumbai), navigate to Services > EC2 > Instances, and click 'Launch Instance'.",
              },
              {
                num: '2',
                text: "Enter a name (e.g., 'MonitoredVM'), select Amazon Linux 2023 (Free tier eligible), choose t2.micro / t3.micro, select or create a key pair, allow SSH traffic from 'My IP', keep the default 8 GiB gp3 volume, and click 'Launch Instance'. Wait until the instance state shows 'Running'.",
              },
              {
                num: '3',
                text: "Navigate to Services > CloudWatch > Metrics > All metrics, then select 'EC2' > 'Per-Instance Metrics'.",
              },
              {
                num: '4',
                text: 'Select the CPUUtilization metric for your running instance and observe the graph over time; adjust the time range to 1h/3h.',
              },
              {
                num: '5',
                text: "Go to CloudWatch > Dashboards > click 'Create dashboard', name it 'MyCloudLabDashboard', and click 'Create dashboard'.",
              },
              {
                num: '6',
                text: "Add a widget (select 'Line' graph), choose the CPUUtilization and NetworkIn metrics for your instance, click 'Create widget', and then click 'Save' to save the dashboard.",
              },
              {
                num: '7',
                text: "Navigate to CloudWatch > Alarms > All alarms > click 'Create alarm', click 'Select metric', and select the CPUUtilization metric of your instance.",
              },
              {
                num: '8',
                text: "Set the condition as 'Static' > 'Greater than' 70% for 1 out of 1 datapoint, and click Next.",
              },
              {
                num: '9',
                text: "Under Notification, select 'Create new topic', enter a topic name, enter your email address as the endpoint, click 'Create topic', and confirm the subscription email that AWS sends you.",
              },
              {
                num: '10',
                text: "Click Next, name the alarm (e.g., 'HighCPUAlarm'), click Next, review settings, and click 'Create alarm'.",
              },
              {
                num: '11',
                text: "To test the alarm, open Services > EC2 > Instances, select your instance, click 'Connect' (EC2 Instance Connect or SSH), and run a stress command such as: yes > /dev/null & (let it run for a few minutes then stop it with 'kill %1').",
                command: 'yes > /dev/null &\n# Run for a few minutes, then stop with:\nkill %1',
              },
              {
                num: '12',
                text: 'Observe the alarm state change from OK to ALARM in the CloudWatch console and verify that a notification email was received.',
              },
              {
                num: '13',
                text: 'After stopping the stress process, observe the CPU load return to normal and the alarm state return to OK; review the alarm history graph. Terminate the test EC2 instance and delete the alarm when finished.',
              },
            ],
          },
        ],
      },
      {
        id: 'p6-observation',
        category: 'observation',
        title: 'Observation',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Metric/Resource', 'Configured Value', 'Observation'],
            rows: [
              [
                'CPU Alarm Threshold',
                '70%',
                'HighCPUAlarm transitioned from OK to ALARM during stress test (yes > /dev/null &) and returned to OK after stopping process (kill %1)',
              ],
              [
                'Dashboard Name',
                'MyCloudLabDashboard',
                'Line graph widget displayed live CPUUtilization and NetworkIn metrics over the selected 1h/3h time window',
              ],
              [
                'SNS Notification',
                'Email',
                'Email subscription confirmed and alert notification received immediately when CPU utilization exceeded 70%',
              ],
            ],
          },
        ],
      },
      {
        id: 'p6-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, AWS cloud resources were monitored using CloudWatch metrics and a custom dashboard, and an alarm was configured and tested to notify via email upon a threshold breach.',
          },
        ],
      },
      {
        id: 'p6-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is Amazon CloudWatch used for?' },
              {
                question:
                  'What is the difference between a CloudWatch metric, an alarm, and a dashboard?',
              },
              { question: 'What is Amazon SNS and how is it used with CloudWatch alarms?' },
              { question: 'What are the possible states of a CloudWatch alarm?' },
              { question: 'Can CloudWatch alarms trigger automated actions? Give an example.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 7,
    numberLabel: 'Practical No. 7',
    title: 'IAM Configuration and Access Management in Cloud Environments',
    shortDescription:
      'Configure AWS IAM users, groups, custom least-privilege JSON policies, EC2 service roles, and Multi-Factor Authentication (MFA).',
    txtFilename: 'Practical_07_IAM_Access_Management.txt',
    keywords: [
      'IAM',
      'least privilege',
      'S3ReadOnlyGroup',
      'labuser1',
      'SingleBucketReadPolicy',
      'JSON policy',
      'EC2-S3ReadOnly-Role',
      'MFA',
      'AmazonS3ReadOnlyAccess',
    ],
    sections: [
      {
        id: 'p7-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To configure Identity and Access Management (IAM) in AWS by creating users, groups, roles and policies, following the principle of least privilege.',
          },
        ],
      },
      {
        id: 'p7-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'AWS Identity and Access Management (IAM) controls who can access which AWS resources and what actions they can perform. Key IAM entities are: Users (individual identities), Groups (collections of users sharing permissions), Roles (temporary credentials assumable by users, applications, or AWS services), and Policies (JSON documents that define permissions). The Principle of Least Privilege states that an identity should be granted only the minimum permissions required to perform its task.',
          },
        ],
      },
      {
        id: 'p7-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'subheading',
            text: '7.1 Create an IAM Group and User',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Sign in to the AWS Console as the root/admin user, select your working region, and navigate to Services > S3 > Create bucket to create a test bucket (e.g., mycloudlab-yourname-2026) with default private settings (or note an existing test bucket).',
              },
              {
                num: '2',
                text: 'Navigate to Services > IAM in the AWS Console.',
              },
              {
                num: '3',
                text: "Go to 'User groups' > 'Create group', name it 'S3ReadOnlyGroup', attach the AWS managed policy 'AmazonS3ReadOnlyAccess', and click 'Create user group'.",
              },
              {
                num: '4',
                text: "Go to 'Users' > 'Create user', name it 'labuser1', and select 'Provide user access to the AWS Management Console' with an auto-generated password.",
              },
              {
                num: '5',
                text: "Add 'labuser1' to the 'S3ReadOnlyGroup' created above, complete user creation, and note the console sign-in URL and credentials.",
              },
              {
                num: '6',
                text: "Sign out and sign in as 'labuser1' using the sign-in URL to verify the user can view S3 buckets but cannot delete or upload objects (permission denied). Sign back in as the admin user afterwards.",
              },
            ],
          },
          {
            type: 'subheading',
            text: '7.2 Create a Custom IAM Policy',
          },
          {
            type: 'paragraph',
            text: 'Instead of using a broad managed policy, a custom policy can restrict access to a specific bucket only:',
          },
          {
            type: 'code',
            title: 'SingleBucketReadPolicy (JSON)',
            language: 'json',
            code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::mycloudlab-yourname-2026",
        "arn:aws:s3:::mycloudlab-yourname-2026/*"
      ]
    }
  ]
}`,
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '7',
                text: "In IAM, go to Policies > 'Create policy', switch to the JSON tab, paste the policy above (replace the bucket name with your own bucket from Step 1), click Next, and save it as 'SingleBucketReadPolicy'.",
              },
              {
                num: '8',
                text: "Open 'Users' > 'labuser1' > 'Add permissions' > 'Attach policies directly', attach 'SingleBucketReadPolicy' (removing the broader group policy if testing strict single-bucket restriction), and verify access is limited to only that bucket.",
              },
            ],
          },
          {
            type: 'subheading',
            text: '7.3 Create an IAM Role for EC2',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '9',
                text: "Go to IAM > Roles > 'Create role', choose 'AWS service' > 'EC2' as the trusted entity, and click Next.",
              },
              {
                num: '10',
                text: "Attach the 'AmazonS3ReadOnlyAccess' policy, click Next, name the role 'EC2-S3ReadOnly-Role', and click 'Create role'.",
              },
              {
                num: '11',
                text: "Navigate to Services > EC2 > Instances, click 'Launch Instance', select Amazon Linux 2023 and t2.micro, configure SSH access, and click 'Launch Instance' (or select a running instance). Then select the instance and click Actions > Security > 'Modify IAM role', select 'EC2-S3ReadOnly-Role', and click 'Update IAM role'.",
              },
              {
                num: '12',
                text: "Connect to the instance via EC2 Instance Connect or SSH and run 'aws s3 ls' to verify it can access S3 without needing stored access keys. Terminate the test EC2 instance once verified.",
                command: 'aws s3 ls',
              },
            ],
          },
          {
            type: 'subheading',
            text: '7.4 Enable Multi-Factor Authentication (MFA)',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '13',
                text: "Go to IAM > Users > select 'labuser1' > Security credentials tab > click 'Assign MFA device'.",
              },
              {
                num: '14',
                text: "Choose 'Authenticator app', click Next, scan the QR code with an authenticator app (e.g., Google Authenticator), enter two consecutive MFA codes, and click 'Add MFA'.",
              },
            ],
          },
        ],
      },
      {
        id: 'p7-observation',
        category: 'observation',
        title: 'Observation',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Entity', 'Name', 'Attached Policy', 'Purpose'],
            rows: [
              [
                'IAM Group',
                'S3ReadOnlyGroup',
                'AmazonS3ReadOnlyAccess',
                'Grants read-only S3 access to members',
              ],
              [
                'IAM User',
                'labuser1',
                'SingleBucketReadPolicy',
                'Least-privilege access to one bucket',
              ],
              [
                'IAM Role',
                'EC2-S3ReadOnly-Role',
                'AmazonS3ReadOnlyAccess',
                'Lets EC2 access S3 without stored keys',
              ],
            ],
          },
        ],
      },
      {
        id: 'p7-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, IAM users, groups, a custom least-privilege policy, a service role, and MFA were configured to demonstrate secure access management in a cloud environment.',
          },
        ],
      },
      {
        id: 'p7-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is the difference between an IAM user, group and role?' },
              { question: 'What is the principle of least privilege and why is it important?' },
              {
                question:
                  'Why should applications running on EC2 use an IAM role instead of storing access keys?',
              },
              { question: 'What is MFA and why is it recommended for privileged accounts?' },
              {
                question:
                  'What happens if a user has both an allow and a deny statement for the same action in different policies?',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 8,
    numberLabel: 'Practical No. 8',
    title: 'Cloud Cost Estimation, Budgeting, and FinOps Analysis Activity',
    shortDescription:
      'Estimate monthly cloud spend with AWS Pricing Calculator, analyse costs in Cost Explorer, set AWS Budgets alerts, and apply FinOps practices.',
    txtFilename: 'Practical_08_Cloud_Cost_and_FinOps.txt',
    keywords: [
      'FinOps',
      'AWS Pricing Calculator',
      'Cost Explorer',
      'AWS Budgets',
      'On-Demand',
      'Reserved Instances',
      'Savings Plans',
      'Spot Instances',
      'right-sizing',
      'cost-allocation tags',
    ],
    sections: [
      {
        id: 'p8-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To estimate, monitor and optimize cloud costs using the AWS Pricing Calculator, AWS Cost Explorer, and AWS Budgets, applying basic FinOps principles.',
          },
        ],
      },
      {
        id: 'p8-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'FinOps (Cloud Financial Operations) is the practice of bringing financial accountability to the variable spending model of the cloud, enabling engineering, finance, and business teams to collaborate on cost decisions. Common AWS pricing models include On-Demand (pay per hour/second, no commitment), Reserved Instances / Savings Plans (discounted rate for 1-3 year commitment), and Spot Instances (spare capacity at steep discount, can be interrupted).',
          },
        ],
      },
      {
        id: 'p8-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'subheading',
            text: '8.1 Estimating Cost with AWS Pricing Calculator',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: "Open the AWS Pricing Calculator at calculator.aws and click 'Create estimate'.",
              },
              {
                num: '2',
                text: "Add service 'Amazon EC2', choose region, select t2.micro/t3.micro, quantity 1, and 730 hours/month (24x7 usage).",
              },
              {
                num: '3',
                text: "Add service 'Amazon S3', enter estimated storage (e.g., 10 GB) and estimated monthly requests.",
              },
              {
                num: '4',
                text: "Add service 'Amazon RDS' if your architecture needs a managed database, choosing an appropriate instance class.",
              },
              {
                num: '5',
                text: 'Review the total monthly estimate shown at the bottom, and export/save the estimate as a PDF or share link.',
              },
            ],
          },
          {
            type: 'subheading',
            text: '8.2 Analysing Cost with AWS Cost Explorer',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '6',
                text: 'In the AWS Console, navigate to Billing and Cost Management > Cost Explorer, and enable it if prompted (may take up to 24 hours to populate for a brand-new account).',
              },
              {
                num: '7',
                text: "View the 'Costs by service' report for the last 7/30 days to see which services are contributing the most cost.",
              },
              {
                num: '8',
                text: "Group the report by 'Service' and by 'Region' to identify cost drivers.",
              },
              {
                num: '9',
                text: 'Note any unexpected charges and identify the resource responsible.',
              },
            ],
          },
          {
            type: 'subheading',
            text: '8.3 Setting Up an AWS Budget',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '10',
                text: 'Navigate to Billing and Cost Management > Budgets > Create budget.',
              },
              {
                num: '11',
                text: "Choose 'Cost budget', set a monthly budgeted amount (e.g., USD 5 for a lab account).",
              },
              {
                num: '12',
                text: "Set an alert threshold, e.g., 'Actual cost greater than 80% of budgeted amount', and provide your email address.",
              },
              {
                num: '13',
                text: 'Create the budget and verify it appears in the Budgets dashboard with 0% used initially.',
              },
            ],
          },
          {
            type: 'subheading',
            text: '8.4 FinOps Cost Optimization Recommendations',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Right-sizing: match instance types to actual utilization observed via Amazon CloudWatch metrics.',
              },
              {
                text: 'Use Reserved Instances or Savings Plans for predictable, always-on workloads to reduce cost by up to 70%.',
              },
              {
                text: 'Use Spot Instances for fault-tolerant, flexible workloads such as batch processing.',
              },
              {
                text: 'Move infrequently accessed S3 data to Infrequent Access or Glacier storage classes using lifecycle policies.',
              },
              {
                text: 'Tag all resources with cost-allocation tags (e.g., Project, Environment, Owner) to enable cost reporting by team/project.',
              },
              {
                text: 'Delete unused/idle resources (unattached EBS volumes, unused Elastic IPs, old snapshots) regularly.',
              },
            ],
          },
        ],
      },
      {
        id: 'p8-observation',
        category: 'observation',
        title: '8.5 Sample Cost Estimation Table',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Resource', 'Configuration', 'Estimated Monthly Cost (USD)'],
            rows: [
              ['EC2 Instance', 't3.micro, 730 hrs, On-Demand', '~7.50'],
              ['EBS Volume', '8 GB gp3', '~0.65'],
              ['S3 Storage', '10 GB Standard', '~0.23'],
              ['Data Transfer Out', '5 GB/month', '~0.45'],
              ['Total (approx.)', 'Combined monthly baseline estimate', '~8.83'],
            ],
          },
        ],
      },
      {
        id: 'p8-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, cloud costs were estimated using the AWS Pricing Calculator, actual spending was analysed with Cost Explorer, a budget alert was configured, and FinOps-based cost optimization recommendations were documented.',
          },
        ],
      },
      {
        id: 'p8-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is FinOps and why has it become important in cloud computing?' },
              { question: 'Differentiate between On-Demand, Reserved, and Spot pricing models.' },
              { question: 'What is the purpose of AWS Cost Explorer versus AWS Budgets?' },
              { question: 'How do cost-allocation tags help in FinOps practice?' },
              { question: 'Name three cost-optimization techniques applicable to cloud storage.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 9,
    numberLabel: 'Practical No. 9',
    title: 'Demonstration of Backup, Disaster Recovery, and High Availability Concepts',
    shortDescription:
      'Demonstrate S3 versioning recovery, EBS snapshot restore, Multi-AZ RDS failover, and self-healing EC2 Auto Scaling with an Application Load Balancer.',
    txtFilename: 'Practical_09_Backup_Disaster_Recovery.txt',
    keywords: [
      'RPO',
      'RTO',
      'Backup & Restore',
      'Pilot Light',
      'Warm Standby',
      'Multi-Site Active-Active',
      'S3 Versioning',
      'EBS Snapshot',
      'Multi-AZ RDS',
      'Auto Scaling',
      'Application Load Balancer',
    ],
    sections: [
      {
        id: 'p9-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To demonstrate backup, disaster recovery (DR), and high availability (HA) concepts using AWS services such as S3 versioning, EBS snapshots, Multi-AZ RDS, and Auto Scaling with a Load Balancer.',
          },
        ],
      },
      {
        id: 'p9-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'Recovery Point Objective (RPO) is the maximum acceptable amount of data loss measured in time, and Recovery Time Objective (RTO) is the maximum acceptable downtime after a failure. Common DR strategies, in increasing order of cost and decreasing order of RTO/RPO, are: Backup & Restore, Pilot Light, Warm Standby, and Multi-Site Active-Active. High Availability refers to designing systems to remain operational with minimal downtime, typically achieved through redundancy across multiple Availability Zones (AZs), load balancing, and auto scaling.',
          },
        ],
      },
      {
        id: 'p9-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'subheading',
            text: '9.1 Backup and Restore Using S3 Versioning',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: "Sign in to the AWS Management Console, select your working region, navigate to Services > S3, click 'Create bucket', enter a globally unique bucket name (e.g., dr-lab-bucket-2026), keep 'Block all public access' enabled, and click 'Create bucket'.",
              },
              {
                num: '2',
                text: "Open the newly created bucket, go to the 'Properties' tab, click 'Edit' under 'Bucket Versioning', select 'Enable', and click 'Save changes'.",
              },
              {
                num: '3',
                text: "Return to the 'Objects' tab, click 'Upload' to upload a sample file, then edit the file locally and re-upload it with the exact same name (creating a second version), and finally select the object and click 'Delete'.",
              },
              {
                num: '4',
                text: "Toggle 'Show versions' (Versions view), observe the version history including the 'Delete marker', and restore the previous version by deleting the delete marker or copying an older version over the current one.",
              },
            ],
          },
          {
            type: 'subheading',
            text: '9.2 Backup and Restore Using EBS Snapshots',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '5',
                text: "Navigate to Services > EC2 > Instances, click 'Launch Instance', select Amazon Linux 2023 and t2.micro, keep the default 8 GiB gp3 root volume, and click 'Launch Instance' (wait until the instance is Running).",
              },
              {
                num: '6',
                text: "Navigate to EC2 > Elastic Block Store > Volumes, select the root volume attached to your instance, and choose Actions > 'Create snapshot', enter a description, and click 'Create snapshot'.",
              },
              {
                num: '7',
                text: "Navigate to EC2 > Snapshots and wait until the snapshot status changes to 'Completed'.",
              },
              {
                num: '8',
                text: "Select the completed snapshot, choose Actions > 'Create volume from snapshot', select the same Availability Zone as your instance, and click 'Create volume'.",
              },
              {
                num: '9',
                text: "Go to EC2 > Volumes, select the newly created volume, click Actions > 'Attach volume', choose your instance, and click 'Attach volume' to demonstrate data recovery from the snapshot.",
              },
            ],
          },
          {
            type: 'subheading',
            text: '9.3 High Availability with Multi-AZ RDS (Conceptual / Hands-on)',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '10',
                text: "Navigate to Services > RDS > Databases > click 'Create database', choose an engine (e.g., MySQL), and under 'Availability & durability' select 'Multi-AZ DB instance' (Multi-AZ deployment).",
              },
              {
                num: '11',
                text: 'Note that AWS automatically provisions a synchronous standby replica in a different Availability Zone for automatic failover, then complete creation (or review the configuration summary if running conceptually).',
              },
              {
                num: '12',
                text: "Once created, select the DB instance, click Actions > 'Reboot', check the 'Reboot with failover' option, and confirm to simulate a failover while observing the brief downtime and automatic endpoint reconnection.",
              },
            ],
          },
          {
            type: 'subheading',
            text: '9.4 High Availability Using Auto Scaling and Load Balancer',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '13',
                text: "Navigate to Services > EC2 > Launch Templates > click 'Create launch template', specify a name, select Amazon Linux 2023 AMI, choose t2.micro instance type, allow HTTP/SSH security group, and add a user-data script to install and start httpd.",
              },
              {
                num: '14',
                text: "Navigate to EC2 > Load Balancers > click 'Create load balancer' > choose 'Application Load Balancer', select at least two subnets in two different Availability Zones, and configure a listener on HTTP port 80.",
              },
              {
                num: '15',
                text: "Create a Target Group (EC2 > Target Groups > 'Create target group', target type Instances) and link it to the Application Load Balancer listener.",
              },
              {
                num: '16',
                text: "Navigate to EC2 > Auto Scaling Groups > click 'Create Auto Scaling group', select your launch template, choose two Availability Zones, attach the load balancer's target group, and set Desired capacity = 2, Minimum = 2, Maximum = 4.",
              },
              {
                num: '17',
                text: 'Open EC2 > Instances, manually terminate one of the instances launched by the Auto Scaling Group, and observe the Auto Scaling Group automatically launching a replacement instance to maintain desired capacity, demonstrating self-healing HA. Clean up all test resources when finished.',
              },
            ],
          },
        ],
      },
      {
        id: 'p9-observation',
        category: 'observation',
        title: '9.5 Observation Table',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Concept Demonstrated', 'AWS Service Used', 'Result Observed'],
            rows: [
              [
                'Object-level backup/restore',
                'S3 Versioning',
                'File versions and Delete marker recorded; deleted object restored cleanly by removing delete marker / copying earlier version',
              ],
              [
                'Volume-level backup/restore',
                'EBS Snapshot',
                'Root volume snapshot reached Completed state; new EBS volume created from snapshot and attached to EC2 instance with data intact',
              ],
              [
                'Database high availability',
                'RDS Multi-AZ',
                'Synchronous standby replica provisioned in secondary AZ; Reboot with failover completed automatic switchover and endpoint reconnection',
              ],
              [
                'Compute high availability',
                'Auto Scaling + ALB',
                'ALB routed HTTP requests across 2 AZs; terminating 1 EC2 instance triggered Auto Scaling Group to launch a replacement to maintain Desired = 2',
              ],
            ],
          },
        ],
      },
      {
        id: 'p9-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, backup and restore were demonstrated at both the object level (S3 versioning) and block level (EBS snapshots), and high availability was demonstrated using Multi-AZ RDS and an Auto Scaling group behind a load balancer.',
          },
        ],
      },
      {
        id: 'p9-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'Define RTO and RPO with an example.' },
              { question: 'What is the difference between backup and disaster recovery?' },
              { question: 'Explain the four common DR strategies in increasing order of cost.' },
              { question: 'How does an Auto Scaling Group contribute to high availability?' },
              { question: 'What is the purpose of deploying resources across multiple Availability Zones?' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 10,
    numberLabel: 'Practical No. 10',
    title: 'Monitoring and Logging of Cloud Infrastructure Using Cloud Monitoring Tools',
    shortDescription:
      'Enable AWS CloudTrail API auditing, CloudWatch Logs agent on EC2, log metric filters with alarms, and VPC Flow Logs.',
    txtFilename: 'Practical_10_Cloud_Monitoring_and_Logging.txt',
    keywords: [
      'CloudTrail',
      'CloudWatch Logs',
      'VPC Flow Logs',
      'metric filter',
      'MyAccountAuditTrail',
      'CloudWatchAgentServerPolicy',
      'Failed password',
    ],
    sections: [
      {
        id: 'p10-aim',
        category: 'aim',
        title: 'Aim',
        copyLabel: 'Copy Aim',
        blocks: [
          {
            type: 'paragraph',
            text: 'To configure logging and monitoring of AWS infrastructure using AWS CloudTrail, Amazon CloudWatch Logs, and VPC Flow Logs.',
          },
        ],
      },
      {
        id: 'p10-theory',
        category: 'theory',
        title: 'Theory',
        copyLabel: 'Copy Theory',
        blocks: [
          {
            type: 'paragraph',
            text: 'While Amazon CloudWatch Metrics focuses on resource performance metrics, AWS CloudTrail records API-level activity - who did what, when, and from where - across an AWS account, which is essential for security auditing and compliance. Amazon CloudWatch Logs collects application/OS-level log data (e.g., from an EC2 instance via the CloudWatch agent), and VPC Flow Logs capture information about the IP traffic going to and from network interfaces in a VPC.',
          },
        ],
      },
      {
        id: 'p10-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'subheading',
            text: '10.1 Enabling AWS CloudTrail',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Sign in to the AWS Management Console, select your working region, and navigate to Services > CloudTrail > Trails > click \'Create trail\'.',
              },
              {
                num: '2',
                text: "Name the trail (e.g., 'MyAccountAuditTrail'), choose 'Create new S3 bucket' for log storage, keep default settings for management events (Read and Write), click Next, and click 'Create trail'.",
              },
              {
                num: '3',
                text: 'Wait a few minutes for the trail status to become active.',
              },
              {
                num: '4',
                text: 'Perform a few console actions (e.g., open Services > EC2 or view S3 buckets) and then navigate to CloudTrail > Event history to inspect the corresponding logged API calls, including user identity, event name, and source IP.',
              },
            ],
          },
          {
            type: 'subheading',
            text: '10.2 Enabling CloudWatch Logs on an EC2 Instance',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '5',
                text: "Navigate to Services > IAM > Roles > click 'Create role', select 'AWS service' > 'EC2' as the trusted entity, attach the 'CloudWatchAgentServerPolicy' managed policy, name the role 'EC2-CloudWatchLogs-Role', and click 'Create role'.",
              },
              {
                num: '6',
                text: "Navigate to Services > EC2 > Instances > click 'Launch Instance', select Amazon Linux 2023 and t2.micro, configure SSH access, expand 'Advanced details' and select 'EC2-CloudWatchLogs-Role' as the IAM instance profile, then click 'Launch Instance'.",
              },
              {
                num: '7',
                text: "Once the instance is Running, click 'Connect' (EC2 Instance Connect or SSH) and install the CloudWatch agent: sudo yum install -y amazon-cloudwatch-agent.",
                command: 'sudo yum install -y amazon-cloudwatch-agent',
              },
              {
                num: '8',
                text: 'Run the configuration wizard: sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard, accepting defaults to monitor system logs (/var/log/messages).',
                command: 'sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard',
              },
              {
                num: '9',
                text: 'Start the agent using the generated configuration file and verify its status with: sudo systemctl status amazon-cloudwatch-agent.',
                command: 'sudo systemctl status amazon-cloudwatch-agent',
              },
              {
                num: '10',
                text: 'In the AWS Console, navigate to Services > CloudWatch > Logs > Log groups, locate the new log group, and open a log stream to view live log entries from the instance.',
              },
            ],
          },
          {
            type: 'subheading',
            text: '10.3 Creating a Metric Filter and Alarm from Logs',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '11',
                text: "Open the log group created above, select the 'Metric filters' tab, and click 'Create metric filter'.",
              },
              {
                num: '12',
                text: 'Enter a filter pattern (e.g., "Failed password" to detect failed SSH login attempts), test the pattern against existing log data, and click Next.',
              },
              {
                num: '13',
                text: "Assign a filter name, metric namespace, and metric name, click 'Create metric filter', then select the metric filter and click 'Create alarm' (set threshold >= 3 occurrences in 5 minutes, create a new SNS email notification topic, confirm your email subscription, and create the alarm).",
              },
            ],
          },
          {
            type: 'subheading',
            text: '10.4 Enabling VPC Flow Logs',
          },
          {
            type: 'numberedSteps',
            items: [
              {
                num: '14',
                text: "Navigate to Services > VPC > Your VPCs, select the default VPC, and open the 'Flow logs' tab.",
              },
              {
                num: '15',
                text: "Click 'Create flow log', choose filter 'All' (accept and reject traffic), set destination to 'Send to CloudWatch Logs', select/create a destination log group and IAM role with CloudWatch Logs permissions, and click 'Create flow log'.",
              },
              {
                num: '16',
                text: 'After a few minutes, navigate to CloudWatch > Log groups and open the flow log group to inspect captured network traffic records (source/destination IP, port, protocol, action). Clean up test resources when finished.',
              },
            ],
          },
        ],
      },
      {
        id: 'p10-observation',
        category: 'observation',
        title: 'Observation',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Log Source', 'AWS Service', 'Storage Location', 'Purpose'],
            rows: [
              [
                'API activity',
                'CloudTrail',
                'S3 bucket',
                'Security audit trail of account actions',
              ],
              [
                'OS/application logs',
                'CloudWatch Logs Agent',
                'CloudWatch Log Group',
                'Application and system-level troubleshooting',
              ],
              [
                'Network traffic',
                'VPC Flow Logs',
                'CloudWatch Log Group',
                'Network-level visibility and troubleshooting',
              ],
            ],
          },
        ],
      },
      {
        id: 'p10-conclusion',
        category: 'conclusion',
        title: 'Conclusion',
        copyLabel: 'Copy Conclusion',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thus, comprehensive logging and monitoring of cloud infrastructure was configured using CloudTrail for API auditing, CloudWatch Logs for application/OS logs, and VPC Flow Logs for network traffic visibility.',
          },
        ],
      },
      {
        id: 'p10-viva',
        category: 'viva',
        title: 'Viva-Voce Questions',
        copyLabel: 'Copy Viva Questions',
        blocks: [
          {
            type: 'qa',
            items: [
              { question: 'What is the difference between CloudTrail and CloudWatch?' },
              { question: 'What kind of information does a VPC Flow Log record?' },
              { question: 'What is a metric filter and how is it used with log data?' },
              { question: 'Why is logging important for security and compliance in the cloud?' },
              { question: 'Where are CloudTrail logs typically stored, and why is that useful?' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 11,
    numberLabel: 'Practical No. 11',
    title: 'Mini Project – Enterprise Cloud Strategy',
    manualSubtitle: 'Chosen case: B – College Student Portal (notices, assignments, document uploads, role-based access).',
    shortDescription:
      'Design a complete enterprise cloud strategy for a College Student Portal on Microsoft Azure covering readiness, architecture, migration, HA/DR, cost, monitoring, and governance.',
    txtFilename: 'Practical_11_Enterprise_Cloud_Strategy.txt',
    keywords: [
      'Mini Project',
      'Enterprise Cloud Strategy',
      'College Student Portal',
      'Microsoft Azure',
      'Central India',
      'Azure Front Door',
      'Entra ID',
      'App Service',
      'Azure SQL Database',
      'Blob Storage',
      'RTO',
      'RPO',
      'FinOps',
      'governance',
    ],
    sections: [
      {
        id: 'p11-case',
        category: 'requirements',
        title: '1. Organisation and Business Requirements (Task 21)',
        copyLabel: 'Copy Requirements',
        blocks: [
          {
            type: 'paragraph',
            leadLabel: 'Chosen case',
            text: 'B – College Student Portal (notices, assignments, document uploads, role-based access).',
          },
          {
            type: 'paragraph',
            text: 'Organisation: a college with ~2,000 students, ~100 faculty and a few administrative staff. Users: students, faculty, admin staff, IT administrators. Current infrastructure: notices on a website and notice boards, assignments by email/WhatsApp, documents on a local server or shared drives, small IT team. Pain points: scattered records, weak access control, downtime and slowness at admissions/exam peaks, no formal backup, manual document handling. Objectives: one secure portal, role-based access, seasonal scalability, protected student data, predictable cost, minimal admin overhead.',
          },
        ],
      },
      {
        id: 'p11-procedure',
        category: 'procedure',
        title: 'Procedure',
        copyLabel: 'Copy Procedure',
        blocks: [
          {
            type: 'numberedSteps',
            items: [
              {
                num: '1',
                text: 'Review the Chosen Case B (College Student Portal) requirements, user roles, current infrastructure, pain points, and target objectives (Task 21).',
              },
              {
                num: '2',
                text: 'Inventory the five existing assets and score the five readiness dimensions (1–5) to obtain the 2.8/5 baseline readiness assessment (Task 22).',
              },
              {
                num: '3',
                text: 'Design the Microsoft Azure (Central India) layered architecture spanning Front Door + WAF, Virtual Network with NSGs and private endpoints, Entra ID + Key Vault, App Service, Blob Storage, Azure SQL Database, Azure Monitor, and Azure Backup + GRS, and review Figure 1 (Task 23).',
              },
              {
                num: '4',
                text: 'Classify each workload using the 6 R framework and organize the four migration phases (Assess, Plan and pilot, Migrate, Optimise and govern) (Task 24).',
              },
              {
                num: '5',
                text: 'Define role-based access controls with Entra ID SSO/MFA, backup policies, Multi-AZ high availability, and RTO (4 hours) / RPO (15 minutes) targets (Task 25).',
              },
              {
                num: '6',
                text: 'Open the Azure Pricing Calculator (azure.microsoft.com/pricing/calculator), add App Service, Azure SQL Database, Blob Storage, Front Door/WAF, and Log Analytics/Backup in Central India, verify the monthly estimate (≈ USD 185–290), and set budget alerts (Task 26).',
              },
              {
                num: '7',
                text: 'Define the seven monitoring alerts and the six-step incident response workflow (Task 27).',
              },
              {
                num: '8',
                text: 'Compile the risk mitigation register and governance controls (Task 28), complete the Project Observation / Evidence Sheet, and answer the General Observation and Reflection questions.',
              },
            ],
          },
        ],
      },
      {
        id: 'p11-inventory',
        category: 'procedure',
        title: '2. Current-State Inventory and Readiness (Task 22)',
        copyLabel: 'Copy Section',
        blocks: [
          {
            type: 'table',
            headers: ['Asset', 'Current state', 'Criticality'],
            rows: [
              ['Public notice website', 'Basic website, manual updates', 'Medium'],
              ['Assignment submission', 'Email / messaging apps', 'Medium'],
              ['Student document store', 'Local file server', 'High'],
              ['Student records database', 'Spreadsheet or small database', 'High'],
              ['Authentication', 'Separate or shared accounts', 'High'],
            ],
          },
          {
            type: 'table',
            headers: ['Dimension', 'Score (1–5)', 'Gap'],
            rows: [
              ['Business', '4', 'Success metrics to define'],
              ['Technical', '3', 'Dependency and data inventory needed'],
              ['Skills', '2', 'Cloud training needed'],
              ['Security / compliance', '2', 'No central identity, no data classification'],
              ['Financial', '3', 'Needs a budget and estimate'],
              ['Overall', '2.8 – Partially ready', 'Pilot before full rollout'],
            ],
            footerNote: 'Average of (4+3+2+2+3)/5 = 2.8.',
          },
        ],
      },
      {
        id: 'p11-architecture',
        category: 'procedure',
        title: '3. Proposed Cloud Architecture (Task 23)',
        copyLabel: 'Copy Architecture',
        blocks: [
          {
            type: 'paragraph',
            text: 'Provider: Microsoft Azure, Central India. Request flow from users to data:',
          },
          {
            type: 'table',
            headers: ['Layer', 'Component', 'Purpose'],
            rows: [
              ['Users', 'Students, faculty, admins (browser/mobile)', 'Access via HTTPS'],
              [
                'Edge / network',
                'Azure Front Door + WAF, Virtual Network, NSGs, private endpoints',
                'Traffic filtering, TLS, DDoS protection, isolates data services from the internet',
              ],
              [
                'Identity / security',
                'Microsoft Entra ID (SSO, MFA, role-based access), Key Vault',
                'Authentication, authorisation, secret and key management',
              ],
              [
                'Compute',
                'Azure App Service (autoscale, 2+ instances)',
                'Hosts portal web app and API',
              ],
              [
                'Storage',
                'Azure Blob Storage (private, versioned, encrypted)',
                'Uploaded documents and assignments',
              ],
              [
                'Database',
                'Azure SQL Database (zone-redundant, automated backups)',
                'Student, course and request data',
              ],
              [
                'Monitoring',
                'Azure Monitor, Application Insights, Log Analytics, Microsoft Defender for Cloud',
                'Metrics, logs, alerts, security posture',
              ],
              [
                'Backup / DR',
                'Azure Backup, geo-redundant storage, SQL point-in-time restore',
                'Recovery',
              ],
            ],
          },
          {
            type: 'paragraph',
            leadLabel: 'Flow',
            text: 'Users → Front Door/WAF → App Service → (Entra ID for login) → SQL Database and Blob Storage via private endpoints → Monitor collects logs from every layer.',
          },
          {
            type: 'image',
            src: '/assets/diagrams/practical_11_architecture.png',
            alt: 'CampusConnect - Student Portal on Microsoft Azure (Central India) architecture diagram',
            caption: 'Figure 1: Proposed Azure architecture for the college student portal.',
          },
        ],
      },
      {
        id: 'p11-migration',
        category: 'procedure',
        title: '4. Workload Classification and Migration Plan (Task 24)',
        copyLabel: 'Copy Section',
        blocks: [
          {
            type: 'table',
            headers: ['Workload', '6 R', 'Reason'],
            rows: [
              ['Public notice website', 'Replatform', 'Move to App Service, minimal change'],
              [
                'Assignment / request portal',
                'Refactor (new build) or Repurchase (LMS such as Moodle/Classroom) if sufficient',
                'Currently manual or email-based; a cloud-native portal gives control',
              ],
              [
                'Student documents',
                'Replatform',
                'Move to Blob Storage with access control',
              ],
              ['Student records database', 'Replatform', 'Managed Azure SQL'],
              ['Email-based submission process', 'Retire', 'Replaced by portal'],
            ],
          },
          {
            type: 'paragraph',
            leadLabel: 'Phases',
            text: '(1) Assess – inventory, data classification, requirements; (2) Plan and pilot – landing zone, identity, pilot with one department; (3) Migrate – documents and database, then all departments outside exam weeks; (4) Optimise and govern – cost review, access review, DR test.',
          },
        ],
      },
      {
        id: 'p11-security-dr',
        category: 'procedure',
        title: '5. Identity, Backup, HA and DR (Task 25)',
        copyLabel: 'Copy Section',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                lead: 'Identity and access',
                text: 'Entra ID SSO with MFA for faculty and admins; roles: Student (own records and submissions), Faculty (own courses), Admin (portal management), IT Admin (infrastructure, privileged and time-limited); least privilege; quarterly access review.',
              },
              {
                lead: 'Backup',
                text: 'Azure SQL automated backups with point-in-time restore (e.g. 7–35 days); Blob soft delete and versioning; periodic restore test.',
              },
              {
                lead: 'High availability',
                text: 'two or more App Service instances, zone-redundant database where available, autoscale for admission/exam peaks.',
              },
              {
                lead: 'Disaster recovery',
                text: 'geo-redundant backups and a documented restore to a paired region.',
              },
              {
                lead: 'Proposed RTO = 4 hours',
                text: 'A student portal is important but not life-critical; a few hours of downtime is tolerable outside exam submission deadlines, and this keeps cost modest. Proposed RPO = 15 minutes (database point-in-time restore) because submissions and records should not be lost; uploaded documents are protected by versioning and geo-redundancy.',
              },
            ],
          },
        ],
      },
      {
        id: 'p11-cost',
        category: 'procedure',
        title: '6. Cost Estimate (Task 26) – indicative, verify in Azure Pricing Calculator',
        copyLabel: 'Copy Cost Estimate',
        blocks: [
          {
            type: 'table',
            headers: ['Item', 'Assumption', 'Approx. monthly (USD)'],
            rows: [
              ['App Service', 'Standard/Premium small plan, 2 instances', '100–140'],
              ['Azure SQL Database', 'General Purpose small / DTU Standard tier', '30–75'],
              ['Blob Storage', '200 GB hot, LRS/GRS', '5–10'],
              ['Front Door / WAF', 'Basic/Standard tier', '35–40'],
              ['Monitoring and backup', 'Log Analytics with limited ingestion, backup storage', '15–25'],
              ['Total', 'Region Central India, on-demand', '≈ 185–290'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Excluded: taxes, support plan, Microsoft 365 licences, domain, large data egress, any one-time migration effort. Budget alert: set at 80% and 100% of a ~USD 250 monthly budget. Optimisation ideas: reserved instances or savings plans after usage stabilises, scale down outside exam periods, move old documents to Cool/Archive tier, remove WAF in the pilot phase, tag all resources by department.',
          },
        ],
      },
      {
        id: 'p11-monitoring',
        category: 'procedure',
        title: '7. Monitoring and Incident Response (Task 27)',
        copyLabel: 'Copy Section',
        blocks: [
          {
            type: 'subheading',
            text: 'Monitoring measures / alerts:',
          },
          {
            type: 'numberedSteps',
            labelStyle: 'number',
            items: [
              {
                num: '1',
                text: 'App Service CPU > 80% for 10 minutes and HTTP 5xx error rate above threshold.',
              },
              {
                num: '2',
                text: 'Portal availability / response time (health probe fails or latency above 2 seconds).',
              },
              {
                num: '3',
                text: 'Database DTU/CPU > 85% or storage > 80% full.',
              },
              {
                num: '4',
                text: 'Failed login spike or sign-ins from unusual locations (Entra ID).',
              },
              {
                num: '5',
                text: 'Backup job failure or missing backup.',
              },
              {
                num: '6',
                text: 'Budget reaching 80% of the monthly limit.',
              },
              {
                num: '7',
                text: 'Blob storage public-access change or unusual download volume.',
              },
            ],
          },
          {
            type: 'paragraph',
            leadLabel: 'Incident response process',
            text: 'Detect (alert) → Triage and assign severity → Contain (block account, disable access, scale up) → Resolve (fix, restore from backup if needed) → Communicate (notify affected users and management) → Review (post-incident report and preventive action).',
          },
        ],
      },
      {
        id: 'p11-risks',
        category: 'procedure',
        title: '8. Risks, Mitigations and Governance (Task 28)',
        copyLabel: 'Copy Section',
        blocks: [
          {
            type: 'table',
            headers: ['Risk', 'Mitigation'],
            rows: [
              [
                'Student data exposure',
                'Private storage, encryption, RBAC, MFA, logging, no real data in demos',
              ],
              ['Exam-period overload', 'Autoscale, load testing before exams, caching'],
              ['Cost overrun', 'Budgets, alerts, tagging, monthly review'],
              ['Skills gap', 'Training, runbooks, support partner'],
              ['Data loss or outage', 'Backups, geo-redundancy, tested DR plan'],
              [
                'Vendor lock-in',
                'Standard technologies (SQL, containers, open formats), exportable data',
              ],
            ],
          },
          {
            type: 'paragraph',
            leadLabel: 'Governance controls',
            text: 'resource tagging (owner, department, environment), Azure Policy to enforce encryption and region, change approval, quarterly access review, data-retention policy, named owner for every resource.',
          },
        ],
      },
      {
        id: 'p11-evidence',
        category: 'observation',
        title: 'Project Observation / Evidence Sheet',
        copyLabel: 'Copy Observation',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Student observation / evidence to attach'],
            rows: [
              [
                'Business requirements',
                '2,000 students, seasonal peaks, secure role-based access, predictable cost, small IT team',
              ],
              [
                'Current-state assessment',
                'Inventory table and readiness score 2.8/5; gaps: skills, identity, security',
              ],
              [
                'Architecture',
                'Azure layered design (Front Door/WAF, App Service, SQL, Blob, Entra ID, Monitor); diagram in Figure 1',
              ],
              ['Migration', '6 R table and four-phase roadmap above'],
              ['Security and governance', 'Roles, least privilege, MFA, encryption, tagging and ownership'],
              [
                'Cost management',
                'Calculator estimate (≈ USD 185–290), assumptions, budget alert, optimisation ideas',
              ],
              [
                'Availability and recovery',
                'Multi-instance, geo-redundant backups, RTO 4 hrs, RPO 15 min',
              ],
              ['Operations', 'Seven alerts, logs and metrics, six-step incident process'],
              [
                'Validation',
                'Attach screenshots of calculator output and (if instructor approves) a safe demo; no real student data',
              ],
            ],
          },
        ],
      },
      {
        id: 'p11-reflection',
        category: 'viva',
        title: 'General Observation and Reflection',
        copyLabel: 'Copy Reflection',
        blocks: [
          {
            type: 'qa',
            items: [
              {
                num: '29',
                question: 'Evidence that most influenced the recommendation.',
                answer:
                  'The small IT team and the need for secure role-based access mattered most. They pointed to managed PaaS services and a strong identity service rather than self-managed VMs. The near-identical VM prices across providers showed that cost was not the deciding factor.',
              },
              {
                num: '30',
                question: 'Assumptions that could change the decision.',
                answer:
                  'The college already using Google Workspace (favours GCP) or AWS credits/skills; actual user concurrency and storage growth; legal data-residency requirements; whether the billing vendor supports cloud/new OS; and the real exchange rate and pricing on the date of calculation.',
              },
              {
                num: '31',
                question: 'How security, availability and cost shaped the design.',
                answer:
                  'Security drove Entra ID with MFA, private endpoints, encryption and least privilege. Availability drove multiple instances, autoscaling and geo-redundant backups with RTO 4 hours / RPO 15 minutes. Cost shaped the choice of PaaS, small tiers, autoscaling instead of oversizing, budget alerts and deferring premium DR options.',
              },
              {
                num: '32',
                question: 'Additional information to request before implementation.',
                answer:
                  'Exact data volumes and growth; peak concurrent users; data classification and legal/retention requirements; existing identity system and licences; integration needs (LMS, ERP, email); acceptable downtime and data-loss limits confirmed by management; approved budget; available staff skills; and vendor support statements for legacy applications.',
              },
            ],
          },
        ],
      },
    ],
  },
];
