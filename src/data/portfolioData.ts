export interface CaseStudy {
  id: string;
  title: string;
  context: string;
  period: string;
  category: 'backend' | 'architecture' | 'ai';
  problem: string;
  whatIBuilt: string;
  outcome: string;
  stack: string[];
  codeSnippet: {
    filename: string;
    note: string;
    code: string;
  };
}

export interface CareerEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  track: 'Engineering' | 'AI Evaluation' | 'Media & Writing';
  intro: string;
  highlights: string[];
  tools: string[];
}

export interface EngineeringNote {
  id: string;
  title: string;
  topic: string;
  summary: string;
  takeaway: string;
}

export const PROFILE = {
  name: 'Ibrahim Nuhu',
  role: 'Software Engineer (.NET Backend & Microservices)',
  secondaryRole: 'AI Evaluation Specialist',
  location: 'Lagos, Nigeria',
  email: 'Nuhuibrahim04@gmail.com',
  phone: '+234 811 455 5380',
  resumeUrl: '/Ibrahim_Nuhu_Resume.pdf',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ochefi-latency-refactor',
    title: 'Cutting API response time by 40% across a 140-file .NET 8 codebase',
    context: 'Ochefi Technologies',
    period: '2025 - Present',
    category: 'architecture',
    problem:
      'High-traffic endpoints were slowing down under load because domain logic was tightly coupled to unoptimized EF Core queries and repeated database round-trips.',
    whatIBuilt:
      'I untangled over 140 files across domain, persistence, migrations, and infrastructure layers into a strict Clean Architecture layout. For hot paths, I replaced repeated LINQ translation overhead with compiled EF Core queries and added a distributed Redis cache-aside layer.',
    outcome:
      'Average endpoint latency dropped by 40%, and we shipped the multi-layer refactor to production with zero regressions.',
    stack: ['C#', '.NET 8', 'ASP.NET Core', 'EF Core', 'Redis', 'SQL Server', 'Clean Architecture'],
    codeSnippet: {
      filename: 'CompiledOrderQueries.cs',
      note: 'Pre-compiling hot-path EF Core queries removes expression-tree translation overhead on every request.',
      code: `public static class CompiledOrderQueries
{
    private static readonly Func<AppDbContext, Guid, CancellationToken, Task<OrderSummaryDto?>>
        GetByIdCompiled = EF.CompileAsyncQuery(
            (AppDbContext db, Guid orderId, CancellationToken ct) =>
                db.Orders
                  .AsNoTracking()
                  .Where(o => o.Id == orderId && !o.IsArchived)
                  .Select(o => new OrderSummaryDto(
                      o.Id,
                      o.CustomerReference,
                      o.TotalAmount,
                      o.Status.ToString(),
                      o.UpdatedAtUtc))
                  .FirstOrDefault());

    public static Task<OrderSummaryDto?> GetOrderSummaryAsync(
        this AppDbContext context,
        Guid orderId,
        CancellationToken ct) => GetByIdCompiled(context, orderId, ct);
}`,
    },
  },
  {
    id: 'blue-pages-microservices',
    title: 'Splitting credit, bidding, and RFQ workflows into 5 decoupled microservices',
    context: 'Blue Pages Project',
    period: '2021 - Present',
    category: 'backend',
    problem:
      'Credit underwriting, bid processing, and RFQ management needed independent scaling and clear domain boundaries without exposing internal service topology to client apps.',
    whatIBuilt:
      'I designed five ASP.NET Core microservices around Domain-Driven Design aggregates. I placed an Ocelot API Gateway in front of 30+ REST endpoints to handle routing and auth, connected asynchronous workflows over RabbitMQ, and containerized the entire stack with Docker Compose.',
    outcome:
      'Cut local and staging environment setup time in half (50%) and kept credit underwriting decoupled from downstream notification spikes.',
    stack: ['ASP.NET Core', 'Domain-Driven Design', 'Ocelot Gateway', 'RabbitMQ', 'PostgreSQL', 'Docker Compose'],
    codeSnippet: {
      filename: 'ProcessCreditBidHandler.cs',
      note: 'Domain state commits inside the aggregate transaction before publishing integration events to RabbitMQ.',
      code: `public sealed class ProcessCreditBidHandler(
    ICreditRepository repository,
    IMessageBus eventBus,
    ILogger<ProcessCreditBidHandler> logger)
    : IRequestHandler<ProcessCreditBidCommand, Result<BidReceiptDto>>
{
    public async Task<Result<BidReceiptDto>> Handle(
        ProcessCreditBidCommand cmd,
        CancellationToken ct)
    {
        var account = await repository.GetByAccountIdAsync(cmd.AccountId, ct);
        if (account is null || !account.CanUnderwrite(cmd.RequestedAmount))
            return Result<BidReceiptDto>.Failure("Underwriting limit exceeded.");

        var allocation = account.CommitBidAllocation(cmd.RequestedAmount, cmd.RfqId);
        await repository.UnitOfWork.SaveEntitiesAsync(ct);

        await eventBus.PublishAsync(new BidCommittedIntegrationEvent(
            allocation.Id, account.Id, cmd.RequestedAmount), ct);

        logger.LogInformation("Committed RFQ bid {AllocationId}", allocation.Id);
        return Result<BidReceiptDto>.Success(allocation.ToReceiptDto());
    }
}`,
    },
  },
  {
    id: 'examhub-and-frontier-evals',
    title: 'ExamHub (.NET AI) & Frontier Model Evaluation Benchmarks',
    context: 'Handshake AI / Mercor / Independent',
    period: '2025 - 2026',
    category: 'ai',
    problem:
      'Evaluating frontier LLMs requires deterministic verification rather than gut-feel grading, and course PDFs need structured extraction before generating reliable practice exams.',
    whatIBuilt:
      'On the product side, I built ExamHub using ASP.NET Core, Microsoft.Extensions.AI, and Semantic Kernel to turn uploaded course PDFs into graded practice exams. On the evaluation side (Project Omega & Project Lighthouse), I wrote adversarial tax/finance prompts and Python verification scripts to audit 20+ client personas.',
    outcome:
      'Lifted grading guidance quality scores from 4.30 to 4.65 across 9 simulated enterprise environments and authored the calibration playbook used to onboard fellow reviewers.',
    stack: ['ASP.NET Core', 'Semantic Kernel', 'Microsoft.Extensions.AI', 'Python', 'RLHF', 'Rubric Engineering'],
    codeSnippet: {
      filename: 'ExamRubricEvaluator.cs',
      note: 'Using Microsoft.Extensions.AI typed responses to enforce deterministic rubric checks against source facts.',
      code: `public sealed class ExamRubricEvaluator(IChatClient chatClient)
{
    public async Task<EvaluationScorecard> EvaluateSubmissionAsync(
        ExamQuestionPrompt prompt,
        string candidateAnswer,
        CancellationToken ct)
    {
        var rubricInstruction = $"""
            Grade the submission strictly against the required factual anchors:
            Topic: {prompt.CoreTopic}
            Anchors: {string.Join(", ", prompt.DeterministicFacts)}
            Return JSON with score (0.0 to 5.0) and specific failure notes.
            """;

        var response = await chatClient.GetResponseAsync<EvaluationScorecard>(
            [
                new ChatMessage(ChatRole.System, rubricInstruction),
                new ChatMessage(ChatRole.User, candidateAnswer)
            ],
            cancellationToken: ct);

        return response.Result;
    }
}`,
    },
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'ef-core-dapper',
    title: 'When to pair EF Core with Dapper in the same .NET solution',
    topic: 'Data Access & SQL',
    summary:
      'At Sysbeams, using EF Core for write-side aggregates and schema migrations while dropping down to Dapper for reporting projections cut query execution times by 35%.',
    takeaway: 'Use EF Core where change tracking protects domain invariants; use Dapper or compiled queries where read throughput dominates.',
  },
  {
    id: 'adversarial-evals',
    title: 'How frontier models fail on real-world financial and tax edge cases',
    topic: 'AI Evaluation (Project Lighthouse)',
    summary:
      'When designing prompts where at least 2 of 3 frontier models must fail, generic questions do not work. Models slip on multi-constraint interactions like HSA catch-up limits combined with safe-harbor estimated tax rules.',
    takeaway: 'Every evaluation task I ship is paired with a deterministic Python script so the golden answer key is mathematically proven.',
  },
  {
    id: 'journalism-to-debugging',
    title: 'What broadcast newsrooms taught me about debugging distributed systems',
    topic: 'Communication & Root-Cause Analysis',
    summary:
      'Before writing C# full-time, I studied Mass Communication and worked in newsrooms at Channels Television and AIT. You learn quickly never to report an unverified assumption.',
    takeaway: 'Whether I am narrating a live VS Code debugging session for Mercor or writing a post-mortem, I trace the exact execution plan and log evidence first.',
  },
];

