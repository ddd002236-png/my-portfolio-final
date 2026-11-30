import PersonalWorkspace from "@/components/PersonalWorkspace";
import LearningRoadmap from "@/components/LearningRoadmap";
import SecurityPlayground from "@/components/SecurityPlayground";

const skills = [
  {
    name: "Next.js",
    detail: "App Router · Server Components · Server Actions",
    level: "WEB",
  },
  { name: "React", detail: "컴포넌트 구성 · 상태 관리 · 폼 처리", level: "UI" },
  {
    name: "TypeScript",
    detail: "타입을 활용한 안정적인 코드 작성",
    level: "LANGUAGE",
  },
  {
    name: "MongoDB",
    detail: "데이터 모델링 · 저장 · 조회 · CRUD",
    level: "DATABASE",
  },
  {
    name: "Auth.js",
    detail: "회원 인증 · 세션 · 역할 기반 권한",
    level: "AUTH",
  },
  {
    name: "Web Security",
    detail: "XSS · NoSQL Injection · IDOR · Rate Limiting",
    level: "SECURITY",
  },
];

const experiences = [
  {
    number: "01",
    title: "웹 애플리케이션 개발",
    description:
      "Next.js와 React로 페이지를 구성하고, Server Component와 Server Action을 활용해 화면과 서버 작업을 연결했습니다.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "02",
    title: "데이터 관리와 인증",
    description:
      "MongoDB와 Mongoose로 데이터를 저장·조회하고, Auth.js와 세션을 이용해 사용자 인증 및 권한 확인 흐름을 학습했습니다.",
    tags: ["MongoDB", "Mongoose", "Auth.js"],
  },
  {
    number: "03",
    title: "보안을 고려한 기능 구현",
    description:
      "입력값 검증, 안전한 출력, 데이터 소유권 검사, 로그인 시도 제한, HTTP 보안 헤더 등 웹 애플리케이션의 방어 방법을 실습했습니다.",
    tags: ["OWASP", "Validation", "Access Control"],
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="logo" href="#home">
          YH<span>.</span>
        </a>
        <nav>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#learning">LEARNING</a>
          <a href="#security">SECURITY</a>
          <a href="#workspace">WORKSPACE</a>
        </nav>
        <a
          className="top-contact"
          href="https://github.com/ddd002236-png/my-portfolio-final"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB ↗
        </a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="kicker">
            <i /> PERSONAL PORTFOLIO · 2026
          </p>
          <h1>
            안녕하세요,
            <br />
            <em>유한서</em>입니다.
          </h1>
          <p className="hero-lead">
            웹 개발과 정보보안을 함께 공부하며, 실제로 동작하는 기능을 만들고
            안전하게 개선하는 과정에 관심이 있습니다.
          </p>
          <div className="hero-buttons">
            <a className="btn primary" href="#work">
              저를 소개합니다 <span>↓</span>
            </a>
            <a className="btn secondary" href="#workspace">
              작업 공간 사용하기
            </a>
          </div>
          <div className="hero-caption">
            <span>FOCUS</span> WEB DEVELOPMENT <b>×</b> INFORMATION SECURITY
          </div>
        </div>
        <div className="hero-graphic">
          <div className="graphic-ring ring-a"></div>
          <div className="graphic-ring ring-b"></div>
          <div className="terminal">
            <div className="terminal-head">
              <span></span>
              <span></span>
              <span></span>
              <small>profile.ts</small>
            </div>
            <div className="terminal-code">
              <p>
                <i>const</i> developer = {"{"}
              </p>
              <p className="indent">
                name: <b>"유한서"</b>,
              </p>
              <p className="indent">
                focus: <b>"Web & Security"</b>,
              </p>
              <p className="indent">
                mindset: <b>"Keep building"</b>
              </p>
              <p>{"}"}</p>
              <p className="terminal-comment">// learn · build · improve</p>
            </div>
          </div>
          <span className="float-chip chip-a">NEXT.JS</span>
          <span className="float-chip chip-b">MONGODB</span>
          <span className="float-chip chip-c">SECURITY</span>
        </div>
      </section>

      <div className="ticker">
        <div className="wrap ticker-inner">
          <span>BUILD</span>
          <b>✳</b>
          <span>LEARN</span>
          <b>✳</b>
          <span>SECURE</span>
          <b>✳</b>
          <span>IMPROVE</span>
          <b>✳</b>
          <span>BUILD</span>
        </div>
      </div>

      <section className="section wrap" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2>
            기능을 만드는 것에서
            <br />
            <em>안전하게 동작하게 하는 것</em>까지.
          </h2>
          <div className="about-copy">
            <p>
              정보보호를 전공하며 웹 애플리케이션 개발을 공부하고 있습니다.
              화면을 구성하는 것뿐 아니라 데이터가 어떻게 저장되고 전달되는지,
              사용자의 권한을 어떻게 확인하는지에도 관심이 있습니다.
            </p>
            <p>
              새로운 기술을 단순히 사용하는 데 그치지 않고, 직접 구현하고
              테스트하면서 동작 원리와 취약점을 함께 이해하려고 합니다.
            </p>
            <div className="about-facts">
              <div>
                <small>INTEREST</small>
                <strong>웹 개발 · 데이터 관리 · 보안</strong>
              </div>
              <div>
                <small>APPROACH</small>
                <strong>직접 구현하고 검증하기</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="wrap section">
          <div className="section-label">02 / SKILLS</div>
          <div className="section-title-row">
            <h2>
              사용해 본 기술과
              <br />
              <em>관심 분야</em>
            </h2>
            <p>
              수업과 개인 실습을 통해 익히고 있는 기술입니다.
              <br />각 기술을 프로젝트에 적용하며 이해도를 넓히고 있습니다.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.name}>
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <small>{skill.level}</small>
                </div>
                <h3>{skill.name}</h3>
                <p>{skill.detail}</p>
                <div className="skill-line"></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="wrap section">
          <div className="section-label">03 / PROJECTS</div>
          <div className="section-title-row">
            <h2>
              배운 내용을
              <br />
              <em>직접 만든 결과물로</em>
            </h2>
            <p>
              수업 실습으로 구축한 웹 애플리케이션과
              <br />
              현재 포트폴리오의 소스 코드를 확인할 수 있습니다.
            </p>
          </div>
          <div className="project-grid">
            <article className="project-card project-featured">
              <div className="project-card-top">
                <span>CLASS PRACTICE</span>
                <span className="project-index">01</span>
              </div>
              <div className="project-visual project-visual-app">
                <div className="project-window">
                  <span></span>
                  <span></span>
                  <span></span>
                  <small>my-app</small>
                  <div className="project-window-lines">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
                <b>
                  NEXT.JS
                  <br />
                  FULL-STACK
                </b>
              </div>
              <div className="project-card-body">
                <div className="project-title-line">
                  <h3>Next.js 강의 실습 프로젝트</h3>
                  <span>개인 실습</span>
                </div>
                <p>
                  App Router 기반 페이지와 회원가입·로그인 흐름을 구성하고,
                  MongoDB/Mongoose를 이용한 데이터 처리 기능을 실습한
                  프로젝트입니다.
                </p>
                <div className="tags">
                  <span>Next.js</span>
                  <span>TypeScript</span>
                  <span>MongoDB</span>
                  <span>Auth.js</span>
                </div>
                <div className="project-links">
                  <a
                    href="https://github.com/ddd002236-png/my-.git"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub 소스 보기 ↗
                  </a>
                  <a
                    href="https://my-app-1-beryl.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    배포 사이트 열기 ↗
                  </a>
                </div>
              </div>
            </article>
            <article className="project-card">
              <div className="project-card-top">
                <span>PERSONAL WEBSITE</span>
                <span className="project-index">02</span>
              </div>
              <div className="project-visual project-visual-portfolio">
                <div className="portfolio-mark">
                  YH<span>.</span>
                </div>
                <div className="portfolio-mark-lines">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
              <div className="project-card-body">
                <div className="project-title-line">
                  <h3>개인 포트폴리오</h3>
                  <span>현재 사이트</span>
                </div>
                <p>
                  학습한 기술과 프로젝트, 주차별 학습 기록을 정리하고 작업 관리
                  및 보안 출력 체험 기능을 제공하는 개인 웹사이트입니다.
                </p>
                <div className="tags">
                  <span>React</span>
                  <span>Next.js</span>
                  <span>CSS</span>
                  <span>Interactive UI</span>
                </div>
                <div className="project-links">
                  <a
                    href="https://github.com/ddd002236-png/my-portfolio-final"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub 소스 보기 ↗
                  </a>
                  <a
                    href="https://my-portfolio-final-sage.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    배포 사이트 열기 ↗
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="learning-section" id="learning">
        <div className="wrap section">
          <div className="section-label">04 / LEARNING ROADMAP</div>
          <div className="section-title-row">
            <h2>
              한 학기 동안의
              <br />
              <em>학습 기록</em>
            </h2>
            <p>
              강의 자료의 1~15주차 구성을 기준으로 정리했습니다.
              <br />
              주차를 열어 세부 주제를 확인하고 완료 여부를 표시할 수 있습니다.
            </p>
          </div>
          <LearningRoadmap />
        </div>
      </section>

      <section className="section wrap" id="work">
        <div className="section-label">05 / EXPERIENCE</div>
        <div className="section-title-row">
          <h2>
            배운 기술을
            <br />
            <em>직접 적용한 경험</em>
          </h2>
          <p>
            기술 이름만 나열하기보다
            <br />
            어떤 문제와 기능을 다뤘는지 정리했습니다.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((item) => (
            <article className="experience" key={item.number}>
              <span className="exp-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <span className="exp-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="security-section" id="security">
        <div className="wrap section">
          <div className="section-label">06 / SECURITY PLAYGROUND</div>
          <div className="section-title-row">
            <h2>
              보안 원리를
              <br />
              <em>직접 확인하기</em>
            </h2>
            <p>
              13주차 XSS 방어 실습과 연결되는 간단한 체험입니다.
              <br />
              입력값이 HTML로 실행되지 않도록 처리하는 원리를 확인합니다.
            </p>
          </div>
          <SecurityPlayground />
        </div>
      </section>

      <section className="workspace-section" id="workspace">
        <div className="wrap section">
          <div className="section-label">07 / PERSONAL WORKSPACE</div>
          <div className="section-title-row workspace-heading">
            <h2>
              생각을 정리하고
              <br />
              <em>할 일을 관리하는 공간</em>
            </h2>
            <p>
              포트폴리오에 직접 넣은 개인 작업 관리 기능입니다.
              <br />
              작업을 추가하고 진행 상황을 기록해 보세요.
            </p>
          </div>
          <PersonalWorkspace />
        </div>
      </section>

      <section className="closing wrap">
        <p className="section-label">08 / NEXT STEP</p>
        <h2>
          꾸준히 만들고,
          <br />
          <em>더 나은 방향으로 개선하겠습니다.</em>
        </h2>
        <p>작은 기능이라도 직접 구현하고 검증하는 경험을 쌓아가겠습니다.</p>
        <a className="btn primary" href="#home">
          처음으로 돌아가기 ↑
        </a>
      </section>

      <footer>
        <div className="wrap footer-inner">
          <a className="logo" href="#home">
            YH<span>.</span>
          </a>
          <p>© 2026 YU HANSEO · PERSONAL PORTFOLIO</p>
          <a
            href="https://github.com/ddd002236-png/my-portfolio"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
