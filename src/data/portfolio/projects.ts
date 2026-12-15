export type PortfolioProject = {
  slug: string;
  name: string;
  heroTitle: string;
  location: string;
  editorialLabel: string;
  editorialTitle: string;
  editorialDescription: string;
  heroMobile: string;
  hero: string;
  editorial: string[];
  fullWidth: string;
  staggered: string[];
  gallery: string[];
  photographer?: string[];
  credits?: {
    label: string;
    name: string;
    url?: string;
  }[];
  aboutTitle?: string;
  aboutDescription?: string;
  featuredIn?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  translations?: {
    fa?: {
      name?: string;
      heroTitle?: string;
      location?: string;
      editorialLabel?: string;
      editorialTitle?: string;
      editorialDescription?: string;
      credits?: {
        label: string;
        name: string;
        url?: string;
      }[];
      aboutTitle?: string;
      aboutDescription?: string;
      featuredIn?: string[];
    };
  };
};

export const portfolioProjects: Record<string, PortfolioProject> = {
  "fleurs-de-paris": {
    slug: "fleurs-de-paris",
    name: "Fleurs de Paris",
    heroTitle: "A Modern Story of Marie Antoinette",
    location: "Paris, France",
    editorialLabel: "Fleurs de Paris",
    editorialTitle: "A timeless celebration of romance, beauty and Parisian elegance.",
    editorialDescription: "Inspired by the enchanting spirit of Marie Antoinette, this editorial brings together delicate details, romantic florals and effortless elegance in the heart of Paris.",
    credits: [
      { label: "LOCATION", name: "Ritz Paris", url: "https://ritzparis.com/en-GB" },
      { label: "DESIGN", name: "Joy Proctor", url: "https://www.joyproctor.com/" },
      { label: "FASHION STYLING", name: "Gabrielle Hurwitz", url: "https://www.gabriellehurwitz.com/" },
      { label: "FLORAL DESIGN", name: "Florésie", url: "https://www.floresie.com/" },
      { label: "HAIR & MAKEUP", name: "Harold James" },
      { label: "VIDEOGRAPHY", name: "Zen Film Works", url: "https://zenfilmworks.net/" },
      { label: "GOWN ONE", name: "Monique Lhuillier", url: "https://moniquelhuillier.com/" },
      { label: "GOWNS TWO - FIVE", name: "Marchesa", url: "https://www.marchesa.com/" },
      { label: "EARRINGS & BOW", name: "Jennifer Behr", url: "https://www.jenniferbehr.com/#" },
      { label: "SHOES", name: "Bella Belle", url: "https://www.bellabelleshoes.com/" },
      { label: "MODEL", name: "Lada Salish", url: "https://www.bountymodels.com/portfolios/lada-salish" },
    ],
    aboutTitle: "About the Editorial",
    aboutDescription: "She is poised, confident, and curious. She marvels in Parisian romance and dreams of a life full of color. Like a wildflower, she dances with the wind. She thrives on entertaining, never misses a reason to make a champagne toast, and inspires with her playful spirit and wanderlust.",
    featuredIn: ["Flutter Magazine"],
    heroMobile: "/images/portfolio/fleurs-de-paris/aurelle-hero-mobile.webp",
    hero: "/images/portfolio/fleurs-de-paris/aurelle-hero-n1.webp",
    editorial: [
      "/images/portfolio/fleurs-de-paris/editorial/aurelle-editorial-n1.webp",
      "/images/portfolio/fleurs-de-paris/editorial/aurelle-editorial-n2.webp",
    ],
    fullWidth: "/images/portfolio/fleurs-de-paris/full-width/aurelle-full-width-n1.webp",
    staggered: [
      "/images/portfolio/fleurs-de-paris/staggered/aurelle-staggered-n1.webp",
      "/images/portfolio/fleurs-de-paris/staggered/aurelle-staggered-n2.webp",
      "/images/portfolio/fleurs-de-paris/staggered/aurelle-staggered-n3.webp",
      "/images/portfolio/fleurs-de-paris/staggered/aurelle-staggered-n4.webp",
    ],
    gallery: [
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n1.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurellee-gallery-n2.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n3.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n4.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n5.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n6.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n7.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n8.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n9.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n10.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurellee-gallery-n11.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n12.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n13.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n14.webp",
      "/images/portfolio/fleurs-de-paris/gallery/aurelle-gallery-n15.webp",
    ],
    photographer: [
      "/images/portfolio/fleurs-de-paris/photographer/aurelle-photographer-n1.webp",
      "/images/portfolio/fleurs-de-paris/photographer/aurelle-photographer-n2.webp",
    ],
    translations: {
      fa: {
        "name": "گل‌های پاریس",
        "heroTitle": "روایتی مدرن از ماری آنتوانت",
        "location": "پاریس، فرانسه",
        "editorialLabel": "گل‌های پاریس",
        "editorialTitle": "جشنی جاودانه با الهام از ظرافت و شکوه ماری آنتوانت",
        "editorialDescription": "روایتی عاشقانه از زیبایی، ظرافت و شکوهی ماندگار در قلب پاریس؛ جشنی الهام‌گرفته از دنیای خیال‌انگیز ماری آنتوانت.",
        "aboutTitle": "درباره مراسم",
        "aboutDescription": "نگاهی به این جشن باشکوه در پاریس؛ جایی که زیبایی کلاسیک و ظرافت معاصر در کنار هم قرار می‌گیرند."
      }
    },
  },

  "maldives-wedding": {
    slug: "maldives-wedding",
    name: "Two If by Sea",
    heroTitle: "An Intimate Celebration in the Maldives",
    location: "Maldives",
    editorialLabel: "Two If by Sea",
    editorialTitle: "An intimate celebration of love, surrounded by the endless beauty of the sea.",
    editorialDescription: "A romantic story inspired by the quiet beauty of the ocean, where soft light, natural textures and timeless elegance come together in a celebration by the sea.",
    heroMobile: "/images/portfolio/peony-richard-maldives/aurelle-hero-mobile.webp",
    hero: "/images/portfolio/peony-richard-maldives/aurelle-hero-n1.webp",
    editorial: [
      "/images/portfolio/peony-richard-maldives/editorial/aurelle-editorial-n1.webp",
      "/images/portfolio/peony-richard-maldives/editorial/aurelle-editorial-n2.webp",
    ],
    fullWidth: "/images/portfolio/peony-richard-maldives/full-width/aurelle-full-width-n1.webp",
    staggered: [
      "/images/portfolio/peony-richard-maldives/staggered/aurelle-staggered-n1.webp",
      "/images/portfolio/peony-richard-maldives/staggered/aurelle-staggered-n2.webp",
      "/images/portfolio/peony-richard-maldives/staggered/aurelle-staggered-n3.webp",
      "/images/portfolio/peony-richard-maldives/staggered/aurelle-staggered-n4.webp",
    ],
    gallery: [
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n1.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n2.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n3.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n4.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n5.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n6.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n8.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n9.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n10.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n11.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n12.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n13.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n14.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n15.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n16.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n18.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n19.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n20.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n21.webp",
      "/images/portfolio/peony-richard-maldives/gallery/aurelle-gallery-n22.webp",
    ],
    translations: {
      fa: {
        "name": "دو نفر در میان دریا",
        "heroTitle": "جشنی صمیمی در مالدیو",
        "location": "مالدیو",
        "editorialLabel": "دو نفر در میان دریا",
        "editorialTitle": "جشنی صمیمی در آغوش اقیانوس",
        "editorialDescription": "در میان آب‌های فیروزه‌ای و چشم‌انداز آرام اقیانوس هند، این جشن روایتی صمیمی از عشق، آرامش و زیبایی طبیعت است.",
        "aboutTitle": "درباره مراسم",
        "aboutDescription": "لحظه‌های این جشن عاشقانه در مالدیو را تماشا کنید؛ جایی که دریا و طبیعت، پس‌زمینه‌ای فراموش‌نشدنی برای آغاز یک زندگی مشترک ساخته‌اند."
      }
    },
  },
  "tuscan-wedding": {
    slug: "tuscan-wedding",
    name: "Kate Upton & Justin Verlander",
    heroTitle: "The Tuscan Wedding",
    location: "Tuscany, Italy",
    editorialLabel: "The Tuscan Wedding",
    editorialTitle: "A romantic celebration filled with timeless elegance and unforgettable moments.",
    editorialDescription: "Set at a romantic Tuscan villa, this unforgettable celebration brought together fireworks, a vibrant Red Party rehearsal dinner and the beauty of the Italian countryside. Despite an unexpected delay following the World Series, Kate Upton and Justin Verlander arrived to celebrate their wedding surrounded by family and friends.",
    credits: [
      { label: "EVENT DESIGN & PRODUCTION", name: "Lisa Vorce" },
      { label: "VENUE", name: "Rosewood Castiglion del Bosco" },
      { label: "RED GOWN", name: "Valentino" },
      { label: "FLOWERS", name: "Tuscany Flowers" },
      { label: "CEREMONY DRESS", name: "Valentino" },
      { label: "HAIR", name: "John Ruggiero" },
      { label: "MAKEUP", name: "Tracy Murphy" },
      { label: "ENGAGEMENT RING", name: "Anita Ko" },
      { label: "TUXEDO", name: "Cicchini Custom Clothier" },
      { label: "MADE OF HONOR GOWNS", name: "Christy Rilling Studio" },
      { label: "BRIDESMAIDS GOWNS", name: "Needle & Thread" },
      { label: "GREENHOUSE", name: "Michelangelo Greenhouse" },
      { label: "MUSIC", name: "The Soul Brothers and The Kitts" },
    ],
    aboutTitle: "About the Wedding",
    aboutDescription: "A romantic Tuscan villa, fireworks, a Red Party rehearsal dinner and the Uplander Olympics made this a celebration to remember. Kate Upton and Justin Verlander nearly missed their own wedding festivities after the whirlwind of the World Series, which they went on to win. Delayed by the season, the couple eventually arrived to celebrate with their guests in the heart of Tuscany.",
    featuredIn: ["Vogue", "Brides"],
    testimonial: {
      quote: "KT’s talent and expertise show in her photos – she has the ability to capture “the moment” that lasts a lifetime. From the couples’ joy, to the first kiss, to a ray of sun falling gently on a bride’s gown, KT captures it exquisitely!",
      author: "Lisa Vorce",
      role: "Owner, Founder and Creative Director, Lisa Vorce Co",
    },
    heroMobile: "/images/portfolio/kate-justin-tuscany/aurelle-hero-mobile.webp",
    hero: "/images/portfolio/kate-justin-tuscany/aurelle-hero-desktop.webp",
    editorial: [
      "/images/portfolio/kate-justin-tuscany/editorial/aurelle-editorial-n1.webp",
      "/images/portfolio/kate-justin-tuscany/editorial/aurelle-editorial-n2.webp",
    ],
    fullWidth: "/images/portfolio/kate-justin-tuscany/full-width/aurelle-fullwidth-n1.webp",
    staggered: [
      "/images/portfolio/kate-justin-tuscany/staggered/aurelle-staggered-n1.webp",
      "/images/portfolio/kate-justin-tuscany/staggered/aurelle-staggered-n2.webp",
      "/images/portfolio/kate-justin-tuscany/staggered/aurelle-staggered-n3.webp",
      "/images/portfolio/kate-justin-tuscany/staggered/aurelle-staggered-n4.webp",
    ],
    gallery: [
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n1.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n2.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n3.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n4.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n5.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n6.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n7.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n8.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n9.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n10.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n11.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n12.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n14.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n15.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n16.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n17.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n18.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n19.webp",
      "/images/portfolio/kate-justin-tuscany/gallery/aurelle-gallery-n20.webp",
    ],
    translations: {
      fa: {
        "name": "کیت آپتون و جاستین ورلاندر",
        "heroTitle": "جشن عروسی در توسکانی",
        "location": "توسکانی، ایتالیا",
        "editorialLabel": "عروسی در توسکانی",
        "editorialTitle": "جشنی رمانتیک در قلب توسکانی",
        "editorialDescription": "در میان چشم‌اندازهای شاعرانه و معماری تاریخی توسکانی، کیت آپتون و جاستین ورلاندر جشنی سرشار از عشق و ظرافت برگزار کردند.",
        "aboutTitle": "درباره مراسم",
        "aboutDescription": "تصاویر جشن عروسی کیت آپتون و جاستین ورلاندر را در فضای زیبای توسکانی ایتالیا ببینید."
      }
    },
  },
  "danielle-lucas-rosewood-mayakoba": {
    slug: "danielle-lucas-rosewood-mayakoba",
    name: "Danielle + Lucas",
    heroTitle: "A ROMANTIC ROSEWOOD MAYAKOBA WEDDING",
    location: "Playa del Carmen, Mexico",
    editorialLabel: "Danielle + Lucas",
    editorialTitle: "A celebration of romance, effortless elegance and barefoot beachside beauty.",
    editorialDescription:
      "Danielle and Lucas hosted their wedding at the Rosewood Mayakoba Resort, located on the white sand shores of Playa del Carmen, between Tulum and Cancún. The incredible JZ Events team planned the celebration to perfection. Every detail was absolutely gorgeous, striking the perfect balance between runway chic and barefoot beach. It was truly a unique experience for everyone in attendance, everything you want a wedding to be, and then some. It was certainly a treat to photograph.",
    heroMobile:
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/full-width/hero/danielle-lucas-hero.webp",
    hero:
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/full-width/hero/danielle-lucas-hero.webp",
    editorial: [
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/editorial/danielle-lucas-editorial-01.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/editorial/danielle-lucas-editorial-02.webp",
    ],
    fullWidth:
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/full-width/danielle-lucas-full-width-01.webp",
    staggered: [
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/staggered/danielle-lucas-staggered-01.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/staggered/danielle-lucas-staggered-02.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/staggered/danielle-lucas-staggered-03.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/staggered/danielle-lucas-staggered-04.webp",
    ],
    gallery: [
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-01.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-02.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-03.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-04.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-05.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-06.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-07.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-08.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-09.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-10.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-11.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-12.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-13.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-14.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-15.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-16.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-17.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-18.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-19.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-20.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-21.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-22.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-23.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-24.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-25.webp",
      "/images/portfolio/danielle-lucas-rosewood-mayakoba/gallery/danielle-lucas-gallery-26.webp",
    ],
    credits: [
      { label: "EVENT PLANNING", name: "JZ Events" },
      { label: "FLORALS", name: "Vanessa Jaimes" },
      { label: "RENTALS", name: "Archive Rentals" },
      { label: "HAIR", name: "Olivia Halpin" },
      { label: "MAKEUP", name: "Ashlee Glazer" },
      { label: "VIDEOGRAPHY", name: "Frame Wedding Films" },
      { label: "CATERING & CAKE", name: "Rosewood Mayakoba" },
      { label: "LIGHTING", name: "Inspire" },
      { label: "FIREWORKS", name: "PyrocCaribe" },
      { label: "PHOTO TEAM", name: "Chad Keffer" },
    ],
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Scroll to discover the images from Danielle and Lucas' beautiful Rosewood Mayakoba wedding in Playa del Carmen, Mexico.",
    translations: {
      fa: {
        name: "دنیل و لوکاس",
        heroTitle: "جشنی رمانتیک در رزوود مایاکوبا",
        location: "پلایا دل کارمن، مکزیک",
        editorialLabel: "دنیل + لوکاس",
        editorialTitle:
          "جشنی از عشق، ظرافت بی‌تکلف و زیبایی یک مراسم ساحلی.",
        editorialDescription:
          "دنیل و لوکاس مراسم ازدواج خود را در اقامتگاه رزوود مایاکوبا، در امتداد سواحل شنی سفید پلایا دل کارمن و میان تولوم و کانکون برگزار کردند. تیم حرفه‌ای JZ Events این جشن را با دقت و ظرافتی کم‌نظیر برنامه‌ریزی کرد. تمام جزئیات چشم‌نواز بودند و تعادل زیبایی میان شکوه مد روز و صمیمیت یک جشن پابرهنه در ساحل ایجاد می‌کردند. این مراسم برای همه مهمانان تجربه‌ای منحصربه‌فرد بود؛ فراتر از آنچه از یک جشن عروسی انتظار دارید. ثبت تصویری چنین جشنی نیز برای عکاس تجربه‌ای لذت‌بخش بود.",
        credits: [
          { label: "برنامه‌ریزی مراسم", name: "JZ Events" },
          { label: "گل‌آرایی", name: "Vanessa Jaimes" },
          { label: "تجهیزات و اجاره", name: "Archive Rentals" },
          { label: "آرایش مو", name: "Olivia Halpin" },
          { label: "میکاپ", name: "Ashlee Glazer" },
          { label: "فیلم‌برداری", name: "Frame Wedding Films" },
          { label: "پذیرایی و کیک", name: "Rosewood Mayakoba" },
          { label: "نورپردازی", name: "Inspire" },
          { label: "آتش‌بازی", name: "PyrocCaribe" },
          { label: "تیم عکاسی", name: "Chad Keffer" },
        ],
        aboutTitle: "درباره مراسم",
        aboutDescription:
          "تصاویر این جشن زیبای دنیل و لوکاس را در اقامتگاه رزوود مایاکوبا، در پلایا دل کارمن مکزیک، تماشا کنید.",
      },
    },
  },
  "hutton-bobby-brush-creek-ranch": {
    slug: "hutton-bobby-brush-creek-ranch",
    name: "Hutton + Bobby",
    heroTitle: "HUTTON + BOBBY'S WESTERN WEDDING",
    location: "Brush Creek Ranch, Wyoming",
    editorialLabel: "Hutton + Bobby",
    editorialTitle:
      "A western celebration surrounded by the beauty of Wyoming.",
    editorialDescription:
      "At Brush Creek Ranch in Wyoming, Hutton and Bobby celebrated their wedding in the heart of the American West. Surrounded by the sweeping landscapes and rustic beauty of the ranch, their celebration brought together the spirit of the West and the warmth of an unforgettable wedding day.",
    heroMobile:
      "/images/portfolio/hutton-bobby-brush-creek-ranch/hutton-bobby-hero-01.webp",
    hero:
      "/images/portfolio/hutton-bobby-brush-creek-ranch/hutton-bobby-hero-01.webp",
    editorial: [
      "/images/portfolio/hutton-bobby-brush-creek-ranch/editorial/hutton-bobby-editorial-01.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/editorial/hutton-bobby-editorial-02.webp",
    ],
    fullWidth:
      "/images/portfolio/hutton-bobby-brush-creek-ranch/full-width/hutton-bobby-full-width-01.webp",
    staggered: [
      "/images/portfolio/hutton-bobby-brush-creek-ranch/staggered/hutton-bobby-staggered-01.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/staggered/hutton-bobby-staggered-02.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/staggered/hutton-bobby-staggered-03.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/staggered/hutton-bobby-staggered-04.webp",
    ],
    gallery: [
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-01.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-02.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-03.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-04.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-05.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-06.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-07.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-08.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-09.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-10.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-11.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-12.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-13.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-14.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-15.webp",
      "/images/portfolio/hutton-bobby-brush-creek-ranch/gallery/hutton-bobby-gallery-16.webp",
    ],
    credits: [
      { label: "PLANNING + EVENT DESIGN", name: "Lauryn Prattes Events" },
      { label: "EVENT DESIGN", name: "TPD Design House" },
      { label: "VENUE", name: "Brush Creek Ranch" },
      { label: "FLORAL", name: "Kiana Underwood of Tulipina" },
      { label: "WEDDING GOWN", name: "Monique Lhuillier" },
      { label: "DECOR", name: "BBJ La Tavola" },
      { label: "DECOR", name: "The Ark Rentals" },
      { label: "DECOR", name: "Eclectic Hive" },
      { label: "DECOR", name: "Stradley Davidson" },
      { label: "STATIONERY", name: "TPD Design House" },
      { label: "CUBAN CIGARS", name: "My Cigar Roller" },
      { label: "HAT BAR", name: "One Experience" },
      { label: "MAKEUP", name: "Ana B, Shirin Ratner" },
      { label: "PHOTO TEAM", name: "Chad Keffer" },
      { label: "ENTERTAINMENT", name: "Burn it Blue, Jordan Kahn Music Company, Natty Rico, Photo Booth" },
      { label: "TRANSPORTATION", name: "Hermes" },
    ],
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Discover Hutton and Bobby's western wedding at Brush Creek Ranch in Wyoming.",
    translations: {
      fa: {
        name: "هاتن و بابی",
        heroTitle: "عروسی وسترن هاتن و بابی",
        location: "براش کریک رنچ، وایومینگ",
        editorialLabel: "هاتن + بابی",
        editorialTitle:
          "جشنی به سبک غرب آمریکا، در میان طبیعت چشم‌نواز وایومینگ.",
        editorialDescription:
          "هاتن و بابی مراسم ازدواج خود را در براش کریک رنچ، در قلب غرب آمریکا و ایالت وایومینگ برگزار کردند. چشم‌اندازهای گسترده و زیبایی طبیعی این مزرعه، فضایی خاص برای جشنی ساخت که روح غرب آمریکا را با گرمای یک روز فراموش‌نشدنی پیوند می‌داد.",
        credits: [
          { label: "برنامه‌ریزی و طراحی مراسم", name: "Lauryn Prattes Events" },
          { label: "طراحی مراسم", name: "TPD Design House" },
          { label: "مکان برگزاری", name: "Brush Creek Ranch" },
          { label: "گل‌آرایی", name: "Kiana Underwood of Tulipina" },
          { label: "لباس عروس", name: "Monique Lhuillier" },
          { label: "دکور", name: "BBJ La Tavola" },
          { label: "دکور", name: "The Ark Rentals" },
          { label: "دکور", name: "Eclectic Hive" },
          { label: "دکور", name: "Stradley Davidson" },
          { label: "طراحی نوشت‌افزار مراسم", name: "TPD Design House" },
          { label: "سیگار کوبایی", name: "My Cigar Roller" },
          { label: "کلاه", name: "One Experience" },
          { label: "میکاپ", name: "Ana B, Shirin Ratner" },
          { label: "تیم عکاسی", name: "Chad Keffer" },
          { label: "سرگرمی و موسیقی", name: "Burn it Blue, Jordan Kahn Music Company, Natty Rico, Photo Booth" },
          { label: "حمل‌ونقل", name: "Hermes" },
        ],
        aboutTitle: "درباره مراسم",
        aboutDescription:
          "تصاویر عروسی وسترن هاتن و بابی را در براش کریک رنچ، وایومینگ، تماشا کنید.",
      },
    },
  },
  "olga-m-desert-chic-cabo": {
    slug: "olga-m-desert-chic-cabo",
    name: "O + M",
    heroTitle: "A DESERT-CHIC CABO WEDDING",
    location: "Four Seasons Los Cabos, Mexico",
    editorialLabel: "Olga + M",
    editorialTitle: "A Desert-Chic Cabo Wedding",
    editorialDescription:
      "Model Olga and her partner M celebrated their love in Mexico at the exclusive Four Seasons East Cape resort in Baja. Their four-day Cabo wedding, coordinated beautifully by JZ Events, started in a relaxed style and finished with a spectacular afterparty. From an intimate farm-style welcome dinner and a traditional Jewish ceremony to a Burning Man-style party preceded by a proper Shabbat day of rest, this was an unforgettable desert-chic celebration.",
    heroMobile:
      "/images/portfolio/olga-m-desert-chic-cabo/olga-m-hero-01.webp",
    hero:
      "/images/portfolio/olga-m-desert-chic-cabo/olga-m-hero-01.webp",
    editorial: [
      "/images/portfolio/olga-m-desert-chic-cabo/editorial/olga-m-editorial-01.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/editorial/olga-m-editorial-02.webp",
    ],
    fullWidth:
      "/images/portfolio/olga-m-desert-chic-cabo/full-width/olga-m-full-width-01.webp",
    staggered: [
      "/images/portfolio/olga-m-desert-chic-cabo/staggered/olga-m-staggered-01.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/staggered/olga-m-staggered-02.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/staggered/olga-m-staggered-03.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/staggered/olga-m-staggered-04.webp",
    ],
    gallery: [
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-01.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-02.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-03.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-04.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-05.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-06.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-07.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-08.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-09.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-10.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-11.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-12.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-13.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-14.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-15.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-16.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-17.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-18.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-19.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-20.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-21.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-22.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-23.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-24.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-25.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-26.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-27.webp",
      "/images/portfolio/olga-m-desert-chic-cabo/gallery/olga-m-gallery-28.webp",
    ],
    credits: [
      { label: "PLANNING", name: "Jennifer Zabinski Events" },
      { label: "DESIGN AND RENTALS", name: "Marianna Idirin" },
      { label: "FLORALS", name: "Pina Cate" },
      { label: "VENUE", name: "Four Seasons Los Cabos" },
      { label: "INFRASTRUCTURE AND LIGHTING", name: "VVR Pro" },
      { label: "BAND", name: "Elan Artists" },
      { label: "HAIR", name: "Michael Goyette" },
      { label: "MAKEUP", name: "Ashleigh Ciucci" },
      { label: "VIDEO", name: "Ana and Jerome" },
      { label: "PAPER GOODS", name: "Bells + Whistles" },
    ],
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Model Olga and her partner M celebrated their love in Mexico at the exclusive Four Seasons East Cape resort in Baja. Their four-day Cabo wedding, coordinated beautifully by JZ Events, began in a relaxed style and ended with a spectacular afterparty. From an intimate farm-style welcome dinner and a traditional Jewish ceremony to a Burning Man-style party preceded by a day of Shabbat rest, this desert-chic wedding was unforgettable.",
    translations: {
      fa: {
        name: "اولگا + ام",
        heroTitle: "عروسی با حال‌وهوای کویری در کابو",
        location: "فور سیزنز لوس کابوس، مکزیک",
        editorialLabel: "اولگا + ام",
        editorialTitle: "عروسی با حال‌وهوای کویری در کابو",
        editorialDescription:
          "مدل، اولگا، و شریک زندگی‌اش ام، عشق خود را در مکزیک و در اقامتگاه اختصاصی فور سیزنز ایست کیپ در منطقه باخا جشن گرفتند. این مراسم چهارروزه در کابو با برنامه‌ریزی جنیفر زابینسکی ایونتس، با فضایی آرام آغاز شد و با یک جشن بزرگ پس از مراسم به پایان رسید. از شام صمیمی خوشامدگویی با حال‌وهوای روستایی و مراسم سنتی یهودی گرفته تا جشنی با الهام از برنینگ من که پس از یک روز استراحت شبات برگزار شد؛ این عروسی کویری تجربه‌ای فراموش‌نشدنی بود.",
        credits: [
          { label: "برنامه‌ریزی مراسم", name: "Jennifer Zabinski Events" },
          { label: "طراحی و اجاره تجهیزات", name: "Marianna Idirin" },
          { label: "گل‌آرایی", name: "Pina Cate" },
          { label: "مکان برگزاری", name: "Four Seasons Los Cabos" },
          { label: "زیرساخت و نورپردازی", name: "VVR Pro" },
          { label: "گروه موسیقی", name: "Elan Artists" },
          { label: "مو", name: "Michael Goyette" },
          { label: "میکاپ", name: "Ashleigh Ciucci" },
          { label: "ویدئو", name: "Ana and Jerome" },
          { label: "اقلام چاپی مراسم", name: "Bells + Whistles" },
        ],
        aboutTitle: "درباره مراسم",
        aboutDescription:
          "اولگا و شریک زندگی‌اش ام، عشق خود را در اقامتگاه فور سیزنز ایست کیپ در منطقه باخا، مکزیک جشن گرفتند. این مراسم چهارروزه با فضایی آرام آغاز شد و با جشنی بزرگ به پایان رسید؛ از شام خوشامدگویی صمیمی و مراسم سنتی یهودی تا جشنی با الهام از برنینگ من، پس از یک روز استراحت شبات.",
      },
    },
  },


  "k-j-villa-balbiano-lake-como": {
    slug: "k-j-villa-balbiano-lake-como",
    name: "K + J",
    heroTitle: "A Villa Balbiano Wedding in Lake Como",
    location: "Lake Como, Italy",
    editorialLabel: "K + J",
    editorialTitle: "A Villa Balbiano Wedding in Lake Como",
    editorialDescription:
      "Historical architecture, baroque art, pastel florals, a mirrored aisle, and iconic fashion. This Lake Como wedding is a glimpse of what is possible when you allow yourself and your team to dream big.",
    heroMobile:
      "/images/portfolio/k-j-villa-balbiano-lake-como/k-j-hero-01.webp",
    hero:
      "/images/portfolio/k-j-villa-balbiano-lake-como/k-j-hero-01.webp",
    editorial: [],
    fullWidth:
      "/images/portfolio/k-j-villa-balbiano-lake-como/full-width/k-j-full-width-01.webp",
    staggered: [
      "/images/portfolio/k-j-villa-balbiano-lake-como/staggered/k-j-staggered-01.webp",
      "/images/portfolio/k-j-villa-balbiano-lake-como/staggered/k-j-staggered-02.webp",
      "/images/portfolio/k-j-villa-balbiano-lake-como/staggered/k-j-staggered-03.webp",
      "/images/portfolio/k-j-villa-balbiano-lake-como/staggered/k-j-staggered-04.webp",
    ],
    gallery: Array.from({ length: 36 }, (_, index) =>
      `/images/portfolio/k-j-villa-balbiano-lake-como/gallery/k-j-gallery-${String(index + 1).padStart(2, "0")}.webp`
    ),
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Historical architecture, baroque art, pastel florals, a mirrored aisle, and iconic fashion. This unforgettable destination wedding at Villa Balbiano brought together extraordinary design and timeless romance.",
    credits: [
      { label: "PLANNING + EVENT DESIGN", name: "Sarah Haywood" },
      { label: "VENUE", name: "Villa Balbiano" },
      { label: "FLORAL", name: "Kiana Underwood of Tulipina" },
      { label: "WEDDING GOWN", name: "Monique Lhuillier" },
      { label: "DECOR", name: "Latini Design" },
      { label: "RENTALS", name: "Preludio Divisione Noleggio" },
      { label: "MARQUEE", name: "Luca Badino" },
      { label: "STATIONERY", name: "Veronica Halim" },
      { label: "PRODUCTION", name: "Blunotte Eventi" },
      { label: "HAIR", name: "Victoria Ralph" },
      { label: "MAKEUP", name: "Carol Budiman, Nicola Beddoes" },
      { label: "PHOTO TEAM", name: "Chad Keffer" },
      { label: "ENTERTAINMENT", name: "Elan Artists" },
      { label: "TRANSPORTATION", name: "Como Classic Boats" },
      { label: "CATERING", name: "Classeventi" },
    ],
  },
    "victoria-daniel-red-rock-canyon": {
    slug: "victoria-daniel-red-rock-canyon",
    name: "Victoria + Daniel",
    heroTitle: "A Desert Wedding in Bloom at Red Rock Canyon",
    location: "Red Rock Canyon, Mojave Desert",
    editorialLabel: "Victoria + Daniel",
    editorialTitle: "A Desert Wedding in Bloom",
    editorialDescription:
      "Set against the dramatic landscape of Red Rock Canyon in the Mojave Desert, Victoria and Daniel's wedding brought a sense of romance and natural beauty to the desert. A thoughtful celebration surrounded by the striking scenery of the American Southwest.",
    heroMobile: "/images/portfolio/victoria-daniel-red-rock-canyon/vd-hero-01.webp",
    hero: "/images/portfolio/victoria-daniel-red-rock-canyon/vd-hero-01.webp",
    editorial: [
      "/images/portfolio/victoria-daniel-red-rock-canyon/editorial/vd-editorial-01.webp",
      "/images/portfolio/victoria-daniel-red-rock-canyon/editorial/vd-editorial-02.webp",
    ],
    fullWidth: "/images/portfolio/victoria-daniel-red-rock-canyon/full-width/vd-full-width-01.webp",
    staggered: [
      "/images/portfolio/victoria-daniel-red-rock-canyon/staggered/vd-staggered-01.webp",
      "/images/portfolio/victoria-daniel-red-rock-canyon/staggered/vd-staggered-02.webp",
      "/images/portfolio/victoria-daniel-red-rock-canyon/staggered/vd-staggered-03.webp",
      "/images/portfolio/victoria-daniel-red-rock-canyon/staggered/vd-staggered-04.webp",
    ],
    gallery: Array.from({ length: 20 }, (_, index) =>
      `/images/portfolio/victoria-daniel-red-rock-canyon/gallery/vd-gallery-${String(index + 1).padStart(2, "0")}.webp`
    ),
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Victoria and Daniel celebrated their wedding at Red Rock Canyon in the Mojave Desert, surrounded by the dramatic natural beauty of the desert landscape.",
    credits: [
      { label: "WEDDING PLANNER", name: "Mindy Weiss" },
      { label: "EVENT PLANNER", name: "Melissa Torre" },
      { label: "EVENT DESIGN", name: "Revelry Event Design" },
      { label: "PAPER SUITE", name: "Lehr & Black" },
      { label: "REHEARSAL DINNER GOWN", name: "Valentino" },
      { label: "REHEARSAL DINNER FLORALS", name: "Butterfly Floral Design" },
      { label: "WEDDING GOWN", name: "Chanel" },
      { label: "CEREMONY FLORALS", name: "Celio's Design" },
      { label: "COCKTAIL + RECEPTION FLORALS", name: "Jeff Leatham Flowers" },
      { label: "MUSIC", name: "West Coast Music" },
      { label: "LIGHTING", name: "Images by Lighting" },
      { label: "CANDLELIGHT STAGING", name: "Vogue Candles" },
      { label: "CAKE", name: "Ron Ben-Israel Cakes" },
      { label: "EVENT ART INSTALLATION", name: "Pop Ink Design Studio" },
      { label: "RENTALS + TABLETOP", name: "Casa de Perrin" },
      { label: "RENTALS", name: "Town and Country Event Rentals" },
    ],
    translations: {
      fa: {
        name: "ویکتوریا + دنیل",
        heroTitle: "عروسی در دل شکوفه‌های کویر، در رد راک کنیون",
        location: "رد راک کنیون، صحرای موهاوی",
        editorialLabel: "ویکتوریا + دنیل",
        editorialTitle: "عروسی در دل شکوفه‌های کویر",
        editorialDescription:
          "در چشم‌انداز چشمگیر رد راک کنیون در صحرای موهاوی، ویکتوریا و دنیل جشنی سرشار از عشق و زیبایی طبیعی برگزار کردند. مراسم آن‌ها در میان مناظر تماشایی جنوب‌غرب آمریکا، حال‌وهوایی رمانتیک و متفاوت داشت.",
        aboutTitle: "درباره مراسم",
        aboutDescription:
          "ویکتوریا و دنیل مراسم ازدواج خود را در رد راک کنیون، در صحرای موهاوی و در میان چشم‌اندازهای چشمگیر طبیعت کویری برگزار کردند.",
        credits: [
          { label: "برنامه‌ریزی عروسی", name: "Mindy Weiss" },
          { label: "برنامه‌ریزی مراسم", name: "Melissa Torre" },
          { label: "طراحی مراسم", name: "Revelry Event Design" },
          { label: "طراحی ست کاغذی", name: "Lehr & Black" },
          { label: "لباس شام پیش از عروسی", name: "Valentino" },
          { label: "گل‌آرایی شام پیش از عروسی", name: "Butterfly Floral Design" },
          { label: "لباس عروس", name: "Chanel" },
          { label: "گل‌آرایی مراسم", name: "Celio's Design" },
          { label: "گل‌آرایی پذیرایی و شام", name: "Jeff Leatham Flowers" },
          { label: "موسیقی", name: "West Coast Music" },
          { label: "نورپردازی", name: "Images by Lighting" },
          { label: "چیدمان نور شمع", name: "Vogue Candles" },
          { label: "کیک", name: "Ron Ben-Israel Cakes" },
          { label: "چیدمان هنری مراسم", name: "Pop Ink Design Studio" },
          { label: "اجاره تجهیزات و ظروف", name: "Casa de Perrin" },
          { label: "اجاره تجهیزات", name: "Town and Country Event Rentals" },
        ],
      },
    },
  },
  "chelsea-conor-palm-beach": {
    slug: "chelsea-conor-palm-beach",
    name: "Chelsea + Conor",
    heroTitle: "A Timeless Palm Beach Wedding",
    location: "Palm Beach, Florida",
    editorialLabel: "Chelsea + Conor",
    editorialTitle: "A Timeless Palm Beach Wedding",
    editorialDescription:
      "A timeless celebration in Palm Beach, where thoughtful details, elegant fashion, and carefully considered design came together for Chelsea and Conor. From the welcome festivities to the wedding day, each element reflected a classic sense of occasion.",
    heroMobile: "/images/portfolio/chelsea-conor-palm-beach/cc-hero-01.webp",
    hero: "/images/portfolio/chelsea-conor-palm-beach/cc-hero-01.webp",
    editorial: [
      "/images/portfolio/chelsea-conor-palm-beach/editorial/cc-editorial-01.webp",
      "/images/portfolio/chelsea-conor-palm-beach/editorial/cc-editorial-02.webp",
    ],
    fullWidth: "/images/portfolio/chelsea-conor-palm-beach/full-width/cc-full-width-01.webp",
    staggered: [
      "/images/portfolio/chelsea-conor-palm-beach/staggered/cc-staggered-01.webp",
      "/images/portfolio/chelsea-conor-palm-beach/staggered/cc-staggered-02.webp",
      "/images/portfolio/chelsea-conor-palm-beach/staggered/cc-staggered-03.webp",
      "/images/portfolio/chelsea-conor-palm-beach/staggered/cc-staggered-04.webp",
    ],
    gallery: Array.from({ length: 22 }, (_, index) =>
      `/images/portfolio/chelsea-conor-palm-beach/gallery/cc-gallery-${String(index + 1).padStart(2, "0")}.webp`
    ),
    aboutTitle: "About the Wedding",
    aboutDescription:
      "Chelsea and Conor's Palm Beach celebration brought together thoughtful event planning, distinctive fashion, floral design, and carefully selected details across their welcome festivities and wedding day.",
    credits: [
      { label: "EVENT PLANNING", name: "Posh Parties" },
      { label: "INVITATION DESIGN", name: "Third + Ivy" },
      { label: "LETTERPRESS PRINTING", name: "Able Invitation" },
      { label: "WATERCOLOR ART", name: "Melinda Trucks" },
      { label: "CALLIGRAPHY", name: "Heartswell" },
      { label: "WELCOME PARTY VENUE", name: "Sail Fish Club of Florida" },
      { label: "WELCOME PARTY DECOR", name: "Renny & Reed" },
      { label: "BRIDE'S WELCOME PARTY DRESS", name: "Zimmermann" },
      { label: "GROOM'S WELCOME PARTY SUIT", name: "Élevée" },
      { label: "WELCOME PARTY LOAFERS & HEELS", name: "Gucci" },
      { label: "WELCOME PARTY GROOM'S CAKE", name: "Earth + Sugar" },
      { label: "WEDDING VENUE", name: "Royal Poinciana Chapel" },
      { label: "BRIDE'S GOWN", name: "Oscar de la Renta" },
      { label: "WEDDING GOWN VENUE", name: "Ever After" },
      { label: "BRIDE'S EARRINGS", name: "Van Cleef & Arpels" },
      { label: "DIAMOND BAND", name: "Tiffany & Co." },
      { label: "HAIR DESIGN", name: "Tiffnie Robertson" },
      { label: "MAKEUP", name: "Jane Pittman" },
      { label: "BRIDE'S SHOES", name: "Valentino" },
      { label: "GROOM'S TUXEDO", name: "Élevée" },
      { label: "GROOM'S LOAFERS", name: "Gucci" },
      { label: "BRIDESMAIDS' DRESSES", name: "Monique Lhuillier" },
      { label: "FLOWER GIRLS' DRESSES", name: "Oscar de la Renta" },
      { label: "GROOMSMENS' TUXEDOS", name: "The Tux Shop" },
      { label: "BOWTIES & POCKET SQUARES", name: "Liberty of London" },
      { label: "MOTHER-OF-THE-BRIDE'S GOWN", name: "Temperley London" },
      { label: "MOTHER-OF-THE-GROOM'S GOWN", name: "Dolce & Gabbana" },
      { label: "WEDDING CAKE", name: "Earth + Sugar" },
      { label: "CAKE TOPPERS", name: "Herend" },
      { label: "BAND", name: "The Sultans" },
      { label: "VIDEOGRAPHY", name: "Senderey Video" },
      { label: "TRANSPORTATION", name: "Molly's Trolleys and Limo Now" },
    ],
    translations: {
      fa: {
        name: "چلسی + کانر",
        heroTitle: "یک عروسی باشکوه و ماندگار در پالم بیچ",
        location: "پالم بیچ، فلوریدا",
        editorialLabel: "چلسی + کانر",
        editorialTitle: "یک عروسی ماندگار در پالم بیچ",
        editorialDescription:
          "جشنی ماندگار در پالم بیچ؛ جایی که جزئیات ظریف، انتخاب‌های چشمگیر در دنیای مد و طراحی دقیق، در کنار هم قرار گرفتند تا مراسمی خاص برای چلسی و کانر خلق کنند. از جشن استقبال تا روز عروسی، هر بخش با نگاهی کلاسیک و هماهنگ طراحی شده بود.",
        aboutTitle: "درباره مراسم",
        aboutDescription:
          "جشن چلسی و کانر در پالم بیچ، ترکیبی از برنامه‌ریزی دقیق، انتخاب‌های شاخص در پوشاک، طراحی گل‌آرایی و جزئیات ویژه در جشن استقبال و روز عروسی بود.",
        credits: [
          { label: "برنامه‌ریزی مراسم", name: "Posh Parties" },
          { label: "طراحی دعوت‌نامه", name: "Third + Ivy" },
          { label: "چاپ لترپرس", name: "Able Invitation" },
          { label: "هنر آبرنگ", name: "Melinda Trucks" },
          { label: "خوشنویسی", name: "Heartswell" },
          { label: "محل برگزاری جشن استقبال", name: "Sail Fish Club of Florida" },
          { label: "دکور جشن استقبال", name: "Renny & Reed" },
          { label: "لباس عروس برای جشن استقبال", name: "Zimmermann" },
          { label: "کت‌وشلوار داماد برای جشن استقبال", name: "Élevée" },
          { label: "کفش‌های جشن استقبال", name: "Gucci" },
          { label: "کیک داماد در جشن استقبال", name: "Earth + Sugar" },
          { label: "محل برگزاری عروسی", name: "Royal Poinciana Chapel" },
          { label: "لباس عروس", name: "Oscar de la Renta" },
          { label: "بوتیک لباس عروس", name: "Ever After" },
          { label: "گوشواره عروس", name: "Van Cleef & Arpels" },
          { label: "حلقه الماس", name: "Tiffany & Co." },
          { label: "طراحی مو", name: "Tiffnie Robertson" },
          { label: "آرایش", name: "Jane Pittman" },
          { label: "کفش عروس", name: "Valentino" },
          { label: "تاکسیدوی داماد", name: "Élevée" },
          { label: "کفش داماد", name: "Gucci" },
          { label: "لباس ساقدوش‌ها", name: "Monique Lhuillier" },
          { label: "لباس دختران گل‌ریز", name: "Oscar de la Renta" },
          { label: "تاکسیدوی همراهان داماد", name: "The Tux Shop" },
          { label: "پاپیون و دستمال جیب", name: "Liberty of London" },
          { label: "لباس مادر عروس", name: "Temperley London" },
          { label: "لباس مادر داماد", name: "Dolce & Gabbana" },
          { label: "کیک عروسی", name: "Earth + Sugar" },
          { label: "تزئینات روی کیک", name: "Herend" },
          { label: "گروه موسیقی", name: "The Sultans" },
          { label: "فیلم‌برداری", name: "Senderey Video" },
          { label: "حمل‌ونقل", name: "Molly's Trolleys and Limo Now" },
        ],
      },
    },
  },
};