export const CAREER_HISTORY: CareerEntry[] = [
  {
    id: 'ochefi',
    role: 'Software Engineer',
    company: 'Ochefi Technologies',
    location: 'Lagos, Nigeria',
    period: 'Jan 2025 - Present',
    track: 'Engineering',
    intro:
      'Building and refactoring high-availability ASP.NET Core (.NET 8) backend services using Clean Architecture.',
    highlights: [
      'Reduced average response latency by 40% on high-traffic endpoints through distributed Redis caching, compiled EF Core queries, and SQL query tuning.',
      'Resolved architectural integration challenges across 140+ files spanning domain, data access, EF Core migrations, and infrastructure layers with zero post-release regressions.',
      'Diagnosed production bugs across distributed services by inspecting database schemas, SQL execution plans, and service logs.',
    ],
    tools: ['C#', '.NET 8', 'ASP.NET Core', 'Clean Architecture', 'EF Core', 'Redis', 'SQL Server'],
  },
  {
    id: 'mercor-handshake',
    role: 'AI Evaluation Specialist & Technical Contributor',
    company: 'Handshake AI & Mercor (Contract)',
    location: 'Remote',
    period: 'Apr 2026 - Present',
    track: 'AI Evaluation',
    intro:
      'Designing code and domain evaluations, grading frontier model rollouts, and recording live-narrated debugging walkthroughs.',
    highlights: [
      'Project Omega Fellowship (Handshake AI): Built complete evaluation tasks, golden deliverables, and grading rubrics across 9 simulated business environments, raising guidance quality scores from 4.30 to 4.65.',
      'Project Lighthouse (Handshake AI): Rebuilt evaluation tasks across 20+ personal finance personas and wrote Python scripts to programmatically verify deterministic answer keys.',
      'Mercor Technical Contributor: Completed live narrated software development and refactoring sessions in VS Code and macOS Terminal to produce frontier AI training data.',
    ],
    tools: ['Python', 'C#', 'RLHF', 'Adversarial Prompting', 'VS Code', 'macOS Terminal'],
  },
  {
    id: 'sysbeams',
    role: 'Backend Developer',
    company: 'Sysbeams',
    location: 'Lagos, Nigeria',
    period: 'Jan 2022 - Dec 2024',
    track: 'Engineering',
    intro:
      'Developed RESTful APIs, relational schemas, and authentication workflows for enterprise web applications.',
    highlights: [
      'Designed PostgreSQL and SQL Server schemas and refactored slow queries with EF Core and Dapper, cutting data retrieval times by 35%.',
      'Implemented JWT, OAuth2, and Role-Based Access Control (RBAC) to protect sensitive user boundaries.',
      'Integrated backend APIs with React.js and Vue.js frontend teams and wrote onboarding documentation for new engineers.',
    ],
    tools: ['.NET Core', 'PostgreSQL', 'SQL Server', 'Dapper', 'EF Core', 'JWT / OAuth2', 'React.js', 'Vue.js'],
  },
  {
    id: 'blue-pages',
    role: 'Backend Developer (Freelance)',
    company: 'Blue Pages Project',
    location: 'Remote',
    period: 'Jan 2021 - Present',
    track: 'Engineering',
    intro:
      'Architected a 5+ microservice backend automating credit operations, bid processing, and RFQ management.',
    highlights: [
      'Configured and deployed an Ocelot API Gateway to centralize routing, authentication, and aggregation across 30+ REST endpoints.',
      'Built asynchronous inter-service pipelines with RabbitMQ for fault-tolerant event handling.',
      'Containerized all backend services with Docker and Docker Compose, reducing environment setup and deployment times by 50%.',
    ],
    tools: ['ASP.NET Core', 'DDD', 'Ocelot API Gateway', 'RabbitMQ', 'Docker Compose'],
  },
  {
    id: 'media-writing',
    role: 'Technical Writer & Broadcast News Intern',
    company: 'Independent / AIT & Channels Television',
    location: 'Nigeria',
    period: 'Dec 2019 - Present',
    track: 'Media & Writing',
    intro:
      'Writing technical documentation, recording code walkthroughs, and applying newsroom fact-checking discipline.',
    highlights: [
      'Write clear technical articles, documentation, and recorded video walkthroughs edited in Adobe Premiere Pro.',
      'Conducted field reporting, primary-source verification, and broadcast script writing at Africa Independent Television (AIT) and Channels Television.',
      'Earned B.Sc. in Mass Communication from Kwara State University, Malete (2017 - 2021).',
    ],
    tools: ['Technical Documentation', 'Copy-Editing', 'Fact Verification', 'Adobe Premiere Pro'],
  },
];

