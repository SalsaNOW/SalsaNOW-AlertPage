(function () {
  var STRINGS = {
    ar: {
      pageTitle: "ربما تكون قد تعرضت للاحتيال — SalsaNOW",
      description: "إذا دفعت ثمن عصا تلفزيون أو حزمة أجهزة، فقد تعرضت للاحتيال. SalsaNOW مجاني. طالب باسترداد أموالك في أقرب وقت ممكن.",
      notFoundPageTitle: "الصفحة غير موجودة — تنبيه SalsaNOW",
      langGroup: "اللغة",
      banner: "تنبيه عاجل للمستهلكين",
      skip: "انتقل إلى التنبيه",
      logoAlt: "شعار SalsaNOW، شريحة ليمون",
      kicker: "تنبيه توعية للمستهلك",
      h1: "ربما تكون قد تعرضت للاحتيال.",
      lead: "إذا دفعت ثمن عصا تلفزيون أو حزمة أجهزة، فقد تعرضت للاحتيال. طالب باسترداد أموالك في أقرب وقت ممكن.",
      getHere: "احصل عليه من هنا",
      github: "احصل عليه مجانًا من GitHub",
      discord: "انضم إلى Discord",
      docs: "اقرأ الوثائق",
      newTab: "(يفتح في علامة تبويب جديدة)",
      criticalTitle: "لقد تعرضت للاحتيال بالتأكيد",
      criticalBody: "إذا دفعت ثمن عصا تلفزيون أو حاسوب أو هاتف أو أي حزمة أجهزة أخرى، فقد تعرضت للاحتيال. SalsaNOW مجاني. طالب باسترداد أموالك في أقرب وقت ممكن.",
      freeTitle: "SalsaNOW مجاني",
      freeBody: "البرنامج مجاني بالكامل. لا يلزم اشتراك مدفوع ولا أي دفعة إضافية للحصول على SalsaNOW. نزّله من مستودع GitHub الرسمي.",
      aboutTitle: "ما هو SalsaNOW",
      aboutBody: "SalsaNOW برنامج أداة يجهّز تجربة جلسة GeForce NOW لتصبح كأنها محلية، ويسمح لك بتثبيت ولعب أي ألعاب وتشغيل أي برامج تريدها في أي مكان وعلى أي جهاز مهما كانت مواصفاته.",
      neverSell: "أنا المطوّر (dpadGuy) لن أبيع أبدًا حزم عصي تلفزيون زبالة وقذرة للناس مثل غيري. هم أوغاد وناس منحطون. SalsaNOW مجاني وسيبقى مجانيًا دائمًا. لا تنخدع بهؤلاء الحمقى.",
      sectionNow: "ماذا تفعل الآن",
      step1Title: "طالب باسترداد أموالك",
      step1Body: "تواصل مع البائع في أقرب وقت ممكن وطالب باسترداد المبلغ كاملًا.",
      step2Title: "احتفظ بمستنداتك",
      step2Body: "احفظ الإيصال وسجلات الدفع وكل إعلان أو رسالة تخص الحزمة.",
      step3Title: "احصل على SalsaNOW مجانًا",
      step3Body: "نزّله من GitHub الرسمي. دفع المال لبائع مقابل الحصول عليه احتيال.",
      actionTitle: "طالب باسترداد أموالك الآن",
      actionBody: "لقد تعرضت للاحتيال. إذا دفعت ثمن عصا تلفزيون أو حزمة أجهزة، فاطالب باسترداد أموالك في أقرب وقت ممكن.",
      shareTitle: "أخبر الآخرين",
      shareBody: "من دفع ثمن عصا تلفزيون أو حزمة أجهزة فقد تعرض للاحتيال. أرسل لهم هذه الصفحة.",
      copy: "انسخ الرابط",
      share: "مشاركة",
      copied: "تم نسخ الرابط.",
      shareFail: "المشاركة غير متاحة. انسخ الرابط بدلًا من ذلك.",
      shareText: "إذا دفعت ثمن عصا تلفزيون أو حزمة أجهزة، فقد تعرضت للاحتيال. طالب باسترداد أموالك في أقرب وقت ممكن.",
      fine: "إذا دفعت ثمن عصا تلفزيون أو حزمة أجهزة، فقد تعرضت للاحتيال. طالب باسترداد أموالك في أقرب وقت ممكن. احتفظ بسجلات الشراء. SalsaNOW مشروع مستقل وغير تابع لشركة NVIDIA أو GeForce NOW، ولا يحظى بتأييدهما ولا يرتبط بهما.",
      footerBrand: "تنبيه توعية المستهلك من SalsaNOW",
      footerLine: "لقد تعرضت للاحتيال. طالب باسترداد أموالك في أقرب وقت ممكن.",
      notFoundTitle: "هذه الصفحة ليست جزءًا من التنبيه",
      notFoundLead: "تنبيه المستهلك موجود في الصفحة الرئيسية.",
      backHome: "العودة إلى التنبيه"
    },
    en: {
      pageTitle: "You might have gotten scammed — SalsaNOW",
      description: "If you paid for a TV stick or device bundle, you got scammed. SalsaNOW is free. Demand your money back as soon as possible.",
      notFoundPageTitle: "Page not found — SalsaNOW alert",
      langGroup: "Language",
      banner: "Urgent consumer alert",
      skip: "Skip to the notice",
      logoAlt: "SalsaNOW logo, a lime wedge",
      kicker: "Consumer awareness notice",
      h1: "You might have gotten scammed.",
      lead: "If you paid for a TV stick or a device bundle, you got scammed. Demand your money back as soon as possible.",
      getHere: "Get it from here",
      github: "Get it free on GitHub",
      discord: "Join Discord",
      docs: "Read the docs",
      newTab: "(opens in a new tab)",
      criticalTitle: "You for sure got scammed",
      criticalBody: "If you paid for a TV stick, PC, phone, or any other device bundle, you got scammed. SalsaNOW is free. Demand your money back as soon as possible.",
      freeTitle: "SalsaNOW is free",
      freeBody: "The software is free of charge. No paid subscription and no extra payment is required to get SalsaNOW. Download it from the official GitHub repository.",
      aboutTitle: "What is SalsaNOW",
      aboutBody: "SalsaNOW is a tool program which sets up your GeForce NOW session experience into local ones, allowing you to install and play whatever games and run other software you want, anywhere, on any device, no matter its specifications.",
      neverSell: "Me as the developer (dpadGuy) WILL NEVER SELL SHITTY ASS TV STICK BUNDLES TO PEOPLE LIKE OTHERS DO. THEY ARE ASSHOLES, SCUMMY PEOPLE. SalsaNOW is free and will always be. Don't be fooled by such idiots.",
      sectionNow: "What to do now",
      step1Title: "Demand your money back",
      step1Body: "Contact the seller as soon as possible and demand a full refund.",
      step2Title: "Keep your records",
      step2Body: "Save the receipt, payment records, and every advertisement or message about the bundle.",
      step3Title: "Get SalsaNOW free",
      step3Body: "Download it from the official GitHub. Paying a seller for it is a scam.",
      actionTitle: "Demand your money back now",
      actionBody: "You got scammed. If you paid for a TV stick or a device bundle, demand your money back as soon as possible.",
      shareTitle: "Tell other people",
      shareBody: "People who paid for a TV stick or device bundle got scammed. Send them this page.",
      copy: "Copy link",
      share: "Share",
      copied: "Link copied.",
      shareFail: "Sharing was not available. Copy the link instead.",
      shareText: "If you paid for a TV stick or device bundle, you got scammed. Demand your money back as soon as possible.",
      fine: "If you paid for a TV stick or a device bundle, you got scammed. Demand your money back as soon as possible. Keep your purchase records. SalsaNOW is an independent project and is not affiliated with, endorsed by, or connected to NVIDIA or GeForce NOW.",
      footerBrand: "SalsaNOW consumer awareness notice",
      footerLine: "You got scammed. Demand your money back as soon as possible.",
      notFoundTitle: "This page is not part of the notice",
      notFoundLead: "The consumer alert is on the home page.",
      backHome: "Back to the alert"
    }
  };

  function packFor(lang) {
    return STRINGS[lang] || STRINGS.ar;
  }

  function apply(lang) {
    var active = lang === "en" ? "en" : "ar";
    var pack = packFor(active);
    var root = document.documentElement;
    root.lang = active;
    root.dir = active === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-content");
      if (pack[key] != null) el.setAttribute("content", pack[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (pack[key] != null) el.alt = pack[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (pack[key] != null) el.setAttribute("aria-label", pack[key]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === active ? "true" : "false");
    });

    var status = document.getElementById("copy-status");
    if (status && status.dataset.statusKey && pack[status.dataset.statusKey]) {
      status.textContent = pack[status.dataset.statusKey];
    }

    try { localStorage.setItem("salsanow-alert-lang", active); } catch (error) {}
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-lang"));
    });
  });

  var initial = "ar";
  try {
    var saved = localStorage.getItem("salsanow-alert-lang");
    if (saved === "en" || saved === "ar") initial = saved;
  } catch (error) {}
  apply(initial);

  window.SalsaI18n = {
    t: function (key) {
      var lang = document.documentElement.lang === "en" ? "en" : "ar";
      var pack = packFor(lang);
      return pack[key] != null ? pack[key] : key;
    }
  };
})();
