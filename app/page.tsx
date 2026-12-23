'use client';

import { useEffect, useMemo, useState } from 'react';

type Kind = 'flutter' | 'android';
type SocialName = 'email' | 'whatsapp' | 'instagram' | 'facebook' | 'github' | 'linkedin';
function SocialIcon({name}:{name:SocialName}) {
  const common={viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2.15,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,className:`social-icon social-icon-${name}`,'aria-hidden':true as const};
  if(name==='email') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
  if(name==='whatsapp') return <svg {...common}><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.1A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8.2 7.7c-.3.4-.5.8-.5 1.3 0 2.4 3.5 5.8 5.9 6.1.6.1 1.1-.1 1.5-.5l.7-.8-2.2-1.5-1 .9c-1-.4-2.2-1.5-2.7-2.5l.8-1.1-1.5-2.1z"/></svg>;
  if(name==='instagram') return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.7" r=".8" fill="currentColor" stroke="none"/></svg>;
  if(name==='facebook') return <svg {...common}><path d="M14.5 21v-8h2.8l.4-3.2h-3.2V7.7c0-.9.3-1.5 1.6-1.5h1.7V3.3c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H8V13h2.8v8z" fill="currentColor" stroke="none"/></svg>;
  if(name==='github') return <svg {...common}><path d="M9 19c-4.4 1.4-4.4-2.2-6.2-2.7M15 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 6a4.3 4.3 0 0 0-.1-3.2S17.4 2.5 15 4a11 11 0 0 0-6 0C6.6 2.5 5.6 2.8 5.6 2.8A4.3 4.3 0 0 0 5.5 6 4.7 4.7 0 0 0 4.3 9.3c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.6V21"/><path d="M9 21v-2"/></svg>;
  return <svg {...common}><rect x="2.5" y="2.5" width="19" height="19" rx="2.5"/><path d="M7.2 10v7M7.2 7.2v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" strokeWidth="2.5"/></svg>;
}
type Project = {
  name: string; kind: Kind; production?: boolean; featured?: boolean;
  image: string; gallery?: string[]; contain?: boolean; alt: string; code: string; live?: string; store?: string; storeSoon?: boolean;
  date: string; en: string; ar: string; tags: string[];
};

