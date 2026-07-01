import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart3,
  Camera,
  ChevronDown,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Play,
  Sparkles,
  Table2,
} from 'lucide-react';
import './styles.css';

const navItems = [
  { label: '首页', href: '#home' },
  { label: '经历', href: '#experience' },
  { label: '优势', href: '#strengths' },
  { label: '技能', href: '#skills' },
  { label: '作品', href: '#works' },
  { label: '联系', href: '#contact' },
];

const stats = [
  { value: '2027', label: '本科毕业' },
  { value: 'CET-6', label: '英语能力' },
  { value: '3+', label: '证书与竞赛成果' },
  { value: 'AI+', label: '效率工作流' },
];

const contacts = [
  { icon: Phone, label: '电话', value: '13054463898', href: 'tel:13054463898' },
  { icon: Mail, label: '邮箱', value: '1523420868@qq.com', href: 'mailto:1523420868@qq.com' },
];

const strengths = [
  {
    icon: FileText,
    title: '内容策划与图文编辑',
    text: '熟悉微信公众号、小红书等内容制作流程，可独立完成图文排版、封面设计与基础选题策划。',
  },
  {
    icon: Table2,
    title: '数据处理与办公软件',
    text: '熟练使用 Excel、Word，掌握 Vlookup、数据透视表等方法，能完成数据整理、表格处理与可视化表达。',
  },
  {
    icon: Camera,
    title: '摄影与素材采集',
    text: '具备基础摄影与图片后期能力，可独立完成日常拍摄、素材采集、Lightroom/Photoshop 调整。',
  },
  {
    icon: Sparkles,
    title: 'AI 工具应用',
    text: '熟练使用 ChatGPT、Codex 等 AI 工具辅助内容创作、信息检索、数据整理与汇报材料制作。',
  },
];

const timeline = [
  {
    period: '2026.01 - 2026.02',
    title: '中国农业银行',
    role: '大堂经理助理',
    items: ['客户接待与业务分流', '智能设备业务引导', '常见金融产品与服务咨询'],
  },
  {
    period: '校内项目',
    title: '投资规划大赛',
    role: '数据分析与方案策划',
    items: ['投资规划方案设计', 'Excel 数据建模与可视化', '团队获得大赛三等奖'],
  },
];

const skillGroups = [
  {
    title: 'Excel / 数据整理',
    level: '熟练',
    items: ['Vlookup 函数', '数据透视表', '基础数据建模', '表格清洗与汇总', '可视化展示'],
  },
  {
    title: '内容运营 / 图文表达',
    level: '可独立执行',
    items: ['平台内容流程', '微信公众号排版', '小红书内容制作', '封面设计', '选题与文案整理'],
  },
  {
    title: 'AI 工具 / 效率办公',
    level: '高频使用',
    items: ['ChatGPT', 'Codex', 'Prompt 优化', '资料检索', '汇报材料生成'],
  },
  {
    title: '摄影 / 图片后期',
    level: '基础实践',
    items: ['日常拍摄', '素材采集', 'Photoshop', 'Lightroom', '图片基础调色'],
  },
];

function Header() {
  return (
    <header className="site-header" aria-label="主导航">
      <a className="brand" href="#home" aria-label="回到首页">
        <span className="brand-mark">F</span>
        <span>冯培善</span>
      </a>
      <nav className="nav-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="contact-button" href="/assets/feng-peishan-resume.docx" download>
        下载简历
        <Download size={17} strokeWidth={1.8} />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="video-backdrop" aria-hidden="true">
        <div className="grid-plane" />
        <div className="scanline" />
        <div className="light-path path-a" />
        <div className="light-path path-b" />
        <div className="light-path path-c" />
      </div>
      <Header />
      <div className="hero-content">
        <p className="hero-name">冯培善</p>
        <h1>用商业视角、内容表达与 AI 工具，把信息整理成可执行的方案。</h1>
        <p className="hero-copy">
          广东工业大学工商管理本科生，关注内容运营、数据处理、摄影素材采集与智能办公工作流。
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#experience">
            查看经历
            <ChevronDown size={18} strokeWidth={1.8} />
          </a>
          <a className="secondary-action" href="/assets/feng-peishan-resume.docx" download>
            下载简历
            <Download size={18} strokeWidth={1.8} />
          </a>
        </div>
        <div className="hero-contact-panel" aria-label="首屏联系方式">
          {contacts.map((item) => {
            const Icon = item.icon;
            return (
              <a href={item.href} key={item.value}>
                <Icon size={20} strokeWidth={1.8} />
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            );
          })}
        </div>
      </div>
      <div className="hero-status" aria-label="个人概览">
        <span>广东工业大学 · 工商管理</span>
        <span>内容策划 / 数据处理 / AI Productivity</span>
      </div>
    </section>
  );
}

