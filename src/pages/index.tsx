import Seo from "@/components/Seo";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaGoogleScholar, FaLinkedin } from "react-icons/fa6";
import { Avatar } from "@/components/ui/avatar";
import { Item, ItemContent, ItemGroup } from "@/components/ui/item";
import Projects from "@/components/Projects";
import { experience, lab, profile, researchAreas, writing } from "@/content/profile";
import Navigation from "@/components/Navigation";
import Publications from "@/components/Publications";

const profileIcons = { "Google Scholar": FaGoogleScholar, GitHub: FaGithub, LinkedIn: FaLinkedin, CV: FileText };

function ProfileLinks() {
  return (
    <nav className="profile-links" aria-label="Contact and academic profiles">
      <a href={"mailto:" + profile.email} aria-label={"Email " + profile.email}>
        <Mail aria-hidden />
        <span className="hidden lg:inline">{profile.email}</span>
        <span className="lg:hidden">Email</span>
      </a>
      {(Object.keys(profileIcons) as (keyof typeof profileIcons)[]).map(name => {
        const Icon = profileIcons[name];
        return (
          <a key={name} href={profile.links[name]} target="_blank" rel="noopener noreferrer"
            aria-label={name + " (opens in new tab)"}>
            <Icon aria-hidden />
            {name === "Google Scholar" ? <span><span className="hidden md:inline">Google </span>Scholar</span> : name}
          </a>
        );
      })}
    </nav>
  );
}