const projectData: Project[] = [
  { name: 'Istiqamah', kind: 'flutter', production: true, featured: true, image: '/assets/projects/istiqamah-cover.webp', gallery: Array.from({length:23},(_,i)=>`/assets/projects/istiqamah/screen-${String(i+1).padStart(2,'0')}.webp`), alt: 'Istiqamah logo and phone product artwork', code: 'https://github.com/BaraaAbuAlrob/Istiqamah', live: 'https://istiqamah-page.web.app/', store: 'https://play.google.com/store/apps/details?id=com.baraa.istiqamah.app', storeSoon: true, date: 'LIVE PRODUCT', en: "A Qur'an and worship companion with offline reading, habit tracking, focus tools, and multiple Mushaf editions.", ar: 'رفيق للقرآن والعبادة يضم قراءة دون اتصال ومتابعة الورد وأدوات تركيز ونسخًا متعددة للمصحف.', tags: ['Flutter', 'Dart', 'Android', 'Production', 'Offline-first', 'Supabase'] },
  { name: 'FlickGate', kind: 'flutter', image: '/assets/projects/flickgate-icon.webp', gallery: ['/assets/projects/flickgate-home.webp', '/assets/projects/flickgate-locker.webp', '/assets/projects/flickgate-table-preview.webp'], alt: 'FlickGate game icon', code: 'https://github.com/BaraaAbuAlrob/FlickGate', date: 'GAME · FLUTTER', en: 'A physics-based tabletop game with local multiplayer, AI opponents, and arcade progression.', ar: 'لعبة طاولة فيزيائية تضم اللعب المحلي وخصومًا آليين وتقدمًا في أنماط الأركيد.', tags: ['Flutter', 'Dart', 'Custom Physics', 'BLoC', 'Supabase'] },
  { name: 'Flutter E-Commerce', kind: 'flutter', image: '/assets/projects/flutter-ecommerce-home.webp', gallery: ['home','product','cart','checkout','address','payment-methods','add-card','empty-cart','wishlist','profile','settings'].map(x => `/assets/projects/flutter-ecommerce-${x}.webp`), alt: 'Flutter E-Commerce product catalog', code: 'https://github.com/BaraaAbuAlrob/Flutter_E-Commerce', date: 'MOBILE · FLUTTER', en: 'A Flutter shopping app with product discovery, product details, cart, and checkout flows, backed by Firebase services.', ar: 'تطبيق تسوق بـFlutter يضم استكشاف المنتجات وتفاصيلها والسلة وإجراءات الشراء، مع خدمات Firebase.', tags: ['Flutter', 'Dart', 'Firebase', 'BLoC', 'Shopping'] },
  { name: 'Food Delivery', kind: 'flutter', image: '/assets/projects/food-delivery-home.webp', gallery: ['home','menu','detail','favorites','profile'].map(x => `/assets/projects/food-delivery-${x}.webp`), alt: 'Foodak home screen with categories and meal cards', code: 'https://github.com/BaraaAbuAlrob/Food-Delivery', date: 'MOBILE · FLUTTER', en: 'Foodak is a food-ordering app for browsing categories, viewing meal details, saving favorites, and managing a profile.', ar: 'Foodak تطبيق لطلب الطعام واستعراض التصنيفات وتفاصيل الوجبات وحفظ المفضلة وإدارة الملف الشخصي.', tags: ['Flutter', 'Dart', 'Food Ordering'] },
  { name: 'E-Commerce', kind: 'android', image: '/assets/projects/commerce-05.webp', gallery: ['/assets/projects/commerce-05.webp','/assets/projects/commerce-04.webp'], alt: 'E-Commerce product catalog', code: 'https://github.com/BaraaAbuAlrob/E-Commerce_Firebase', date: 'ANDROID · KOTLIN', en: 'An Android shopping app for browsing products, categories and offers, managing a cart, and signing in securely.', ar: 'تطبيق تسوق لأندرويد لاستعراض المنتجات والتصنيفات والعروض وإدارة السلة وتسجيل الدخول.', tags: ['Kotlin', 'Firebase', 'Jetpack Compose', 'MVVM'] },
  { name: 'Hotel Bookings', kind: 'android', image: '/assets/projects/hotel-02.webp', gallery: ['/assets/projects/hotel-02.webp','/assets/projects/hotel-03.webp'], alt: 'Hotel room booking interface', code: 'https://github.com/BaraaAbuAlrob/Hotel-Bookings', date: 'ANDROID · JAVA', en: 'A two-sided hotel booking system for guests and owners, with reservations, cancellations, and room management.', ar: 'نظام حجز فندقي للنزلاء وأصحاب الفنادق، لاستعراض الغرف والحجز والإلغاء وإدارتها.', tags: ['Java', 'Retrofit', 'PHP', 'MySQL'] },
  { name: 'EasyFood', kind: 'android', image: '/assets/projects/easyfood-03.webp', gallery: ['/assets/projects/easyfood-03.webp','/assets/projects/easyfood-04.webp'], alt: 'EasyFood recipe app interface', code: 'https://github.com/BaraaAbuAlrob/EasyFood', date: 'ANDROID · KOTLIN', en: 'A recipe discovery app with meal details, ingredients, cooking instructions, and video guidance.', ar: 'تطبيق لاكتشاف الوصفات مع تفاصيل الوجبات والمكونات وخطوات التحضير والفيديو.', tags: ['Kotlin', 'Retrofit', 'Room', 'MVVM'] },
  { name: 'File Explorer', kind: 'android', image: '/assets/projects/file-explorer-03.webp', gallery: ['/assets/projects/file-explorer-03.webp','/assets/projects/file-explorer-04.webp'], alt: 'File Explorer category browser', code: 'https://github.com/BaraaAbuAlrob/File-Explorer', date: 'ANDROID · JAVA', en: 'A device file manager for browsing media, viewing details, renaming, deleting, and sharing files.', ar: 'مدير ملفات لاستعراض الوسائط ومعرفة التفاصيل وإعادة التسمية والحذف والمشاركة.', tags: ['Java', 'Android Storage', 'Dexter', 'View Binding'] },
  { name: 'WhatsApp', kind: 'android', image: '/assets/projects/whatsapp-conversations-demo.webp', contain: true, gallery: ['/assets/projects/whatsapp-01.webp','/assets/projects/whatsapp-02.webp','/assets/projects/whatsapp-conversations-demo.webp','/assets/projects/whatsapp-04.webp','/assets/projects/whatsapp-06.webp'], alt: 'WhatsApp clone chat list with fictional sample conversations', code: 'https://github.com/BaraaAbuAlrob/WhatsApp', date: 'ANDROID · JAVA', en: 'A Java chat app with account flows, Firebase-backed messaging, and a conversation list populated with fictional sample chats for this portfolio preview.', ar: 'تطبيق محادثات بـJava يضم التسجيل ومراسلة عبر Firebase، مع محادثات تجريبية خيالية لعرض الواجهة في الموقع.', tags: ['Java', 'Firebase Auth', 'Realtime Database', 'Storage'] },
  { name: 'Meals', kind: 'android', image: '/assets/projects/meals-icon.webp', alt: 'Meals app icon', code: 'https://github.com/BaraaAbuAlrob/Meals-With-Dagger-Hilt-And-Retrofit', date: 'ANDROID · KOTLIN', en: 'A compact Android meals project focused on dependency injection with Dagger-Hilt and network data with Retrofit.', ar: 'مشروع وجبات صغير لأندرويد يركز على حقن الاعتماديات عبر Dagger-Hilt وجلب البيانات عبر Retrofit.', tags: ['Kotlin', 'Dagger-Hilt', 'Retrofit'] },
  { name: 'Quiz App', kind: 'flutter', image: '/assets/projects/quiz-01.webp', gallery: ['/assets/projects/quiz-01.webp','/assets/projects/quiz-03.webp'], alt: 'Flutter quiz app question screen', code: 'https://github.com/BaraaAbuAlrob/Quiz-App', date: 'FIRST FLUTTER PROJECT', en: 'My first Flutter project: a lightweight quiz app with simple question and answer screens.', ar: 'أول مشاريعي بـFlutter: تطبيق اختبارات خفيف بواجهات للأسئلة والإجابات.', tags: ['Flutter', 'Dart', 'Mobile UI'] },
];

