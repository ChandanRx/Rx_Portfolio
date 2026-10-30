import React from "react"
import {
  ShieldAlert,
  Server,
  Layers,
  Database,
  Cpu,
  Lock,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Code2,
  Terminal,
  Activity,
  CalendarCheck
} from "lucide-react"

export default function ArticleAiFrontend() {
  return (
    <div className="space-y-12 text-base md:text-lg leading-relaxed text-foreground/85 font-normal">
      {/* Intro */}
      <div className="space-y-5">
        <p className="text-xl md:text-2xl font-medium text-foreground">
          Let&apos;s be honest.
        </p>
        <p>
          If your entire development skill set revolves around writing React components, styling buttons, building dashboards, connecting a few APIs, and making everything look beautiful, you need to ask yourself an uncomfortable question:
        </p>
        <p className="text-xl md:text-2xl font-bold text-primary py-3">
          What happens when AI can do most of that work in minutes?
        </p>
        <p>
          Not someday. Right now, AI tools can generate interfaces, build reusable components, create responsive layouts, write forms, implement common interactions, and turn screenshots into working code.
        </p>
        <p>
          The things that once took hours of manual frontend development can now be generated remarkably quickly.
        </p>
        <p>
          And while some developers are learning how to use these tools to become more productive, others are still measuring their skills by how quickly they can write components from scratch.
        </p>
        <p className="font-semibold text-foreground">That&apos;s a problem.</p>
        <p>
          Because the value of a developer has never truly been about how many lines of code they can write. It has always been about the problems they can solve.
        </p>
        <p className="font-medium text-primary">
          And when writing code becomes easier, understanding the problem becomes even more important.
        </p>
      </div>

      {/* Section 1 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">01.</span>
          The Uncomfortable Truth About Frontend Development
        </h2>
        <div className="space-y-4">
          <p>First, let&apos;s get something straight.</p>
          <p>
            Frontend development is not useless. A great frontend engineer understands accessibility, performance, browser behavior, state management, rendering, user experience, and complex application architecture.
          </p>
          <p className="font-semibold text-foreground">That expertise is valuable.</p>
          <p>
            But there&apos;s a massive difference between being a frontend engineer and being someone who knows how to assemble a UI using React, Tailwind CSS, and a collection of components.
          </p>
          <p>
            One understands how the application works. The other may understand only how to make it look like it works. And AI is putting increasing pressure on that second category.
          </p>
          <div className="space-y-1.5 py-1 text-sm md:text-base">
            <div>• Need a dashboard? <span className="text-primary font-medium">Generate it.</span></div>
            <div>• Need a responsive landing page? <span className="text-primary font-medium">Generate it.</span></div>
            <div>• Need a form with validation, a sidebar, charts, tables, and modals? <span className="text-primary font-medium">AI can build those too.</span></div>
          </div>
          <p>
            Of course, the generated code might contain bugs, accessibility problems, unnecessary complexity, or poor design decisions. It still needs to be reviewed and tested. But the barrier to producing a reasonably polished interface has dropped significantly.
          </p>
          <p className="font-semibold text-foreground text-lg md:text-xl">
            If your only competitive advantage is that you can manually build what AI can generate, you need a better competitive advantage.
          </p>
          <p>
            Your job is not to compete with AI at typing code. Your job is to develop the judgment to know what should be built, how it should work, and whether it is actually correct.
          </p>
        </div>
      </section>

      {/* Section 2 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">02.</span>
          Building an Interface Is Not the Same as Building Software
        </h2>
        <div className="space-y-4">
          <p>Imagine you build a beautiful e-commerce application.</p>
          <p>
            The homepage looks amazing. Product cards are perfectly aligned. The animations are smooth. The cart works in a demo. You proudly show it in your portfolio.
          </p>
          <p className="font-semibold text-foreground pt-2">Now let&apos;s ask some questions:</p>

          <div className="grid gap-3 sm:grid-cols-2 my-4">
            {[
              "What happens when two users try to purchase the last item simultaneously?",
              "How do you prevent users from changing the price of a product through browser tools?",
              "What happens if a payment succeeds but the server crashes before recording the order?",
              "How do you prevent duplicate orders when a payment provider retries a webhook?",
              "How do you handle database failures gracefully without data loss?",
              "How do you protect customer private information and credentials?",
              "How do you know the application can handle ten thousand concurrent users?",
              "How do you investigate a production issue when everything works on your local machine?"
            ].map((q, idx) => (
              <div key={idx} className="py-2 flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground/90">{q}</span>
              </div>
            ))}
          </div>

          <p>
            If you cannot answer these questions yet, that&apos;s completely fine. Every engineer starts somewhere.
          </p>
          <p>
            But these are the questions that reveal the difference between building an interface and engineering a reliable system. A working demo proves that you can make something function under certain conditions.
          </p>
          <p className="font-semibold text-primary">
            A production-ready application must also handle unexpected behavior, failures, security threats, concurrency, data consistency, and real users.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">03.</span>
          The Backend Is Where Things Get Serious
        </h2>
        <div className="space-y-4">
          <p>
            The backend is not simply a place where you write CRUD APIs and connect a database. It&apos;s where you define the rules that protect your application and determine how it behaves.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 my-6">
            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <div className="flex items-center gap-2 text-primary font-bold mb-2">
                <Lock size={18} />
                <span className="text-foreground font-semibold text-base">Authentication & AuthZ</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Making a login form is simple. Building secure session management, refresh tokens, token expiration, authorization, rate limiting, and vulnerability defense is the real challenge.
              </p>
            </div>

            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <div className="flex items-center gap-2 text-primary font-bold mb-2">
                <Activity size={18} />
                <span className="text-foreground font-semibold text-base">Payment Consistency</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Calling a payment API is easy. Ensuring orders aren&apos;t duplicated, webhook retries are idempotent, and ledger states remain consistent across failures is engineering.
              </p>
            </div>

            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <div className="flex items-center gap-2 text-primary font-bold mb-2">
                <Database size={18} />
                <span className="text-foreground font-semibold text-base">Databases & Integrity</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Fetching rows is basic. Understanding indexing, transactions, isolation levels, query execution plans, locking, and connection pooling protects application scale.
              </p>
            </div>

            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <div className="flex items-center gap-2 text-primary font-bold mb-2">
                <Cpu size={18} />
                <span className="text-foreground font-semibold text-base">Performance & Caching</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Adding cache might speed up an endpoint, but invalidating it correctly and avoiding cross-user data leakage is critical to prevent dangerous bugs.
              </p>
            </div>
          </div>

          <p className="font-semibold text-foreground text-lg">
            The backend isn&apos;t valuable because it&apos;s harder to write. It&apos;s valuable because the decisions behind it affect the correctness, security, reliability, and scalability of the entire product.
          </p>
        </div>
      </section>

      {/* Section 4 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">04.</span>
          Stop Confusing Framework Knowledge With Engineering Knowledge
        </h2>
        <div className="space-y-4">
          <p>
            Knowing React does not automatically make someone a strong software engineer. The same applies to Next.js, NestJS, Express, PostgreSQL, MongoDB, Prisma, and every other technology.
          </p>
          <p>
            Frameworks are tools. They help you implement solutions, but they don&apos;t replace your understanding of the underlying concepts.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-foreground/80 text-sm md:text-base">
            <li>You can learn NestJS decorators without understanding dependency injection.</li>
            <li>You can use Prisma without understanding SQL queries.</li>
            <li>You can implement JWT authentication without understanding its security limitations.</li>
            <li>You can use Redis without knowing when caching is appropriate.</li>
            <li>And you can generate an entire application with AI without understanding most of the code inside it.</li>
          </ul>
          <p className="font-semibold text-primary pt-2">
            Frameworks make implementation easier. Fundamentals make you independent.
          </p>
        </div>
      </section>

      {/* Section 5 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">05.</span>
          What Should You Actually Learn to Become a Strong Backend Engineer?
        </h2>
        <p className="mb-6">
          If you want to move beyond building interfaces and become a well-rounded engineer, build your knowledge layer by layer:
        </p>

        <div className="space-y-4">
          {[
            {
              layer: "Layer 1: Programming Fundamentals",
              badge: "Core",
              desc: "Deep TypeScript and Node.js. Master asynchronous programming, promises, the event loop, error propagation, data structures, and maintainable package architecture."
            },
            {
              layer: "Layer 2: HTTP, APIs, and Networking",
              badge: "Protocols",
              desc: "HTTP methods, status codes, headers, cookies, CORS, DNS, TLS, and request-response lifecycles. REST resource modeling, pagination, filtering, validation, and idempotency."
            },
            {
              layer: "Layer 3: Databases and SQL",
              badge: "Data",
              desc: "PostgreSQL and raw SQL before ORMs. Relationships, constraints, indexing, transactions, ACID properties, isolation levels, EXPLAIN ANALYZE, and connection pooling."
            },
            {
              layer: "Layer 4: Backend Architecture",
              badge: "Design",
              desc: "Controllers, services, repositories, dependency injection, separation of concerns, centralized error handling, background queues, and integration testing."
            },
            {
              layer: "Layer 5: Security",
              badge: "Protection",
              desc: "OWASP Top 10, broken object-level authorization (BOLA), SQL injection prevention, brute force mitigation, secret management, and never trusting the frontend for auth."
            },
            {
              layer: "Layer 6: Performance and Scalability",
              badge: "Scale",
              desc: "Spotting bottlenecks before adding servers. Index tuning, caching strategies, N+1 query elimination, Redis queues, and stateless service design."
            },
            {
              layer: "Layer 7: Deployment and Production Engineering",
              badge: "Operations",
              desc: "Docker fundamentals, CI/CD pipelines, structured logging, monitoring, metrics, zero-downtime database migrations, and failure recovery."
            }
          ].map((item, idx) => (
            <div key={idx} className="py-3">
              <div className="w-8 h-0.5 bg-primary mb-2.5" />
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-mono font-bold text-primary">L{idx + 1}</span>
                <h4 className="font-bold text-base text-foreground">{item.layer}</h4>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 font-semibold">{item.badge}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">06.</span>
          Learn System Design Before You Start Chasing Microservices
        </h2>
        <div className="space-y-4">
          <p>
            System design is where you begin thinking beyond individual functions and endpoints. Instead of asking, &ldquo;How do I build this API?&rdquo; you start asking, &ldquo;How should this entire system behave?&rdquo;
          </p>
          <p>
            Don&apos;t jump straight into microservices because they sound advanced. A well-designed monolith is often a much better engineering decision than a poorly designed distributed system.
          </p>
          <p className="font-semibold text-primary text-lg">
            Real system design is not about using the most complicated technology. It&apos;s about making the right trade-offs for the problem you&apos;re solving.
          </p>
        </div>
      </section>

      {/* Section 7 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">07.</span>
          Use AI, But Don&apos;t Let It Become Your Brain
        </h2>
        <div className="space-y-4">
          <p>
            I&apos;m not going to tell you to stop using AI. That would be pointless. AI can explain unfamiliar concepts, generate boilerplate, write tests, review code, suggest optimizations, and accelerate debugging.
          </p>
          <p className="font-semibold text-foreground">Use it. But change how you use it.</p>
          <p className="text-foreground font-bold text-lg md:text-xl">
            Never let AI write code that you&apos;re unwilling to take responsibility for.
          </p>
          <p>
            You don&apos;t need to memorize every line it generates. You do need to understand the important behavior, risks, assumptions, and failure modes of the code you ship.
          </p>
        </div>
      </section>

      {/* Section 8 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">08.</span>
          Build Projects That Force You to Think
        </h2>
        <p className="mb-4">
          Tutorials are useful, but watching someone build a backend is not the same as being able to design one yourself. Build projects that expose you to real engineering problems:
        </p>

        <div className="grid sm:grid-cols-3 gap-6 my-6">
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <h4 className="font-bold text-base text-foreground mb-2">1. E-commerce Backend</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Handle simultaneous purchases of the last item.</li>
              <li>Make webhook processing safe and idempotent.</li>
              <li>Prevent order tampering and duplicate checkouts.</li>
            </ul>
          </div>
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <h4 className="font-bold text-base text-foreground mb-2">2. Invoice & Billing System</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Keep financial calculations strictly consistent.</li>
              <li>Generate unique sequential invoice numbers.</li>
              <li>Generate PDFs using asynchronous worker queues.</li>
            </ul>
          </div>
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <h4 className="font-bold text-base text-foreground mb-2">3. Community App at Scale</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>High-volume feed pagination and caching.</li>
              <li>Object storage media processing and uploads.</li>
              <li>Rate limiting, spam prevention, and monitoring.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 9 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">09.</span>
          Stop Measuring Your Progress by How Many Technologies You Know
        </h2>
        <div className="space-y-4">
          <p>
            It&apos;s easy to fall into the trap of collecting technologies: React, Next.js, NestJS, PostgreSQL, MongoDB, Prisma, Redis, Docker, Kubernetes, AWS.
          </p>
          <p>
            You don&apos;t become a stronger engineer by knowing the names of more tools. You become stronger when you can explain why you chose a tool, what alternatives exist, what trade-offs it introduces, and how to diagnose its failure.
          </p>
          <p className="font-semibold text-primary">Depth matters. Learn fewer things properly before adding more technologies to your stack.</p>
        </div>
      </section>

      {/* Section 10 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">10.</span>
          A Practical 90-Day Roadmap
        </h2>
        <div className="grid sm:grid-cols-3 gap-6 my-6">
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <div className="text-xs font-mono font-bold text-primary mb-1">DAYS 1–30</div>
            <h4 className="font-bold text-base text-foreground mb-1.5">Fundamentals</h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TypeScript, Node.js, HTTP, REST APIs, PostgreSQL, and raw SQL. Build clean auth, validation, relationships, pagination, and error handling.
            </p>
          </div>
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <div className="text-xs font-mono font-bold text-primary mb-1">DAYS 31–60</div>
            <h4 className="font-bold text-base text-foreground mb-1.5">Reliability & Security</h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Integration tests, transactions, structured logging, rate limiting, and secure authorization. Debug slow queries and introduce Redis queues.
            </p>
          </div>
          <div className="py-2">
            <div className="w-8 h-0.5 bg-primary mb-3" />
            <div className="text-xs font-mono font-bold text-primary mb-1">DAYS 61–90</div>
            <h4 className="font-bold text-base text-foreground mb-1.5">Production & Design</h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Deploy your app, add monitoring, automated testing, simulate server failures, test concurrent load, and document architectural decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Final Thoughts */}
      <section className="pt-8 border-t border-border space-y-4">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Final Thoughts: Become the Developer Who Understands the Whole System
        </h2>
        <p>
          The future of software development isn&apos;t as simple as frontend developers losing their jobs and backend developers becoming untouchable. AI is improving at both frontend and backend work.
        </p>
        <p className="font-bold text-foreground text-xl">
          Backend engineering is not an escape from AI. Deep engineering knowledge is.
        </p>
        <p>
          In a world where generating code is becoming easier, the real advantage isn&apos;t simply knowing how to write it. It&apos;s knowing <span className="text-primary font-semibold">what to build, why it should work, how it can fail, and how to make it reliable.</span>
        </p>
        <div className="my-6">
          <p className="text-xl md:text-2xl font-bold text-foreground">
            Don&apos;t just become better at generating applications. Become better at engineering them.
          </p>
        </div>
      </section>
    </div>
  )
}