function Profile() {
  return (
    <section aria-labelledby="name">
      <div className="profile">
        <Avatar className="aspect-square h-auto w-full rounded-xl after:rounded-xl sm:row-span-3">
          <img src="/media/ridham-patel-512.webp"
            srcSet="/media/ridham-patel-256.webp 256w, /media/ridham-patel-512.webp 512w"
            sizes="(min-width: 75rem) 246px, (max-width: 639px) 128px, (max-width: 800px) 176px, (max-width: 1024px) 22vw, 224px"
            width="512" height="512" fetchPriority="high" alt={profile.name} className="size-full rounded-xl object-cover" />
        </Avatar>
        <div className="identity">
          <h1 id="name">{profile.name}</h1>
          <p>
            M.E. student in Information Technology
            <span className="hidden lg:inline"> · </span>
            <br className="lg:hidden" />
            <a href={profile.universityUrl} target="_blank" rel="noopener noreferrer">{profile.university}</a>, Ahmedabad, India
          </p>
        </div>
        <ProfileLinks />
        <div className="areas">
          <h2>Research interests</h2>
          <ul>
            {researchAreas.map(({ id, name }) => <li key={id}><a href={"#" + id}>{name}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="bio">
        <p>
          My current research focuses on <strong>federated learning</strong> and <strong>machine unlearning</strong>, with applications in computer vision. I’ve also worked on evaluating language models and building retrieval-augmented generation systems.
        </p>
        <p>
          I earned my B.E. in Information Technology from <a href="https://www.ldrp.ac.in/" target="_blank" rel="noopener noreferrer">LDRP Institute of Technology and Research</a>, Gandhinagar, in 2026. As an undergraduate researcher at the <a href={lab.url} target="_blank" rel="noopener noreferrer">{lab.name}</a>, I worked under the guidance of <a className="whitespace-nowrap" href={lab.mentorUrl} target="_blank" rel="noopener noreferrer">{lab.mentor} Ma’am</a>.
        </p>
        <p>I was also an AI engineer at <a href="#openxcell">Openxcell</a> and a research intern at <a href="#embs">IEEE EMBS Pune Chapter</a>.</p>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" tabIndex={-1}>
      <h2>Research</h2>
      <p>
        My research so far has focused on computer vision, federated learning and machine unlearning.
        My research journey began during my undergraduate studies at <a href={lab.url} target="_blank" rel="noopener noreferrer">MMPSRPC</a>, under the guidance of <a className="whitespace-nowrap" href={lab.mentorUrl} target="_blank" rel="noopener noreferrer">{lab.mentor} Ma’am</a>.
      </p>
      <p>
        What started with annotating datasets gradually evolved into formulating research questions, exploring the literature, designing experiments and writing research papers.
        Over three years, I had the opportunity to experience different stages of the research process and work on problems across multiple domains.
      </p>
      <p>
        Our work has resulted in a <a href="https://ieeexplore.ieee.org/document/11822735/" target="_blank" rel="noopener noreferrer">conference paper</a> published in IEEE CICON 2026, several journal papers currently under review, the <a href="#edgevision">EdgeVision dataset</a> with over 180,000 downloads and an <a href="#ecosmart">Indian patent application</a> in its final stage of review.
      </p>
      <p>
        I also enjoy exploring how language models behave in different settings. With <a href="/projects/kavastra/">Kavastra</a>, I compared how language model applications responded to the same prompts with and without safeguards. In <a href="#say-do-watched">Say-Do-Watched</a>, I tested whether language models controlled a simulated robot arm differently when told they were being evaluated.
      </p>
      <p>
        I’m open to collaborations across machine learning. If you have a research question you’d like to explore together, I’d love to <a href={"mailto:" + profile.email}>hear from you</a>.
      </p>
    </section>
  );
}

function News() {
  return (
    <section id="news" tabIndex={-1}>
      <h2>News</h2>
      <ul className="news">
        <li>
          <time dateTime="2026-12">Dec 2026</time>
          <span>Our paper <a href="https://ieeexplore.ieee.org/document/11822735/" target="_blank" rel="noopener noreferrer">Towards Robust Classroom Attendance</a> is now published in the proceedings of <strong>IEEE CICON 2026</strong>.</span>
        </li>
        <li>
          <time dateTime="2026-12">Dec 2026</time>
          <span>Our <a href="https://data.mendeley.com/datasets/j82bnw7gsr/1" target="_blank" rel="noopener noreferrer">EdgeVision dataset</a> surpassed <strong>180,000 downloads</strong> on Mendeley Data!</span>
        </li>
        <li>
          <time dateTime="2026-08">Aug 2026</time>
          <span>Our paper Towards Robust Classroom Attendance was accepted at <strong>IEEE CICON 2026</strong>.&nbsp;🎉 <a href="https://arxiv.org/abs/2609.22750" target="_blank" rel="noopener noreferrer">Read the preprint</a>.</span>
        </li>
        <li>
          <time dateTime="2026-06">Jun 2026</time>
          <span>We released <a href="#edgevision">EdgeVision</a>, a dataset of 2,392 annotated traffic images for helmet detection, on Mendeley Data.</span>
        </li>
        <li>
          <time dateTime="2025">2025</time>
          <span>We filed an <a href="#ecosmart">Indian patent application</a> for an IoT-based waste segregation system for educational institutions. The application is now in the final stage of review.</span>
        </li>
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo path="/" type="ProfilePage"
        title={`${profile.name} | Machine Learning Researcher`}
        description="Ridham Patel’s research, publications and projects in federated learning, machine unlearning, computer vision and language model evaluation at LDCE." />
      <div id="home" tabIndex={-1}>
        <Navigation />
        <main className="page-width portfolio">
          <Profile />
          <News />
          <Research />
          <Publications />
          <section id="experience" tabIndex={-1}>
            <h2>Research and industry experience</h2>
            <div className="role" id="group">
              <div className="role-heading">
                <div><strong>{lab.role}</strong>, <a href={lab.url} target="_blank" rel="noopener noreferrer">{lab.name}</a>, Kadi Sarva Vishwavidyalaya</div>
                <span>{lab.dates}</span>
              </div>
              <ul>
                <li>Worked under the guidance of <a href={lab.mentorUrl} target="_blank" rel="noopener noreferrer">{lab.mentor}</a> on computer vision, federated learning, machine unlearning and the Internet of Things.</li>
                <li>Evaluated face detection and recognition models on classroom images for our <a href="#attendance">IEEE CICON paper</a>.</li>
                <li>Studied privacy-preserving helmet detection in <a href="#feddetr">FedDETR</a> and client-level unlearning in <a href="#fedrevoke">FedRevoke</a>.</li>
                <li>Co-designed an automated waste segregation system for educational institutions. Our <a href="#ecosmart">Indian patent application</a> is under review.</li>
              </ul>
            </div>
            {experience.map(job => (
              <div className="role" id={job.id} key={job.id}>
                <div className="role-heading">
                  <div><strong>{job.role}</strong>, <a href={job.url} target="_blank" rel="noopener noreferrer">{job.employer}</a></div>
                  <span>{job.dates}</span>
                </div>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            ))}
          </section>
          <Projects />
          <section id="writing" tabIndex={-1}>
            <h2>Writing</h2>
            <ItemGroup className="gap-1">
              {writing.map(post => (
                <div key={post.slug} role="listitem" className="-mx-3 sm:-mx-4">
                  <Item asChild className="group/post items-start gap-x-6 border-0 p-3 hover:bg-muted sm:p-4">
                    <a href={"/writing/" + post.slug + "/"}>
                      <ItemContent className="min-w-0 gap-1">
                        <span className="text-muted-foreground">{post.kicker} · <time dateTime={post.isoDate}>{post.date}</time> · {post.readingTime}</span>
                        <h3 className="text-lg font-semibold tracking-tight text-primary group-hover/post:underline">{post.title}</h3>
                        <p className="leading-relaxed">{post.description}</p>
                      </ItemContent>
                      <ArrowRight className="mt-1 size-5 text-muted-foreground transition-transform motion-safe:group-hover/post:translate-x-1" aria-hidden />
                    </a>
                  </Item>
                </div>
              ))}
            </ItemGroup>
          </section>
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-sm text-muted-foreground">
            <span>© 2026 {profile.name}</span>
            <span>Last updated <time dateTime="2026-12">December 2026</time></span>
          </footer>
        </main>
      </div>
    </>
  );
}