const copy = {
  en: { work:'Work', about:'About', journey:'Journey', contact:'Contact', eyebrow:'COMPUTER SYSTEMS ENGINEERING · PALESTINE', title1:'I build mobile', title2:'experiences.', lede:"I'm Baraa — a Flutter developer and Computer Systems Engineering student. I turn careful thinking into useful, well-crafted apps.", explore:'Explore my work', connect:'Connect on LinkedIn', scroll:'SCROLL TO DISCOVER', selected:'01 — SELECTED WORK', heading:'A few things I\'ve built.', summary:'Mobile apps, Android projects, and a physics-based game, ordered by scope and product focus.', all:'All', flutter:'Flutter', android:'Android', production:'Production', more:'More experiments live on GitHub', aboutKicker:'02 — A LITTLE ABOUT ME', aboutTitle:'Good software is more than code. It should feel considered.', aboutOne:"I'm a Computer Systems Engineering student at Arab American University and a mobile developer focused on Flutter and Android. I enjoy the work between a promising idea and a product people can trust every day.", aboutTwo:'My approach blends clean architecture and practical performance with care for the small things: a stable offline state, a calm interface, and interactions that make sense.', journeyKicker:'03 — THE JOURNEY', journeyTitle:'Learning by building.', journeyText:'Engineering studies give me the foundations. Building real apps is where I keep putting them to work.', contactTitle:"Have a good idea? Let's make it real.", contactText:"I'm always glad to meet thoughtful people and talk about useful products.", sayHello:'Say hello on LinkedIn', github:'GitHub', screens:'VIEW SCREENS', visual:'PROJECT VISUAL', productionTag:'IN PRODUCTION', live:'LIVE PAGE', store:'GOOGLE PLAY', comingSoon:'APP STORE · COMING SOON', close:'Close gallery', previous:'Previous image', next:'Next image' },
  ar: { work:'المشاريع', about:'نبذة', journey:'المسيرة', contact:'تواصل', eyebrow:'هندسة أنظمة الحاسوب · فلسطين', title1:'أبني تجارب', title2:'موبايل مميزة.', lede:'أنا براء، مطور Flutter وطالب هندسة أنظمة الحاسوب. أحوّل التفكير الدقيق إلى تطبيقات مفيدة ومصممة بعناية.', explore:'استكشف أعمالي', connect:'تواصل عبر LinkedIn', scroll:'مرر لاكتشاف المزيد', selected:'01 — أعمال مختارة', heading:'أعمال صنعتها.', summary:'تطبيقات جوال ومشاريع Android ولعبة فيزيائية، مرتبة حسب نطاق المشروع وأهميته.', all:'الكل', flutter:'Flutter', android:'أندرويد', production:'في المتجر', more:'المزيد من التجارب على GitHub', aboutKicker:'02 — نبذة عني', aboutTitle:'البرنامج الجيد أكثر من مجرد كود. يجب أن تشعر بكل تفاصيله.', aboutOne:'أنا طالب هندسة أنظمة الحاسوب في الجامعة العربية الأمريكية ومطور تطبيقات جوال أركز على Flutter وAndroid. أستمتع بالمسافة بين الفكرة الواعدة والمنتج الذي يثق به الناس كل يوم.', aboutTwo:'أجمع في عملي بين البنية النظيفة والأداء العملي والاهتمام بالتفاصيل: عمل موثوق دون اتصال، وواجهة هادئة، وتفاعلات واضحة.', journeyKicker:'03 — المسيرة', journeyTitle:'أتعلم وأنا أبني.', journeyText:'تمنحني دراسة الهندسة الأساس، ويمنحني بناء التطبيقات فرصة استخدامه باستمرار.', contactTitle:'عندك فكرة جميلة؟ لنحوّلها إلى واقع.', contactText:'يسعدني دائمًا التعرف إلى أشخاص مبدعين والحديث عن منتجات مفيدة.', sayHello:'تواصل معي على LinkedIn', github:'GitHub', screens:'عرض الصور', visual:'صورة المشروع', productionTag:'في المتجر', live:'صفحة التطبيق', store:'Google Play', comingSoon:'App Store · قريبًا', close:'إغلاق المعرض', previous:'الصورة السابقة', next:'الصورة التالية' },
};

