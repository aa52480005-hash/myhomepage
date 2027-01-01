import { StoreConfig, PopupItem } from '@/types/store';

export type StoreLocale = 'ko' | 'en' | 'ja' | 'zh';

export const LOCALE_STORAGE_KEY = 'nakwon_store_locale_v1';

export const LOCALE_OPTIONS: {
  code: StoreLocale;
  shortLabel: string;
  nativeLabel: string;
}[] = [
  { code: 'ko', shortLabel: 'KR', nativeLabel: '한국어' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'ja', shortLabel: 'JP', nativeLabel: '日本語' },
  { code: 'zh', shortLabel: 'CN', nativeLabel: '中文' },
];

export interface StoreUiCopy {
  login: string;
  signup: string;
  editProfile: string;
  logout: string;
  loggedOutToast: string;
  vipBenefitCta: string;
  deliveryBadge: string;
  deliveryTitle: string;
  deliverySubtitle: string;
  addToCart: string;
  buyNow: string;
  soldOut: string;
  outOfStock: string;
  cartTitle: string;
  cartEmptyTitle: string;
  cartEmptySubtitle: string;
  cartTotalLabel: string;
  cartOrderAll: (count: number) => string;
  cartFloatingTitle: string;
  cartFloatingSub: string;
  cartAddedToast: (name: string) => string;
  currencySuffix: string;
  footerCompanyLabel: string;
  footerCeoLabel: string;
  footerBizNoLabel: string;
  footerCsTitle: string;
  footerAdminLink: string;
  popupSoundOn: string;
  popupSoundOff: string;
  popupHideToday: string;
  popupClose: string;
  checkoutBrandSub: string;
  checkoutTitle: string;
  checkoutCartTitle: string;
  checkoutOptionHeading: string;
  checkoutNameLabel: string;
  checkoutNamePlaceholder: string;
  checkoutPhoneLabel: string;
  checkoutLookupBtn: string;
  checkoutAddressLabel: string;
  checkoutAddressPlaceholder: string;
  checkoutMemoLabel: string;
  checkoutMemoPlaceholder: string;
  checkoutQuickMemos: string[];
  checkoutMarketingConsent: string;
  checkoutSubtotalLabel: string;
  checkoutFinalLabel: string;
  checkoutSubmitTest: (amount: string) => string;
  checkoutSubmitPay: (amount: string) => string;
  blueRibbonEyebrow: string;
  blueRibbonTitle: string;
  blueRibbonDesc: string;
  blueRibbonYears: { year: string; caption: string }[];
  blueRibbonNote: string;
}

