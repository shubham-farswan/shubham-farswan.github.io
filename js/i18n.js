// Language switcher.
// English lives in the HTML itself; only the other languages are listed here.
// Mark text with data-i18n="key" (innerHTML) or data-i18n-aria="key" (aria-label).
// If you change English text in a page, update the same key below.
// Paper titles, author names and journal names stay in English.

const I18N = {
  zh: {
    "ui.theme": "切换日间 / 夜间模式",
    "pubs.first": "第一作者及通讯作者论文",
    "pubs.other": "其他合作论文",
    "pubs.review": "专题综述",
    "title.home": "Shubham Farswan - 量子材料的低温拉曼光谱",
    "nav.home": "首页",
    "nav.research": "研究",
    "nav.pubs": "论文",
    "nav.beyond": "实验室之外",
    "nav.contact": "联系",
    "ui.lang": "语言",
    "ui.menu": "切换导航",
    "hero.role": "博士研究生 · 实验凝聚态物理",
    "hero.affil": "印度理工学院德里分校物理系",
    "hero.blurb": "我生长并探测量子材料：以脉冲激光沉积制备薄膜，并用低温拉曼光谱进行研究，重点关注多铁性材料和量子自旋液体候选材料。",
    "btn.email": "邮箱",
    "btn.cv": "简历 (PDF)",
    "about.title": "关于我",
    "about.p1": "我是印度理工学院（IIT）德里分校物理系四年级博士研究生，导师为 <strong>Kaushik Sen 博士</strong>。我的研究结合了<strong>脉冲激光沉积（PLD）薄膜生长</strong>与<strong>低温拉曼光谱</strong>：先生长量子材料，再探测其晶格、自旋与电子激发。",
    "about.p2": "我尤其关注<strong>多铁性材料</strong>（磁性与铁电性共存并相互耦合）以及<strong>量子自旋液体候选材料</strong>，其奇异的磁性基态会在拉曼响应中留下细微的特征。物理之外，我也喜欢动手制作：电子电路、软件和嵌入式系统（见<a href=\"beyond.html\">实验室之外</a>）。",
    "facts.advisor": "导师：",
    "facts.institute": "院校：",
    "facts.methods": "方法：",
    "facts.methods.v": "PLD 薄膜生长、低温拉曼",
    "facts.systems": "体系：",
    "facts.systems.v": "多铁性材料、量子自旋液体",
    "glance.title": "概览",
    "research.title": "研究",
    "glance.research": "利用 PLD 薄膜生长与低温拉曼光谱研究多铁性材料和量子自旋液体候选材料。",
    "glance.research.link": "了解研究 →",
    "pubs.title": "论文",
    "glance.pubs": "关于量子材料及其激发的同行评审论文。",
    "glance.pubs.link": "查看论文 →",
    "glance.beyond": "电子、编程与嵌入式开发。",
    "glance.beyond.link": "查看项目 →",
    "footer.title": "联系我",
    "footer.line": "有兴趣在量子材料、拉曼光谱或电子 / 编程项目上合作？随时欢迎交流，请通过以下邮箱联系我：",
    "footer.addr": "印度新德里 Hauz Khas 110016，印度理工学院德里分校物理系",
    "footer.hosted": "托管于 GitHub Pages。",
    "title.research": "研究 - Shubham Farswan",
    "research.lead": "我利用脉冲激光沉积生长量子材料薄膜，并通过变温、偏振相关的拉曼散射（低至极低温）研究它们，追踪声子、磁振子及其在相变过程中的耦合。",
    "research.current": "当前方向",
    "area1.t": "多铁性材料",
    "r1.d": "通过声子反常、对称性破缺以及磁性与铁电相变中的模式软化，探测自旋-声子与磁电耦合。",
    "r2.t": "量子自旋液体候选材料",
    "r2.d": "在阻挫磁体的磁性拉曼响应中寻找分数化激发与连续谱激发的特征。",
    "r3.t": "低温拉曼光谱",
    "r3.d": "低温、偏振分辨的测量，用于区分散射光中的晶格、自旋与电子贡献。",
    "r4.t": "薄膜生长（PLD）",
    "r4.d": "通过脉冲激光沉积合成高质量量子材料薄膜，实现可控、按样品定制的光谱研究。",
    "research.methods": "技术与方法",
    "m.growth": "生长：",
    "m.growth.v": "薄膜的脉冲激光沉积（PLD）",
    "m.spec": "光谱：",
    "m.spec.v": "拉曼散射（变温与偏振相关）",
    "m.env": "环境：",
    "m.env.v": "低温 / 极低温装置",
    "m.analysis": "分析：",
    "m.analysis.v": "声子与磁振子模式拟合、自旋-声子耦合",
    "m.systems.v": "多铁性材料、阻挫磁体、QSL 候选材料",
    "title.pubs": "论文 - Shubham Farswan",
    "pubs.lead": "最新列表请见我的 <a href=\"https://scholar.google.com/citations?user=ZnzBCkEAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener\">Google Scholar</a> 主页。<sup>&dagger;</sup> 表示通讯作者。",
    "pub.journal": "期刊",
    "title.beyond": "实验室之外 - Shubham Farswan",
    "beyond.lead": "物理之外，我喜欢从头到尾设计和制作东西：从电路到固件再到应用。实验室里一台正常运转的仪器，往往既是物理，也是电子与代码。",
    "build.title": "我做什么",
    "b1.t": "电子",
    "b1.d": "模拟与数字电路设计、PCB 布局、传感器，以及用于测量与控制的仪器。",
    "b2.t": "编程",
    "b2.d": "数据采集、分析与自动化。使用 Python 进行科学计算，以及通用脚本和工具开发。",
    "b3.t": "应用开发",
    "b3.d": "为实验室工具开发桌面与网页应用。",
    "b4.t": "嵌入式系统",
    "b4.d": "微控制器固件（Arduino、ESP32、STM32）、实时控制与软硬件集成。",
    "projects.title": "精选项目",
    "projects.lead": "这些项目都源于实验室里的日常需求：一台手动操作很繁琐的仪器，每换一个样品就要从头重建的分析流程，以及需要一个安全的统一存放处的研究数据。更多作品见我的 <a href=\"https://github.com/shubham-farswan\" target=\"_blank\" rel=\"noopener\">GitHub</a>。",
    "p1.desc": "一款用于 Lake Shore 335 型低温温度控制器的独立 Windows 桌面应用，使用 Python 和 PyQt5 编写。它会扫描可用的 COM 端口，通过串口连接仪器，并在后台轮询，使测量过程中窗口始终保持响应。两路传感器输入实时读取并随时间绘图，设定点、PID 参数、升温速率和加热器档位都可以在应用中修改，而无需操作前面板。仪器通信位于独立模块中，与界面分离；整个程序用 PyInstaller 打包，可在未安装 Python 的实验室电脑上运行。",
    "p2.desc": "一款免费开源的程序，用于分析拉曼光谱序列，从原始文件一直到物理结果。它有两个版本：适用于 Windows、macOS 和 Linux 的 Python 桌面应用，以及面向 MATLAB 用户的附加组件。它载入随温度或其他变量采集的光谱文件夹，进行校正（暗电流、波数校准、仪器响应、玻色因子），对每条光谱拟合峰和背景，并在整个序列中追踪每个峰。随后用 Klemens、Balkanski、Landau 或自定义模型拟合温度依赖，并导出论文级图表及其背后的数据。Python 版本还可以生成 PDF、LaTeX 或网页格式的论文草稿。",
    "p2.stack": "Python · MATLAB · 曲线拟合 · Windows、macOS、Linux",
    "p2.site": "网站",
    "p2.py": "Python 版",
    "p2.ml": "MATLAB 版",
    "p2.org": "GitHub 组织",
    "p3.desc": "一套供单个实验室自行部署的科研数据管理系统。它把项目、样品、实验、原始与处理后的文件、实验方案、实验记录和审阅集中在一处，按项目设置访问权限，并由课题组负责人监督。每个文件版本都会保留并用 SHA-256 校验，因此任何内容都不会被覆盖。它还涵盖仪器、库存、任务、论文和数据集发布，并提供备份和可选的两步登录。系统运行在实验室自己的 Ubuntu 服务器和内部网络中，不与任何人共享数据。该项目开源，目前仍在测试阶段，尚不适合正式生产使用。",
    "p3.repo": "GitHub 代码库",
  },

  fr: {
    "ui.theme": "Basculer mode jour / nuit",
    "pubs.first": "Publications en premier auteur et auteur correspondant",
    "pubs.other": "Autres publications en co-auteur",
    "pubs.review": "Article de revue",
    "title.home": "Shubham Farswan - Spectroscopie Raman à basse température des matériaux quantiques",
    "nav.home": "Accueil",
    "nav.research": "Recherche",
    "nav.pubs": "Publications",
    "nav.beyond": "Hors du labo",
    "nav.contact": "Contact",
    "ui.lang": "Langue",
    "ui.menu": "Ouvrir le menu",
    "hero.role": "Doctorant · Physique expérimentale de la matière condensée",
    "hero.affil": "Département de physique, Indian Institute of Technology Delhi",
    "hero.blurb": "Je fais croître et je sonde des matériaux quantiques, en associant couches minces par ablation laser pulsée et spectroscopie Raman à basse température, avec un intérêt particulier pour les multiferroïques et les candidats liquides de spin quantiques.",
    "btn.email": "E-mail",
    "btn.cv": "CV (PDF)",
    "about.title": "À propos",
    "about.p1": "Je suis doctorant en quatrième année au Département de physique de l'Indian Institute of Technology (IIT) Delhi, sous la direction du <strong>Dr Kaushik Sen</strong>. Mes recherches associent la <strong>croissance de couches minces par ablation laser pulsée (PLD)</strong> et la <strong>spectroscopie Raman à basse température</strong> : je fais croître des matériaux quantiques, puis je sonde leurs excitations de réseau, de spin et électroniques.",
    "about.p2": "Je m'intéresse particulièrement aux <strong>multiferroïques</strong>, où magnétisme et ferroélectricité coexistent et se couplent, ainsi qu'aux <strong>candidats liquides de spin quantiques</strong>, dont les états fondamentaux magnétiques exotiques laissent des empreintes subtiles dans leur réponse Raman. En dehors de la physique, j'aime fabriquer des choses : électronique, logiciels et systèmes embarqués (voir <a href=\"beyond.html\">Hors du labo</a>).",
    "facts.advisor": "Directeur :",
    "facts.institute": "Institut :",
    "facts.methods": "Méthodes :",
    "facts.methods.v": "Couches minces par PLD, Raman à basse température",
    "facts.systems": "Systèmes :",
    "facts.systems.v": "Multiferroïques, liquides de spin quantiques",
    "glance.title": "En bref",
    "research.title": "Recherche",
    "glance.research": "Croissance de couches minces par PLD et Raman à basse température sur des multiferroïques et des candidats liquides de spin quantiques.",
    "glance.research.link": "Découvrir la recherche →",
    "pubs.title": "Publications",
    "glance.pubs": "Travaux évalués par les pairs sur les matériaux quantiques et leurs excitations.",
    "glance.pubs.link": "Voir les publications →",
    "glance.beyond": "Électronique, programmation et développement embarqué.",
    "glance.beyond.link": "Voir les projets →",
    "footer.title": "Me contacter",
    "footer.line": "Une collaboration sur les matériaux quantiques, la spectroscopie Raman ou un projet d'électronique / de programmation vous intéresse ? Je suis toujours heureux d'échanger, écrivez-moi à :",
    "footer.addr": "Département de physique, IIT Delhi, Hauz Khas, New Delhi 110016, Inde",
    "footer.hosted": "Hébergé sur GitHub Pages.",
    "title.research": "Recherche - Shubham Farswan",
    "research.lead": "Je fais croître des couches minces de matériaux quantiques par ablation laser pulsée et je les étudie par diffusion Raman en fonction de la température et de la polarisation, jusqu'aux températures cryogéniques, en suivant les phonons, les magnons et leur couplage à travers les transitions de phase.",
    "research.current": "Thématiques actuelles",
    "area1.t": "Multiferroïques",
    "r1.d": "Couplages spin-phonon et magnétoélectrique sondés via les anomalies de phonons, les brisures de symétrie et l'amollissement de modes à travers les transitions magnétiques et ferroélectriques.",
    "r2.t": "Candidats liquides de spin quantiques",
    "r2.d": "À la recherche de signatures d'excitations fractionnalisées et de continuum dans la réponse Raman magnétique des aimants frustrés.",
    "r3.t": "Spectroscopie Raman à basse température",
    "r3.d": "Mesures cryogéniques résolues en polarisation pour distinguer les contributions du réseau, du spin et des électrons à la lumière diffusée.",
    "r4.t": "Croissance de couches minces (PLD)",
    "r4.d": "Synthèse de couches minces de haute qualité par ablation laser pulsée, pour une spectroscopie contrôlée et adaptée à chaque échantillon.",
    "research.methods": "Techniques et méthodes",
    "m.growth": "Croissance :",
    "m.growth.v": "Ablation laser pulsée (PLD) de couches minces",
    "m.spec": "Spectroscopie :",
    "m.spec.v": "Diffusion Raman, en fonction de la température et de la polarisation",
    "m.env": "Environnement :",
    "m.env.v": "Dispositifs cryogéniques / basse température",
    "m.analysis": "Analyse :",
    "m.analysis.v": "Ajustement des modes de phonons et de magnons, couplage spin-phonon",
    "m.systems.v": "Multiferroïques, aimants frustrés, candidats QSL",
    "title.pubs": "Publications - Shubham Farswan",
    "pubs.lead": "Pour la liste la plus à jour, consultez mon profil <a href=\"https://scholar.google.com/citations?user=ZnzBCkEAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener\">Google Scholar</a>. <sup>&dagger;</sup> indique l'auteur correspondant.",
    "pub.journal": "Revue",
    "title.beyond": "Hors du labo - Shubham Farswan",
    "beyond.lead": "En dehors de la physique, j'aime concevoir et fabriquer des choses de bout en bout, des circuits au firmware et aux applications. Un instrument qui fonctionne au labo relève souvent autant de l'électronique et du code que de la physique.",
    "build.title": "Ce que je construis",
    "b1.t": "Électronique",
    "b1.d": "Conception de circuits analogiques et numériques, routage de PCB, capteurs et instrumentation pour la mesure et le contrôle.",
    "b2.t": "Programmation",
    "b2.d": "Acquisition, analyse et automatisation de données. Python pour le calcul scientifique, ainsi que scripts et outils généraux.",
    "b3.t": "Applications",
    "b3.d": "Applications de bureau et web pour les outils du labo.",
    "b4.t": "Systèmes embarqués",
    "b4.d": "Firmware de microcontrôleurs (Arduino, ESP32, STM32), contrôle en temps réel et intégration matériel-logiciel.",
    "projects.title": "Projets choisis",
    "projects.lead": "Ces projets sont nés de besoins quotidiens au labo : un instrument fastidieux à piloter à la main, une analyse reconstruite de zéro pour chaque nouvel échantillon, et des données de recherche qui avaient besoin d'un endroit sûr et unique. D'autres travaux sont sur mon <a href=\"https://github.com/shubham-farswan\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
    "p1.desc": "Une application de bureau Windows autonome pour le contrôleur de température cryogénique Lake Shore Model 335, écrite en Python avec PyQt5. Elle détecte les ports COM disponibles, se connecte à l'instrument en série et l'interroge en arrière-plan, pour que la fenêtre reste réactive pendant une mesure. Les deux entrées de capteur sont lues en direct et tracées en fonction du temps, et la consigne, les paramètres PID, la vitesse de rampe et la plage de chauffage se règlent depuis l'application plutôt que sur la face avant. La communication avec l'instrument vit dans son propre module, séparé de l'interface, et l'ensemble est empaqueté avec PyInstaller pour tourner sur une machine du labo sans Python installé.",
    "p2.desc": "Un programme libre et gratuit pour analyser des séries de spectres Raman, des fichiers bruts jusqu'à la physique. Il existe en deux versions : une application de bureau Python pour Windows, macOS et Linux, et un module complémentaire pour les utilisateurs de MATLAB. Il charge un dossier de spectres acquis en fonction de la température ou d'une autre variable, les corrige (courant d'obscurité, calibration en nombre d'onde, réponse instrumentale, facteur de Bose), ajuste les pics et les fonds de chaque spectre et suit chaque pic le long de la série. Il ajuste ensuite la dépendance en température avec les modèles de Klemens, Balkanski, Landau ou vos propres modèles, et exporte des figures prêtes à publier avec les valeurs qui les sous-tendent. La version Python peut aussi rédiger un brouillon d'article en PDF, LaTeX ou page web.",
    "p2.stack": "Python · MATLAB · ajustement de courbes · Windows, macOS, Linux",
    "p2.site": "Site web",
    "p2.py": "Version Python",
    "p2.ml": "Version MATLAB",
    "p2.org": "Organisation GitHub",
    "p3.desc": "Un système de gestion des données de recherche auto-hébergé, conçu pour un laboratoire. Il réunit au même endroit projets, échantillons, expériences, fichiers bruts et traités, protocoles, cahiers de laboratoire et relectures, avec des accès définis par projet et une supervision par le responsable d'équipe. Chaque version de fichier est conservée et vérifiée par SHA-256 : rien ne peut être écrasé. Il couvre aussi les instruments, l'inventaire, les tâches, les publications et la diffusion de jeux de données, avec des sauvegardes et une connexion en deux étapes facultative. Il fonctionne sur le serveur Ubuntu du labo, dans le réseau local, et ne partage aucune donnée. Le projet est open source et encore en phase de test, pas encore prêt pour la production.",
    "p3.repo": "Dépôt GitHub",
  },

  es: {
    "ui.theme": "Cambiar modo día / noche",
    "pubs.first": "Publicaciones como primer autor y autor de correspondencia",
    "pubs.other": "Otras publicaciones en coautoría",
    "pubs.review": "Artículo de revisión",
    "title.home": "Shubham Farswan - Espectroscopía Raman a baja temperatura de materiales cuánticos",
    "nav.home": "Inicio",
    "nav.research": "Investigación",
    "nav.pubs": "Publicaciones",
    "nav.beyond": "Fuera del lab",
    "nav.contact": "Contacto",
    "ui.lang": "Idioma",
    "ui.menu": "Abrir menú",
    "hero.role": "Investigador doctoral · Física experimental de la materia condensada",
    "hero.affil": "Departamento de Física, Indian Institute of Technology Delhi",
    "hero.blurb": "Crezco y estudio materiales cuánticos, combinando películas delgadas por depósito por láser pulsado y espectroscopía Raman a baja temperatura, con especial interés en los multiferroicos y los candidatos a líquido de espín cuántico.",
    "btn.email": "Correo",
    "btn.cv": "CV (PDF)",
    "about.title": "Sobre mí",
    "about.p1": "Soy investigador doctoral de cuarto año en el Departamento de Física del Indian Institute of Technology (IIT) Delhi, bajo la dirección del <strong>Dr. Kaushik Sen</strong>. Mi investigación combina el <strong>crecimiento de películas delgadas por depósito por láser pulsado (PLD)</strong> con la <strong>espectroscopía Raman a baja temperatura</strong>: crezco materiales cuánticos y luego estudio sus excitaciones de red, de espín y electrónicas.",
    "about.p2": "Me interesan especialmente los <strong>multiferroicos</strong>, donde el magnetismo y la ferroelectricidad coexisten y se acoplan, y los <strong>candidatos a líquido de espín cuántico</strong>, cuyos exóticos estados fundamentales magnéticos dejan huellas sutiles en su respuesta Raman. Además de la física, disfruto construyendo cosas: electrónica, software y sistemas embebidos (ver <a href=\"beyond.html\">Fuera del lab</a>).",
    "facts.advisor": "Director:",
    "facts.institute": "Instituto:",
    "facts.methods": "Métodos:",
    "facts.methods.v": "Películas delgadas por PLD, Raman a baja temperatura",
    "facts.systems": "Sistemas:",
    "facts.systems.v": "Multiferroicos, líquidos de espín cuánticos",
    "glance.title": "De un vistazo",
    "research.title": "Investigación",
    "glance.research": "Crecimiento de películas delgadas por PLD y Raman a baja temperatura en multiferroicos y candidatos a líquido de espín cuántico.",
    "glance.research.link": "Explorar la investigación →",
    "pubs.title": "Publicaciones",
    "glance.pubs": "Trabajos revisados por pares sobre materiales cuánticos y sus excitaciones.",
    "glance.pubs.link": "Ver publicaciones →",
    "glance.beyond": "Electrónica, programación y desarrollo embebido.",
    "glance.beyond.link": "Ver proyectos →",
    "footer.title": "Contacto",
    "footer.line": "¿Te interesa colaborar en materiales cuánticos, espectroscopía Raman o un proyecto de electrónica / programación? Siempre estoy encantado de conversar, escríbeme a:",
    "footer.addr": "Departamento de Física, IIT Delhi, Hauz Khas, Nueva Delhi 110016, India",
    "footer.hosted": "Alojado en GitHub Pages.",
    "title.research": "Investigación - Shubham Farswan",
    "research.lead": "Crezco películas delgadas de materiales cuánticos por depósito por láser pulsado y las estudio mediante dispersión Raman dependiente de la temperatura y la polarización, hasta temperaturas criogénicas, siguiendo fonones, magnones y su acoplamiento a través de las transiciones de fase.",
    "research.current": "Líneas actuales",
    "area1.t": "Multiferroicos",
    "r1.d": "Acoplamiento espín-fonón y magnetoeléctrico estudiado mediante anomalías de fonones, ruptura de simetría y ablandamiento de modos a través de transiciones magnéticas y ferroeléctricas.",
    "r2.t": "Candidatos a líquido de espín cuántico",
    "r2.d": "Búsqueda de firmas de excitaciones fraccionalizadas y de continuo en la respuesta Raman magnética de imanes frustrados.",
    "r3.t": "Espectroscopía Raman a baja temperatura",
    "r3.d": "Medidas criogénicas resueltas en polarización para separar las contribuciones de red, espín y electrónicas a la luz dispersada.",
    "r4.t": "Crecimiento de películas delgadas (PLD)",
    "r4.d": "Síntesis de películas delgadas de alta calidad por depósito por láser pulsado, para una espectroscopía controlada y adaptada a cada muestra.",
    "research.methods": "Técnicas y métodos",
    "m.growth": "Crecimiento:",
    "m.growth.v": "Depósito por láser pulsado (PLD) de películas delgadas",
    "m.spec": "Espectroscopía:",
    "m.spec.v": "Dispersión Raman, dependiente de la temperatura y la polarización",
    "m.env": "Entorno:",
    "m.env.v": "Montajes criogénicos / de baja temperatura",
    "m.analysis": "Análisis:",
    "m.analysis.v": "Ajuste de modos de fonones y magnones, acoplamiento espín-fonón",
    "m.systems.v": "Multiferroicos, imanes frustrados, candidatos QSL",
    "title.pubs": "Publicaciones - Shubham Farswan",
    "pubs.lead": "Para la lista más actualizada, consulta mi perfil de <a href=\"https://scholar.google.com/citations?user=ZnzBCkEAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener\">Google Scholar</a>. <sup>&dagger;</sup> indica autor de correspondencia.",
    "pub.journal": "Revista",
    "title.beyond": "Fuera del lab - Shubham Farswan",
    "beyond.lead": "Fuera de la física, me gusta diseñar y construir cosas de principio a fin, desde circuitos hasta firmware y aplicaciones. Un instrumento que funciona en el laboratorio suele ser tanto electrónica y código como física.",
    "build.title": "Lo que construyo",
    "b1.t": "Electrónica",
    "b1.d": "Diseño de circuitos analógicos y digitales, diseño de PCB, sensores e instrumentación para medida y control.",
    "b2.t": "Programación",
    "b2.d": "Adquisición, análisis y automatización de datos. Python para computación científica, además de scripts y herramientas de uso general.",
    "b3.t": "Aplicaciones",
    "b3.d": "Aplicaciones de escritorio y web para utilidades de laboratorio.",
    "b4.t": "Sistemas embebidos",
    "b4.d": "Firmware de microcontroladores (Arduino, ESP32, STM32), control en tiempo real e integración hardware-software.",
    "projects.title": "Proyectos destacados",
    "projects.lead": "Estos proyectos surgieron de necesidades cotidianas en el laboratorio: un instrumento tedioso de manejar a mano, un análisis que se rehacía desde cero para cada muestra nueva y unos datos de investigación que necesitaban un lugar único y seguro. Hay más trabajos en mi <a href=\"https://github.com/shubham-farswan\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
    "p1.desc": "Una aplicación de escritorio independiente para Windows para el controlador de temperatura criogénico Lake Shore Model 335, escrita en Python con PyQt5. Busca los puertos COM disponibles, se conecta al instrumento por puerto serie y lo consulta en segundo plano, de modo que la ventana sigue respondiendo durante una medida. Las dos entradas de sensor se leen en vivo y se grafican frente al tiempo, y la consigna, los parámetros PID, la velocidad de rampa y el rango del calentador se pueden cambiar desde la aplicación en lugar del panel frontal. La comunicación con el instrumento vive en su propio módulo, separado de la interfaz, y todo se empaqueta con PyInstaller para que funcione en un equipo del laboratorio sin Python instalado.",
    "p2.desc": "Un programa libre y gratuito para analizar series de espectros Raman, desde los archivos sin procesar hasta la física. Tiene dos versiones: una aplicación de escritorio en Python para Windows, macOS y Linux, y un complemento para usuarios de MATLAB. Carga una carpeta de espectros medidos frente a la temperatura u otra variable, los corrige (corriente oscura, calibración de número de onda, respuesta instrumental, factor de Bose), ajusta picos y fondos en cada espectro y sigue cada pico a lo largo de la serie. Después ajusta la dependencia con la temperatura con los modelos de Klemens, Balkanski, Landau o los tuyos propios, y exporta figuras listas para publicar junto con los números que las respaldan. La versión en Python también puede redactar un borrador de artículo en PDF, LaTeX o página web.",
    "p2.stack": "Python · MATLAB · ajuste de curvas · Windows, macOS, Linux",
    "p2.site": "Sitio web",
    "p2.py": "Versión Python",
    "p2.ml": "Versión MATLAB",
    "p2.org": "Organización en GitHub",
    "p3.desc": "Un sistema de gestión de datos de investigación autoalojado, pensado para un laboratorio. Reúne en un solo lugar proyectos, muestras, experimentos, archivos originales y procesados, protocolos, cuadernos y revisiones, con acceso definido por proyecto y supervisión del investigador principal. Cada versión de un archivo se conserva y se verifica con SHA-256, así que nada se puede sobrescribir. También cubre instrumentos, inventario, tareas, publicaciones y publicación de conjuntos de datos, con copias de seguridad e inicio de sesión en dos pasos opcional. Funciona en el servidor Ubuntu del propio laboratorio, dentro de la red local, y no comparte datos con nadie. Es de código abierto y sigue en pruebas, todavía no está listo para producción.",
    "p3.repo": "Repositorio en GitHub",
  },
};

