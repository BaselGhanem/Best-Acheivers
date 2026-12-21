// ============================================================
//  ملف التعديل الشهري
//  عدّل هذا الملف فقط عند تغيير الشهر أو الموظفين.
// ============================================================

const APP_DATA = {
  monthLabel: `July 2026`,
  pageTitle: `موظف الشهر | دار الدواء`,
  logoUrl: `assets/dar-al-dawa-logo.png`,
  photoBaseUrl: `Mar/`,
  footerText: `جميع الحقوق محفوظة © 2026 مجموعة دار الدواء`,

  hero: {
    titleMain: `نجوم`,
    titleAccent: `الإنجاز`,
    tagline: `نحتفي اليوم بمن صنعوا الفارق، بجهودهم الاستثنائية وإبداعهم الذي يرتقي بطموحات دار الدواء نحو القمة.`
  },

  navLinks: [
    { label: `الرئيسية`, url: `https://dadgroup.sharepoint.com/sites/Main/SitePages/Human-Resources.aspx`, active: true },
    { label: `الإعلانات`, url: `https://dadgroup.sharepoint.com/:u:/r/sites/Main/SitePages/HR-Announcmnets.aspx`, active: false },
    { label: `العروض`, url: `https://dadgroup.sharepoint.com/:u:/r/sites/Main/SitePages/Offers.aspx`, active: false },
    { label: `السياسات`, url: `https://dadgroup.sharepoint.com/:u:/r/sites/Main/SitePages/HR%20Policies.aspx`, active: false },
    { label: `النشاطات`, url: `https://dadgroup.sharepoint.com/sites/Main/SitePages/HR-Activities.aspx`, active: false }
  ],

  badges: [
    `نجم الفريق`,
    `أداء استثنائي`,
    `شعلة طاقة`,
    `بصمة إبداع`,
    `تميز مستدام`,
    `روح المبادرة`,
    `إنجاز مبهر`,
    `مثال يحتذى`,
    `عطاء بلا حدود`,
    `تفكير مبتكر`
  ],

  employees: [
    { name: `أحمد نبيل عيسى الخضيرات`, department: `عمليات الجودة`, photoFile: `4120.png` },
    { name: `إبراهيم احمد محمد الحايك`, department: `عمليات الجودة`, photoFile: `3887.png` },
    { name: `احمد طه محمود عوده`, department: `عمليات الجودة`, photoFile: `3436.png` },
    { name: `اصيل صايل احمد المساعفه`, department: `الإنتاج`, photoFile: `3921.png` },
    { name: `المأمون محمد طه خلف`, department: `عمليات الجودة`, photoFile: `4114.png` },
    { name: `امال قسطندى فوزى معايعه`, department: `الشؤون التنظيمية والعلمية`, photoFile: `3551.png` },
    { name: `بدر نهار سالم البراري`, department: `الإنتاج`, photoFile: `2284.png` },
    { name: `بدر هاشم فضيل المساعفة`, department: `الإنتاج`, photoFile: `1844.png` },
    { name: `ديما جاسر محمد مصطفى`, department: `البحث والتطوير`, photoFile: `2824.png` },
    { name: `رزان مصطفى عبد الفتاح البسومي`, department: `عمليات الجودة`, photoFile: `4232.png` },
    { name: `رقية علي عبد الصمد المساعفة`, department: `الإنتاج`, photoFile: `4192.png` },
    { name: `رناد رائد ممدوح العوران`, department: `عمليات الجودة`, photoFile: `3517.png` },
    { name: `روان عيسى سليمان المساعفه`, department: `الإنتاج`, photoFile: `3084.png` },
    { name: `زينه شكري راشد قرقش`, department: `الشؤون التنظيمية والعلمية`, photoFile: `3638.png` },
    { name: `عادل نصر محمود المحروق`, department: `الإنتاج`, photoFile: `3425.png` },
    { name: `عبدالمعز محمود عبدالمعز زلوم`, department: `الإنتاج`, photoFile: `3675.png` },
    { name: `عمر ابراهيم محمد العدوان`, department: `الإنتاج`, photoFile: `3284.png` },
    { name: `عمر عبدالمنعم يوسف صخرية`, department: `الإنتاج`, photoFile: `4175.png` },
    { name: `لؤي جبريل محمد عبيد`, department: `عمليات الجودة`, photoFile: `3615.png` },
    { name: `لجين مصطفى عبد الجواد ابو شاويش`, department: `تأكيد الجودة`, photoFile: `4226.png` },
    { name: `محمد حسن محمود عبدالله`, department: `البحث والتطوير`, photoFile: `3886.png` },
    { name: `محمد نادر محمد قدورة`, department: `عمليات الجودة`, photoFile: `3832.png` },
    { name: `مرح اسحاق حسين عكه`, department: `تطوير الأعمال والتراخيص`, photoFile: `4117.png` },
    { name: `يارا عبد الله شفيق السيد`, department: `الهندسة`, photoFile: `4190.png` },
    { name: `يزن يوسف محمد المساعفه`, department: `الإنتاج`, photoFile: `3220.png` }
  ]
};

window.APP_DATA = APP_DATA;

