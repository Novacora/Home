"use strict";

// Translations are drafts and require professional review before publication.
const translations = {
  pageTitle: ["NOVACORA | 先进功率封装", "NOVACORA | 先進パワー半導体パッケージ", "NOVACORA | 첨단 전력 반도체 패키징", "NOVACORA | 先進功率封裝"],
  skip: ["跳至内容", "本文へスキップ", "본문으로 건너뛰기", "跳至內容"],
  brandLabel: ["NOVACORA — 首页", "NOVACORA — ホーム", "NOVACORA — 홈", "NOVACORA — 首頁"],
  language: ["语言", "言語", "언어", "語言"],
  menuOpen: ["打开菜单", "メニューを開く", "메뉴 열기", "開啟選單"],
  menuClose: ["关闭菜单", "メニューを閉じる", "메뉴 닫기", "關閉選單"],
  navigation: ["主导航", "メインナビゲーション", "주 메뉴", "主導覽"],
  navHome: ["首页", "ホーム", "홈", "首頁"],
  navProducts: ["产品", "製品", "제품", "產品"],
  navApplications: ["应用", "用途", "응용 분야", "應用"],
  navHello: ["联系我们", "お問い合わせ", "문의", "聯絡我們"],
  heroEyebrow: ["先进功率封装", "先進パワー半導体パッケージ", "첨단 전력 반도체 패키징", "先進功率封裝"],
  heroTitle: ["由内而外，重新定义功率封装。", "パワーを、内側から新しく。", "전력 패키징을 안에서부터 새롭게.", "由內而外，重新定義功率封裝。"],
  heroText: ["新一代3D垂直功率半导体封装，将FOPLP与顶面散热相结合，面向高要求功率应用。", "次世代の3D垂直パワー半導体パッケージ。FOPLPとトップサイド冷却を組み合わせ、高い要求に応える電力用途を目指します。", "차세대 3D 수직 전력 반도체 패키징. FOPLP와 상부 냉각을 결합하여 까다로운 전력 응용을 지원합니다.", "新一代3D垂直功率半導體封裝，將FOPLP與頂面散熱相結合，面向高要求功率應用。"],
  heroCta: ["探索 FOPLP+TSC 技术 ↗", "FOPLP+TSC技術を見る ↗", "FOPLP+TSC 기술 살펴보기 ↗", "探索 FOPLP+TSC 技術 ↗"],
  contactCta: ["联系销售 →", "営業に問い合わせる →", "영업 문의 →", "聯絡銷售 →"],
  coolingLabel: ["顶面散热", "トップサイド冷却", "상부 냉각", "頂面散熱"],
  conceptLabel: ["全新架构", "新しいアーキテクチャ", "새로운 아키텍처", "全新架構"],
  challengeTag: ["行业挑战", "業界の課題", "업계의 과제", "產業挑戰"],
  challengeTitle: ["以全新架构应对更高热量与密度。", "高発熱・高密度の時代に、新しい構造を。", "더 높은 발열과 밀도를 위한 새로운 구조.", "以全新架構應對更高熱量與密度。"],
  challengeIntro: ["AI和GPU供电、无人机驱动、快速充电及无线或直流转换，都对有限空间提出更高要求。", "AI・GPU電源、ドローン駆動、急速充電、無線・DC変換は、限られた空間により高い性能を求めています。", "AI 및 GPU 전원, UAV 구동, 고속 충전, 무선 및 DC 변환은 제한된 공간에 더 많은 것을 요구합니다.", "AI和GPU供電、無人機驅動、快速充電及無線或直流轉換，都對有限空間提出更高要求。"],
  challengeCardTitle: ["分立式布局的局限", "ディスクリート構成の課題", "개별 소자 배치의 한계", "分立式佈局的限制"],
  challengeCardText: ["随着功率密度增加，传统功率布局需要平衡散热、PCB占用面积与寄生效应。", "電力密度が高まるにつれ、従来の電源レイアウトでは放熱、基板面積、寄生効果のバランスが必要です。", "전력 밀도가 높아질수록 기존 전력 회로는 방열, 기판 면적 및 기생 효과의 균형을 맞춰야 합니다.", "隨著功率密度增加，傳統功率佈局需要平衡散熱、PCB佔用面積與寄生效應。"],
  solutionTitle: ["集成，改变设计方式", "集積化が設計を変える", "통합으로 바꾸는 설계", "整合，改變設計方式"],
  solutionText: ["FOPLP将嵌入式芯片、互连与顶面散热路径结合，为电气和热设计提供集成方案。", "FOPLPは埋め込みダイ、相互接続、トップサイドの熱経路を組み合わせ、電気設計と熱設計を一体化します。", "FOPLP는 내장 다이와 상호 연결, 상부 열 경로를 결합하여 전기 및 열 설계에 통합적인 접근을 제공합니다.", "FOPLP將嵌入式晶片、互連與頂面散熱路徑結合，為電氣和熱設計提供整合方案。"],
  technologyTag: ["核心技术", "コア技術", "핵심 기술", "核心技術"],
  technologyTitle: ["从芯片开始，系统化设计。", "ダイから始める、統合設計。", "다이부터 시작하는 통합 설계.", "從晶片開始，系統化設計。"],
  technologyIntro: ["扇出型面板级封装与顶面散热相结合，构建垂直集成的设计概念。", "ファンアウト型パネルレベルパッケージとトップサイド冷却を組み合わせた、垂直統合の設計コンセプトです。", "팬아웃 패널 레벨 패키징과 상부 냉각을 결합한 수직 통합 설계 개념입니다.", "扇出型面板級封裝與頂面散熱相結合，構建垂直整合的設計概念。"],
  technologyDetailsCta: ["探索核心技术创新 ↗", "コア技術イノベーションを見る ↗", "핵심 기술 혁신 살펴보기 ↗", "探索核心技術創新 ↗"],
  stackAlt: ["分层半导体封装的概念性分解图", "半導体パッケージの層構造を示す概念的な分解図", "반도체 패키지의 적층 구조를 보여주는 개념 분해도", "分層半導體封裝的概念性分解圖"],
  figureCaption: ["垂直供电概念示意图", "垂直電力供給のコンセプトイメージ", "수직 전력 공급 개념도", "垂直供電概念示意圖"],
  tech1Title: ["嵌入式芯片", "埋め込みダイ", "내장 다이", "嵌入式晶片"],
  tech1Text: ["功率器件集成于分层封装中，为功率转换构建紧凑平台。", "パワーデバイスを多層パッケージに組み込み、電力変換のためのコンパクトな基盤を形成します。", "전력 소자를 다층 패키지에 통합하여 전력 변환을 위한 소형 플랫폼을 구성합니다.", "功率元件整合於分層封裝中，為功率轉換構建緊湊平台。"],
  tech2Title: ["铜互连", "銅による相互接続", "구리 상호 연결", "銅互連"],
  tech2Text: ["重布线层和铜互连连接封装内器件，并支持较短的电气路径。", "再配線層と銅接続がパッケージ内のデバイスを結び、短い電気経路を支えます。", "재배선층과 구리 연결이 패키지 내부의 소자를 연결하고 짧은 전기 경로를 지원합니다.", "重佈線層和銅互連連接封裝內元件，並支持較短的電氣路徑。"],
  tech3Title: ["顶面扩散热量", "トップサイドの熱拡散", "상부 열 확산", "頂面擴散熱量"],
  tech3Text: ["顶面热路径旨在将热量从芯片传导至系统散热方案。", "トップサイドの熱経路により、ダイからシステムの冷却部へ熱を逃がす設計です。", "상부 열 경로는 다이의 열을 시스템 냉각 솔루션으로 전달하도록 설계됩니다.", "頂面熱路徑旨在將熱量從晶片傳導至系統散熱方案。"],
  benefitsTag: ["设计重点", "設計の重点", "설계 중점", "設計重點"],
  benefitsTitle: ["立足系统整体设计。", "システム全体を見据えた設計。", "시스템 전체를 고려한 설계.", "立足系統整體設計。"],
  benefitsIntro: ["封装选择连接电气、热与机械设计。实际效果取决于应用和运行条件。", "パッケージの選択は電気・熱・機械設計を結びます。効果は用途と動作条件によって異なります。", "패키지 선택은 전기, 열, 기계 설계를 연결합니다. 결과는 응용 분야와 작동 조건에 따라 달라집니다.", "封裝選擇連結電氣、熱與機械設計。實際效果取決於應用和運行條件。"],
  benefit1Title: ["热设计", "熱設計", "열 설계", "熱設計"],
  benefit1Text: ["专用顶面热路径支持系统级热管理。", "専用のトップサイド熱経路がシステムレベルの熱管理を支えます。", "전용 상부 열 경로가 시스템 수준의 열 관리를 지원합니다.", "專用頂面熱路徑支持系統級熱管理。"],
  benefit2Title: ["紧凑集成", "コンパクトな集積", "소형 통합", "緊湊整合"],
  benefit2Text: ["集成封装旨在有效利用有限的电路板空间。", "集積パッケージは限られた基板スペースの有効活用を目指します。", "통합 패키징은 제한된 기판 공간을 효율적으로 활용하도록 설계됩니다.", "整合封裝旨在有效利用有限的電路板空間。"],
  benefit3Title: ["电气路径", "電気経路", "전기 경로", "電氣路徑"],
  benefit3Text: ["较短的互连路径有助于管理功率设计中的寄生电感。", "短い接続経路は電源設計における寄生インダクタンスの管理に役立ちます。", "짧은 연결 경로는 전력 설계의 기생 인덕턴스 관리에 도움이 될 수 있습니다.", "較短的互連路徑有助於管理功率設計中的寄生電感。"],
  productsTag: ["产品组合", "製品ポートフォリオ", "제품 포트폴리오", "產品組合"],
  productsTitle: ["精心集成的功率解决方案。", "電力ソリューションを、より緻密に。", "정교하게 통합된 전력 솔루션.", "精心整合的功率解決方案。"],
  productsIntro: ["针对不同转换与控制需求的功率器件类别。请联系我们了解应用适配及供应情况。", "多様な電力変換・制御ニーズに向けたパワーデバイスのカテゴリーです。用途への適合性や提供状況はお問い合わせください。", "다양한 변환 및 제어 요구를 위한 전력 소자 분야입니다. 응용 적합성과 제공 여부는 문의해 주세요.", "針對不同轉換與控制需求的功率元件類別。請聯絡我們了解應用適配及供應情況。"],
  solutionDetailsCta: ["探索 Novacora 解决方案 ↗", "Novacoraのソリューションを見る ↗", "Novacora 솔루션 살펴보기 ↗", "探索 Novacora 解決方案 ↗"],
  productBannerTag: ["从封装到系统", "パッケージからシステムへ", "패키지에서 시스템까지", "從封裝到系統"],
  productBannerTitle: ["一种方法，多种可能。", "一つのアプローチ、広がる可能性。", "하나의 접근, 다양한 가능성.", "一種方法，多種可能。"],
  productBannerText: ["探索适用于不同功率应用的封装与热设计。", "さまざまな電力用途に向けたパッケージと熱設計をご覧ください。", "다양한 전력 응용을 위한 패키징 및 열 설계를 살펴보세요.", "探索適用於不同功率應用的封裝與熱設計。"],
  product1Title: ["智能功率模块", "インテリジェントパワーモジュール", "지능형 전력 모듈", "智慧功率模組"],
  product1Text: ["IPM将功率开关与控制相结合，采用面向紧凑系统的集成封装设计。", "IPMは電力スイッチングと制御を組み合わせ、コンパクトなシステムに向けた集積パッケージを採用します。", "IPM은 전력 스위칭과 제어를 결합하며 소형 시스템을 위한 통합 패키징을 지향합니다.", "IPM將功率開關與控制相結合，採用面向緊湊系統的整合封裝設計。"],
  product2Title: ["垂直供电器件", "垂直電力供給デバイス", "수직 전력 공급 소자", "垂直供電元件"],
  product2Text: ["垂直供电（VPD）器件探索紧凑供电路径与集成热设计。", "垂直電力供給（VPD）デバイスは、コンパクトな給電経路と統合熱設計を追求します。", "수직 전력 공급(VPD) 소자는 소형 전력 전달 경로와 통합 열 설계를 모색합니다.", "垂直供電（VPD）元件探索緊湊供電路徑與整合熱設計。"],
  product3Title: ["无刷直流电机驱动器", "BLDCモータードライバー", "BLDC 모터 드라이버", "無刷直流馬達驅動器"],
  product3Text: ["面向无刷电机控制的功率级方案，兼顾空间与热管理。", "ブラシレスモーター制御向けのパワーステージで、スペースと熱管理に配慮します。", "공간과 열 관리를 고려한 브러시리스 모터 제어용 전력단 솔루션입니다.", "面向無刷馬達控制的功率級方案，兼顧空間與熱管理。"],
  product4Title: ["整流器与DC-DC转换器", "整流器・DC-DCコンバーター", "정류기 및 DC-DC 컨버터", "整流器與DC-DC轉換器"],
  product4Text: ["同步整流与DC-DC转换概念将功率转换与封装集成相结合。", "同期整流とDC-DC変換のコンセプトは、電力変換とパッケージ集積を組み合わせます。", "동기 정류와 DC-DC 변환 개념은 전력 변환과 패키지 통합을 결합합니다.", "同步整流與DC-DC轉換概念將功率轉換與封裝整合相結合。"],
  product5Title: ["GPU电压调节器", "GPU電圧レギュレーター", "GPU 전압 조정기", "GPU電壓調節器"],
  product5Text: ["面向GPU供电的VRM方案将电压调节与集成散热设计相结合。", "GPU給電向けVRMソリューションは、電圧制御と統合的な放熱設計を組み合わせます。", "GPU 전원 공급용 VRM 솔루션은 전압 조정과 통합 방열 설계를 결합합니다.", "面向GPU供電的VRM方案將電壓調節與整合散熱設計相結合。"],
  applicationsTag: ["应用领域", "用途", "응용 분야", "應用領域"],
  applicationsTitle: ["为下一代应用而设计。", "次の時代を支える設計。", "다음 세대를 위한 엔지니어링.", "為下一代應用而設計。"],
  applicationsIntro: ["每个系统都有不同的限制。探索FOPLP+TSC潜在方案，并与我们讨论关键设计参数。", "システムごとに制約は異なります。FOPLP+TSCの可能性を探り、重要な設計パラメーターをご相談ください。", "시스템마다 제약 조건이 다릅니다. FOPLP+TSC의 가능성을 살펴보고 중요한 설계 매개변수를 논의하세요.", "每個系統都有不同的限制。探索FOPLP+TSC潛在方案，並與我們討論關鍵設計參數。"],
  app1Title: ["AI计算与GPU供电", "AIコンピューティング・GPU電源", "AI 컴퓨팅 및 GPU 전원", "AI運算與GPU供電"],
  app1Text: ["面向AI服务器和数据中心，集成式GPU电压调节旨在实现紧凑供电与热扩散。可讨论电压、电流、尺寸和散热需求。", "AIサーバーやデータセンター向けのGPU電圧制御は、コンパクトな給電と熱拡散を目指します。電圧、電流、実装面積、冷却要件をご相談ください。", "AI 서버와 데이터 센터를 위한 통합 GPU 전압 조정은 소형 전력 공급과 열 확산을 지향합니다. 전압, 전류, 크기 및 냉각 요구 사항을 논의할 수 있습니다.", "面向AI伺服器和資料中心，整合式GPU電壓調節旨在實現緊湊供電與熱擴散。可討論電壓、電流、尺寸和散熱需求。"],
  app2Title: ["无人机电机驱动", "ドローンのモーター駆動", "UAV 모터 구동", "無人機馬達驅動"],
  app2Text: ["面向无人机推进和电机控制，集成功率级旨在兼顾空间与热管理。可讨论电机电压、电流、尺寸及散热限制。", "ドローンの推進とモーター制御向けに、集積パワーステージは省スペースと熱管理を目指します。モーター電圧、電流、サイズ、冷却条件をご相談ください。", "UAV 추진 및 모터 제어용 통합 전력단은 공간 효율과 열 관리를 지향합니다. 모터 전압, 전류, 크기 및 냉각 조건을 논의할 수 있습니다.", "面向無人機推進和馬達控制，整合功率級旨在兼顧空間與熱管理。可討論馬達電壓、電流、尺寸及散熱限制。"],
  app3Title: ["快速充电器与电源适配器", "急速充電器・電源アダプター", "고속 충전기 및 전원 어댑터", "快速充電器與電源轉接器"],
  app3Text: ["面向充电器和电源适配器，集成转换与顶面散热可支持紧凑设计。可讨论输入输出电压、功率、尺寸和热限制。", "充電器や電源アダプターでは、電力変換の集積とトップサイド冷却が小型設計を支えます。入出力電圧、電力、実装面積、熱制限をご相談ください。", "충전기 및 전원 어댑터에서 통합 변환과 상부 냉각은 소형 설계를 지원할 수 있습니다. 입출력 전압, 전력, 크기 및 열 제한을 논의할 수 있습니다.", "面向充電器和電源轉接器，整合轉換與頂面散熱可支持緊湊設計。可討論輸入輸出電壓、功率、尺寸和熱限制。"],
  app4Title: ["便携式与无线电源", "ポータブル・ワイヤレス電源", "휴대용 및 무선 전원", "攜帶式與無線電源"],
  app4Text: ["面向便携式电源和无线直流转换，集成封装旨在实现紧凑功率级。可讨论电压、功率、外形及散热需求。", "ポータブル電源や無線DC変換向けの集積パッケージは、小型パワーステージを目指します。電圧、電力、形状、冷却要件をご相談ください。", "휴대용 전원과 무선 DC 변환을 위한 통합 패키징은 소형 전력단을 지향합니다. 전압, 전력, 형태 및 냉각 요구 사항을 논의할 수 있습니다.", "面向攜帶式電源和無線直流轉換，整合封裝旨在實現緊湊功率級。可討論電壓、功率、外形及散熱需求。"],
  imageNote: ["图片为概念示意，并非产品照片或实测结果。", "画像はコンセプトイメージであり、製品写真や実測結果ではありません。", "이미지는 개념도이며 제품 사진이나 실측 결과가 아닙니다.", "圖片為概念示意，並非產品照片或實測結果。"],
  helloTag: ["与我们联系", "お問い合わせ", "문의하기", "與我們聯絡"],
  helloTitle: ["共创下一代技术。", "次の未来を、ともに。", "다음 세대를 함께 만들어 갑니다.", "共創下一代技術。"],
  helloText: ["告诉我们您在功率、封装与热设计方面的挑战。", "電力、パッケージ、熱設計に関する課題をお聞かせください。", "전력, 패키징 및 열 설계 과제를 알려주세요.", "告訴我們您在功率、封裝與熱設計方面的挑戰。"],
  emailCta: ["发送邮件 ↗", "メールでお問い合わせ ↗", "이메일 문의 ↗", "傳送郵件 ↗"],
  contactHeading: ["联系方式", "連絡先", "연락처", "聯絡方式"],
  companyName: ["深圳市源启芯光半导体有限公司", "Novacora Semiconductor Co., Ltd.", "Novacora Semiconductor Co., Ltd.", "深圳市源啟芯光半導體有限公司"],
  address: ["中国广东省深圳市福田保税区市花路32号香港科学园深圳分园B栋5楼501室", "中国広東省深圳市福田保税区市花路32号 香港科学園深圳分園B棟5階501室", "중국 광둥성 선전시 푸톈 보세구 스화로 32번지 홍콩과학원 선전 분원 B동 5층 501호", "中國廣東省深圳市福田保稅區市花路32號香港科學園深圳分園B棟5樓501室"],
  backTop: ["返回顶部 ↑", "トップへ戻る ↑", "맨 위로 ↑", "返回頂部 ↑"]
};