export const TOOLKIT_GROUPS = [
  {
    heading: 'Backend & Architecture',
    items: [
      'C# & ASP.NET Core (.NET 8)',
      'Clean Architecture & Domain-Driven Design (DDD)',
      'Microservices & Ocelot API Gateway',
      'CQRS & MediatR',
      'Event-Driven Systems & SignalR',
      'RESTful API Design & OpenAPI / Swagger',
    ],
  },
  {
    heading: 'Data, Caching & DevOps',
    items: [
      'PostgreSQL, SQL Server & MySQL',
      'Entity Framework Core & Dapper',
      'Redis Distributed Caching',
      'RabbitMQ Message Brokers',
      'Docker & Docker Compose',
      'GitHub Actions, Azure DevOps & AWS CI/CD',
      'JWT, OAuth2 & Role-Based Access Control',
    ],
  },
  {
    heading: 'AI Evaluation & Applied AI',
    items: [
      'Microsoft.Extensions.AI & Semantic Kernel',
      'RLHF & Frontier Model Rollout Scoring',
      'Deterministic Python Verification Scripts',
      'Adversarial Prompt & Rubric Engineering',
      'Live Narrated Coding & Debugging Walkthroughs',
    ],
  },
  {
    heading: 'Languages, Frontend & Workflow',
    items: [
      'Python, TypeScript & JavaScript (ES6+)',
      'React.js & Vue.js Integration',
      'macOS, Zsh/Bash Terminal & VS Code',
      'Git, Postman & LINQPad',
      'Technical Writing & Onboarding Playbooks',
    ],
  },
];