export const UI_COPY: Record<StoreLocale, StoreUiCopy> = {
  ko: {
    login: '로그인',
    signup: '회원가입',
    editProfile: '정보수정',
    logout: '로그아웃',
    loggedOutToast: '로그아웃되었습니다.',
    vipBenefitCta: '프라이빗 단골 혜택 받기',
    deliveryBadge: 'NATIONWIDE DELIVERY',
    deliveryTitle: '전국 택배 메뉴',
    deliverySubtitle:
      '안성 낙원게장의 대표 게장을 신선 포장으로 집까지 보내드립니다. 장바구니에 담거나 바로 구매하실 수 있습니다.',
    addToCart: '장바구니 담기',
    buyNow: '구매하기',
    soldOut: '품절',
    outOfStock: '일시품절',
    cartTitle: '장바구니',
    cartEmptyTitle: '장바구니가 비어 있습니다.',
    cartEmptySubtitle: '마음에 드는 상품을 담아 한 번에 주문해 보세요!',
    cartTotalLabel: '총 결제 예정 금액',
    cartOrderAll: (count) => `총 ${count}개 상품 한 번에 주문하기 →`,
    cartFloatingTitle: '장바구니에 상품이 담겨 있어요',
    cartFloatingSub: '눌러서 바로 결제 & 포인트·쿠폰 적용',
    cartAddedToast: (name) => `🛒 [${name}] 장바구니에 담겼습니다.`,
    currencySuffix: '원',
    footerCompanyLabel: '상호명',
    footerCeoLabel: '대표자',
    footerBizNoLabel: '사업자등록번호',
    footerCsTitle: '고객센터 / 주문문의',
    footerAdminLink: '스토어 관리',
    popupSoundOn: '소리 켜기',
    popupSoundOff: '음소거',
    popupHideToday: '오늘 하루 보지 않기',
    popupClose: '닫기',
    checkoutBrandSub: '안전결제',
    checkoutTitle: '주문 / 결제하기',
    checkoutCartTitle: '장바구니 통합 주문 / 결제',
    checkoutOptionHeading: '사이즈 · 수량 옵션 선택',
    checkoutNameLabel: '주문자 성함 *',
    checkoutNamePlaceholder: '홍길동',
    checkoutPhoneLabel: '휴대폰 번호 *',
    checkoutLookupBtn: '혜택조회',
    checkoutAddressLabel: '배송지 주소',
    checkoutAddressPlaceholder: '예: 서울시 성동구 연무장길 42 (매장 픽업 시 비워두세요)',
    checkoutMemoLabel: '배송 · 매장 요청사항',
    checkoutMemoPlaceholder: '요청사항을 선택하거나 직접 입력하세요',
    checkoutQuickMemos: [
      '문 앞에 놓아주세요',
      '배송 전 연락 바랍니다',
      '부재 시 경비실에 맡겨주세요',
      '택배함에 넣어주세요',
    ],
    checkoutMarketingConsent: '단골 재구매 할인쿠폰 및 주문 알림 문자 받기 (권장)',
    checkoutSubtotalLabel: '상품 금액',
    checkoutFinalLabel: '최종 결제 금액',
    checkoutSubmitTest: (amount) => `${amount}원 주문하기 (체험 결제 모드)`,
    checkoutSubmitPay: (amount) => `${amount}원 결제하기`,
    blueRibbonEyebrow: 'BLUE RIBBON SURVEY · 3년 연속 수록',
    blueRibbonTitle: '블루리본 서베이 3년 연속 선정,\n정직한 손맛이 빚어낸 안성 낙원게장의 기준',
    blueRibbonDesc:
      '대한민국 최초의 레스토랑 평가서 「블루리본 서베이」에 2024년, 2025년에 이어 2026년까지 3년 연속 선정되었습니다. 요란한 유행보다 우리 땅의 재료, 갓 도정한 안성쌀, 하루 두 번 짓는 밑반찬의 본질을 지켜온 시간이 만든 값진 기록입니다.',
    blueRibbonYears: [
      { year: '2024', caption: '블루리본 서베이 선정' },
      { year: '2025', caption: '블루리본 서베이 수록' },
      { year: '2026', caption: '3년 연속 선정' },
    ],
    blueRibbonNote: '전국 미식가와 독자 평가로 선정되는 대한민국 대표 맛집 가이드',
  },
  en: {
    login: 'Log in',
    signup: 'Sign up',
    editProfile: 'Profile',
    logout: 'Log out',
    loggedOutToast: 'You have been logged out.',
    vipBenefitCta: 'Join VIP Rewards',
    deliveryBadge: 'NATIONWIDE DELIVERY',
    deliveryTitle: 'Nationwide Delivery Menu',
    deliverySubtitle:
      'Signature marinated crabs from Anseong Nakwon Gejang, chilled and delivered fresh across Korea. Add to cart or order directly.',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    soldOut: 'Sold Out',
    outOfStock: 'Out of Stock',
    cartTitle: 'Cart',
    cartEmptyTitle: 'Your cart is empty.',
    cartEmptySubtitle: 'Add your favorite marinated crabs and order all at once!',
    cartTotalLabel: 'Estimated Total',
    cartOrderAll: (count) => `Order All ${count} Item(s) →`,
    cartFloatingTitle: 'Items in your cart',
    cartFloatingSub: 'Tap to checkout & apply rewards',
    cartAddedToast: (name) => `🛒 Added [${name}] to cart.`,
    currencySuffix: ' KRW',
    footerCompanyLabel: 'Store',
    footerCeoLabel: 'Owner',
    footerBizNoLabel: 'Business Reg.',
    footerCsTitle: 'Customer Service & Orders',
    footerAdminLink: 'Store Admin',
    popupSoundOn: 'Sound On',
    popupSoundOff: 'Mute',
    popupHideToday: 'Hide for today',
    popupClose: 'Close',
    checkoutBrandSub: 'Secure Checkout',
    checkoutTitle: 'Order & Checkout',
    checkoutCartTitle: 'Cart Checkout',
    checkoutOptionHeading: 'Select Size & Quantity',
    checkoutNameLabel: 'Full Name *',
    checkoutNamePlaceholder: 'John Doe',
    checkoutPhoneLabel: 'Mobile Phone *',
    checkoutLookupBtn: 'Rewards',
    checkoutAddressLabel: 'Delivery Address (Korea)',
    checkoutAddressPlaceholder: 'Leave blank for in-store pickup in Anseong',
    checkoutMemoLabel: 'Delivery / Store Notes',
    checkoutMemoPlaceholder: 'Select or enter any request',
    checkoutQuickMemos: [
      'Leave at the front door',
      'Please call before delivery',
      'Leave at security office if absent',
      'Leave in parcel locker',
    ],
    checkoutMarketingConsent: 'Receive VIP reorder coupons & order alerts (recommended)',
    checkoutSubtotalLabel: 'Subtotal',
    checkoutFinalLabel: 'Total Payment',
    checkoutSubmitTest: (amount) => `Place Order · ₩${amount} (Test Mode)`,
    checkoutSubmitPay: (amount) => `Pay ₩${amount}`,
    blueRibbonEyebrow: 'BLUE RIBBON SURVEY · 3 CONSECUTIVE YEARS',
    blueRibbonTitle: 'Selected by Blue Ribbon Survey for 3 Straight Years,\nAnseong Nakwon Gejang’s Standard of Honesty',
    blueRibbonDesc:
      'Honored in Korea’s first and most prestigious dining guide, the Blue Ribbon Survey, for three consecutive years—2024, 2025, and 2026. This recognition celebrates our quiet dedication to local Korean ingredients, freshly milled Anseong rice, and seasonal banchan made twice daily.',
    blueRibbonYears: [
      { year: '2024', caption: 'Selected' },
      { year: '2025', caption: 'Listed' },
      { year: '2026', caption: '3rd Straight Year' },
    ],
    blueRibbonNote: 'Korea’s premier dining guide selected by gourmets & readers nationwide',
  },
  ja: {
    login: 'ログイン',
    signup: '会員登録',
    editProfile: '会員情報',
    logout: 'ログアウト',
    loggedOutToast: 'ログアウトしました。',
    vipBenefitCta: '常連特典を受け取る',
    deliveryBadge: 'NATIONWIDE DELIVERY',
    deliveryTitle: '全国宅配メニュー',
    deliverySubtitle:
      '安城・楽園ケジャンの看板ケジャンを冷蔵便で韓国全国へお届けします。カートに追加または今すぐご注文いただけます。',
    addToCart: 'カートに入れる',
    buyNow: '今すぐ購入',
    soldOut: '売り切れ',
    outOfStock: '一時品切れ',
    cartTitle: 'カート',
    cartEmptyTitle: 'カートは空です。',
    cartEmptySubtitle: 'お好みの商品をカートに入れてまとめてご注文ください。',
    cartTotalLabel: 'お支払い予定金額',
    cartOrderAll: (count) => `合計${count}点をまとめて注文 →`,
    cartFloatingTitle: 'カートに商品が入っています',
    cartFloatingSub: 'タップして決済・ポイント／クーポン適用',
    cartAddedToast: (name) => `🛒 [${name}] をカートに入れました。`,
    currencySuffix: 'ウォン',
    footerCompanyLabel: '屋号',
    footerCeoLabel: '代表者',
    footerBizNoLabel: '事業者番号',
    footerCsTitle: 'お問い合わせ・ご注文',
    footerAdminLink: '店舗管理',
    popupSoundOn: '音声オン',
    popupSoundOff: 'ミュート',
    popupHideToday: '今日は表示しない',
    popupClose: '閉じる',
    checkoutBrandSub: '安全決済',
    checkoutTitle: 'ご注文・お支払い',
    checkoutCartTitle: 'カートまとめて注文・お支払い',
    checkoutOptionHeading: 'サイズ・数量オプション選択',
    checkoutNameLabel: 'ご注文者名 *',
    checkoutNamePlaceholder: '山田 太郎',
    checkoutPhoneLabel: '携帯番号 *',
    checkoutLookupBtn: '特典照会',
    checkoutAddressLabel: 'お届け先住所（韓国国内）',
    checkoutAddressPlaceholder: '例：ソウル市〜（店舗受取の場合は空欄）',
    checkoutMemoLabel: '配送・店舗へのご要望',
    checkoutMemoPlaceholder: 'ご要望を選択または入力してください',
    checkoutQuickMemos: [
      '玄関前に置いてください',
      '配達前にご連絡ください',
      '不在時は管理室へお預けください',
      '宅配ボックスへ入れてください',
    ],
    checkoutMarketingConsent: '常連割引クーポン・注文通知を受け取る（推奨）',
    checkoutSubtotalLabel: '商品金額',
    checkoutFinalLabel: '最終お支払い金額',
    checkoutSubmitTest: (amount) => `${amount}ウォン 注文する（テスト決済）`,
    checkoutSubmitPay: (amount) => `${amount}ウォン 決済する`,
    blueRibbonEyebrow: 'BLUE RIBBON SURVEY · 3年連続収録',
    blueRibbonTitle: 'ブルーリボンサーベイ3年連続選定、\n誠実な手味が築いた安城・楽園ケジャンの基準',
    blueRibbonDesc:
      '韓国初のレストランガイド「ブルーリボンサーベイ」に2024年・2025年に続き2026年まで3年連続で選出されました。流行を追うのではなく、国産食材・精米したての安城米・1日2回仕立てるおかずの本質を守り続けた歳月の証です。',
    blueRibbonYears: [
      { year: '2024', caption: 'ブルーリボン選定' },
      { year: '2025', caption: 'ブルーリボン収録' },
      { year: '2026', caption: '3年連続選定' },
    ],
    blueRibbonNote: '全国の美食家と読者の評価で選ばれる韓国を代表するグルメガイド',
  },
  zh: {
    login: '登录',
    signup: '注册',
    editProfile: '修改资料',
    logout: '退出',
    loggedOutToast: '已安全退出登录。',
    vipBenefitCta: '领取常客专属福利',
    deliveryBadge: 'NATIONWIDE DELIVERY',
    deliveryTitle: '韩国全国冷链宅配',
    deliverySubtitle:
      '安城乐园酱蟹招牌酱蟹与辣蟹，冰袋冷链保鲜直送韩国全境。可加入购物车或直接下单。',
    addToCart: '加入购物车',
    buyNow: '立即购买',
    soldOut: '已售罄',
    outOfStock: '暂时缺货',
    cartTitle: '购物车',
    cartEmptyTitle: '购物车还是空的。',
    cartEmptySubtitle: '挑选心仪的酱蟹加入购物车，一键结算！',
    cartTotalLabel: '预计支付总额',
    cartOrderAll: (count) => `共 ${count} 件商品一起下单 →`,
    cartFloatingTitle: '购物车内已有商品',
    cartFloatingSub: '点击立即结算并享受积分与优惠券',
    cartAddedToast: (name) => `🛒 已将 [${name}] 加入购物车。`,
    currencySuffix: '韩元',
    footerCompanyLabel: '店名',
    footerCeoLabel: '代表人',
    footerBizNoLabel: '营业执照号',
    footerCsTitle: '客服与订购咨询',
    footerAdminLink: '店铺管理',
    popupSoundOn: '开启声音',
    popupSoundOff: '静音',
    popupHideToday: '今日不再显示',
    popupClose: '关闭',
    checkoutBrandSub: '安全结算',
    checkoutTitle: '订单 / 结算',
    checkoutCartTitle: '购物车合并结算',
    checkoutOptionHeading: '选择规格与数量',
    checkoutNameLabel: '订购人姓名 *',
    checkoutNamePlaceholder: '张三',
    checkoutPhoneLabel: '手机号码 *',
    checkoutLookupBtn: '查询福利',
    checkoutAddressLabel: '收货地址（韩国境内）',
    checkoutAddressPlaceholder: '如到安城门店自取可留空',
    checkoutMemoLabel: '配送 / 门店备注',
    checkoutMemoPlaceholder: '请选择或输入您的需求',
    checkoutQuickMemos: [
      '请放在门前',
      '配送前请提前联系',
      '不在时请寄放门卫室',
      '请放入快递柜',
    ],
    checkoutMarketingConsent: '接收常客复购优惠券及订单短信通知（推荐）',
    checkoutSubtotalLabel: '商品金额',
    checkoutFinalLabel: '最终支付金额',
    checkoutSubmitTest: (amount) => `提交订单 · ${amount}韩元（体验模式）`,
    checkoutSubmitPay: (amount) => `立即支付 ${amount}韩元`,
    blueRibbonEyebrow: 'BLUE RIBBON SURVEY · 连续3年入选',
    blueRibbonTitle: '连续3年入选韩国蓝丝带美食指南，\n安城乐园酱蟹始终如一的匠心标准',
    blueRibbonDesc:
      '继2024年、2025年之后，2026年再次荣登韩国权威美食指南《蓝丝带美食指南（Blue Ribbon Survey）》，实现连续三年入选。不追逐浮华潮流，坚守本土好食材、现碾安城米与每日两次现做小菜的时光，成就了这份珍贵认可。',
    blueRibbonYears: [
      { year: '2024', caption: '蓝丝带入选' },
      { year: '2025', caption: '蓝丝带收录' },
      { year: '2026', caption: '连续3年入选' },
    ],
    blueRibbonNote: '由韩国全境美食家与读者共同评选的权威餐厅指南',
  },
};