const languages = ["en", "zh-Hans", "ja", "ko", "zh-Hant"];
const selector = document.querySelector("#language");
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const localized = document.querySelectorAll("[data-i18n], [data-i18n-aria], [data-i18n-alt]");
const english = {};

localized.forEach((element) => {
  for (const [attribute, property] of [["i18n", "textContent"], ["i18nAria", "ariaLabel"], ["i18nAlt", "alt"]]) {
    const key = element.dataset[attribute];
    if (key && !(key in english)) english[key] = element[property];
  }
});
english.menuClose = "Close menu";

let currentLanguage = "en";
function textFor(key, language) {
  if (language === "en") return english[key];
  const entry = translations[key];
  if (!entry || !entry[languages.indexOf(language) - 1]) {
    console.error(`Missing ${language} translation: ${key}`);
    return english[key];
  }
  return entry[languages.indexOf(language) - 1];
}

function updateMenuLabel() {
  const key = menu.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen";
  menu.setAttribute("aria-label", textFor(key, currentLanguage));
}

function setLanguage(language) {
  if (!languages.includes(language)) return;
  const sections = [...document.querySelectorAll("main > section, footer")];
  const currentSection = sections.find((section) => section.getBoundingClientRect().bottom > 120);
  const previousTop = currentSection ? currentSection.getBoundingClientRect().top : 0;
  currentLanguage = language;
  document.documentElement.lang = language;
  selector.value = language;
  localized.forEach((element) => {
    if (element.dataset.i18n) element.textContent = textFor(element.dataset.i18n, language);
    if (element.dataset.i18nAria) element.setAttribute("aria-label", textFor(element.dataset.i18nAria, language));
    if (element.dataset.i18nAlt) element.alt = textFor(element.dataset.i18nAlt, language);
  });
  updateMenuLabel();
  if (currentSection) window.scrollBy({ top: currentSection.getBoundingClientRect().top - previousTop, behavior: "instant" });
}

document.documentElement.classList.add("js");
menu.addEventListener("click", () => {
  const expanded = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(expanded));
  navigation.classList.toggle("open", expanded);
  updateMenuLabel();
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    updateMenuLabel();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    navigation.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    updateMenuLabel();
    menu.focus();
  }
});
selector.addEventListener("change", () => {
  setLanguage(selector.value);
  try { localStorage.setItem("novacora-language", selector.value); }
  catch (error) { console.warn("Language preference could not be saved.", error); }
});
try {
  const savedLanguage = localStorage.getItem("novacora-language");
  if (languages.includes(savedLanguage)) setLanguage(savedLanguage);
} catch (error) {
  console.warn("Language preference could not be read.", error);
}