export default function Home() {
  const [language, setLanguage] = useState<'en'|'ar'>('en');
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState<Project|null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [year, setYear] = useState(2026);
  const t = copy[language];
  const visibleProjects = useMemo(() => projectData.filter(p => filter === 'all' || (filter === 'production' ? p.production : p.kind === filter)), [filter]);

  useEffect(() => {
    const saved = localStorage.getItem('baraa-portfolio-language');
    if (saved === 'ar') setLanguage('ar');
    setYear(new Date().getFullYear());
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max * 100 : 0);
    };
    addEventListener('scroll', onScroll, {passive:true});
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:0.12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    onScroll();
    return () => { removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const gallery = activeProject?.gallery;
    if (!gallery?.length) return;
    for (const offset of [-1, 1]) {
      const image = new Image();
      image.decoding = 'async';
      image.src = gallery[(imageIndex + offset + gallery.length) % gallery.length];
    }
  }, [activeProject, imageIndex]);

  function switchLanguage() {
    const next = language === 'en' ? 'ar' : 'en';
    setLanguage(next); localStorage.setItem('baraa-portfolio-language', next);
    document.documentElement.lang = next; document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  }
  function openGallery(project: Project) { if (!project.gallery) return; setActiveProject(project); setImageIndex(0); }
  function moveGallery(delta: number) {
    if (!activeProject?.gallery) return;
    setImageIndex(i => (i + delta + activeProject.gallery!.length) % activeProject.gallery!.length);
  }

  return <>
    <div className="grain" aria-hidden="true"/><div className="progress" aria-hidden="true"><i style={{width:`${progress}%`}}/></div>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Baraa home"><span className="brand-mark">B<span>.</span></span><span className="brand-name">BARAA<span>ABUALRUB</span></span></a>
      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={()=>setMenuOpen(x=>!x)}><span/><span/></button>
      <nav className={`nav-links ${menuOpen?'open':''}`} aria-label="Main navigation">
        <a href="#work" onClick={()=>setMenuOpen(false)}>{t.work}</a><a href="#about" onClick={()=>setMenuOpen(false)}>{t.about}</a><a href="#journey" onClick={()=>setMenuOpen(false)}>{t.journey}</a><a href="#contact" onClick={()=>setMenuOpen(false)}>{t.contact}</a>
        <button className="lang-toggle" type="button" onClick={switchLanguage}>{language==='en'?'عربي':'English'} <span>↗</span></button>
      </nav>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="live-dot"/><span>{t.eyebrow}</span></div><h1>{t.title1}<br/><em>{t.title2}</em></h1><p className="hero-lede">{t.lede}</p><div className="hero-actions"><a className="button button-primary" href="#work"><span>{t.explore}</span><b>↗</b></a><a className="text-link" href="https://www.linkedin.com/in/baraa-abualrob/" target="_blank" rel="noreferrer"><span>{t.connect}</span><b>↗</b></a></div><div className="hero-meta"><span>01 / 11</span><span className="meta-rule"/><span>{t.scroll}</span></div></div>
        <div className="hero-visual"><div className="portrait-frame"><img src="/assets/baraa.webp" alt="Baraa Abu Al-rub" fetchPriority="high"/><div className="portrait-shade"/><span className="portrait-index">BA — 2026</span></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-note"><span className="note-icon">✳</span><span>{language==='en'?<>Building with care,<br/>shipping with purpose.</>:<>أبني بعناية،<br/>وأطلق بهدف واضح.</>}</span></div><div className="hero-stamp"><span>FLUTTER</span><span>·</span><span>ENGINEERING</span></div></div><div className="hero-side-label">SELECTED WORK · 2023—2026</div>
      </section>
      <section className="ticker" aria-label="Skills"><div className="ticker-track"><span>FLUTTER</span><i>✳</i><span>DART</span><i>✳</i><span>CLEAN ARCHITECTURE</span><i>✳</i><span>KOTLIN</span><i>✳</i><span>OFFLINE-FIRST</span><i>✳</i><span>FLUTTER</span><i>✳</i><span>DART</span><i>✳</i><span>CLEAN ARCHITECTURE</span><i>✳</i><span>KOTLIN</span><i>✳</i><span>OFFLINE-FIRST</span><i>✳</i></div></section>
      <section className="work section-wrap section-pad" id="work"><div className="section-heading reveal"><div><span className="section-kicker">{t.selected}</span><h2>{t.heading.split('.')[0]}<span className="accent">.</span></h2></div><p>{t.summary}</p></div>
        <div className="project-filters reveal">{(['all','flutter','android','production'] as const).map(key=><button key={key} className={`filter ${filter===key?'active':''}`} onClick={()=>setFilter(key)}><span className="filter-label">{t[key]}</span><span className="filter-count">{key==='all'?projectData.length:String(key==='flutter'?projectData.filter(p=>p.kind==='flutter').length:key==='android'?projectData.filter(p=>p.kind==='android').length:projectData.filter(p=>p.production).length).padStart(2,'0')}</span></button>)}</div>
        <div className="project-grid">{visibleProjects.map((p,idx)=><article key={p.name} className={`project-card ${p.featured?'project-featured':''} reveal visible`} data-kind={p.kind}>
          <button className={`project-visual image-visual ${p.name==='FlickGate'||p.name==='Meals'||p.name==='Istiqamah'?'cover-visual':''}`} onClick={()=>openGallery(p)} aria-label={`${t.screens}: ${p.name}`}><img src={p.image.replace(/\.webp$/, '-thumb.webp')} alt={p.alt} loading="lazy" decoding="async"/><span className="image-open">{p.gallery?t.screens:t.visual} <b>↗</b></span><span className="project-number">{String(projectData.indexOf(p)+1).padStart(2,'0')}</span></button>
          <div className="project-info"><div><div className="project-topline"><span>{String(projectData.indexOf(p)+1).padStart(2,'0')} / {p.date}</span><span>{p.production?t.productionTag:p.kind==='flutter'?'FLUTTER':'ANDROID'}</span></div><h3>{p.name}</h3><p>{language==='en'?p.en:p.ar}</p><div className="tag-row">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-actions">{p.live&&<a className="project-live" href={p.live} target="_blank" rel="noreferrer">{t.live} ↗</a>}{p.store&&<a className="project-live" href={p.store} target="_blank" rel="noreferrer">{t.store} ↗</a>}{p.storeSoon&&<span className="store-coming-soon">{t.comingSoon}</span>}</div></div><div className="project-links"><a className="project-link" href={p.code} target="_blank" rel="noreferrer" aria-label={`${t.github}: ${p.name}`}>{t.github} ↗</a></div></div>
        </article>)}</div><div className="all-projects reveal"><span>{t.more}</span><a href="https://github.com/BaraaAbuAlrob?tab=repositories" target="_blank" rel="noreferrer">GITHUB REPOSITORIES <b>↗</b></a></div>
      </section>
      <section className="about section-pad" id="about"><div className="section-wrap about-layout"><div className="about-aside reveal"><span className="section-kicker">{t.aboutKicker}</span><div className="about-mark">B<span>.</span></div><span className="about-caption">JENIN, PALESTINE<br/>32.46° N / 35.30° E</span></div><div className="about-main reveal"><h2>{language==='en'?<>Good software is more than code. <em>It should feel considered.</em></>:<>البرنامج الجيد أكثر من مجرد كود. <em>يجب أن تشعر بكل تفاصيله.</em></>}</h2><div className="about-columns"><p>{t.aboutOne}</p><p>{t.aboutTwo}</p></div><div className="skills"><span>Flutter & Dart</span><span>Android · Kotlin</span><span>Clean Architecture</span><span>BLoC / Cubit</span><span>Offline-first</span><span>Supabase & Firebase</span><span>SQLite / Drift</span><span>REST APIs</span></div></div></div></section>
      <section className="journey section-wrap section-pad" id="journey"><div className="section-heading reveal"><div><span className="section-kicker">{t.journeyKicker}</span><h2>{t.journeyTitle}</h2></div><p>{t.journeyText}</p></div><div className="timeline"><article className="timeline-item reveal"><div className="timeline-date">2021 — PRESENT</div><div className="timeline-marker"/><div className="timeline-body"><span className="timeline-type">EDUCATION</span><h3>Computer Systems Engineering</h3><p>Arab American University · Palestine</p><span className="timeline-detail">A foundation in software, systems, and engineering problem-solving.</span></div></article><article className="timeline-item reveal"><div className="timeline-date">2026</div><div className="timeline-marker"/><div className="timeline-body"><span className="timeline-type">PROFESSIONAL DEVELOPMENT</span><h3>Mastering Flutter & Dart</h3><p>Mobile development · UI · State management · APIs</p><span className="timeline-detail">Deepened hands-on practice in building complete Flutter applications.</span></div></article><article className="timeline-item reveal"><div className="timeline-date">2023 — 2025</div><div className="timeline-marker"/><div className="timeline-body"><span className="timeline-type">ANDROID DEVELOPMENT</span><h3>Native Android projects</h3><p>Kotlin · Java · Firebase · Room</p><span className="timeline-detail">Built and iterated on shopping, food, booking, and utility apps.</span></div></article></div></section>
      <section className="contact section-pad" id="contact"><div className="section-wrap contact-inner reveal"><div className="contact-kicker">04 — WHAT'S NEXT?</div><h2>{language==='en'?<>Have a good idea?<br/><em>Let's make it real.</em></>:<>عندك فكرة جميلة؟<br/><em>لنحوّلها إلى واقع.</em></>}</h2><p>{t.contactText}</p><div className="contact-channels">
        <a className="contact-channel" href="mailto:baraabualrub109@gmail.com"><SocialIcon name="email"/><span><small>{language==='en'?'Email':'البريد الإلكتروني'}</small><strong>baraabualrub109@gmail.com</strong></span><b>↗</b></a>
        <a className="contact-channel" href="https://wa.me/972566040930" target="_blank" rel="noreferrer"><SocialIcon name="whatsapp"/><span><small>WhatsApp</small><strong>+972 56 604 0930</strong></span><b>↗</b></a>
        <a className="contact-channel" href="https://www.instagram.com/eng.baraa.abualrub/" target="_blank" rel="noreferrer"><SocialIcon name="instagram"/><span><small>Instagram</small><strong>@eng.baraa.abualrub</strong></span><b>↗</b></a>
        <a className="contact-channel" href="https://www.facebook.com/eng.baraa.abualrub" target="_blank" rel="noreferrer"><SocialIcon name="facebook"/><span><small>Facebook</small><strong>eng.baraa.abualrub</strong></span><b>↗</b></a>
        <a className="contact-channel" href="https://github.com/BaraaAbuAlrob" target="_blank" rel="noreferrer"><SocialIcon name="github"/><span><small>GitHub</small><strong>Baraa AbuAlrub</strong></span><b>↗</b></a>
        <a className="contact-channel" href="https://www.linkedin.com/in/baraa-abualrob/" target="_blank" rel="noreferrer"><SocialIcon name="linkedin"/><span><small>LinkedIn</small><strong>Baraa AbuAlrub</strong></span><b>↗</b></a>
      </div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">B<span>.</span></span><span className="brand-name">BARAA<span>ABUALRUB</span></span></a><span>DESIGNED & BUILT WITH INTENTION</span><span>© {year} BARAA ABU AL-RUB</span><a href="#home" className="back-top" aria-label="Back to top">↑</a></footer>
    {activeProject?.gallery&&<div className="gallery-backdrop" role="presentation" onClick={()=>setActiveProject(null)}><section className="gallery-dialog" role="dialog" aria-modal="true" aria-label={`${activeProject.name} screenshots`} onClick={e=>e.stopPropagation()}><button className="dialog-close" onClick={()=>setActiveProject(null)} aria-label={t.close}>×</button><button className="gallery-prev" onClick={()=>moveGallery(-1)} aria-label={t.previous}>←</button><img key={`${activeProject.name}-${imageIndex}`} className="gallery-image" src={activeProject.gallery[imageIndex]} alt={`${activeProject.name} screenshot ${imageIndex+1}`} loading="eager" decoding="async" fetchPriority="high"/><button className="gallery-next" onClick={()=>moveGallery(1)} aria-label={t.next}>→</button><div className="gallery-count">{String(imageIndex+1).padStart(2,'0')} / {String(activeProject.gallery.length).padStart(2,'0')}</div><div className="gallery-thumbs" aria-label={activeProject.name}>
      {activeProject.gallery.map((src,index)=><button key={src} type="button" className={`gallery-thumb ${imageIndex===index?'active':''}`} onClick={()=>setImageIndex(index)} aria-label={`${index+1} / ${activeProject.gallery!.length}`} aria-current={imageIndex===index}><img src={src} alt="" loading="lazy" decoding="async"/></button>)}
    </div></section></div>}
  </>;
}