export function localizePopupItem(popup: PopupItem, locale: StoreLocale): PopupItem {
  if (locale === 'ko') return popup;
  if (popup.id !== 'pop-1') return popup;

  if (locale === 'en') {
    return {
      ...popup,
      badge: 'Nationwide Delivery · Orders',
      title: 'Nakwon Gejang — Honest Anseong Table Delivered Fresh',
      content:
        'Order easily online, by phone (010-4329-4800 / 031-676-8500), or KakaoTalk ID (nakwon4800).\nBank: IBK 357-058134-01-037 (Jang Han-mi)',
      button_text: 'Explore Signature Crabs & Menu',
    };
  }
  if (locale === 'ja') {
    return {
      ...popup,
      badge: '韓国全国宅配・ご注文案内',
      title: '楽園ケジャン、安城の誠実な一膳をご自宅へ！',
      content:
        'お電話（010-4329-4800 / 031-676-8500）またはカカオトークID（nakwon4800）でもお気軽にご注文・ご相談いただけます。\n振込先：企業銀行(IBK) 357-058134-01-037（チャン・ハンミ）',
      button_text: '看板ケジャン・お品書きを見る',
    };
  }
  return {
    ...popup,
    badge: '韩国全境宅配 · 订购指南',
    title: '乐园酱蟹，将安城诚意一桌鲜直送到家！',
    content:
      '支持官网下单、电话（010-4329-4800 / 031-676-8500）或 KakaoTalk（ID: nakwon4800）便捷订购咨询。\n转账账户：企业银行 IBK 357-058134-01-037（张韩美）',
    button_text: '查看招牌酱蟹与菜单',
  };
}

