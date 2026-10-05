import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">

      {/* ================= GLOBAL BACKGROUND EFFECTS ================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Main glow */}
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute right-[-150px] top-[30%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[160px]" />

        <div className="absolute bottom-[-200px] left-[30%] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]" />

        {/* Technical grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* ================= NAVBAR ================= */}


      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden">

        {/* Background glow */}

        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-400/30 blur-[120px]" />

        <div className="absolute -left-40 top-40 -z-10 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-purple-500/20 blur-[100px]" />


        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

          {/* LEFT */}

          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 shadow-lg shadow-cyan-500/10 backdrop-blur-md">

              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-lg shadow-green-400/50" />

              Department of Mechatronics Engineering

            </div>


            <h2 className="text-5xl font-extrabold leading-tight md:text-6xl">

              Engineering the

              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">

                Intelligent Future.

              </span>

            </h2>


            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">

              Mechatronics Engineering brings together mechanical engineering,
              electronics, programming, robotics, automation, and control systems
              to create intelligent machines and practical engineering solutions.

              At Wollo University, students develop the knowledge and practical
              skills needed to understand, design, build, program, test, and
              improve modern engineering systems.

            </p>


            <div className="mt-8 flex flex-wrap gap-4">

              <button className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 font-semibold shadow-lg shadow-cyan-500/30 transition duration-300 hover:-translate-y-1 hover:from-cyan-400 hover:to-blue-500 hover:shadow-cyan-400/40">

                Explore Department

              </button>


              <a
                href="/project"
                className="inline-block rounded-xl border border-cyan-300/20 bg-white/10 px-7 py-3.5 font-semibold backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-400/10"
              >

                View Student Projects

              </a>

            </div>


            {/* Small stats */}

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">

              <div className="group rounded-2xl border border-cyan-300/20 bg-white/[0.07] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.10]">

                <p className="text-2xl font-bold text-cyan-300">4+</p>

                <p className="mt-1 text-xs text-slate-300">
                  Engineering Areas
                </p>

              </div>


              <div className="group rounded-2xl border border-blue-300/20 bg-white/[0.07] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-white/[0.10]">

                <p className="text-2xl font-bold text-blue-300">20+</p>

                <p className="mt-1 text-xs text-slate-300">
                  Technologies
                </p>

              </div>


              <div className="group rounded-2xl border border-purple-300/20 bg-white/[0.07] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:bg-white/[0.10]">

                <p className="text-2xl font-bold text-yellow-300">∞</p>

                <p className="mt-1 text-xs text-slate-300">
                  Possibilities
                </p>

              </div>

            </div>

          </div>


          {/* RIGHT - YOUR IMAGE / VIDEO */}

          <div className="relative">

            <div className="absolute -inset-4 rounded-3xl bg-cyan-400/30 blur-2xl" />

            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-2 shadow-2xl shadow-cyan-500/10 backdrop-blur">

              <video
                src="/videos/Ai.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full rounded-2xl object-cover"
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================= DEPARTMENT INTRO ================= */}

      <section className="relative overflow-hidden border-y border-cyan-300/10 bg-blue-950/40">

        {/* Decorative glows */}

        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[100px]" />

        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

        <div className="absolute -right-40 top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />


        <div className="relative mx-auto max-w-7xl px-6 py-20">

          <div className="mx-auto max-w-4xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              About Mechatronics
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Where Engineering Meets Intelligence
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">

              Mechatronics Engineering is an interdisciplinary field that
              combines mechanical engineering, electronics, programming,
              control systems, robotics, and automation.

              It focuses on creating modern engineering systems that can
              sense their environment, process information, make decisions,
              and perform useful actions.

            </p>

            <p className="mt-5 text-base leading-8 text-slate-400 md:text-lg">

              The field connects traditional engineering principles with
              modern digital technologies. Students learn how mechanical
              components, electronic circuits, sensors, controllers,
              software, and automated systems can work together as one
              intelligent system.

            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {/* Practical Engineering */}

            <div className="group rounded-2xl border border-cyan-300/20 bg-white/[0.07] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white/[0.10] hover:shadow-xl hover:shadow-cyan-500/10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-3xl transition group-hover:scale-110">
                ⚙️
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Practical Engineering
              </h3>

              <p className="mt-3 leading-7 text-slate-300">

                Students develop practical engineering skills by combining
                mechanical, electrical, electronic, and software technologies.
                They learn how to analyze real engineering problems, design
                solutions, build prototypes, test systems, troubleshoot faults,
                and improve their designs.

              </p>

            </div>


            {/* Intelligent Systems */}

            <div className="group rounded-2xl border border-blue-300/20 bg-white/[0.07] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-white/[0.10] hover:shadow-xl hover:shadow-blue-500/10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-3xl transition group-hover:scale-110">
                🤖
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Intelligent Systems
              </h3>

              <p className="mt-3 leading-7 text-slate-300">

                Students explore how robotics, automation, embedded systems,
                sensors, actuators, programming, and control technologies
                work together. These concepts help create machines that can
                monitor conditions, respond to information, and perform
                tasks automatically.

              </p>

            </div>


            {/* Innovation */}

            <div className="group rounded-2xl border border-purple-300/20 bg-white/[0.07] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:bg-white/[0.10] hover:shadow-xl hover:shadow-purple-500/10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-400/10 text-3xl transition group-hover:scale-110">
                💡
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Innovation & Creativity
              </h3>

              <p className="mt-3 leading-7 text-slate-300">

                Mechatronics encourages students to think creatively and
                transform engineering ideas into practical solutions.
                Through projects and experimentation, students can explore
                new technologies and develop systems for real-world
                engineering challenges.

              </p>

            </div>

          </div>


          {/* Additional explanation */}

          <div className="mt-12 rounded-3xl border border-cyan-300/10 bg-slate-950/40 p-8 backdrop-blur-md md:p-10">

            <div className="grid gap-8 md:grid-cols-2">

              <div>

                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
                  From Theory to Practice
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Learn. Design. Build. Test.
                </h3>

                <p className="mt-4 leading-8 text-slate-300">

                  Mechatronics education goes beyond classroom theory.
                  Students apply engineering principles through laboratory
                  activities, programming exercises, simulations, practical
                  experiments, and project development.

                </p>

              </div>


              <div>

                <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                  Real-World Applications
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Engineering for Modern Technology
                </h3>

                <p className="mt-4 leading-8 text-slate-300">

                  The knowledge gained in Mechatronics can be applied to
                  robotics, manufacturing, industrial automation, embedded
                  systems, smart machines, control systems, agricultural
                  technology, automotive systems, and many other modern
                  engineering applications.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROGRAMS ================= */}

      <section
        id="programs"
        className="relative border-y border-cyan-300/10 bg-slate-950/50"
      >

        {/* Background glow */}

        <div className="absolute left-1/3 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />


        <div className="relative mx-auto max-w-7xl px-6 py-20">

          <div className="mx-auto mb-12 max-w-4xl text-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
              What We Study
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Core Areas of Mechatronics
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-400 md:text-lg">

              Mechatronics students study several interconnected engineering
              areas. Each area contributes important knowledge and skills
              needed to understand and develop modern automated and intelligent
              systems.

            </p>

          </div>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {/* Mechanical */}

            <AreaCard
              icon="⚙️"
              title="Mechanical Systems"
              text="Study engineering mechanics, machine design, CAD, manufacturing, materials, mechanisms, motors, mechanical components, and the principles used to design reliable physical systems. Students learn how mechanical parts interact and how machines can be designed for practical applications."
            />


            {/* Electronics */}

            <AreaCard
              icon="⚡"
              title="Electronics"
              text="Learn electrical circuits, analog and digital electronics, sensors, microcontrollers, embedded systems, electronic devices, and signal processing. These skills help students understand how electronic components collect information and control physical systems."
            />


            {/* Robotics */}

            <AreaCard
              icon="🤖"
              title="Robotics & Automation"
              text="Explore robotics, industrial automation, PLCs, sensors, actuators, control systems, automated production, and intelligent machines. Students learn how different technologies can be integrated to make processes faster, safer, more accurate, and more efficient."
            />


            {/* Programming */}

            <AreaCard
              icon="💻"
              title="Programming"
              text="Develop programming and computational skills using Python, C/C++, MATLAB, algorithms, data structures, embedded programming, and software development. Programming enables students to control machines, process data, communicate with hardware, and develop engineering applications."
            />

          </div>


          {/* Skills paragraph */}

          <div className="mt-12 text-center">

            <p className="mx-auto max-w-4xl leading-8 text-slate-400">

              By studying these areas together, students develop the ability
              to connect hardware and software and understand complete
              engineering systems—from mechanical structures and electronic
              circuits to sensors, controllers, programs, and automated
              processes.

            </p>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="relative mx-auto max-w-7xl px-6 py-20"
      >

        {/* Decorative background */}

        <div className="absolute left-1/2 top-20 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[140px]" />


        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
            Innovation
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Student Projects
          </h2>

          <p className="mt-4 leading-7 text-slate-300">

            Student projects provide an opportunity to transform engineering
            knowledge into practical solutions.

            Through project development, Mechatronics students can combine
            programming, electronics, mechanical design, sensors, automation,
            robotics, embedded systems, and control techniques to address
            real engineering challenges.

          </p>

          <p className="mt-4 leading-7 text-slate-400">

            These projects also provide valuable experience in teamwork,
            problem-solving, system design, testing, troubleshooting,
            documentation, and presenting technical solutions.

          </p>

        </div>


        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <ProjectCard
            icon="🤖"
            title="Smart Robot"
            category="Robotics"
            description="A student-developed autonomous robotic system that combines sensors, programming, mechanical components, and control techniques to enable intelligent movement and interaction with its environment."
          />


          <ProjectCard
            icon="⚙️"
            title="Industrial Automation"
            category="Automation"
            description="A practical automation project demonstrating how PLCs, sensors, actuators, and control systems can be integrated to automate industrial processes, reduce repetitive work, improve accuracy, and increase efficiency."
          />


          <ProjectCard
            icon="📡"
            title="IoT Monitoring System"
            category="Embedded Systems"
            description="A smart monitoring system that uses sensors, embedded technology, programming, and communication methods to collect and monitor real-time information for practical engineering applications."
          />

        </div>

      </section>


      {/* ================= APPLICATION AREAS ================= */}

      <section className="relative border-y border-cyan-300/10 bg-blue-950/30">

        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.02] via-transparent to-purple-500/[0.03]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
              Where Mechatronics Is Used
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Engineering Beyond the Classroom
            </h2>

            <p className="mt-5 leading-8 text-slate-400">

              The combination of mechanical systems, electronics,
              programming, automation, and control makes Mechatronics useful
              across many modern engineering fields.

            </p>

          </div>


          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              ["🤖", "Robotics", "Design and control of robotic and autonomous systems."],
              ["🏭", "Manufacturing", "Automation and intelligent production systems."],
              ["⚙️", "Smart Machines", "Machines combining sensors, controllers, and software."],
              ["🌱", "Agricultural Technology", "Engineering solutions for modern agriculture."],
              ["🚗", "Automotive Systems", "Electronic and automated vehicle technologies."],
              ["📡", "Embedded Systems", "Hardware and software working together in smart devices."],
              ["🔧", "Industrial Control", "Control systems for industrial processes and equipment."],
              ["💡", "Research & Innovation", "Development of new engineering technologies and solutions."],
            ].map(([icon, title, text]) => (

              <div
                key={title}
                className="group rounded-2xl border border-cyan-300/10 bg-white/[0.04] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.07]"
              >

                <div className="text-3xl transition duration-300 group-hover:scale-110">
                  {icon}
                </div>

                <h3 className="mt-4 font-bold">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="px-6 pb-20 pt-20">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-300/30 bg-gradient-to-r from-cyan-600/30 via-blue-600/30 to-purple-600/30 p-10 shadow-2xl shadow-blue-500/10 md:p-16">

          {/* CTA background effects */}

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[100px]" />

          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-500/20 blur-[100px]" />


          <div className="relative max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
              Start Your Journey
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Build. Automate. Innovate.
            </h2>

            <p className="mt-5 leading-8 text-slate-200">

              Mechatronics is a field where mechanical engineering,
              electronics, programming, robotics, and automation come together.

              Explore the field, develop practical skills, build innovative
              projects, and become part of the next generation of engineers
              creating intelligent systems and solving real-world problems.

            </p>

            <button className="mt-8 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-cyan-300/30">

              Join Mechatronics →

            </button>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

    </main>
  );
}


