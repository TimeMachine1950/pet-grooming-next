import styles from "./page.module.css";

const services = [
  {
    icon: "浴",
    title: "基础香氛洗护",
    description: "温和沐浴、吹干梳理、耳道清洁、指甲修剪、脚底毛护理。",
    price: "¥88 起",
  },
  {
    icon: "剪",
    title: "造型修剪",
    description: "根据品种、季节和宠主偏好设计造型，重点处理打结与毛流。",
    price: "¥168 起",
  },
  {
    icon: "护",
    title: "皮毛深层护理",
    description: "针对干燥、掉毛、毛躁和敏感皮肤，提供滋养护理与低刺激方案。",
    price: "¥128 起",
  },
];

const packages = [
  {
    image:
      "https://images.unsplash.com/photo-1537151672256-6caf2e9f8c95?auto=format&fit=crop&w=900&q=80",
    alt: "小型犬洗护",
    title: "小型犬清爽包",
    description: "洗澡、梳毛、脚底护理、耳道清洁，适合 10kg 以下犬只。",
    tags: ["约 90 分钟", "¥128 起"],
  },
  {
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
    alt: "中大型犬护理",
    title: "中大型犬蓬松包",
    description: "深层清洁、去浮毛、蓬松吹干，适合运动量大和毛量厚的狗狗。",
    tags: ["约 120 分钟", "¥198 起"],
  },
  {
    image:
      "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=900&q=80",
    alt: "猫咪护理",
    title: "猫咪温柔包",
    description: "低噪吹干、局部梳结、指甲修剪，按猫咪状态调整节奏。",
    tags: ["约 100 分钟", "¥168 起"],
  },
];

const contactItems = [
  {
    label: "地址",
    title: "花园路 88 号",
    description: "近社区公园西门，门口可临停 15 分钟。",
  },
  {
    label: "营业时间",
    title: "10:00 - 20:00",
    description: "周一至周日营业，节假日建议提前一天预约。",
  },
  {
    label: "电话",
    title: "021-8888-6688",
    description: "可咨询洗护报价、疫苗要求和接送服务。",
  },
];

