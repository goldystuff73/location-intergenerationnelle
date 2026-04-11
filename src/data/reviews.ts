export interface Review {
  id:       string;
  artworkId: string;
  author:   string;
  city:     string;
  date:     string; // ISO date
  rating:   1 | 2 | 3 | 4 | 5;
  verified: boolean;
  text: {
    fr: string;
    ar: string;
    en: string;
  };
}

export const reviews: Review[] = [
  /* ── Tableau t1 ── */
  {
    id: "r1", artworkId: "t1",
    author: "Sophie Marchand", city: "Paris", date: "2024-11-14",
    rating: 5, verified: true,
    text: {
      fr: "Une œuvre d'une beauté saisissante. Les tons dorés dialoguent parfaitement avec mon intérieur. Karim Benali est un maître de la lumière marocaine.",
      ar: "عمل فني ذو جمال مذهل. تتناغم الألوان الذهبية بشكل مثالي مع ديكور منزلي. كريم بن علي هو سيد الضوء المغربي.",
      en: "A breathtakingly beautiful piece. The golden tones fit perfectly with my interior. Karim Benali is a master of Moroccan light.",
    },
  },
  {
    id: "r2", artworkId: "t1",
    author: "Ahmed Alaoui", city: "Casablanca", date: "2024-09-03",
    rating: 5, verified: true,
    text: {
      fr: "Livraison rapide et emballage soigné. Le tableau est encore plus impressionnant en vrai. Je recommande vivement.",
      ar: "توصيل سريع وتغليف عناية. اللوحة أكثر روعة في الواقع. أوصي بها بشدة.",
      en: "Fast delivery and careful packaging. The painting is even more impressive in person. Highly recommended.",
    },
  },
  {
    id: "r3", artworkId: "t1",
    author: "Laure Petit", city: "Lyon", date: "2024-07-22",
    rating: 4, verified: false,
    text: {
      fr: "Très belle pièce, les détails de la calligraphie sont fascinants. Légèrement différent de la photo mais tout aussi magnifique.",
      ar: "قطعة جميلة جداً، تفاصيل الخط رائعة. مختلف قليلاً عن الصورة لكنه بنفس الجمال.",
      en: "Very beautiful piece, the calligraphy details are fascinating. Slightly different from the photo but equally magnificent.",
    },
  },
  {
    id: "r4", artworkId: "t1",
    author: "Youssef Tahiri", city: "Marrakech", date: "2024-06-10",
    rating: 5, verified: true,
    text: {
      fr: "Authentique, élégant, une véritable œuvre d'art. Cela fait des mois que je cherchais quelque chose d'aussi fort.",
      ar: "أصيل، أنيق، عمل فني حقيقي. كنت أبحث منذ أشهر عن شيء بهذا القوة.",
      en: "Authentic, elegant, a true work of art. I've been looking for months for something this powerful.",
    },
  },

  /* ── Tableau t2 ── */
  {
    id: "r5", artworkId: "t2",
    author: "Nadia Belmonte", city: "Madrid", date: "2024-12-01",
    rating: 5, verified: true,
    text: {
      fr: "Fatima Ouarzazi capture l'âme de la médina comme personne. Ce tableau est une fenêtre ouverte sur le Maroc.",
      ar: "فاطمة أوارزازي تلتقط روح المدينة كما لا يفعل أحد. هذه اللوحة نافذة مفتوحة على المغرب.",
      en: "Fatima Ouarzazi captures the soul of the medina like no one else. This painting is an open window onto Morocco.",
    },
  },
  {
    id: "r6", artworkId: "t2",
    author: "Karim Fassi", city: "Fès", date: "2024-10-18",
    rating: 4, verified: true,
    text: {
      fr: "Grande qualité d'exécution. Le service client de Lawha Maroc est impeccable.",
      ar: "جودة تنفيذ عالية. خدمة عملاء Lawha Maroc لا تشوبها شائبة.",
      en: "High quality execution. Lawha Maroc's customer service is impeccable.",
    },
  },
  {
    id: "r7", artworkId: "t2",
    author: "Marie-Claire Dupont", city: "Bruxelles", date: "2024-08-05",
    rating: 5, verified: true,
    text: {
      fr: "Sublimissime. Les couleurs sont exactement comme sur le site. Un investissement dont je suis fière.",
      ar: "رائع جداً. الألوان مطابقة تماماً للموقع. استثمار أفتخر به.",
      en: "Absolutely sublime. The colors are exactly as shown on the site. An investment I'm proud of.",
    },
  },

  /* ── Tableau t3 ── */
  {
    id: "r8", artworkId: "t3",
    author: "Hassan Benkirane", city: "Rabat", date: "2024-11-25",
    rating: 5, verified: true,
    text: {
      fr: "Une pièce qui trône fièrement dans mon salon. Mes invités sont systématiquement fascinés.",
      ar: "قطعة تتصدر صالون منزلي بفخر. ضيوفي مفتونون بها دائماً.",
      en: "A piece that sits proudly in my living room. My guests are invariably fascinated.",
    },
  },
  {
    id: "r9", artworkId: "t3",
    author: "Elena Rossi", city: "Milano", date: "2024-09-12",
    rating: 4, verified: false,
    text: {
      fr: "Très beau travail. L'emballage aurait pu être un peu plus robuste mais le tableau est arrivé parfait.",
      ar: "عمل جميل جداً. كان يمكن أن يكون التغليف أكثر متانة لكن اللوحة وصلت بشكل مثالي.",
      en: "Very beautiful work. The packaging could have been sturdier but the painting arrived in perfect condition.",
    },
  },
  {
    id: "r10", artworkId: "t3",
    author: "Samira Berrada", city: "Casablanca", date: "2024-07-30",
    rating: 5, verified: true,
    text: {
      fr: "Amina Chraibi est une artiste exceptionnelle. Ce tableau respire la culture marocaine.",
      ar: "أمينة شرايبي فنانة استثنائية. هذه اللوحة تتنفس الثقافة المغربية.",
      en: "Amina Chraibi is an exceptional artist. This painting breathes Moroccan culture.",
    },
  },

  /* ── Tableau t4 ── */
  {
    id: "r11", artworkId: "t4",
    author: "Jean-Pierre Laurent", city: "Toulouse", date: "2024-10-08",
    rating: 5, verified: true,
    text: {
      fr: "Un tableau qui raconte une histoire. Chaque détail révèle quelque chose de nouveau. Magnifique.",
      ar: "لوحة تحكي قصة. كل تفصيل يكشف شيئاً جديداً. رائع.",
      en: "A painting that tells a story. Each detail reveals something new. Magnificent.",
    },
  },
  {
    id: "r12", artworkId: "t4",
    author: "Zineb Alami", city: "Agadir", date: "2024-08-19",
    rating: 4, verified: true,
    text: {
      fr: "Beau travail, livraison conforme aux délais annoncés. Je recommande la plateforme.",
      ar: "عمل جميل، توصيل وفق المواعيد المحددة. أوصي بالمنصة.",
      en: "Beautiful work, delivery on schedule. I recommend the platform.",
    },
  },

  /* ── Tableau t5 ── */
  {
    id: "r13", artworkId: "t5",
    author: "Omar Sekkat", city: "Tanger", date: "2024-12-10",
    rating: 5, verified: true,
    text: {
      fr: "Ce tableau de Karim Benali est simplement époustouflant. La profondeur de la couleur est incroyable.",
      ar: "هذه اللوحة لكريم بن علي مذهلة ببساطة. عمق اللون لا يصدق.",
      en: "This painting by Karim Benali is simply breathtaking. The depth of color is incredible.",
    },
  },
  {
    id: "r14", artworkId: "t5",
    author: "Isabelle Morel", city: "Genève", date: "2024-11-02",
    rating: 5, verified: true,
    text: {
      fr: "Achetée comme investissement et comme coup de cœur. Elle illumine notre appartement.",
      ar: "اشتريتها كاستثمار وعشقاً. تضيء شقتنا.",
      en: "Bought as both investment and love at first sight. It lights up our apartment.",
    },
  },
  {
    id: "r15", artworkId: "t5",
    author: "Rachid Moussaoui", city: "Oujda", date: "2024-09-28",
    rating: 5, verified: true,
    text: {
      fr: "Parfait. Rien à redire. La qualité est au rendez-vous et l'artiste est talentueux.",
      ar: "مثالي. لا شيء يُؤخذ عليه. الجودة ممتازة والفنان موهوب.",
      en: "Perfect. Nothing to complain about. The quality is there and the artist is talented.",
    },
  },

  /* ── Tableau t6 ── */
  {
    id: "r16", artworkId: "t6",
    author: "Camille Aubert", city: "Bordeaux", date: "2024-10-15",
    rating: 4, verified: true,
    text: {
      fr: "Très beau tableau géométrique. Les arabesques sont d'une précision remarquable.",
      ar: "لوحة هندسية جميلة جداً. الزخارف دقيقة بشكل لافت.",
      en: "Very beautiful geometric painting. The arabesques are remarkably precise.",
    },
  },
  {
    id: "r17", artworkId: "t6",
    author: "Driss Chaoui", city: "Meknès", date: "2024-08-22",
    rating: 5, verified: false,
    text: {
      fr: "L'œuvre d'Amina Chraibi est un hommage magnifique à l'art andalou. Superbe.",
      ar: "عمل أمينة شرايبي تكريم رائع للفن الأندلسي. رائع.",
      en: "Amina Chraibi's work is a magnificent homage to Andalusian art. Superb.",
    },
  },

  /* ── Tableau t7 ── */
  {
    id: "r18", artworkId: "t7",
    author: "Nawal Benhaddou", city: "Marrakech", date: "2024-11-30",
    rating: 5, verified: true,
    text: {
      fr: "La calligraphie de Fatima Ouarzazi est à couper le souffle. Une œuvre qui parle à l'âme.",
      ar: "خط فاطمة أوارزازي يقطع الأنفاس. عمل يخاطب الروح.",
      en: "Fatima Ouarzazi's calligraphy is breathtaking. A work that speaks to the soul.",
    },
  },
  {
    id: "r19", artworkId: "t7",
    author: "Thomas Weber", city: "München", date: "2024-10-04",
    rating: 4, verified: true,
    text: {
      fr: "Excellent achat. L'œuvre est bien plus belle en vrai. Le service Lawha Maroc est professionnel.",
      ar: "شراء ممتاز. العمل أجمل بكثير في الواقع. خدمة Lawha Maroc احترافية.",
      en: "Excellent purchase. The work is much more beautiful in person. Lawha Maroc service is professional.",
    },
  },

  /* ── Tableau t8 ── */
  {
    id: "r20", artworkId: "t8",
    author: "Leila Zouiten", city: "Tunis", date: "2024-12-05",
    rating: 5, verified: true,
    text: {
      fr: "L'abstraction de Omar Tazi est unique. Cette toile impose le respect.",
      ar: "تجريد عمر تازي فريد من نوعه. هذه اللوحة تفرض الاحترام.",
      en: "Omar Tazi's abstraction is unique. This canvas commands respect.",
    },
  },
  {
    id: "r21", artworkId: "t8",
    author: "Abdellah Benyoussef", city: "Salé", date: "2024-09-19",
    rating: 5, verified: true,
    text: {
      fr: "Chef-d'œuvre. Je suis collectionneur depuis 20 ans et c'est l'une des meilleures pièces que j'ai acquises.",
      ar: "تحفة فنية. أنا جامع لمدة 20 عاماً وهذه من أفضل القطع التي اقتنيتها.",
      en: "Masterpiece. I've been a collector for 20 years and this is one of the finest pieces I've acquired.",
    },
  },

  /* ── Tableau t9 ── */
  {
    id: "r22", artworkId: "t9",
    author: "Charlotte Bernard", city: "Nantes", date: "2024-10-25",
    rating: 5, verified: true,
    text: {
      fr: "Un voyage visuel extraordinaire. Karim Benali réussit à capturer l'essence du désert.",
      ar: "رحلة بصرية استثنائية. كريم بن علي ينجح في التقاط جوهر الصحراء.",
      en: "An extraordinary visual journey. Karim Benali succeeds in capturing the essence of the desert.",
    },
  },
  {
    id: "r23", artworkId: "t9",
    author: "Mouad Idrissi", city: "Ifrane", date: "2024-08-12",
    rating: 4, verified: false,
    text: {
      fr: "Magnifique tableau. J'aurais aimé un certificat d'authenticité plus détaillé mais l'œuvre est superbe.",
      ar: "لوحة رائعة. كنت أتمنى شهادة أصالة أكثر تفصيلاً لكن العمل رائع.",
      en: "Magnificent painting. I would have liked a more detailed certificate of authenticity, but the work is superb.",
    },
  },

  /* ── Tableau t10 ── */
  {
    id: "r24", artworkId: "t10",
    author: "Amira Benchekroun", city: "Casablanca", date: "2024-11-08",
    rating: 5, verified: true,
    text: {
      fr: "Fatima Ouarzazi nous offre une fenêtre sur la tradition marocaine. Sublime travail.",
      ar: "تمنحنا فاطمة أوارزازي نافذة على التقاليد المغربية. عمل رائع.",
      en: "Fatima Ouarzazi offers us a window into Moroccan tradition. Sublime work.",
    },
  },
  {
    id: "r25", artworkId: "t10",
    author: "Louis Fontaine", city: "Strasbourg", date: "2024-09-05",
    rating: 4, verified: true,
    text: {
      fr: "Satisfait de l'achat. Belle œuvre, livraison dans les temps.",
      ar: "راضٍ عن الشراء. عمل جميل، توصيل في الوقت المحدد.",
      en: "Satisfied with the purchase. Beautiful work, on-time delivery.",
    },
  },

  /* ── Tableau t11 ── */
  {
    id: "r26", artworkId: "t11",
    author: "Sara El Guerrouj", city: "Fès", date: "2024-12-02",
    rating: 5, verified: true,
    text: {
      fr: "Une toile abstraite de grande intensité. Amina Chraibi pousse les frontières de l'art marocain contemporain.",
      ar: "لوحة تجريدية بكثافة عالية. أمينة شرايبي تدفع حدود الفن المغربي المعاصر.",
      en: "An abstract canvas of great intensity. Amina Chraibi pushes the boundaries of contemporary Moroccan art.",
    },
  },
  {
    id: "r27", artworkId: "t11",
    author: "Pierre Girard", city: "Marseille", date: "2024-10-18",
    rating: 5, verified: true,
    text: {
      fr: "Commandée pour offrir et la réaction a été extraordinaire. Merci Lawha Maroc.",
      ar: "أمرت بها كهدية وكان الرد استثنائياً. شكراً Lawha Maroc.",
      en: "Ordered as a gift and the reaction was extraordinary. Thank you Lawha Maroc.",
    },
  },

  /* ── Tableau t12 ── */
  {
    id: "r28", artworkId: "t12",
    author: "Houda Fikri", city: "Tanger", date: "2024-11-20",
    rating: 5, verified: true,
    text: {
      fr: "Omar Tazi est décidément l'un des artistes marocains les plus innovants de sa génération.",
      ar: "عمر تازي هو بلا شك من أكثر الفنانين المغاربة ابتكاراً في جيله.",
      en: "Omar Tazi is definitely one of the most innovative Moroccan artists of his generation.",
    },
  },
  {
    id: "r29", artworkId: "t12",
    author: "Nicolas Dupuis", city: "Amsterdam", date: "2024-09-30",
    rating: 4, verified: true,
    text: {
      fr: "Belle pièce, très bien emballée. Un peu d'attente pour la livraison internationale mais ça valait largement.",
      ar: "قطعة جميلة ومغلفة جيداً. قليل من الانتظار للتوصيل الدولي لكن الأمر يستحق.",
      en: "Beautiful piece, very well packaged. A bit of a wait for international delivery but well worth it.",
    },
  },

  /* ── Sculpture s1 ── */
  {
    id: "r30", artworkId: "s1",
    author: "Fatima Zahra Idrissi", city: "Marrakech", date: "2024-11-15",
    rating: 5, verified: true,
    text: {
      fr: "Cette sculpture de Youssef El Mansouri est une véritable prouesse artistique. La finesse du travail est époustouflante.",
      ar: "هذا النحت ليوسف المنصوري هو إنجاز فني حقيقي. دقة العمل مذهلة.",
      en: "This sculpture by Youssef El Mansouri is a true artistic feat. The fineness of the work is breathtaking.",
    },
  },
  {
    id: "r31", artworkId: "s1",
    author: "Bernard Lacroix", city: "Paris", date: "2024-10-01",
    rating: 5, verified: true,
    text: {
      fr: "Pièce maîtresse de ma collection. La patine du bronze est parfaite. Service impeccable.",
      ar: "قطعة محورية في مجموعتي. طلاء البرونز مثالي. خدمة لا تشوبها شائبة.",
      en: "Centerpiece of my collection. The bronze patina is perfect. Impeccable service.",
    },
  },
  {
    id: "r32", artworkId: "s1",
    author: "Mounia Tahir", city: "Rabat", date: "2024-08-28",
    rating: 4, verified: true,
    text: {
      fr: "Très belle sculpture. Lourde et bien faite. Le piédestal inclus est élégant.",
      ar: "نحت جميل جداً. ثقيل ومصنوع بشكل جيد. القاعدة المضمنة أنيقة.",
      en: "Very beautiful sculpture. Heavy and well-made. The included pedestal is elegant.",
    },
  },

  /* ── Sculpture s2 ── */
  {
    id: "r33", artworkId: "s2",
    author: "Ahmed Ouazzani", city: "Fès", date: "2024-12-08",
    rating: 5, verified: true,
    text: {
      fr: "Hassan Benjelloun sculpte le bois avec une sensibilité rare. Cette pièce est vivante.",
      ar: "حسن بنجلون ينحت الخشب بحساسية نادرة. هذه القطعة حية.",
      en: "Hassan Benjelloun sculpts wood with rare sensitivity. This piece is alive.",
    },
  },
  {
    id: "r34", artworkId: "s2",
    author: "Sylvie Renard", city: "Nice", date: "2024-10-22",
    rating: 5, verified: true,
    text: {
      fr: "Je cherchais une sculpture qui soit à la fois moderne et ancrée dans la tradition. C'est exactement ça.",
      ar: "كنت أبحث عن نحت حديث ومتجذر في التقاليد في آنٍ واحد. هذا بالضبط.",
      en: "I was looking for a sculpture that is both modern and rooted in tradition. This is exactly that.",
    },
  },
  {
    id: "r35", artworkId: "s2",
    author: "Ismail Bensouda", city: "Casablanca", date: "2024-09-14",
    rating: 4, verified: false,
    text: {
      fr: "Très beau travail du bois de cèdre. L'odeur est merveilleuse aussi. Recommandé.",
      ar: "عمل جميل جداً بخشب الأرز. الرائحة رائعة أيضاً. موصى به.",
      en: "Very beautiful work with cedarwood. The scent is also wonderful. Recommended.",
    },
  },

  /* ── Sculpture s3 ── */
  {
    id: "r36", artworkId: "s3",
    author: "Khadija Alaoui", city: "Meknès", date: "2024-11-03",
    rating: 5, verified: true,
    text: {
      fr: "Pièce abstraite saisissante. Youssef El Mansouri est l'un des sculpteurs les plus doués du Maroc.",
      ar: "قطعة تجريدية مدهشة. يوسف المنصوري من أكثر النحاتين موهبةً في المغرب.",
      en: "Striking abstract piece. Youssef El Mansouri is one of the most talented sculptors in Morocco.",
    },
  },
  {
    id: "r37", artworkId: "s3",
    author: "Philippe Martin", city: "Lyon", date: "2024-09-06",
    rating: 4, verified: true,
    text: {
      fr: "La livraison internationale a pris du temps mais la sculpture est absolument magnifique. Ça vaut l'attente.",
      ar: "أخذ التوصيل الدولي وقتاً لكن النحت جميل للغاية. يستحق الانتظار.",
      en: "International shipping took time but the sculpture is absolutely magnificent. Worth the wait.",
    },
  },

  /* ── Sculpture s4 ── */
  {
    id: "r38", artworkId: "s4",
    author: "Noureddine Cherkaoui", city: "Agadir", date: "2024-11-28",
    rating: 5, verified: true,
    text: {
      fr: "La terre cuite de Hassan Benjelloun a une âme particulière. On sent la main de l'artiste dans chaque courbe.",
      ar: "فخار حسن بنجلون له روح خاصة. تحس بيد الفنان في كل منحنى.",
      en: "Hassan Benjelloun's terracotta has a particular soul. You feel the artist's hand in every curve.",
    },
  },
  {
    id: "r39", artworkId: "s4",
    author: "Anne-Marie Lefebvre", city: "Rennes", date: "2024-10-10",
    rating: 5, verified: true,
    text: {
      fr: "Sublime. Un objet d'art qui transforme n'importe quel espace. Je suis conquise.",
      ar: "رائع. قطعة فنية تحول أي مساحة. لقد أُعجبت.",
      en: "Sublime. An art object that transforms any space. I am won over.",
    },
  },

  /* ── Sculpture s5 ── */
  {
    id: "r40", artworkId: "s5",
    author: "Jalil Tahiri", city: "Tétouan", date: "2024-12-15",
    rating: 5, verified: true,
    text: {
      fr: "Cette sculpture en marbre est un monument. Youssef El Mansouri n'a pas son pareil pour travailler la pierre.",
      ar: "هذا النحت الرخامي نصب تذكاري. يوسف المنصوري لا مثيل له في العمل بالحجر.",
      en: "This marble sculpture is a monument. Youssef El Mansouri has no equal when it comes to working with stone.",
    },
  },
  {
    id: "r41", artworkId: "s5",
    author: "Caroline Schmidt", city: "Frankfurt", date: "2024-11-07",
    rating: 5, verified: true,
    text: {
      fr: "Investissement parfait. La pièce est encore plus imposante en réalité. Service de qualité.",
      ar: "استثمار مثالي. القطعة أكثر إثارة للإعجاب في الواقع. خدمة عالية الجودة.",
      en: "Perfect investment. The piece is even more imposing in reality. Quality service.",
    },
  },
  {
    id: "r42", artworkId: "s5",
    author: "Said Fennich", city: "Khouribga", date: "2024-09-23",
    rating: 4, verified: true,
    text: {
      fr: "Très belle pièce en marbre blanc. Le poids est impressionnant — prévoyez une installation solide !",
      ar: "قطعة جميلة جداً من الرخام الأبيض. الوزن مثير للإعجاب — خططوا لتركيب متين!",
      en: "Very beautiful white marble piece. The weight is impressive — plan for a solid installation!",
    },
  },

  /* ── Sculpture s6 ── */
  {
    id: "r43", artworkId: "s6",
    author: "Asmaa Berrada", city: "Casablanca", date: "2024-11-12",
    rating: 5, verified: true,
    text: {
      fr: "Hassan Benjelloun crée des formes qui semblent vivantes. Une pièce hypnotique.",
      ar: "حسن بنجلون يخلق أشكالاً تبدو حية. قطعة مسحورة.",
      en: "Hassan Benjelloun creates forms that seem alive. A hypnotic piece.",
    },
  },
  {
    id: "r44", artworkId: "s6",
    author: "Mathieu Garnier", city: "Lille", date: "2024-09-17",
    rating: 4, verified: true,
    text: {
      fr: "Beau travail. La texture du grès est particulière au toucher. Art authentique.",
      ar: "عمل جميل. ملمس الحجر الرملي مميز. فن أصيل.",
      en: "Beautiful work. The sandstone texture is distinctive to the touch. Authentic art.",
    },
  },

  /* ── Sculpture s7 ── */
  {
    id: "r45", artworkId: "s7",
    author: "Hajar Moufid", city: "Oujda", date: "2024-12-03",
    rating: 5, verified: true,
    text: {
      fr: "Une sculpture monumentale qui fait honneur à l'art berbère. Youssef El Mansouri est un génie.",
      ar: "نحت ضخم يكرم الفن الأمازيغي. يوسف المنصوري عبقري.",
      en: "A monumental sculpture that honors Berber art. Youssef El Mansouri is a genius.",
    },
  },
  {
    id: "r46", artworkId: "s7",
    author: "Stéphane Moreau", city: "Montpellier", date: "2024-10-30",
    rating: 5, verified: false,
    text: {
      fr: "Cette pièce a immédiatement trouvé sa place dans mon bureau. Un symbole de culture et d'élégance.",
      ar: "وجدت هذه القطعة فوراً مكانها في مكتبي. رمز للثقافة والأناقة.",
      en: "This piece immediately found its place in my office. A symbol of culture and elegance.",
    },
  },

  /* ── Sculpture s8 ── */
  {
    id: "r47", artworkId: "s8",
    author: "Rim Amrani", city: "Salé", date: "2024-11-22",
    rating: 5, verified: true,
    text: {
      fr: "La céramique de Hassan Benjelloun est d'une précision exceptionnelle. On voit des heures de travail.",
      ar: "سيراميك حسن بنجلون بدقة استثنائية. نرى ساعات من العمل.",
      en: "Hassan Benjelloun's ceramic is of exceptional precision. You can see hours of work.",
    },
  },
  {
    id: "r48", artworkId: "s8",
    author: "François Blanchard", city: "Bordeaux", date: "2024-10-14",
    rating: 4, verified: true,
    text: {
      fr: "Très satisfait de mon acquisition. La pièce est délicate et magnifique. À encadrer soigneusement.",
      ar: "راضٍ جداً عن مقتنياتي. القطعة رقيقة ورائعة. يجب التعامل معها بعناية.",
      en: "Very satisfied with my acquisition. The piece is delicate and magnificent. Handle with care.",
    },
  },
];

export function getReviewsForArtwork(artworkId: string): Review[] {
  return reviews.filter((r) => r.artworkId === artworkId);
}

export function getAverageRating(artworkId: string): number {
  const list = getReviewsForArtwork(artworkId);
  if (list.length === 0) return 0;
  return list.reduce((sum, r) => sum + r.rating, 0) / list.length;
}