const BASE_PATH = "/aurelle-studio";

function withBasePath(path: string) {
  if (!path || path.startsWith("http") || path.startsWith(BASE_PATH)) {
    return path;
  }

  return `${BASE_PATH}${path.startsWith("/") ? "" : "/"}${path}`;
}

function addProjectAssetPaths(project: PortfolioProject) {
  return {
    ...project,
    heroMobile: withBasePath(project.heroMobile),
    hero: withBasePath(project.hero),
    editorial: project.editorial.map(withBasePath),
    fullWidth: withBasePath(project.fullWidth),
    staggered: project.staggered.map(withBasePath),
    gallery: project.gallery.map(withBasePath),
  };
}

export function getPortfolioProject(
  slug: string,
  locale: "en" | "fa" = "en"
) {
  const project = portfolioProjects[slug];

  if (!project) {
    return undefined;
  }

  const translation =
    locale === "fa" ? project.translations?.fa : undefined;

  return addProjectAssetPaths({
    ...project,
    ...translation,
  });
}

export function getPortfolioProjects(locale: "en" | "fa" = "en") {
  return Object.values(portfolioProjects).map((project) =>
    addProjectAssetPaths({
      ...project,
      ...(locale === "fa" ? project.translations?.fa : undefined),
    })
  );
}