export default function Home() {
  return (
    <>
      <header className={styles.topbar}>
        <nav className={styles.nav} aria-label="主导航">
          <a className={styles.brand} href="#home" aria-label="泡泡爪印首页">
            <span className={styles.brandMark}>爪</span>
            泡泡爪印宠物洗护
          </a>
          <div className={styles.navLinks}>
            <a href="#services">服务</a>
            <a href="#care">护理标准</a>
            <a href="#packages">套餐</a>
            <a href="#contact">门店</a>
          </div>
          <a className={`${styles.btn} ${styles.btnPrimary}`} href="#booking">
            立即预约
          </a>
        </nav>
      </header>

      <main id="home">
        <section className={styles.hero} aria-label="宠物洗护店介绍">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>专注猫狗洗护 · 可视化护理流程</span>
            <h1 className={styles.heroTitle}>让毛孩子干净、舒适、好闻地回家</h1>
            <p className={styles.heroCopy}>
              从基础洗澡、精细修剪到皮毛护理，泡泡爪印用温和产品和一对一服务，照顾每只宠物的性格与状态。
            </p>
            <div className={styles.heroActions}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="#booking">
                预约洗护
              </a>
              <a className={`${styles.btn} ${styles.btnSecondary}`} href="#packages">
                查看套餐
              </a>
            </div>
            <div className={styles.heroStats} aria-label="门店数据">
              <div className={styles.heroStat}>
                <strong>30+</strong>
                <span>细分洗护检查项</span>
              </div>
              <div className={styles.heroStat}>
                <strong>1v1</strong>
                <span>安抚式服务</span>
              </div>
              <div className={styles.heroStat}>
                <strong>98%</strong>
                <span>复购宠主满意度</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="services">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2>洗护服务</h2>
              <p>按宠物体型、毛量和护理需求定制，不做流水线式赶工。</p>
            </div>
            <div className={styles.services}>
              {services.map((service) => (
                <article className={styles.serviceCard} key={service.title}>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className={styles.price}>{service.price}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.featureBand}`} id="care">
          <div className={`${styles.container} ${styles.featureLayout}`}>
            <div className={styles.photoGrid} aria-label="宠物护理环境照片">
              <img
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80"
                alt="洗护完成后的狗狗"
              />
              <img
                src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=700&q=80"
                alt="安静放松的猫咪"
              />
            </div>
            <div>
              <div className={styles.sectionHead}>
                <h2>把安全感放在第一位</h2>
              </div>
              <p className={styles.featureText}>
                我们会在接宠时确认宠物年龄、健康状态、性格、过敏史和毛发情况。洗护全程使用分区消毒工具，吹风温度可控，尽量降低宠物紧张感。
              </p>
              <div className={styles.checkList}>
                <div className={styles.checkItem}>
                  <span className={styles.check}>✓</span>
                  <div>
                    <b>透明护理记录</b>
                    <br />
                    完成后反馈皮肤、耳朵、牙龈、爪垫等观察结果。
                  </div>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.check}>✓</span>
                  <div>
                    <b>独立消毒工具</b>
                    <br />
                    毛巾、梳具和操作台按宠物分组清洁，减少交叉接触。
                  </div>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.check}>✓</span>
                  <div>
                    <b>情绪友好流程</b>
                    <br />
                    胆小、老年或第一次洗护的宠物会安排更慢节奏。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="packages">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2>热门套餐</h2>
              <p>适合日常护理、换季掉毛和重要出门前的清爽造型。</p>
            </div>
            <div className={styles.packages}>
              {packages.map((item) => (
                <article className={styles.package} key={item.title}>
                  <img src={item.image} alt={item.alt} />
                  <div className={styles.packageBody}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className={styles.tagRow}>
                      {item.tags.map((tag) => (
                        <span className={styles.tag} key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.booking}`} id="booking">
          <div className={`${styles.container} ${styles.bookingLayout}`}>
            <div>
              <h2>为你的宠物预留一个舒服时段</h2>
              <p>提交后工作人员会在营业时间内联系确认体型、毛量、到店时间和最终报价。</p>
            </div>
            <form className={styles.bookingForm}>
              <div className={styles.fieldRow}>
                <label>
                  宠主姓名
                  <input type="text" placeholder="例如：李女士" />
                </label>
                <label>
                  联系电话
                  <input type="tel" placeholder="请输入手机号" />
                </label>
              </div>
              <div className={styles.fieldRow}>
                <label>
                  宠物类型
                  <select defaultValue="狗狗">
                    <option>狗狗</option>
                    <option>猫咪</option>
                    <option>其他小宠</option>
                  </select>
                </label>
                <label>
                  预约服务
                  <select defaultValue="基础香氛洗护">
                    <option>基础香氛洗护</option>
                    <option>造型修剪</option>
                    <option>皮毛深层护理</option>
                    <option>到店咨询</option>
                  </select>
                </label>
              </div>
              <label>
                备注
                <textarea placeholder="可以写下宠物体重、品种、是否怕水、是否有皮肤敏感等信息" />
              </label>
              <button className={`${styles.btn} ${styles.btnPrimary}`} type="button">
                提交预约
              </button>
            </form>
          </div>
        </section>

        <section className={styles.section} id="contact">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2>门店信息</h2>
              <p>欢迎提前预约到店参观护理区，也可以电话咨询适合的洗护方案。</p>
            </div>
            <div className={styles.contact}>
              {contactItems.map((item) => (
                <div className={styles.contactItem} key={item.label}>
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 泡泡爪印宠物洗护店</span>
          <span>温柔清洁 · 科学护理 · 干净回家</span>
        </div>
      </footer>
    </>
  );
}
