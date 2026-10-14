/**
 * Apple/Craft 风格轻量多语言工具集与全站字典
 */

export type Lang = 'zh' | 'en';

export const getLangFromUrl = (url: URL | string): Lang => {
  const pathname = typeof url === 'string' ? url : url.pathname;
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh';
};

export const getSwitchUrl = (pathname: string): { targetLang: Lang; targetUrl: string } => {
  const isEn = pathname === '/en' || pathname.startsWith('/en/');
  if (isEn) {
    const stripped = pathname.replace(/^\/en/, '');
    return {
      targetLang: 'zh',
      targetUrl: stripped === '' ? '/' : stripped,
    };
  } else {
    const target = pathname === '/' ? '/en' : `/en${pathname}`;
    return {
      targetLang: 'en',
      targetUrl: target,
    };
  }
};

export const ui = {
  zh: {
    // 导航
    'nav.home': '首页',
    'nav.projects': '项目展示',
    'nav.services': '软件定制',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',
    'nav.ycsj': '远程刷机',
    'nav.donate': '捐赠我们',
    'nav.menu': '导航菜单',

    // Hero 首页
    'hero.title.pre': '专注于',
    'hero.title.highlight1': '数码科技',
    'hero.title.and': '与',
    'hero.title.highlight2': '创意内容',
    'hero.subtitle': '致力于移动设备工具开发与数字内容创作的创新团队，为您提供高质量、纯净、极简的软件体验。',
    'hero.btn.projects': '探索项目',
    'hero.btn.sites': '分站矩阵',

    // 区域标题
    'section.projects.title': '我们的项目作品',
    'section.projects.subtitle': '',
    'section.projects.tag': '',
    'section.projects.filter.all': '全部项目',
    'section.projects.filter.tools': '玩机工具',
    'section.projects.filter.magisk': '面具模块',
    'section.projects.filter.gadgets': '小工具',
    'section.projects.view': '访问项目',

    'section.sites.title': '我们的分站平台',
    'section.sites.subtitle': '',
    'section.sites.tag': '',

    'section.about.title': '关于领创工作室',
    'section.about.subtitle': '',
    'section.about.tag': '',
    'section.about.desc':
      '领创工作室成立于2020年，致力于为用户提供高质量的软件工具和技术解决方案。专注于移动设备工具开发、软件开发和数字内容创作。',
    'section.about.jump': '功能跳转',

    // 联系我们子页面
    'contact.meta.title': '联系我们 - 领创工作室',
    'contact.meta.desc': '联系领创工作室，获取技术支持、商务合作或其他服务。',
    'contact.tag': '',
    'contact.title': '联系我们',
    'contact.subtitle': '',
    'contact.btn.reach': '立即联系',
    'contact.copy': '复制账号',
    'contact.copied': '已复制账号',
    'contact.media.tag': '',
    'contact.media.title': '关注我们的媒体平台',
    'contact.media.subtitle': '',
    'contact.media.all': '全部平台',
    'contact.media.video': '视频平台',
    'contact.media.tech': '技术社区',
    'contact.media.social': '公众号/社群',
    'contact.groups.tag': '',
    'contact.groups.title': '加入官方交流群',
    'contact.groups.subtitle': '',
    'contact.groups.join': '一键加入',
    'contact.hours.tag': '',
    'contact.hours.title': '服务时间与响应时效',
    'contact.hours.subtitle': '',

    // 捐赠支持子页面
    'donate.meta.title': '捐赠支持 - 领创工作室',
    'donate.meta.desc': '感谢您对领创工作室的支持！您的赞助将直接用于服务器运营、开发设备与开源维护。',
    'donate.tag': '',
    'donate.title': '感谢每一份善意与支持',
    'donate.subtitle': '',
    'donate.wechat': '微信支付',
    'donate.wechat.desc': '推荐使用微信扫描赞赏码',
    'donate.alipay': '支付宝',
    'donate.alipay.desc': '支持支付宝扫码转账支持',
    'donate.download': '下载收款码',
    'donate.stats.total': '累计支持金额',
    'donate.stats.count': '支持者总数',
    'donate.stats.update': '最近更新时间',
    'donate.list.title': '支持者芳名录',
    'donate.list.subtitle': '',

    // 软件定制服务子页面
    'services.meta.title': '软件定制服务 - 领创工作室',
    'services.meta.desc': '专业的技术团队，为您量身定制高品质软件与全栈技术方案。',
    'services.tag': '',
    'services.title': '全栈软件定制开发',
    'services.subtitle': '',
    'services.workflow.tag': '',
    'services.workflow.title': '标准化敏捷交付',
    'services.workflow.subtitle': '',
    'services.why.tag': '',
    'services.why.title': '为什么选择我们',
    'services.why.subtitle': '',
    'services.faq.tag': '',
    'services.faq.title': '常见问题',
    'services.faq.subtitle': '',

    // 远程刷机子页面
    'ycsj.meta.title': '远程刷机服务 - 领创工作室',
    'ycsj.meta.desc': '专业远程玩机服务，提供 Root、救砖、解BL锁、面具模块定制等一站式技术支持。',
    'ycsj.tag': '',
    'ycsj.title': '一站式专业远程玩机服务',
    'ycsj.subtitle': '',
    'ycsj.features.tag': '',
    'ycsj.features.title': '为什么选择领创远程刷机',
    'ycsj.features.subtitle': '',
    'ycsj.steps.tag': '',
    'ycsj.steps.title': '简单四步 轻松搞定',
    'ycsj.steps.subtitle': '',

    // 悬浮与控制
    'quick.contact': '联系我们',
    'quick.services': '软件定制',
    'quick.ycsj': '远程刷机',

    // 页脚
    'footer.rights': '保留所有权利',
    'footer.icp': '辽ICP备2025056705号-1',
    'footer.police': '辽公网安备21122402000219号',
    'footer.sitemap': '网站地图',

    // 右键菜单
    'cm.copy': '复制选中文字',
    'cm.search': '搜索选中内容',
    'cm.open': '打开链接',
    'cm.home': '返回首页',
    'cm.projects': '项目作品',
    'cm.services': '软件定制服务',
    'cm.ycsj': '远程刷机',
    'cm.contact': '联系我们',
    'cm.theme': '切换深浅外观',
    'cm.lang': '切换语言',
    'cm.copyUrl': '复制当前网址',
    'cm.reload': '刷新页面',
    'cm.top': '回到顶部',
  },
  en: {
    // 导航
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.ycsj': 'Flash Tool',
    'nav.donate': 'Donate',
    'nav.menu': 'Navigation Menu',

    // Hero 首页
    'hero.title.pre': 'Focusing on ',
    'hero.title.highlight1': 'Digital Tech',
    'hero.title.and': ' & ',
    'hero.title.highlight2': 'Creative Content',
    'hero.subtitle':
      'An innovative team dedicated to mobile device tool development and digital content creation, delivering refined and minimalist software experiences.',
    'hero.btn.projects': 'Explore Projects',
    'hero.btn.sites': 'Our Platforms',

    // 区域标题
    'section.projects.title': 'Our Projects',
    'section.projects.subtitle': '',
    'section.projects.tag': '',
    'section.projects.filter.all': 'All',
    'section.projects.filter.tools': 'Tools',
    'section.projects.filter.magisk': 'Magisk',
    'section.projects.filter.gadgets': 'Gadgets',
    'section.projects.view': 'Visit Project',

    'section.sites.title': 'Platform Matrix',
    'section.sites.subtitle': '',
    'section.sites.tag': '',

    'section.about.title': 'About Studio',
    'section.about.subtitle': '',
    'section.about.tag': '',
    'section.about.desc':
      'Founded in 2020, Lead And Create Studio (LACS) provides premier utility software tools, mobile systems solutions, and creative multimedia experiences.',
    'section.about.jump': 'Quick Navigation',

    // 联系我们子页面
    'contact.meta.title': 'Contact Us - LACS',
    'contact.meta.desc':
      'Get in touch with Lead And Create Studio for technical support, business cooperation, or inquiries.',
    'contact.tag': '',
    'contact.title': 'Get In Touch',
    'contact.subtitle': '',
    'contact.btn.reach': 'Contact Now',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied to clipboard',
    'contact.media.tag': '',
    'contact.media.title': 'Follow Our Social Channels',
    'contact.media.subtitle': '',
    'contact.media.all': 'All Platforms',
    'contact.media.video': 'Video',
    'contact.media.tech': 'Tech Community',
    'contact.media.social': 'Social Media',
    'contact.groups.tag': '',
    'contact.groups.title': 'Join Our Official Communities',
    'contact.groups.subtitle': '',
    'contact.groups.join': 'Join Group',
    'contact.hours.tag': '',
    'contact.hours.title': 'Service Hours & SLA',
    'contact.hours.subtitle': '',

    // 捐赠支持子页面
    'donate.meta.title': 'Donate & Sponsor - LACS',
    'donate.meta.desc':
      'Thank you for supporting Lead And Create Studio! Your donation fuels our servers and open source projects.',
    'donate.tag': '',
    'donate.title': 'Gratitude for Every Support',
    'donate.subtitle': '',
    'donate.wechat': 'WeChat Pay',
    'donate.wechat.desc': 'Scan with WeChat Pay QR Code',
    'donate.alipay': 'Alipay',
    'donate.alipay.desc': 'Scan with Alipay QR Code',
    'donate.download': 'Download QR',
    'donate.stats.total': 'Total Donations',
    'donate.stats.count': 'Supporters',
    'donate.stats.update': 'Last Updated',
    'donate.list.title': 'Hall of Supporters',
    'donate.list.subtitle': '',

    // 软件定制服务子页面
    'services.meta.title': 'Custom Software Development - LACS',
    'services.meta.desc':
      'Professional development team building bespoke high-performance software solutions for your vision.',
    'services.tag': '',
    'services.title': 'Full-Stack Software Development',
    'services.subtitle': '',
    'services.workflow.tag': '',
    'services.workflow.title': 'Standardized Delivery Process',
    'services.workflow.subtitle': '',
    'services.why.tag': '',
    'services.why.title': 'Why Partner With Us',
    'services.why.subtitle': '',
    'services.faq.tag': '',
    'services.faq.title': 'Frequently Asked Questions',
    'services.faq.subtitle': '',

    // 远程刷机子页面
    'ycsj.meta.title': 'Remote Device Flashing Service - LACS',
    'ycsj.meta.desc': 'Professional remote geek services: Rooting, Unbricking, Bootloader Unlock, and Magisk modules.',
    'ycsj.tag': '',
    'ycsj.title': 'One-Stop Remote Device Services',
    'ycsj.subtitle': '',
    'ycsj.features.tag': '',
    'ycsj.features.title': 'Why Choose LACS Services',
    'ycsj.features.subtitle': '',
    'ycsj.steps.tag': '',
    'ycsj.steps.title': 'Four Simple Steps',
    'ycsj.steps.subtitle': '',

    // 悬浮与控制
    'quick.contact': 'Contact Us',
    'quick.services': 'Custom Dev',
    'quick.ycsj': 'Remote Flash',

    // 页脚
    'footer.rights': 'All Rights Reserved',
    'footer.icp': 'Liao ICP 2025056705-1',
    'footer.police': 'Liao Public Security 21122402000219',
    'footer.sitemap': 'Sitemap',

    // 右键菜单
    'cm.copy': 'Copy Selected Text',
    'cm.search': 'Search Selection',
    'cm.open': 'Open Link',
    'cm.home': 'Home',
    'cm.projects': 'Projects',
    'cm.services': 'Services',
    'cm.ycsj': 'Remote Flash',
    'cm.contact': 'Contact Us',
    'cm.theme': 'Toggle Theme',
    'cm.lang': 'Switch Language',
    'cm.copyUrl': 'Copy Page URL',
    'cm.reload': 'Reload Page',
    'cm.top': 'Back to Top',
  },
};

export const useTranslations = (lang: Lang) => {
  return (key: keyof (typeof ui)['zh']) => {
    return ui[lang]?.[key] || ui['zh'][key] || key;
  };
};
