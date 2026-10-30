import React from "react"
import {
  Code2,
  Server,
  Database,
  Layers,
  ShieldCheck,
  Cloud,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Workflow,
  Sparkles
} from "lucide-react"

export default function ArticleSkillsTomorrow() {
  const skillAreas = [
    {
      title: "1. Programming Fundamentals",
      badge: "Core",
      icon: <Code2 size={18} className="text-primary" />,
      desc: "Don't underestimate the importance of understanding programming itself. Learn JavaScript and TypeScript deeply. Understand asynchronous programming, promises, the event loop, data structures, algorithms, memory, error handling, and debugging. Learn how your code behaves rather than simply memorizing syntax."
    },
    {
      title: "2. Backend Engineering",
      badge: "Architecture",
      icon: <Server size={18} className="text-primary" />,
      desc: "Don't stop at building basic CRUD APIs. Learn how to design backend systems that handle real-world scale: Node.js, TypeScript, NestJS or Express, REST API design, authentication and authorization, validation, background jobs, Redis caching, file storage, logging, and monitoring."
    },
    {
      title: "3. Databases and Data Management",
      badge: "Data",
      icon: <Database size={18} className="text-primary" />,
      desc: "A database is much more than a place to store information. Learn PostgreSQL and write raw SQL without relying entirely on an ORM. Master relationships, normalization, indexing, query optimization, ACID transactions, isolation levels, constraints, and connection pooling."
    },
    {
      title: "4. System Design and Architecture",
      badge: "Systems",
      icon: <Layers size={18} className="text-primary" />,
      desc: "Learn how applications communicate, how services interact, and how data moves through a system. Study clean monoliths, modular systems, microservice trade-offs, caching strategies, message queues, event-driven architectures, and distributed system fundamentals."
    },
    {
      title: "5. Security",
      badge: "Protection",
      icon: <ShieldCheck size={18} className="text-primary" />,
      desc: "A beautiful application with poor security is still a bad application. Learn password hashing, secure sessions, JWT limitations, rate limiting, input sanitization, and the OWASP Top 10. Understand why backend permission enforcement is non-negotiable."
    },
    {
      title: "6. Cloud, DevOps, and Deployment",
      badge: "DevOps",
      icon: <Cloud size={18} className="text-primary" />,
      desc: "Being able to build an application is only part of the job. You should also understand how to run it reliably: Linux fundamentals, Git, CI/CD pipelines, Docker containerization, environment secrets, monitoring, logs, metrics, and zero-downtime deployments."
    },
    {
      title: "7. Testing and Reliability",
      badge: "Quality",
      icon: <CheckCircle2 size={18} className="text-primary" />,
      desc: "A feature that works once is not necessarily a reliable feature. Learn unit testing, integration testing, and end-to-end testing with Jest, Vitest, and Playwright. Test failure scenarios, concurrent operations, and critical business boundaries."
    }
  ]

  const practicalRoadmap = [
    {
      month: "Month 1",
      title: "Strengthen Your Fundamentals",
      desc: "Focus on TypeScript, Node.js, asynchronous programming, HTTP, networking basics, and debugging. Build a small REST API without relying on AI for every implementation decision."
    },
    {
      month: "Month 2",
      title: "Master Databases",
      desc: "Focus on PostgreSQL, SQL, relationships, indexing, transactions, constraints, and query optimization. Build a backend with realistic data relationships and learn to investigate slow queries."
    },
    {
      month: "Month 3",
      title: "Become Stronger at Backend Engineering",
      desc: "Learn NestJS or Express deeply. Implement authentication, authorization, validation, file uploads, centralized error handling, and integration tests."
    },
    {
      month: "Month 4",
      title: "Learn Security and System Design",
      desc: "Study common security vulnerabilities, access control, caching, queues, and application architecture. Practice designing systems on paper before writing code."
    },
    {
      month: "Month 5",
      title: "Learn Deployment and Infrastructure",
      desc: "Learn Docker, CI/CD, Linux basics, cloud fundamentals, environment management, monitoring, and logging. Deploy your application and simulate real server failures."
    },
    {
      month: "Month 6",
      title: "Build and Own a Complete Product",
      desc: "Choose one meaningful project and take it from idea to production. Focus on reliability, security, performance, automated testing, and comprehensive documentation."
    }
  ]

  const beyondCodeSkills = [
    {
      title: "Problem-solving",
      desc: "Can you break down a complicated problem and find a practical, efficient solution?"
    },
    {
      title: "Critical thinking",
      desc: "Can you recognize when AI gives you an incorrect answer or suggests an unnecessarily complex implementation?"
    },
    {
      title: "Product understanding",
      desc: "Do you understand why a feature exists, who needs it, and what actual problem it solves?"
    },
    {
      title: "Communication",
      desc: "Can you clearly explain technical decisions, discuss trade-offs, and collaborate effectively with peers?"
    },
    {
      title: "Ownership",
      desc: "Can you take responsibility for a feature from requirements through deployment, monitoring, and maintenance?"
    },
    {
      title: "Adaptability",
      desc: "Can you learn a new technology when the situation demands it instead of depending on the same tools forever?"
    }
  ]

  return (
    <div className="space-y-12 text-base md:text-lg leading-relaxed text-foreground/85 font-normal">
      {/* Intro */}
      <div className="space-y-5">
        <p className="text-xl md:text-2xl font-medium text-foreground">
          Let&apos;s talk about something that many developers are thinking about but not everyone is comfortable discussing.
        </p>
        <p>
          The software development industry is changing faster than ever.
        </p>
        <p>
          A few years ago, learning HTML, CSS, JavaScript, React, and a backend framework could put you on a promising career path. You could spend months learning a technology, build a few projects, create a portfolio, and start applying for developer positions.
        </p>
        <p className="font-semibold text-foreground">
          Today, the situation looks different.
        </p>
        <p>
          AI can generate components, build entire interfaces, write APIs, create database schemas, debug errors, write tests, and even help develop complete applications from a single prompt.
        </p>
        <p>
          Things that previously required hours of manual work can now be completed in minutes.
        </p>
        <p className="font-semibold text-primary text-xl">
          And this is only the beginning.
        </p>
        <p>
          The biggest mistake developers can make right now is assuming that the skills that helped them get started will automatically keep them relevant in the future.
        </p>
        <p className="font-bold text-foreground">They might not.</p>
        <p>
          This doesn&apos;t mean software development is dying. It means the expectations of being a good software developer are changing.
        </p>
        <p className="text-lg md:text-xl font-medium text-foreground pt-2">
          The question is no longer just how much code you can write. It&apos;s how much you understand, what problems you can solve, and how effectively you can use the tools available to you.
        </p>
      </div>

      {/* Section 1 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">01.</span>
          The Industry Is Changing. Pretending Otherwise Won&apos;t Help.
        </h2>
        <div className="space-y-4">
          <p>Let&apos;s look at how development has evolved.</p>
          <p>
            Earlier, building a web application required significant manual effort. Developers had to write components, style layouts, implement APIs, connect databases, handle authentication, and debug everything themselves.
          </p>
          <p className="font-semibold text-foreground">
            Today, AI can assist with almost every part of that process:
          </p>

          <div className="space-y-1.5 py-1 text-sm md:text-base pl-2">
            <div>• Need a landing page? <span className="text-primary font-medium">AI can generate it.</span></div>
            <div>• Need a dashboard with charts and tables? <span className="text-primary font-medium">AI can create it.</span></div>
            <div>• Need CRUD APIs with validation? <span className="text-primary font-medium">AI can help implement them.</span></div>
            <div>• Need a database schema? <span className="text-primary font-medium">AI can suggest one.</span></div>
            <div>• Need help understanding an error? <span className="text-primary font-medium">AI can explain possible causes and solutions.</span></div>
          </div>

          <p>
            This is a massive productivity improvement. But there&apos;s another side to it.
          </p>
          <p>
            When more people can generate functional applications quickly, simply knowing how to produce basic code becomes a weaker differentiator. The competition is no longer just between developers who know different frameworks.
          </p>
          <p>
            It&apos;s increasingly between developers who can use AI to produce code and developers who can use AI while understanding, evaluating, and engineering the systems they build.
          </p>
          <p className="font-semibold text-foreground text-lg md:text-xl">
            The industry doesn&apos;t need people who can only generate more code. It needs people who can take responsibility for the quality of the software being delivered.
          </p>
        </div>
      </section>

      {/* Section 2 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">02.</span>
          Stop Depending on Skills That Are Becoming Easier to Automate
        </h2>
        <div className="space-y-4">
          <p>
            One of the biggest mistakes developers can make is becoming too comfortable with a narrow set of skills.
          </p>
          <p>
            Knowing a framework is useful. But depending entirely on that framework is risky.
          </p>

          <ul className="list-disc pl-6 space-y-2 text-foreground/85">
            <li><strong>Knowing React components</strong> is useful, but understanding rendering, state management, browser behavior, and performance is more valuable.</li>
            <li><strong>Knowing how to connect an API</strong> is useful, but understanding HTTP, authentication, authorization, and API design is more valuable.</li>
            <li><strong>Knowing how to use an ORM</strong> is useful, but understanding SQL, transactions, indexing, and database performance is more valuable.</li>
            <li><strong>Knowing how to deploy an application</strong> is useful, but understanding infrastructure, monitoring, networking, and production failures is more valuable.</li>
          </ul>

          <p>Notice the pattern? The goal isn&apos;t to stop learning frameworks. The goal is to go deeper than the framework.</p>
          <p>
            Tools change. Frameworks become outdated. New libraries appear every year. But strong fundamentals continue to transfer from one technology to another.
          </p>
          <p className="font-semibold text-primary text-lg md:text-xl">
            Don&apos;t build your entire career around knowing how to use a tool. Build it around understanding the problems that tool helps solve.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">03.</span>
          Learn to Become an Engineer, Not Just a Code Generator
        </h2>
        <div className="space-y-4">
          <p>
            This is probably the most important shift developers need to make. There&apos;s a difference between someone who can generate an application and someone who can engineer one.
          </p>
          <p>
            Imagine two developers building the same e-commerce application:
          </p>
          <p>
            <strong>Developer A</strong> uses AI to generate the frontend, APIs, authentication, and database schema. Everything looks good in a demo.
          </p>
          <p>
            <strong>Developer B</strong> also uses AI, but understands the architecture, reviews the generated code, checks authorization, tests payment workflows, handles database transactions, and considers what happens when external services fail.
          </p>
          <p>
            Both used AI. Both delivered an application. But their understanding of the system is completely different.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 my-4">
            {[
              "What happens when the payment provider sends the same webhook twice?",
              "What happens when two customers purchase the last available product simultaneously?",
              "What happens when a database connection fails?",
              "What happens when a user attempts to access another customer's order?",
              "What happens when traffic suddenly increases?"
            ].map((q, idx) => (
              <div key={idx} className="py-2 flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground/90">{q}</span>
              </div>
            ))}
          </div>

          <p>
            These are not just coding questions. They&apos;re engineering questions. You need to develop the ability to think through these scenarios before they become production outages.
          </p>
          <p className="font-semibold text-foreground text-lg">
            That is what separates someone who can produce an application from someone who can build and maintain a reliable product.
          </p>
        </div>
      </section>

      {/* Section 4 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">04.</span>
          The Skills Worth Learning in the AI Era
        </h2>
        <p className="mb-4">
          You don&apos;t need to learn every technology available. You need to build a strong foundation across the areas that make you capable of understanding and delivering complete software systems:
        </p>

        <div className="space-y-5 my-6">
          {skillAreas.map((area, idx) => (
            <div key={idx} className="py-3">
              <div className="w-8 h-0.5 bg-primary mb-2.5" />
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {area.icon}
                <h4 className="font-bold text-base md:text-lg text-foreground">{area.title}</h4>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 font-semibold">
                  {area.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                {area.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">05.</span>
          Don&apos;t Just Learn More Technologies. Learn How to Solve Bigger Problems.
        </h2>
        <div className="space-y-4">
          <p>
            There&apos;s a difference between learning another framework and becoming a better problem solver. You can learn five backend frameworks and still struggle to design a reliable payment system.
          </p>
          <p>
            Instead of continuously jumping between technologies, start solving problems that force you to think:
          </p>

          <div className="grid sm:grid-cols-3 gap-6 my-6">
            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <h4 className="font-bold text-base text-foreground mb-2">Build an e-commerce system</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Don&apos;t stop after creating products and orders. Handle inventory consistency, payment webhooks, duplicate requests, authorization, and transaction failures.
              </p>
            </div>

            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <h4 className="font-bold text-base text-foreground mb-2">Build an invoice management platform</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Think about financial calculations, sequential invoice numbering, PDF generation, background worker processing, payment tracking, and audit history.
              </p>
            </div>

            <div className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <h4 className="font-bold text-base text-foreground mb-2">Build a community application</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Think about feeds, pagination, image storage, notifications, caching, rate limiting, spam prevention, and database query optimization.
              </p>
            </div>
          </div>

          <p className="font-medium text-foreground">
            A small project with excellent architecture, security, testing, and documentation can teach you more than a huge project built by blindly following tutorials.
          </p>
        </div>
      </section>

      {/* Section 6 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">06.</span>
          Learn to Work With AI, Not Against It
        </h2>
        <div className="space-y-4">
          <p>
            Some developers are afraid of AI. Others are using it to generate everything without understanding anything. Both approaches can become problems.
          </p>
          <p>
            You don&apos;t need to avoid AI to become a better developer. In fact, refusing to use powerful tools while the industry adopts them can put you at a disadvantage. But blindly accepting generated code is equally dangerous.
          </p>

          <ul className="list-disc pl-6 space-y-1.5 text-foreground/80 text-sm md:text-base">
            <li>Explore different architectural approaches</li>
            <li>Understand unfamiliar technologies and concepts faster</li>
            <li>Generate boilerplate code and test cases</li>
            <li>Review code for potential vulnerabilities and edge cases</li>
            <li>Investigate errors and optimize performance</li>
            <li>Automate repetitive development tasks</li>
          </ul>

          <p>
            When AI gives you a solution, your job is not finished. Your job is to determine whether that solution is correct for your application.
          </p>
          <p className="font-semibold text-primary text-lg">
            AI should increase your capabilities, not replace your ability to think.
          </p>
        </div>
      </section>

      {/* Section 7 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">07.</span>
          Develop Skills That Go Beyond Writing Code
        </h2>
        <p className="mb-4">
          Technical knowledge is essential, but it&apos;s not the only thing that makes a strong engineer. As development becomes more automated, other abilities become increasingly important:
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 my-6">
          {beyondCodeSkills.map((skill, idx) => (
            <div key={idx} className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-2.5" />
              <h4 className="font-bold text-base text-foreground mb-1">{skill.title}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
            </div>
          ))}
        </div>

        <p className="font-medium text-foreground">
          These skills help you move beyond being someone who simply completes assigned coding tasks to someone who takes ownership of meaningful engineering work.
        </p>
      </section>

      {/* Section 8 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">08.</span>
          A Practical Six-Month Roadmap to Stay Relevant
        </h2>
        <p className="mb-4">
          If you&apos;re wondering where to start, here&apos;s a practical six-month plan to build depth progressively:
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 my-6">
          {practicalRoadmap.map((item, idx) => (
            <div key={idx} className="py-2">
              <div className="w-8 h-0.5 bg-primary mb-3" />
              <div className="text-xs font-mono font-bold text-primary mb-1">{item.month}</div>
              <h4 className="font-bold text-base text-foreground mb-1.5">{item.title}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 9 */}
      <section className="pt-6 border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 flex items-baseline gap-3">
          <span className="text-primary font-mono text-xl md:text-2xl">09.</span>
          Stop Chasing the Fear. Start Building Your Advantage.
        </h2>
        <div className="space-y-4">
          <p>
            Every few months, there&apos;s a new AI tool, a new framework, a new model, or a new prediction about which developer jobs will disappear. It&apos;s easy to spend all your time worrying about what might happen. But worrying doesn&apos;t improve your skills.
          </p>
          <p>
            You cannot control how quickly AI improves. You cannot control every change in the job market. And you cannot guarantee that today&apos;s most popular technology will remain popular forever. What you can control is how you prepare.
          </p>
          <p className="font-semibold text-primary">
            Keep learning fundamentals. Build real projects. Understand the systems you work with. Learn to use AI effectively. Improve your problem-solving ability.
          </p>
          <p>
            Measure progress not by how many tutorials you&apos;ve completed, but by what you can actually build, understand, debug, and maintain.
          </p>
        </div>
      </section>

      {/* Final Thoughts */}
      <section className="pt-8 border-t border-border space-y-4">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Final Thoughts: Evolve Before You Are Forced To
        </h2>
        <p>
          I don&apos;t believe software development is coming to an end. I believe the way we develop software is changing, and developers who adapt will have opportunities to do things that were previously much harder.
        </p>
        <p>
          AI is making implementation faster. It&apos;s lowering barriers. But faster implementation doesn&apos;t eliminate the need for good engineering decisions. Someone still needs to understand the requirements, design the architecture, protect the data, validate the output, handle failures, and ensure that the final product actually works.
        </p>
        <div className="my-6 space-y-3">
          <p className="text-xl md:text-2xl font-bold text-foreground">
            Your current skills might not be enough for tomorrow. But what you choose to learn today can change that.
          </p>
          <p className="text-primary font-semibold text-lg">
            Don&apos;t wait for the industry to force you to adapt. Start now.
          </p>
        </div>
      </section>
    </div>
  )
}