function AboutExperience() {
  return (
    <section className="about section-shell" id="experience">
      <div className="section-heading">
        <span>Experience</span>
        <h2>把一线服务、数据分析和内容能力整合成稳定的执行力。</h2>
      </div>
      <div className="about-grid">
        <div className="portrait-card" aria-label="个人形象视觉">
          <div className="portrait-core">
            <div className="portrait-silhouette" />
          </div>
          <div className="portrait-meta">
            <strong>Business Administration</strong>
            <span>Guangdong University of Technology</span>
          </div>
        </div>
        <div className="bio-panel">
          <p>
            我是一名广东工业大学工商管理专业本科生，正在把内容策划、数据整理、摄影素材采集与 AI
            工具应用组合成更高效的工作方式。实习中参与银行网点客户接待与业务引导，校内项目中负责投资规划数据分析和展示材料梳理。
          </p>
          <div className="contact-list">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <a href={item.href} key={item.value}>
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </a>
              );
            })}
          </div>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="timeline-panel">
          {timeline.map((event) => (
            <article className="timeline-item" key={event.title}>
              <span>{event.period}</span>
              <h3>{event.title}</h3>
              <p>{event.role}</p>
              <ul>
                {event.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="strengths section-shell" id="strengths">
      <div className="section-heading compact">
        <span>Strengths</span>
        <h2>四个可迁移能力，适配内容运营、数据整理和校园项目协作。</h2>
      </div>
      <div className="strength-layout">
        {strengths.map((item, index) => {
          const Icon = item.icon;
          return (
            <article className="strength-card" key={item.title}>
              <div className="card-index">{String(index + 1).padStart(2, '0')}</div>
              <Icon size={26} strokeWidth={1.7} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
      <div className="cert-strip">
        <BarChart3 size={20} strokeWidth={1.8} />
        <span>证书与工具</span>
        <strong>CET-6 · 全国计算机二级 · 初级会计 · Excel · Photoshop · Lightroom · ChatGPT · Codex</strong>
      </div>
    </section>
  );
}

function SkillsMatrix() {
  return (
    <section className="skills section-shell" id="skills">
      <div className="section-heading compact">
        <span>Skill Matrix</span>
        <h2>把能力拆成可验证的工具、动作和产出，让实习匹配度更清楚。</h2>
      </div>
      <div className="skill-matrix">
        {skillGroups.map((group) => (
          <article className="skill-panel" key={group.title}>
            <div className="skill-panel-top">
              <h3>{group.title}</h3>
              <span>{group.level}</span>
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} strokeWidth={1.8} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="resume-download-band">
        <div>
          <span>Resume</span>
          <strong>需要完整经历时，可以直接下载我的简历附件。</strong>
        </div>
        <a href="/assets/feng-peishan-resume.docx" download>
          下载 Word 简历
          <Download size={18} strokeWidth={1.8} />
        </a>
      </div>
    </section>
  );
}

function EditingWork() {
  return (
    <section className="works section-shell" id="works">
      <div className="section-heading compact">
        <span>Works</span>
        <h2>作品展示，用影像节奏与可视化分析呈现内容组织能力。</h2>
      </div>
      <div className="works-layout">
        <div className="video-frame">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/assets/portfolio-concept.png"
            aria-label="剪辑作品视频"
          >
            <source src="/assets/editing-work-web.mp4" type="video/mp4" />
            你的浏览器暂不支持视频播放。
          </video>
        </div>
        <aside className="work-note">
          <div className="play-mark" aria-hidden="true">
            <Play size={28} strokeWidth={1.6} />
          </div>
          <h3>剪辑作品展示</h3>
          <p>
            这里展示我的视频剪辑作品，用于呈现素材整理、画面节奏、信息编排和视觉叙事能力。
          </p>
          <dl>
            <div>
              <dt>类型</dt>
              <dd>视频剪辑作品</dd>
            </div>
            <div>
              <dt>能力</dt>
              <dd>素材整理 / 节奏控制 / 视觉叙事</dd>
            </div>
          </dl>
        </aside>
      </div>
      <article className="visual-work">
        <div className="visual-work-copy">
          <span>Visual Analysis</span>
          <h3>消费者旅程地图</h3>
          <p>
            这是一份围绕校园消费场景展开的用户旅程地图，梳理了触发、探索、下单、履约、使用体验与复购等关键阶段，并结合接触点、情感曲线和痛点挑战，进一步拆解服务优化方向与市场部执行思路。
          </p>
        </div>
        <a
          className="visual-work-image"
          href="/assets/consumer-journey-map.png"
          target="_blank"
          rel="noreferrer"
          aria-label="打开消费者旅程地图大图"
        >
          <img src="/assets/consumer-journey-map.png" alt="消费者旅程地图与服务蓝图分析作品" />
        </a>
      </article>
    </section>
  );
}

function ContactFinale() {
  return (
    <section className="finale section-shell" id="contact">
      <div className="finale-bg" aria-hidden="true" />
      <div className="finale-content">
        <p>Let’s connect</p>
        <h2>期待把清晰表达、数据意识与 AI 效率带到下一段实习或项目里。</h2>
        <div className="finale-contact" aria-label="联系方式">
          {contacts.map((item) => {
            const Icon = item.icon;
            return (
              <a href={item.href} key={item.label}>
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            );
          })}
        </div>
      </div>
      <footer>
        <span>冯培善 · Portfolio 2026</span>
        <span>Guangdong University of Technology</span>
      </footer>
    </section>
  );
}

function App() {
  return (
    <>
      <Hero />
      <AboutExperience />
      <Strengths />
      <SkillsMatrix />
      <EditingWork />
      <ContactFinale />
      <a className="floating-chat" href="mailto:1523420868@qq.com" aria-label="邮件联系">
        <MessageCircle size={20} strokeWidth={1.8} />
      </a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
