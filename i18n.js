/* Add a language in two places:
   1. Push { id, htmlLang, label, code } onto LANGUAGES. label is the name in that language.
   2. Add a dictionary below with the same keys as zh.
   Missing keys fall back to Chinese. */
(function () {
  var LANGUAGES = [
    { id: "zh", htmlLang: "zh-CN", label: "中文", flag: "🇨🇳", code: "ZH" },
    { id: "en", htmlLang: "en", label: "English", flag: "🇬🇧", code: "EN" }
  ];

  var STR = {
    zh: {
      "meta.title": "易事尔 EASILER｜21V 牧田锂电池组",
      "meta.description": "永康市易事尔工贸有限公司，2020 年成立于浙江永康，河南平顶山另有基地。生产 21V 牧田接口锂电池组，ABS、尼龙和包胶，年产能 1.5GWh，合作开模 3 个月出货。",
      "nav.page": "页面",
      "nav.home": "首页",
      "nav.series": "系列",
      "nav.tools": "工具",
      "nav.plant": "工厂",
      "nav.certs": "认证",
      "nav.products": "产品列表",
      "nav.years": "历程",
      "nav.cta": "看系列规格",
      "nav.menu": "菜单",
      "nav.menuOpen": "打开菜单",
      "nav.menuClose": "关闭菜单",
      "lang.choose": "选择语言",
      "hero.kicker": "永康 · 2020 年起",
      "hero.l1": "电动工具",
      "hero.l2": "锂电池组",
      "hero.lead": "永康市易事尔工贸有限公司做 21V 牧田接口电池组。开发、设计、注塑、生产在一条线上。合作开模 3 个月出货，年产能 1.5GWh。",
      "hero.bases": "两处基地",
      "home.products": "全部产品",
      "home.productsLead": "十一个型号都在这里。点开看规格和报告，页面里有二维码。",
      "img.lineup": "五款黑色配橄榄绿的 21V 锂电池组，不同角度",
      "stat.cap": "年产能",
      "stat.months": "3 个月",
      "stat.tool": "合作开模到出货",
      "stat.countries": "产品销售国家",
      "stat.founded": "成立于浙江永康",
      "series.title": "系列规格",
      "series.sub": "尺寸来自产品画册，单位厘米。21V 为标称电压。12V、16.8V 两款画册未标外形尺寸。",
      "img.cells": "打开上盖的 21V 电池组，可见十节电芯和保护板",
      "pack.title": "十节电芯，一块保护板",
      "pack.body": "外壳分 ABS、尼龙和尼龙包胶。灯款在侧面或正面留出电量灯。接口按牧田工具来做，节数从 5 节到 20 节。",
      "tag.factory": "源头工厂",
      "tag.custom": "支持定制",
      "tag.export": "跨境供应",
      "tag.quality": "品质保证",
      "s1.title": "牧田普通款",
      "s1.note": "Normal ABS Lighting Series",
      "s2.title": "牧田侧灯款",
      "s2.note": "Normal ABS side-light series",
      "s3.title": "牧田尼龙普通款",
      "s3.note": "Normal Nylon Series",
      "s4.title": "尼龙包胶侧灯款",
      "s4.note": "Nylon with lighting series",
      "s5.title": "尼龙包胶灯显款",
      "s5.note": "Nylon rubber-coating lighting series",
      "s6.title": "12V / 16.8V",
      "s6.note": "3-cell and 4-cell ABS",
      "s6.a": "12V 牧田款",
      "s6.b": "16.8V 牧田款",
      "th.cells": "节数",
      "th.material": "材料",
      "th.size": "尺寸",
      "th.style": "款式",
      "n.3": "3 节",
      "n.4": "4 节",
      "n.5": "5 节",
      "n.10": "10 节",
      "n.15": "15 节",
      "n.20": "20 节",
      "mat.nylon": "尼龙",
      "tools.title": "装上这些工具",
      "tools.body": "全尺寸电锯、绿篱机、割草机、暴风机、微耕机、清洗机、电剪刀、割草机、电钻、电扳手。",
      "tool.saw": "电锯",
      "tool.hedge": "绿篱机",
      "tool.mower": "割草机",
      "tool.blower": "暴风机",
      "tool.tiller": "微耕机",
      "tool.wash": "清洗机",
      "tool.shear": "电剪刀",
      "tool.drill": "电钻",
      "tool.wrench": "电扳手",
      "img.robots": "机械臂旁，透明外壳的电池组停在流水线上",
      "plant.title": "永康和河南，两处基地",
      "plant.p1": "2020 年成立，专门做高倍率锂电池 PACK，从电芯选配做到系统集成。浙江永康与河南平顶山两地生产，年产能 1.5GWh，一年开发十多款新品。客户在深圳、广州、泉州、宁波、杭州、上海、厦门和中国外贸中心。产品销往美国、德国、意大利、西班牙、英国、波兰、俄罗斯、土耳其等国家。欧美澳畅销产品 20 余款，销售国家 80 多个，服务外贸企业 100 多家，合作外贸公司和跨境电商公司 200 多家。也给园林工具做 OEM、ODM，是浙江 ITOP 的配套工厂。",
      "plant.p2": "公司有多项 PACK 组核心发明专利，覆盖 BMS 优化、模块化结构，并有独创的「三防」电池管理系统。已通过 ISO9001:2015。产品符合 IEC 62133、UN38.3、CE、RoHS 等国际认证。下一步是建成 CNAS 认可实验室，继续把智能 BMS 做深。",
      "img.aerial": "厂区航拍，厂房、铁路线和停车场",
      "img.wh": "成品仓库，蓝色货架上码着纸箱",
      "img.line": "装配线旁，工人在检测电池组",
      "img.lab": "检测实验室，白色实验台和仪器",
      "certs.title": "出门前的检测",
      "certs.sub": "每一款按所用场景对标更高的指标，而不是只过最低线。检测报告包括 UN38.3、材料安全数据表和海运鉴定。",
      "cert.iso": "ISO9001:2015 质量管理体系",
      "cert.drop": "1.2 米跌落测试",
      "years.title": "六年里做成的事",
      "y.next": "往后五年",
      "y.2020": "成立于浙江省永康市。",
      "y.2021": "全球锂电电动工具市场规模达 141 亿美元，无绳化加快。组建核心团队，吸收电芯工艺、BMS 算法和结构设计的人。聚焦 18650 电芯，多系列、多型号一起开发。",
      "y.2022": "推出第二代顶壳组生产工艺，标准化模组，产能上来。拿到 MSDS、UN38.3、CE、IEC62133 等报告，开始做跨境、ODM、OEM。",
      "y.2023": "优化第二代 BMS，多重保护，安全性再往上走。以 ODM 切入国产电动工具品牌，和多家国内外电动工具厂建立合作，产品远销海内外。",
      "y.2024": "21700 系列工具顶壳组，以及背包大容量灌壳组。优化产业结构，18650 与 21700 两条线一起做。",
      "y.2025": "通过 ISO9001。继续开新款。组建河南生产基地，年产 1GWh 锂离子顶壳组。永康、河南两地生产，双轮驱动。",
      "y.nextp": "布局新一代固态电池模组，加大研发，争取专精特新小巨人，并把储能系统的二次利用做起来。",
      "footer": "永康市易事尔工贸有限公司 · EASILER。基地在浙江永康和河南平顶山。画册没有印公开电话和邮箱，规格以双方确认为准。"
    },
    en: {
      "meta.title": "EASILER · 21V Makita battery packs",
      "meta.description": "Yongkang Yishier Industry and Trade Co., Ltd., founded in 2020 in Yongkang, Zhejiang, with a second plant in Pingdingshan, Henan. 21V Makita-interface lithium packs in ABS, nylon, and rubber-coated nylon. 1.5 GWh a year. Tooling with a partner ships in 3 months.",
      "nav.page": "Page",
      "nav.home": "Home",
      "nav.series": "Range",
      "nav.tools": "Tools",
      "nav.plant": "Plants",
      "nav.certs": "Tests",
      "nav.products": "Product list",
      "nav.years": "Years",
      "nav.cta": "See the range",
      "nav.menu": "Menu",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "lang.choose": "Language",
      "hero.kicker": "Yongkang · since 2020",
      "hero.l1": "Power-tool",
      "hero.l2": "battery packs",
      "hero.lead": "Yongkang Yishier Industry and Trade Co., Ltd. builds 21V Makita-interface battery packs. Development, design, molding, and production sit on one line. Tooling with a partner ships in 3 months. Annual capacity is 1.5 GWh.",
      "hero.bases": "Two plants",
      "home.products": "All products",
      "home.productsLead": "All eleven models are here. Open one for the specs, reports, and QR code.",
      "img.lineup": "Five 21V battery packs in black and olive, shown from different angles",
      "stat.cap": "Annual capacity",
      "stat.months": "3 months",
      "stat.tool": "Tooling to shipment",
      "stat.countries": "Countries shipped",
      "stat.founded": "Founded in Yongkang",
      "series.title": "The range",
      "series.sub": "Dimensions are from the product brochure, in centimetres. 21V is the nominal voltage. The brochure does not list outer size for the 12V and 16.8V packs.",
      "img.cells": "A 21V pack with the cover open, showing ten cells and the protection board",
      "pack.title": "Ten cells, one board",
      "pack.body": "Shells are ABS, nylon, or rubber-coated nylon. Lighted packs leave a charge indicator on the side or the face. The interface follows Makita tools. Cell counts run from 5 to 20.",
      "tag.factory": "Source factory",
      "tag.custom": "Custom builds",
      "tag.export": "Export supply",
      "tag.quality": "Quality held",
      "s1.title": "Normal ABS lighting",
      "s1.note": "牧田普通款",
      "s2.title": "ABS side light",
      "s2.note": "牧田侧灯款",
      "s3.title": "Normal nylon",
      "s3.note": "牧田尼龙普通款",
      "s4.title": "Nylon side light",
      "s4.note": "尼龙包胶侧灯款",
      "s5.title": "Nylon rubber-coated light",
      "s5.note": "尼龙包胶灯显款",
      "s6.title": "12V / 16.8V",
      "s6.note": "3-cell and 4-cell ABS",
      "s6.a": "12V Makita",
      "s6.b": "16.8V Makita",
      "th.cells": "Cells",
      "th.material": "Material",
      "th.size": "Size",
      "th.style": "Style",
      "n.3": "3 cells",
      "n.4": "4 cells",
      "n.5": "5 cells",
      "n.10": "10 cells",
      "n.15": "15 cells",
      "n.20": "20 cells",
      "mat.nylon": "Nylon",
      "tools.title": "Fits these tools",
      "tools.body": "Full-size chainsaws, hedge trimmers, lawn mowers, blowers, tillers, pressure washers, electric shears, lawn mowers, drills, and impact wrenches.",
      "tool.saw": "Chainsaw",
      "tool.hedge": "Hedge trimmer",
      "tool.mower": "Lawn mower",
      "tool.blower": "Blower",
      "tool.tiller": "Tiller",
      "tool.wash": "Washer",
      "tool.shear": "Shears",
      "tool.drill": "Drill",
      "tool.wrench": "Impact wrench",
      "img.robots": "A clear-shell battery pack on a line, between robot arms",
      "plant.title": "Yongkang and Henan",
      "plant.p1": "Founded in 2020 to build high-rate lithium packs, from cell matching through to the finished system. Production runs in Yongkang, Zhejiang and Pingdingshan, Henan: 1.5 GWh a year, and more than ten new products a year. Customers are in Shenzhen, Guangzhou, Quanzhou, Ningbo, Hangzhou, Shanghai, Xiamen, and the China Foreign Trade Centre. Packs ship to the United States, Germany, Italy, Spain, the United Kingdom, Poland, Russia, Turkey, and other countries. More than 20 products sell in Europe, the US, and Australia, across 80-plus countries. The company serves 100-plus foreign-trade firms and works with 200-plus trading companies and cross-border sellers. It also does OEM and ODM for garden tools, and supplies Zhejiang ITOP.",
      "plant.p2": "The company holds core patents on pack assembly, covering BMS optimisation, modular structure, and its own triple-shield battery management system. It is certified to ISO 9001:2015. Packs are built to IEC 62133, UN38.3, CE, and RoHS. Next is a CNAS-accredited lab, and a deeper intelligent BMS.",
      "img.aerial": "Aerial view of the plant, with workshops, a rail line, and a car park",
      "img.wh": "Finished-goods warehouse, cartons on blue racking",
      "img.line": "An operator testing packs beside the assembly line",
      "img.lab": "Test lab with white benches and instruments",
      "certs.title": "Tests before they leave",
      "certs.sub": "Each pack is checked against the job it will do, not against the minimum line. Reports include UN38.3, a material safety data sheet, and a sea-freight classification.",
      "cert.iso": "ISO 9001:2015 quality system",
      "cert.drop": "1.2 m drop test",
      "years.title": "Six years of work",
      "y.next": "Next 5 years",
      "y.2020": "Founded in Yongkang, Zhejiang.",
      "y.2021": "The global lithium power-tool market reached USD 14.1 billion, and cordless tools kept growing. A core team was formed across cell process, BMS algorithms, and mechanical design. Work focused on 18650 cells, across several series and models.",
      "y.2022": "A second-generation top-shell process, standardised modules, and higher output. MSDS, UN38.3, CE, and IEC 62133 reports in hand. Cross-border, ODM, and OEM work began.",
      "y.2023": "A second-generation BMS, with more layers of protection. ODM supply into domestic power-tool brands, and ongoing work with tool makers in China and abroad.",
      "y.2024": "21700 tool packs, and high-capacity backpack potting packs. 18650 and 21700 running side by side.",
      "y.2025": "ISO 9001 in place, and new models still opening. A Henan plant for about 1 GWh of lithium top-shell packs a year. Yongkang and Henan producing together.",
      "y.nextp": "Solid-state pack development, a push toward the national “little giant” designation, and a second life for packs in energy storage.",
      "footer": "Yongkang Yishier Industry and Trade Co., Ltd. · EASILER. Plants in Yongkang, Zhejiang and Pingdingshan, Henan. The brochure prints no public phone or email. Specifications are confirmed with the buyer."
    }
  };

  var KEY = "easiler-lang";

  function known(id) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].id === id) return LANGUAGES[i];
    }
    return null;
  }

  function text(lang, key) {
    var pack = STR[lang] || STR.zh;
    if (pack[key] != null) return pack[key];
    return STR.zh[key];
  }

  function apply(lang) {
    var meta = known(lang) || LANGUAGES[0];
    lang = meta.id;
    document.documentElement.lang = meta.htmlLang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var value = text(lang, key);
      if (value != null) nodes[i].textContent = value;
    }
    var attrs = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrs.length; j++) {
      var pairs = attrs[j].getAttribute("data-i18n-attr").split(/\s+/);
      for (var k = 0; k < pairs.length; k++) {
        var bits = pairs[k].split(":");
        if (bits.length < 2) continue;
        var v = text(lang, bits.slice(1).join(":"));
        if (v != null) attrs[j].setAttribute(bits[0], v);
      }
    }
    document.title = text(lang, "meta.title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", text(lang, "meta.description"));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", text(lang, "meta.title"));
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", text(lang, "meta.description"));
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute("content", lang === "en" ? "en_US" : "zh_CN");
    var current = document.querySelector("[data-lang-current]");
    if (current) current.textContent = meta.label;
    var flag = document.querySelector("[data-lang-flag]");
    if (flag) flag.textContent = meta.flag;
    var options = document.querySelectorAll("[data-lang-id]");
    for (var n = 0; n < options.length; n++) {
      var on = options[n].getAttribute("data-lang-id") === lang;
      options[n].setAttribute("aria-selected", on ? "true" : "false");
    }
    document.documentElement.setAttribute("data-lang", lang);
  }

  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }

  function detect() {
    var q = new URLSearchParams(location.search).get("lang");
    if (known(q)) return q;
    try {
      var saved = localStorage.getItem(KEY);
      if (known(saved)) return saved;
    } catch (e) {}
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("zh") === 0) return "zh";
    if (nav.indexOf("en") === 0) return "en";
    return "zh";
  }

  function closeMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("site-menu");
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    var lang = document.documentElement.getAttribute("data-lang") || "zh";
    toggle.setAttribute("aria-label", text(lang, "nav.menuOpen"));
  }

  function closeList() {
    var btn = document.querySelector(".lang-btn");
    var list = document.querySelector(".lang-list");
    if (!btn || !list) return;
    btn.setAttribute("aria-expanded", "false");
    list.hidden = true;
  }

  function openList() {
    var btn = document.querySelector(".lang-btn");
    var list = document.querySelector(".lang-list");
    if (!btn || !list) return;
    closeMenu();
    btn.setAttribute("aria-expanded", "true");
    list.hidden = false;
  }

  function build() {
    var list = document.querySelector(".lang-list");
    if (!list) return;
    list.innerHTML = "";
    for (var i = 0; i < LANGUAGES.length; i++) {
      var lang = LANGUAGES[i];
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "option");
      button.setAttribute("data-lang-id", lang.id);
      var flag = document.createElement("span");
      flag.className = "lang-flag";
      flag.setAttribute("aria-hidden", "true");
      flag.textContent = lang.flag;
      var name = document.createElement("span");
      name.className = "lang-name";
      name.textContent = lang.label;
      button.appendChild(flag);
      button.appendChild(name);
      button.addEventListener("click", function (id) {
        return function () {
          apply(id);
          remember(id);
          closeList();
        };
      }(lang.id));
      li.appendChild(button);
      list.appendChild(li);
    }
  }

  function bind() {
    var btn = document.querySelector(".lang-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open) closeList();
      else openList();
    });
    document.addEventListener("click", function (event) {
      var root = document.querySelector("[data-lang-root]");
      if (root && !root.contains(event.target)) closeList();
      var toggle = document.querySelector(".nav-toggle");
      var panel = document.getElementById("site-menu");
      if (!toggle || !panel) return;
      if (toggle.contains(event.target) || panel.contains(event.target)) return;
      closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeList();
        closeMenu();
      }
    });
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("site-menu");
    if (toggle && panel) {
      toggle.addEventListener("click", function (event) {
        event.stopPropagation();
        var open = toggle.getAttribute("aria-expanded") === "true";
        var lang = document.documentElement.getAttribute("data-lang") || "zh";
        if (open) closeMenu();
        else {
          closeList();
          toggle.setAttribute("aria-expanded", "true");
          panel.hidden = false;
          toggle.setAttribute("aria-label", text(lang, "nav.menuClose"));
        }
      });
    }
  }

  build();
  bind();
  apply(detect());
})();