export function localizeStoreConfig(config: StoreConfig, locale: StoreLocale): StoreConfig {
  if (locale === 'ko') return config;

  if (locale === 'en') {
    return {
      ...config,
      brand: {
        ...config.brand,
        name: 'Nakwon Gejang',
        slogan: 'Hearts. Regions. Food. Resemble. Reach. Hold. — 3 Generations in Anseong Since 2011',
        category: 'ANSEONG GEJANG HOUSE · SINCE 2011',
        heroBadge: 'Nationwide Korea Delivery · 3 Generations of Handcraft Since Nov 2011',
        heroTitle: 'Hearts. Regions. Food.\nResemble. Reach. Hold.',
        heroSubtitle:
          'A gifted grandmother, a mother uncompromising on ingredients, and a daughter carrying their craft—\nserving freshly milled Anseong rice and seasonal side dishes made twice daily.',
        ctaText: 'View Menu & Delivery',
        navLabels: {
          products: 'Menu',
          usp: 'Our Craft',
          about: 'Four Windows',
          photoReviews: 'Photo Reviews',
          community: 'Community',
        },
        productSectionBadge: 'NAKWON GEJANG DINE-IN MENU',
        productSectionTitle: 'In-Store Menu · 6 Signature Dishes',
        productSectionSubtitle:
          'Served in our Anseong dining room with freshly milled Anseong rice and seasonal banchan cooked twice every day.',
      },
      dineInMenus: (config.dineInMenus || []).map((m) => {
        const map: Record<
          string,
          {
            badge: string;
            servingNote: string;
            name: string;
            description: string;
            priceTiers: { label: string; price: string }[];
          }
        > = {
          'dine-1': {
            badge: 'Signature',
            servingNote: 'Per Person',
            name: 'Soy-Marinated Blue Crab (Ganjang Gejang)',
            description:
              'Plump roe-filled blue crab aged in our house soy marinade crafted from Korean local ingredients.',
            priceTiers: [
              { label: 'Large (L)', price: '₩52,000' },
              { label: 'Medium (M)', price: '₩47,000' },
              { label: 'Small (S)', price: '₩27,000' },
            ],
          },
          'dine-2': {
            badge: 'Popular',
            servingNote: 'Per Person',
            name: 'Spicy Marinated Blue Crab (Yangnyeom Gejang)',
            description:
              'Sweet, tender crab meat coated in our clean, house-made red chili sauce without overwhelming heat.',
            priceTiers: [{ label: '1 Serving', price: '₩32,000' }],
          },
          'dine-3': {
            badge: 'House Favorite',
            servingNote: 'Per Person',
            name: 'Soy-Marinated Stone Crab (Dolgejang)',
            description:
              'Firm, springy stone crab infused with savory soy depth—a beloved Korean rice thief.',
            priceTiers: [{ label: '1 Serving', price: '₩17,000' }],
          },
          'dine-4': {
            badge: 'Classic Table',
            servingNote: 'Per Person',
            name: 'Barley-Aged Dried Yellow Croaker (Borigulbi)',
            description:
              'Savory, richly aged yellow croaker grilled to perfection, paired with freshly cooked Anseong rice.',
            priceTiers: [{ label: '1 Serving', price: '₩29,000' }],
          },
          'dine-5': {
            badge: 'Hot Pot',
            servingNote: 'For 2–4 Guests',
            name: 'Spicy Blue Crab Stew (Kkotgetang)',
            description:
              'Refreshing, deep-flavored crab broth simmered with fresh blue crab and aromatic water parsley.',
            priceTiers: [
              { label: '2 Guests (S)', price: '₩65,000' },
              { label: '3 Guests (M)', price: '₩80,000' },
              { label: '4 Guests (L)', price: '₩90,000' },
            ],
          },
          'dine-6': {
            badge: 'Specialty',
            servingNote: 'For 2–4 Guests',
            name: 'Braised Spicy Blue Crab (Kkotge Beombeok)',
            description:
              'Generous blue crab tossed with crisp vegetables in our rich signature spicy seasoning.',
            priceTiers: [
              { label: '2 Guests (S)', price: '₩65,000' },
              { label: '3 Guests (M)', price: '₩80,000' },
              { label: '4 Guests (L)', price: '₩90,000' },
            ],
          },
        };
        const hit = map[m.id];
        return hit ? { ...m, ...hit } : m;
      }),
      products: config.products.map((p) => {
        if (p.id === 'prod-nw1-m') {
          return {
            ...p,
            badge: 'Gift & Hosting',
            categoryTag: 'Delivery',
            name: 'Soy Blue Crab (Medium)',
            summary: 'Generous medium size · Min. 2 crabs · Aged in our signature house soy marinade',
            description: 'Ideal for gifts and special gatherings. Shipped chilled across Korea.',
            optionGroups: [
              {
                id: 'medium',
                label: 'Medium',
                minOrderNote: 'Min. 2 crabs',
                choices: [
                  { id: 'm-2', label: '2 Crabs', price: 90000 },
                  { id: 'm-3', label: '3 Crabs', price: 132000 },
                  { id: 'm-4', label: '4 Crabs', price: 170000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw1-s') {
          return {
            ...p,
            badge: 'Family Value',
            categoryTag: 'Delivery',
            name: 'Soy Blue Crab (Small)',
            summary: 'Plump small size · Min. 4 crabs · Abundant value for home dining',
            description: 'Great for enjoying Nakwon Gejang generously at home. Shipped chilled across Korea.',
            optionGroups: [
              {
                id: 'small',
                label: 'Small',
                minOrderNote: 'Min. 4 crabs',
                choices: [
                  { id: 's-4', label: '4 Crabs', price: 90000 },
                  { id: 's-5', label: '5 Crabs', price: 98000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw2') {
          return {
            ...p,
            badge: 'Best Seller',
            categoryTag: 'Delivery',
            name: 'Spicy Marinated Crab',
            summary: 'Min. 2 crabs · Clean, sweet-spicy handmade seasoning',
            description: 'Freshly dressed on the day of shipping so you can savor Anseong flavor at home.',
            optionGroups: [
              {
                id: 'yangnyeom',
                label: 'Spicy Marinated Crab',
                minOrderNote: 'Min. 2 crabs',
                choices: [
                  { id: 'y-2', label: '2 Crabs', price: 62000 },
                  { id: 'y-3', label: '3 Crabs', price: 90000 },
                  { id: 'y-4', label: '4 Crabs', price: 112000 },
                  { id: 'y-5', label: '5 Crabs', price: 145000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw3') {
          return {
            ...p,
            badge: 'Value Pack',
            categoryTag: 'Delivery',
            name: 'Soy Stone Crab (Dolgejang)',
            summary: 'Large 2.2kg · Firm, flavorful stone crab aged in house soy sauce',
            description: 'Generous 2.2kg family tub chilled and delivered fresh nationwide.',
            optionGroups: [
              {
                id: 'dolgejang',
                label: 'Soy Stone Crab',
                minOrderNote: 'Large 2.2kg Pack',
                choices: [{ id: 'd-22kg', label: 'Large 2.2kg', price: 50000 }],
              },
            ],
          };
        }
        return p;
      }),
      sections: {
        ...config.sections,
        about: {
          ...config.sections.about,
          badge: 'FOUR WINDOWS · OUR STORY',
          title: 'Frames of Memory Across Time,\nThe Four Windows of Nakwon Gejang',
          description:
            'We opened four windows—not mere glass looking out, but frames connecting hearts inside and out. Rather than asking what more to add, we thought deeply about what to leave out, holding quiet sincerity in every empty space.\n\nWhat began in November 2011 in Anseong became today’s Nakwon thanks to returning guests who recognized uncompromising honesty. Carrying forward the gifted hands of my grandmother and the steadfast devotion of my mother, we continue to serve a sincere Korean table.',
          stats: [
            { label: 'In Anseong Since', value: '2011.11~' },
            { label: 'Daily Side Dishes', value: 'Twice Daily' },
            { label: 'Family Heritage', value: '3 Generations' },
          ],
        },
        usp: {
          ...config.sections.usp,
          title: 'Resemble — Nature. Seasons. Mother.',
          subtitle:
            'Every dawn and late afternoon, we keep our promise to reach the heart, the essence, and the true ingredients.',
          items: [
            {
              icon: 'Sparkles',
              title: 'Freshly Milled Anseong Rice',
              desc: 'The first spoonful of Korean dining is great rice. We source freshly milled local Anseong rice directly from the mill—naturally sweet even on its own.',
            },
            {
              icon: 'ShieldCheck',
              title: 'Balanced Korean Ingredients',
              desc: 'Truly great food never needs to shout. Through years of careful blending, we craft a marinade that lets the natural sweetness of crab shine.',
            },
            {
              icon: 'HeartHandshake',
              title: 'Seasonal Banchan Made Twice Daily',
              desc: 'Twice a day—at dawn and late afternoon—we prepare Korean dried chwinamul greens, Namhae crispy seaweed, and seasonal kimchi with care.',
            },
          ],
        },
        reviews: {
          ...config.sections.reviews,
          title: 'Stories From Guests Who Remember Nakwon',
          subtitle:
            'Heartfelt reviews from diners who visited "Four Windows" in Anseong and reorder nationwide.',
          items: [
            {
              id: 'rev-nw1',
              author: 'Kim *yeon (Regular)',
              tag: 'Soy Blue Crab Reorder',
              rating: 5,
              content:
                'Clean, never overly salty—just spooning the rich orange roe over warm rice is pure heaven. Sent a box to my parents and they loved it.',
            },
            {
              id: 'rev-nw2',
              author: 'Park *hoon',
              tag: 'Anseong Dine-In',
              rating: 5,
              content:
                'Enjoying freshly cooked Anseong rice, chwinamul, seaweed, and marinated crab while looking through the warm windows felt truly peaceful.',
            },
            {
              id: 'rev-nw3',
              author: 'Lee *mi (VIP)',
              tag: 'Holiday Gift',
              rating: 5,
              content:
                'Even the spicy marinated crab has a remarkably clean finish—just like a heritage kitchen since 2011. My go-to holiday gift every year.',
            },
          ],
        },
        photoReviews: config.sections.photoReviews
          ? {
              ...config.sections.photoReviews,
              title: 'Nakwon Gejang Photo Reviews',
              subtitle: 'Real tables shared at our Anseong dining room and customers’ homes.',
              items: [
                {
                  ...config.sections.photoReviews.items[0],
                  author: 'Kim *yeon',
                  productName: 'Soy-Marinated Blue Crab',
                  content: 'Packed edge-to-edge with glistening orange roe—unbeatable over warm rice!',
                },
                {
                  ...config.sections.photoReviews.items[1],
                  author: 'Jung *soo',
                  productName: 'Spicy Marinated Blue Crab',
                  content: 'So neat and flavorful—felt just like sitting at the Anseong dining room.',
                },
                {
                  ...config.sections.photoReviews.items[2],
                  author: 'Oh *kyung',
                  productName: 'Spicy Blue Crab Stew',
                  content: 'Rich, refreshing crab broth with fragrant water parsley—the whole family loved it.',
                },
                {
                  ...config.sections.photoReviews.items[3],
                  author: 'Han *jin (VIP)',
                  productName: 'House Seasonal Kimchi',
                  content: 'Restrained, crisp kimchi that pairs effortlessly with marinated crab.',
                },
              ],
            }
          : undefined,
        community: config.sections.community
          ? {
              ...config.sections.community,
              title: 'Tasty Communal Table',
              subtitle:
                'No boundaries—yesterday and today meet here. A warm table of conversations, essays, and shared memories.',
            }
          : undefined,
        faq: {
          ...config.sections.faq,
          title: 'Delivery · Ordering · Store Guide',
          items: [
            {
              id: 'faq-nw1',
              question: 'How can I place a delivery order or inquire?',
              answer:
                'You can order directly on this website, or contact us by phone (010-4329-4800 / 031-676-8500) or KakaoTalk ID (nakwon4800). Bank transfer: IBK 357-058134-01-037 (Jang Han-mi).',
            },
            {
              id: 'faq-nw2',
              question: 'Where is the Nakwon Gejang restaurant located?',
              answer:
                '14-4 Georimi-gil, Anseong-si, Gyeonggi-do, South Korea (경기도 안성시 거리미길 14-4). Visit our "Four Windows" dining room for freshly milled Anseong rice and twice-daily banchan.',
            },
            {
              id: 'faq-nw3',
              question: 'Are side dishes and kimchi made fresh in-house?',
              answer:
                'Yes! Twice every day—at dawn and late afternoon—we personally prepare Korean chwinamul greens, Namhae crispy seaweed, and seasonal kimchi.',
            },
          ],
        },
      },
      company: {
        ...config.company,
        companyName: 'Nakwon Gejang (낙원게장)',
        ceoName: 'Jang Han-mi',
        businessNumber: 'Pending Registration',
        address: '14-4 Georimi-gil, Anseong-si, Gyeonggi-do (경기도 안성시 거리미길 14-4)',
        hours: 'Nationwide Delivery · KakaoTalk ID: nakwon4800 · IBK 357-058134-01-037',
        instagram: 'Smart Store · Instagram (@nakwongjgj / Kakao: nakwon4800)',
      },
    };
  }

  if (locale === 'ja') {
    return {
      ...config,
      brand: {
        ...config.brand,
        name: '楽園ケジャン',
        slogan: '心を。地域を。食を。似る。届く。込める。— 2011年創業・安城三代の手味',
        category: '安城ケジャン名家 · SINCE 2011',
        heroBadge: '韓国全国宅配対応 · 2011年11月 安城で始まった三代の手味',
        heroTitle: '心を。地域を。食を。\n似る。届く。込める。',
        heroSubtitle:
          '料理上手な祖母、食材に一切妥協しない創業者の母、そのこだわりを受け継いだ娘が\n地元食材と精米したての安城米、1日2回仕立てる季節のおかずで真心を込めます。',
        ctaText: 'お品書き・宅配を見る',
        navLabels: {
          products: 'お品書き',
          usp: '楽園の本質',
          about: '四つの窓',
          photoReviews: 'フォトレビュー',
          community: 'コミュニティ',
        },
        productSectionBadge: 'NAKWON GEJANG DINE-IN MENU',
        productSectionTitle: '店内お品書き · 看板メニュー6品',
        productSectionSubtitle:
          '精米したての安城米のご飯と、1日2回手仕込みの季節のおかずを添えてご提供する安城本店のお品書きです。',
      },
      dineInMenus: (config.dineInMenus || []).map((m) => {
        const map: Record<
          string,
          {
            badge: string;
            servingNote: string;
            name: string;
            description: string;
            priceTiers: { label: string; price: string }[];
          }
        > = {
          'dine-1': {
            badge: '看板メニュー',
            servingNote: '1名様基準',
            name: 'ワタリガニのカンジャンケジャン（醤油漬け）',
            description:
              '国産素材の秘伝醤油ダレに、内子と身がぎっしり詰まったワタリガニをじっくり熟成させた看板料理。',
            priceTiers: [
              { label: '大', price: '52,000ウォン' },
              { label: '中', price: '47,000ウォン' },
              { label: '小', price: '27,000ウォン' },
            ],
          },
          'dine-2': {
            badge: '店内人気',
            servingNote: '1名様基準',
            name: 'ヤンニョムケジャン（特製辛味噌漬け）',
            description:
              'くどさのない上品な自家製ヤンニョムで、ワタリガニ本来の甘みを引き出した人気の一品。',
            priceTiers: [{ label: '1人前', price: '32,000ウォン' }],
          },
          'dine-3': {
            badge: '通の逸品',
            servingNote: '1名様基準',
            name: 'トルゲジャン（イシガニ醤油漬け）',
            description:
              '締まりの良いぷりぷりの身と奥深い醤油の旨みでご飯が進む、手頃で味わい深いトルゲジャン。',
            priceTiers: [{ label: '1人前', price: '17,000ウォン' }],
          },
          'dine-4': {
            badge: '伝統の一膳',
            servingNote: '1名様基準',
            name: 'ポリクルビ（麦熟成イシモチ焼き）',
            description:
              '旨みを凝縮させて干し上げたポリクルビを香ばしく焼き上げ、炊きたて安城米と楽しむ逸品。',
            priceTiers: [{ label: '1人前', price: '29,000ウォン' }],
          },
          'dine-5': {
            badge: '温かい鍋料理',
            servingNote: '2〜4名様',
            name: 'コッケタン（ワタリガニ鍋）',
            description:
              '新鮮なワタリガニと香り豊かなセリ、深い出汁でさっぱり旨辛に炊き上げる贅沢な鍋料理。',
            priceTiers: [
              { label: '2人前（小）', price: '65,000ウォン' },
              { label: '3人前（中）', price: '80,000ウォン' },
              { label: '4人前（大）', price: '90,000ウォン' },
            ],
          },
          'dine-6': {
            badge: '名物料理',
            servingNote: '2〜4名様',
            name: 'コッケボムボク（ワタリガニ特製旨辛和え）',
            description:
              'たっぷりのワタリガニとシャキシャキ野菜を特製ダレで絡めた、ご飯との相性抜群の名物料理。',
            priceTiers: [
              { label: '2人前（小）', price: '65,000ウォン' },
              { label: '3人前（中）', price: '80,000ウォン' },
              { label: '4人前（大）', price: '90,000ウォン' },
            ],
          },
        };
        const hit = map[m.id];
        return hit ? { ...m, ...hit } : m;
      }),
      products: config.products.map((p) => {
        if (p.id === 'prod-nw1-m') {
          return {
            ...p,
            badge: '贈答・おもてなし',
            categoryTag: '全国宅配',
            name: 'カンジャンケジャン（中サイズ）',
            summary: '食べ応えのある中サイズ · 2杯以上注文可 · 秘伝醤油で熟成した看板ケジャン',
            description: 'ご贈答や来客のおもてなしに最適。保冷パックで新鮮にお届けします。',
            optionGroups: [
              {
                id: 'medium',
                label: '中サイズ',
                minOrderNote: '2杯以上ご注文可能',
                choices: [
                  { id: 'm-2', label: '2杯', price: 90000 },
                  { id: 'm-3', label: '3杯', price: 132000 },
                  { id: 'm-4', label: '4杯', price: 170000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw1-s') {
          return {
            ...p,
            badge: 'ご家庭用おすすめ',
            categoryTag: '全国宅配',
            name: 'カンジャンケジャン（小サイズ）',
            summary: '身入り充実の小サイズ · 4杯以上注文可 · ご家族でたっぷり楽しめるお得な構成',
            description: 'ご家庭の食卓で楽園の味を存分にお楽しみいただけます。保冷便で全国発送。',
            optionGroups: [
              {
                id: 'small',
                label: '小サイズ',
                minOrderNote: '4杯以上ご注文可能',
                choices: [
                  { id: 's-4', label: '4杯', price: 90000 },
                  { id: 's-5', label: '5杯', price: 98000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw2') {
          return {
            ...p,
            badge: '宅配人気',
            categoryTag: '全国宅配',
            name: 'ヤンニョムケジャン',
            summary: '2杯以上注文可 · カニ本来の甘みを活かした上品な自家製ヤンニョム',
            description: '発送当日に丁寧に和えてお届けするため、安城本店の味をご自宅そのままに味わえます。',
            optionGroups: [
              {
                id: 'yangnyeom',
                label: 'ヤンニョムケジャン',
                minOrderNote: '2杯以上ご注文可能',
                choices: [
                  { id: 'y-2', label: '2杯', price: 62000 },
                  { id: 'y-3', label: '3杯', price: 90000 },
                  { id: 'y-4', label: '4杯', price: 112000 },
                  { id: 'y-5', label: '5杯', price: 145000 },
                ],
              },
            ],
          };
        }
        if (p.id === 'prod-nw3') {
          return {
            ...p,
            badge: 'お得パック',
            categoryTag: '全国宅配',
            name: 'トルゲジャン（イシガニ醤油漬け）',
            summary: '大サイズ 2.2kg · ぷりぷりの身と深い醤油の風味が絶品のトルゲジャン',
            description: 'ご家族皆さまで気兼ねなく楽しめるたっぷり2.2kgの大サイズを新鮮にお届けします。',
            optionGroups: [
              {
                id: 'dolgejang',
                label: 'トルゲジャン',
                minOrderNote: '大サイズ 2.2kg 単一規格',
                choices: [{ id: 'd-22kg', label: '大 2.2kg', price: 50000 }],
              },
            ],
          };
        }
        return p;
      }),
      sections: {
        ...config.sections,
        about: {
          ...config.sections.about,
          badge: '四つの窓 · OUR STORY',
          title: '時を越える記憶の額縁、\n安城・楽園ケジャンの「四つの窓」',
          description:
            '窓を設けました。単に外を見るためのガラスではなく、内と外の心を結ぶ記憶の額縁です。何を足すかよりも何を引くかを考え抜き、余白の中に数多くの真心を込めました。\n\n2011年11月、見知らぬ土地・安城で始まった食卓は、妥協のない誠実さを認めてくださったお客様の再訪によって今の「楽園」となりました。祖母の手味、母のこだわりを受け継ぎ、これからも真心の一膳をお届けします。',
          stats: [
            { label: '安城での歩み', value: '2011.11~' },
            { label: '毎日のおかず仕込み', value: '1日2回' },
            { label: '受け継ぐ手味', value: '三代の真心' },
          ],
        },
        usp: {
          ...config.sections.usp,
          title: '似る — 自然に。季節に。母に。',
          subtitle: '心に、本質に、食材に届くため、毎日早朝と夕方の仕込みを守り続けています。',
          items: [
            {
              icon: 'Sparkles',
              title: '精米したての安城米ご飯',
              desc: '韓食の最初の一口は良質なご飯から。精米所から直接仕入れる精米したての安城米は、噛むほどに自然な甘みが広がります。',
            },
            {
              icon: 'ShieldCheck',
              title: '国産食材の黄金配合',
              desc: '本当に美味しい料理は華美である必要はありません。長い歳月をかけて辿り着いた配合で、カニ本来の旨みを引き立てます。',
            },
            {
              icon: 'HeartHandshake',
              title: '1日2回仕立てる季節のおかず',
              desc: '早朝と夕方の1日2回、国産乾燥チナムル・南海産海苔のふりかけ・旬の手作りキムチを丁寧に盛り付けます。',
            },
          ],
        },
        reviews: {
          ...config.sections.reviews,
          title: '楽園を覚えてくださる常連様の声',
          subtitle: '安城本店「四つの窓」を訪れた後、全国宅配でもリピートしてくださるお客様の声です。',
          items: [
            {
              id: 'rev-nw1',
              author: 'キム*ヨン様（常連）',
              tag: 'カンジャンケジャン再購入',
              rating: 5,
              content:
                'しょっぱすぎず澄んだ味わいで、炊きたてご飯に内子をたっぷり乗せると絶品です。実家への宅配ギフトも大変喜ばれました。',
            },
            {
              id: 'rev-nw2',
              author: 'パク*フン様',
              tag: '安城本店リピーター',
              rating: 5,
              content:
                '穏やかな窓の景色を眺めながら、安城米のご飯とチナムル、海苔、ケジャンの一膳をいただくと心がほっと癒やされます。',
            },
            {
              id: 'rev-nw3',
              author: 'イ*ミ様（VIP）',
              tag: '名節ギフト',
              rating: 5,
              content:
                'ヤンニョムケジャンも刺激が強すぎず後味がすっきり。2011年から続く実力通りで、毎年の贈り物に欠かせません。',
            },
          ],
        },
        photoReviews: config.sections.photoReviews
          ? {
              ...config.sections.photoReviews,
              title: '楽園ケジャン フォトレビュー',
              subtitle: '安城本店とご家庭の食卓で撮影いただいたお客様のリアルなお写真です。',
              items: [
                {
                  ...config.sections.photoReviews.items[0],
                  author: 'キム*ヨン様',
                  productName: 'カンジャンケジャン',
                  content: 'オレンジ色の内子がぎっしり詰まっていて、炊きたてご飯との相性が最高です！',
                },
                {
                  ...config.sections.photoReviews.items[1],
                  author: 'チョン*ス様',
                  productName: 'ヤンニョムケジャン',
                  content: 'おかずまで上品で、自宅でも安城本店そのままの一膳を楽しめました。',
                },
                {
                  ...config.sections.photoReviews.items[2],
                  author: 'オ*ギョン様',
                  productName: 'コッケタン（ワタリガニ鍋）',
                  content: 'セリをたっぷり入れて煮込んだら、出汁が深くて家族全員大満足でした。',
                },
                {
                  ...config.sections.photoReviews.items[3],
                  author: 'ハン*ジン様（VIP）',
                  productName: '季節の手作りキムチ',
                  content: '過度な味付けのない澄んだキムチで、ケジャンのお供にぴったりです。',
                },
              ],
            }
          : undefined,
        community: config.sections.community
          ? {
              ...config.sections.community,
              title: 'テイスティ・コミューナルテーブル',
              subtitle:
                '境目はありません。昨日も今日もここにあります。語らいやエッセイ、物語が交わる楽園の空間です。',
            }
          : undefined,
        faq: {
          ...config.sections.faq,
          title: '全国宅配・ご注文・店舗利用案内',
          items: [
            {
              id: 'faq-nw1',
              question: '全国宅配の注文や問い合わせ方法は？',
              answer:
                '本サイトからのご注文に加え、お電話（010-4329-4800 / 031-676-8500）やカカオトークID（nakwon4800）でも承ります。口座振込：企業銀行(IBK) 357-058134-01-037（チャン・ハンミ）。',
            },
            {
              id: 'faq-nw2',
              question: '楽園ケジャン店舗の場所はどこですか？',
              answer:
                '京畿道安城市コリミキル14-4（경기도 안성시 거리미길 14-4）にございます。「四つの窓」の空間で精米したての安城米と1日2回のおかずをお楽しみいただけます。',
            },
            {
              id: 'faq-nw3',
              question: 'おかずやキムチも毎日手作りですか？',
              answer:
                'はい、早朝と夕方の1日2回、国産チナムル・南海産海苔・季節のキムチをすべて店内で丁寧に仕込んでおります。',
            },
          ],
        },
      },
      company: {
        ...config.company,
        companyName: '楽園ケジャン（낙원게장）',
        ceoName: 'チャン・ハンミ（장한미）',
        businessNumber: '登録予定',
        address: '京畿道安城市コリミキル14-4（경기도 안성시 거리미길 14-4）',
        hours: '韓国全国宅配可 · カカオID: nakwon4800 · IBK 357-058134-01-037',
        instagram: 'スマートストア · Instagram（@nakwongjgj / カカオ: nakwon4800）',
      },
    };
  }

  // Chinese (Simplified)
  return {
    ...config,
    brand: {
      ...config.brand,
      name: '乐园酱蟹',
      slogan: '以心。以乡。以食。承韵。触心。盛情。— 始于2011年安城三代手作滋味',
      category: '安城酱蟹名家 · SINCE 2011',
      heroBadge: '韩国全境冷链宅配 · 2011年11月始于安城的三代手作',
      heroTitle: '以心。以乡。以食。\n承韵。触心。盛情。',
      heroSubtitle:
        '手艺出众的外婆、对食材毫不妥协的创始人母亲、传承这份执着的女儿，\n以本土食材、现碾安城大米与每日两次现做小菜，盛满一桌诚意。',
      ctaText: '查看菜单与宅配',
      navLabels: {
        products: '菜单',
        usp: '乐园本味',
        about: '四扇窗',
        photoReviews: '晒图好评',
        community: '食客雅集',
      },
      productSectionBadge: 'NAKWON GEJANG DINE-IN MENU',
      productSectionTitle: '堂食菜单 · 6道招牌美馔',
      productSectionSubtitle:
        '安城乐园酱蟹门店堂食菜单，每份均搭配现碾安城米饭与每日两次现做的时令小菜。',
    },
    dineInMenus: (config.dineInMenus || []).map((m) => {
      const map: Record<
        string,
        {
          badge: string;
          servingNote: string;
          name: string;
          description: string;
          priceTiers: { label: string; price: string }[];
        }
      > = {
        'dine-1': {
          badge: '招牌必点',
          servingNote: '1人份',
          name: '秘制酱油梭子蟹（酱蟹）',
          description:
            '以本土食材长时间调配的秘制酱汁，精心腌制满膏满肉的优质梭子蟹，鲜甜不咸。',
          priceTiers: [
            { label: '大份', price: '52,000韩元' },
            { label: '中份', price: '47,000韩元' },
            { label: '小份', price: '27,000韩元' },
          ],
        },
        'dine-2': {
          badge: '人气热卖',
          servingNote: '1人份',
          name: '手工辣拌梭子蟹（辣蟹）',
          description:
            '不浮夸、回味清爽的秘制手工辣酱，衬托出蟹肉本身的清甜鲜嫩。',
          priceTiers: [{ label: '1人份', price: '32,000韩元' }],
        },
        'dine-3': {
          badge: '地道风味',
          servingNote: '1人份',
          name: '酱油石蟹（돌게장）',
          description:
            '肉质紧实弹牙、酱香浓郁，搭配热腾腾的白米饭令人回味无穷。',
          priceTiers: [{ label: '1人份', price: '17,000韩元' }],
        },
        'dine-4': {
          badge: '经典韩定食',
          servingNote: '1人份',
          name: '大麦熟成黄花鱼（보리굴비）',
          description:
            '咸香醇厚的大麦风干黄花鱼精心烤制，与现煮安城米饭绝配。',
          priceTiers: [{ label: '1人份', price: '29,000韩元' }],
        },
        'dine-5': {
          badge: '暖胃汤锅',
          servingNote: '2~4人份',
          name: '鲜辣梭子蟹汤（꽃게탕）',
          description:
            '新鲜梭子蟹搭配清香小芹菜与浓郁高汤，汤头鲜爽开胃、暖心暖胃。',
          priceTiers: [
            { label: '2人份（小）', price: '65,000韩元' },
            { label: '3人份（中）', price: '80,000韩元' },
            { label: '4人份（大）', price: '90,000韩元' },
          ],
        },
        'dine-6': {
          badge: '特色料理',
          servingNote: '2~4人份',
          name: '秘制香辣拌蟹锅（꽃게범벅）',
          description:
            '饱满梭子蟹与爽脆蔬菜裹满乐园特制酱汁，香气扑鼻、越吃越过瘾。',
          priceTiers: [
            { label: '2人份（小）', price: '65,000韩元' },
            { label: '3人份（中）', price: '80,000韩元' },
            { label: '4人份（大）', price: '90,000韩元' },
          ],
        },
      };
      const hit = map[m.id];
      return hit ? { ...m, ...hit } : m;
    }),
    products: config.products.map((p) => {
      if (p.id === 'prod-nw1-m') {
        return {
          ...p,
          badge: '送礼 · 宴客推荐',
          categoryTag: '全国宅配',
          name: '秘制酱油梭子蟹（中只）',
          summary: '饱满中只规格 · 2只起订 · 秘制酱油精心熟成招牌酱蟹',
          description: '适合送礼与款待贵宾，韩国全境冰袋冷链保鲜配送。',
          optionGroups: [
            {
              id: 'medium',
              label: '中只',
              minOrderNote: '2只起订',
              choices: [
                { id: 'm-2', label: '2只', price: 90000 },
                { id: 'm-3', label: '3只', price: 132000 },
                { id: 'm-4', label: '4只', price: 170000 },
              ],
            },
          ],
        };
      }
      if (p.id === 'prod-nw1-s') {
        return {
          ...p,
          badge: '家庭 · 实惠推荐',
          categoryTag: '全国宅配',
          name: '秘制酱油梭子蟹（小只）',
          summary: '紧实小只规格 · 4只起订 · 全家畅享的高性价比酱蟹',
          description: '适合日常家庭餐桌畅享安城风味，韩国全境冰袋冷链配送。',
          optionGroups: [
            {
              id: 'small',
              label: '小只',
              minOrderNote: '4只起订',
              choices: [
                { id: 's-4', label: '4只', price: 90000 },
                { id: 's-5', label: '5只', price: 98000 },
              ],
            },
          ],
        };
      }
      if (p.id === 'prod-nw2') {
        return {
          ...p,
          badge: '宅配热卖',
          categoryTag: '全国宅配',
          name: '手工辣拌梭子蟹（辣蟹）',
          summary: '2只起订 · 清爽不腻的手工辣酱激发蟹肉清甜',
          description: '发货当日新鲜现拌，让您足不出户品尝安城本店风味。',
          optionGroups: [
            {
              id: 'yangnyeom',
              label: '手工辣蟹',
              minOrderNote: '2只起订',
              choices: [
                { id: 'y-2', label: '2只', price: 62000 },
                { id: 'y-3', label: '3只', price: 90000 },
                { id: 'y-4', label: '4只', price: 112000 },
                { id: 'y-5', label: '5只', price: 145000 },
              ],
            },
          ],
        };
      }
      if (p.id === 'prod-nw3') {
        return {
          ...p,
          badge: '实惠大桶',
          categoryTag: '全国宅配',
          name: '秘制酱油石蟹（돌게장）',
          summary: '大份 2.2kg · 肉质弹牙鲜美、酱香浓郁的经典石蟹',
          description: '2.2kg 超值大份装，全家共享无负担，韩国全境冷链直送。',
          optionGroups: [
            {
              id: 'dolgejang',
              label: '酱油石蟹',
              minOrderNote: '大份 2.2kg 单一规格',
              choices: [{ id: 'd-22kg', label: '大份 2.2kg', price: 50000 }],
            },
          ],
        };
      }
      return p;
    }),
    sections: {
      ...config.sections,
      about: {
        ...config.sections.about,
        badge: '四扇窗 · OUR STORY',
        title: '跨越时光的记忆画框，\n安城乐园酱蟹的「四扇窗」',
        description:
          '我们开了四扇窗。它不只是望向室外的玻璃，更是连接内外心意的记忆之框。比起一味叠加，我们更思考如何做减法，在留白处盛满无数份真心。\n\n2011年11月在安城起步的一桌饭菜，因客人认可这份毫不妥协的诚意并频频回访，成就了今天的「乐园」。承袭外婆的好手艺与母亲的坚持，我们将继续长久守候这桌真诚滋味。',
        stats: [
          { label: '扎根安城', value: '2011.11~' },
          { label: '每日小菜现做', value: '每日2次' },
          { label: '三代传承', value: '三代匠心' },
        ],
      },
      usp: {
        ...config.sections.usp,
        title: '承韵 — 敬自然。顺四时。承母艺。',
        subtitle: '为触达心意、本味与食材本质，每日清晨与傍晚坚守如一。',
        items: [
          {
            icon: 'Sparkles',
            title: '现碾安城大米饭',
            desc: '韩餐的第一口在于好米饭。由当地碾米厂直供的现碾安城大米，细嚼之下无需配菜亦自带清甜。',
          },
          {
            icon: 'ShieldCheck',
            title: '本土食材黄金配比',
            desc: '真正的好味道无需浮夸修饰。历经多年潜心调配本土食材，只为让螃蟹本身成为主角。',
          },
          {
            icon: 'HeartHandshake',
            title: '每日两次现做时令小菜',
            desc: '每日清晨与傍晚两次现做本土干山菜、南海酥脆海苔与当季手工泡菜，鲜爽洁净。',
          },
        ],
      },
      reviews: {
        ...config.sections.reviews,
        title: '常客与乐园的暖心故事',
        subtitle: '从安城「四扇窗」门店到全境冷链复购的真实好评。',
        items: [
          {
            id: 'rev-nw1',
            author: '金*妍（常客）',
            tag: '酱蟹复购',
            rating: 5,
            content:
              '一点不死咸，鲜味非常清爽！满满蟹黄拌热米饭简直是“偷饭贼”，给父母寄了一箱他们赞不绝口。',
          },
          {
            id: 'rev-nw2',
            author: '朴*勋',
            tag: '安城门店回头客',
            rating: 5,
            content:
              '看着温暖的窗景，品尝现煮安城米饭、山菜、海苔和酱蟹套餐，整个人都放松下来了。',
          },
          {
            id: 'rev-nw3',
            author: '李*美（VIP）',
            tag: '节日礼盒',
            rating: 5,
            content:
              '不愧是2011年延续至今的手艺，连辣蟹都清爽不呛口，每逢佳节送礼都定在这里买。',
          },
        ],
      },
      photoReviews: config.sections.photoReviews
        ? {
            ...config.sections.photoReviews,
            title: '乐园酱蟹实拍好评',
            subtitle: '来自安城门店与顾客家中餐桌的真实分享。',
            items: [
              {
                ...config.sections.photoReviews.items[0],
                author: '金*妍',
                productName: '秘制酱油梭子蟹',
                content: '橙红饱满的蟹黄铺满热米饭，一口下去太满足了！',
              },
              {
                ...config.sections.photoReviews.items[1],
                author: '郑*秀',
                productName: '手工辣拌梭子蟹',
                content: '搭配小菜和泡菜都很精致，在家也吃出了安城门店的仪式感。',
              },
              {
                ...config.sections.photoReviews.items[2],
                author: '吴*京',
                productName: '鲜辣梭子蟹汤',
                content: '多放点芹菜煮开，汤头浓郁鲜甜，全家人都很满意。',
              },
              {
                ...config.sections.photoReviews.items[3],
                author: '韩*珍（VIP）',
                productName: '时令手工泡菜',
                content: '调味克制清爽，配酱蟹吃特别解腻开胃。',
              },
            ],
          }
        : undefined,
      community: config.sections.community
        ? {
            ...config.sections.community,
            title: '美味共享餐桌',
            subtitle: '不设界限，昨日与今日在此交汇——交流、随笔与故事共享的乐园空间。',
          }
        : undefined,
      faq: {
        ...config.sections.faq,
        title: '冷链宅配 · 订购 · 门店指南',
        items: [
          {
            id: 'faq-nw1',
            question: '如何订购韩国全境冷链宅配或咨询？',
            answer:
              '除官网直接下单外，也可致电（010-4329-4800 / 031-676-8500）或添加 KakaoTalk（ID: nakwon4800）咨询订购。转账账户：企业银行 IBK 357-058134-01-037（张韩美）。',
          },
          {
            id: 'faq-nw2',
            question: '乐园酱蟹门店在哪里？',
            answer:
              '位于京畿道安城市距离美路14-4（경기도 안성시 거리미길 14-4）。欢迎光临「四扇窗」门店品尝现碾安城米饭与每日两次现做的小菜套餐。',
          },
          {
            id: 'faq-nw3',
            question: '小菜和泡菜也是每天手工现做吗？',
            answer:
              '是的！乐园酱蟹每天清晨与傍晚两次手工现做本土山菜、南海酥脆海苔与当季泡菜，保证最佳口感。',
          },
        ],
      },
    },
    company: {
      ...config.company,
      companyName: '乐园酱蟹（낙원게장）',
      ceoName: '张韩美（장한미）',
      businessNumber: '待登记',
      address: '京畿道安城市距离美路14-4（경기도 안성시 거리미길 14-4）',
      hours: '韩国全境宅配 · KakaoTalk: nakwon4800 · IBK 357-058134-01-037',
      instagram: 'Smart Store · Instagram（@nakwongjgj / Kakao: nakwon4800）',
    },
  };
}