(function () {
  const LANGS = ["en", "zh", "fr", "es"];
  const HTML_LANG = { en: "en", zh: "zh-Hans", fr: "fr", es: "es" };
  const original = new Map(); // element -> English innerHTML / aria-label

  const store = {
    get() { try { return localStorage.getItem("lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch {} },
  };

  function apply(lang) {
    const dict = I18N[lang] || {};
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!original.has(el)) original.set(el, el.innerHTML);
      el.innerHTML = dict[el.dataset.i18n] ?? original.get(el);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      if (!original.has(el)) original.set(el, el.getAttribute("aria-label"));
      el.setAttribute("aria-label", dict[el.dataset.i18nAria] ?? original.get(el));
    });
    document.documentElement.lang = HTML_LANG[lang];
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  const fromBrowser = (navigator.languages || [navigator.language || "en"])
    .map((l) => l.slice(0, 2).toLowerCase())
    .find((l) => LANGS.includes(l));
  const saved = store.get();
  const lang = LANGS.includes(saved) ? saved : fromBrowser || "en";

  // Language menu
  const box = document.querySelector(".lang");
  if (box) {
    const btn = box.querySelector(".lang__btn");
    const items = [...box.querySelectorAll("[data-lang]")];

    const mark = (code) => items.forEach((el) => {
      const on = el.dataset.lang === code;
      el.setAttribute("aria-checked", String(on));
      if (on) box.querySelector(".lang__current").textContent = el.dataset.short;
    });
    const setOpen = (open) => {
      box.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    const focusCurrent = () =>
      items.find((el) => el.getAttribute("aria-checked") === "true").focus();

    mark(lang);
    btn.addEventListener("click", () => {
      const open = !box.classList.contains("open");
      setOpen(open);
      if (open) focusCurrent();
    });
    items.forEach((el) => el.addEventListener("click", () => {
      store.set(el.dataset.lang);
      apply(el.dataset.lang);
      mark(el.dataset.lang);
      setOpen(false);
      btn.focus();
    }));
    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("open")) { setOpen(false); btn.focus(); return; }
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      if (!box.classList.contains("open")) { setOpen(true); focusCurrent(); return; }
      items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
    });
    // Close when clicking or tabbing elsewhere
    document.addEventListener("pointerdown", (e) => { if (!box.contains(e.target)) setOpen(false); });
    box.addEventListener("focusout", (e) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) setOpen(false); });
  }
  if (lang !== "en") apply(lang);
})();