/* ================= COMPONENTS ================= */


function AreaCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {

  return (

    <div className="group relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-900/80 p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60 hover:bg-blue-950/70 hover:shadow-xl hover:shadow-cyan-500/10">

      {/* Card glow */}

      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl transition group-hover:bg-cyan-400/20" />

      <div className="relative">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-4xl transition duration-300 group-hover:scale-110 group-hover:bg-cyan-400/15">

          {icon}

        </div>


        <h3 className="mt-6 text-xl font-bold">
          {title}
        </h3>


        <p className="mt-3 text-sm leading-7 text-slate-300">
          {text}
        </p>

      </div>

    </div>

  );
}


function ProjectCard({
  icon,
  title,
  category,
  description,
}: {
  icon: string;
  title: string;
  category: string;
  description: string;
}) {

  return (

    <div className="group overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-900/80 shadow-xl shadow-blue-950/20 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-cyan-500/10">

      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-900/70 via-blue-900/60 to-purple-900/70">

        {/* Decorative circles */}

        <div className="absolute h-40 w-40 rounded-full border border-cyan-300/10" />

        <div className="absolute h-28 w-28 rounded-full border border-blue-300/10" />

        <div className="absolute h-16 w-16 rounded-full border border-purple-300/10" />


        <div className="relative text-6xl transition duration-300 group-hover:scale-125">
          {icon}
        </div>

      </div>


      <div className="p-6">

        <span className="rounded-full border border-cyan-300/20 bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300">
          {category}
        </span>


        <h3 className="mt-4 text-xl font-bold">
          {title}
        </h3>


        <p className="mt-2 text-sm leading-7 text-slate-300">
          {description}
        </p>

      </div>

    </div>

  );
}