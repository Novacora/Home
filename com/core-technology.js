"use strict";

const translations = {
  pageTitle: ["核心技术创新 | NOVACORA", "コア技術イノベーション | NOVACORA", "핵심 기술 혁신 | NOVACORA", "核心技術創新 | NOVACORA"],
  languageLabel: ["语言", "言語", "언어", "語言"],
  eyebrow: ["FOPLP + 顶面散热", "FOPLP + トップサイド冷却", "FOPLP + 상부 냉각", "FOPLP + 頂面散熱"],
  pageHeading: ["核心技术创新", "コア技術イノベーション", "핵심 기술 혁신", "核心技術創新"],
  pageLead: ["让功率、封装集成与热管理融为一体的新方式。", "電力、パッケージ集積、放熱を一体化する新しいアプローチです。", "전력, 패키지 통합, 방열을 하나로 결합하는 새로운 접근 방식입니다.", "讓功率、封裝整合與熱管理融為一體的新方式。"],
  storyLabel: ["技术故事", "技術ストーリー", "기술 이야기", "技術故事"],
  story1: ["功率器件的能力，离不开其封装架构。NOVACORA 将扇出型面板级封装（FOPLP）与顶面散热（TSC）结合，让芯片、电气路径与散热路径融入同一套集成设计。封装不再只是外壳，而是帮助功率系统在紧凑空间内实现性能的重要部分。", "パワーデバイスの能力は、それを支えるパッケージ構造によっても左右されます。NOVACORAはファンアウト・パネルレベル・パッケージング（FOPLP）とトップサイド冷却（TSC）を組み合わせ、ダイ、電気経路、熱経路を一つの統合設計にまとめます。パッケージを単なる筐体ではなく、限られた実装面積で性能を発揮するための一部として捉えます。", "전력 소자의 성능은 이를 둘러싼 패키지 구조와 함께 결정됩니다. NOVACORA는 팬아웃 패널 레벨 패키징(FOPLP)과 상부 냉각(TSC)을 결합해 다이, 전기 경로, 열 경로를 하나의 통합 설계에 담습니다. 패키지를 단순한 외장이 아니라 제한된 공간에서 전력 시스템의 성능을 구현하는 핵심 요소로 바라봅니다.", "功率元件的能力，離不開其封裝架構。NOVACORA 將扇出型面板級封裝（FOPLP）與頂面散熱（TSC）結合，讓晶粒、電氣路徑與散熱路徑融入同一套整合設計。封裝不再只是外殼，而是協助功率系統在緊湊空間內實現效能的重要部分。"],
  story2: ["設計從晶粒直接嵌入封裝開始。經過選擇的介電層與半固化片支撐多層銅結構，頂面則成為有目的的散熱路徑。從元件連接到系統冷卻介面，電氣與熱設計因此能一併考量。", "設計はダイをパッケージに直接埋め込むところから始まります。選定された誘電体層とプリプレグが多層銅構造を支え、上面は熱を導く経路として機能します。デバイス接続からシステムの冷却インターフェースまで、電気と熱を一体で設計します。", "설계는 다이를 패키지에 직접 내장하는 것에서 시작합니다. 엄선된 유전체층과 프리프레그가 다층 구리 구조를 지지하고, 상부 표면은 열을 전달하는 경로가 됩니다. 소자 연결부터 시스템 냉각 인터페이스까지 전기와 열을 함께 고려합니다.", "設計從晶粒直接嵌入封裝開始。經過選擇的介電層與半固化片支撐多層銅結構，頂面則成為有目的的散熱路徑。從元件連接到系統冷卻介面，電氣與熱設計因此能一併考量。"],
  stackTitle: ["整合式疊層架構", "統合スタックアップ構造", "통합 적층 구조", "整合式疊層架構"],
  stackIntro: ["每一層各司其職：連接元件、傳導電流、承受電壓，並將熱量擴散至系統可有效帶走的位置。", "各層がデバイス接続、電流経路、高電圧への対応、そしてシステムが熱を逃がせる位置への拡散を担います。", "각 층은 소자 연결, 전류 경로, 고전압 대응, 시스템이 열을 제거할 수 있는 위치로의 열 확산을 담당합니다.", "每一層各司其職：連接元件、傳導電流、承受電壓，並將熱量擴散至系統可有效帶走的位置。"],
  dieTitle: ["嵌入式晶粒整合", "ダイの埋め込み統合", "다이 내장 통합", "嵌入式晶粒整合"],
  dieText: ["晶粒直接貼合整合，讓功率晶粒與封裝之間的連接更直接、緊湊。封裝外形可小至 <strong>5.00 mm × 5.25 mm</strong>，有助於保留寶貴的系統空間。", "ダイを直接接合して組み込むことで、パワーダイとパッケージを短くコンパクトに接続します。外形寸法は最小 <strong>5.00 mm × 5.25 mm</strong> で、システムの貴重なスペースを有効活用できます。", "다이를 직접 접합해 내장함으로써 전력 다이와 패키지 사이를 짧고 컴팩트하게 연결합니다. 패키지 외형은 최소 <strong>5.00 mm × 5.25 mm</strong>까지 구현할 수 있어 귀중한 시스템 공간을 확보하는 데 도움이 됩니다.", "晶粒直接貼合整合，讓功率晶粒與封裝之間的連接更直接、緊湊。封裝外形可小至 <strong>5.00 mm × 5.25 mm</strong>，有助於保留寶貴的系統空間。"],
  materialsTitle: ["先進材料疊層", "先進材料スタック", "첨단 소재 적층", "先進材料疊層"],
  materialsText: ["架構採用 <strong>ABF GX-T31 介電層</strong>與 <strong>PP S1000-2M 半固化片芯層</strong>。三層銅互連——<strong>L2、L4 與 L7</strong>——提供可圖案化的封裝內佈線。", "誘電体層に<strong>ABF GX-T31</strong>、コアに<strong>PP S1000-2Mプリプレグ</strong>を採用。<strong>L2、L4、L7</strong>の3層銅配線により、パッケージ内のパターン形成が可能です。", "유전체층에는 <strong>ABF GX-T31</strong>, 프리프레그 코어에는 <strong>PP S1000-2M</strong>을 사용합니다. <strong>L2, L4, L7</strong>의 3개 구리층을 통해 패키지 내 패턴 배선을 구성합니다.", "架構採用 <strong>ABF GX-T31 介電層</strong>與 <strong>PP S1000-2M 半固化片芯層</strong>。三層銅互連——<strong>L2、L4 與 L7</strong>——提供可圖案化的封裝內佈線。"],
  voltageTitle: ["高電壓運作", "高電圧動作", "고전압 동작", "高電壓運作"],
  voltageText: ["以 <strong>600 V Trench Field-Stop 晶粒</strong>為設計核心，支援最高 <strong>175°C</strong> 接面溫度，以及 <strong>15–30 kHz</strong> 的切換頻率。", "<strong>600 V Trench Field-Stopダイ</strong>を想定し、接合温度は最大<strong>175°C</strong>、スイッチング周波数は<strong>15～30 kHz</strong>に対応します。", "<strong>600 V 트렌치 필드 스톱 다이</strong>를 기반으로 최대 접합 온도 <strong>175°C</strong>, 스위칭 주파수 <strong>15~30 kHz</strong>의 동작을 지원합니다.", "以 <strong>600 V Trench Field-Stop 晶粒</strong>為設計核心，支援最高 <strong>175°C</strong> 接面溫度，以及 <strong>15–30 kHz</strong> 的切換頻率。"],
  heatTitle: ["頂面均勻擴散熱量", "上面全体への熱拡散", "상부 전체로 열 확산", "頂面均勻擴散熱量"],
  heatText: ["經優化的熱傳導路徑將熱量引導至頂層銅箔，協助熱量在封裝表面均勻分布，再傳至系統散熱方案。", "最適化された熱伝導経路が上面の銅層へ熱を導き、パッケージ表面全体に広げてからシステムの冷却機構へ伝えます。", "최적화된 열 전달 경로가 상부 구리층으로 열을 유도해 패키지 표면에 고르게 퍼뜨린 뒤 시스템 냉각 솔루션으로 전달합니다.", "經優化的熱傳導路徑將熱量引導至頂層銅箔，協助熱量在封裝表面均勻分布，再傳至系統散熱方案。"],
  benefitsTitle: ["兼顧效能與成本", "性能とコストをともに考える", "성능과 비용을 함께 고려", "兼顧效能與成本"],
  benefitsIntro: ["透過讓散熱路徑更貼近元件，並將封裝步驟整合至面板級製程，FOPLP + TSC 致力於提升熱餘裕、電路板利用率與生產效率。", "熱経路をデバイスに近づけ、パネルレベルでパッケージ工程を集約することで、FOPLP + TSCは熱設計の余裕、基板利用率、生産効率の向上を目指します。", "열 경로를 소자에 가깝게 배치하고 패널 수준에서 패키징 공정을 통합해 FOPLP + TSC는 열 여유, 기판 활용률, 생산 효율 향상을 목표로 합니다.", "透過讓散熱路徑更貼近元件，並將封裝步驟整合至面板級製程，FOPLP + TSC 致力於提升熱餘裕、電路板利用率與生產效率。"],
  temperatureTitle: ["降低運作溫度", "動作温度を低減", "작동 온도 저감", "降低運作溫度"],
  temperatureText: ["在所述負載比較下，峰值運作溫度降低 <strong>20°C</strong>：由傳統夾片設計的 <strong>85°C</strong> 降至頂面散熱方案的 <strong>65°C</strong>。", "提示された負荷条件での比較では、ピーク動作温度を<strong>20°C</strong>低減。従来のクリップ設計の<strong>85°C</strong>に対し、トップサイド冷却では<strong>65°C</strong>です。", "제시된 부하 비교에서 최고 작동 온도는 <strong>20°C</strong> 낮아집니다. 기존 클립 설계의 <strong>85°C</strong>에서 상부 냉각 방식의 <strong>65°C</strong>로 감소합니다.", "在所述負載比較下，峰值運作溫度降低 <strong>20°C</strong>：由傳統夾片設計的 <strong>85°C</strong> 降至頂面散熱方案的 <strong>65°C</strong>。"],
  densityTitle: ["提升功率密度", "電力密度を向上", "전력 밀도 향상", "提升功率密度"],
  densityText: ["直接從頂面散熱，功率密度據報可提升 <strong>121%</strong>，讓緊湊設計能支援更高的持續功率輸出。", "上面から直接放熱することで、電力密度は<strong>121%</strong>向上するとされています。コンパクトな設計で、より高い連続出力を目指せます。", "상부에서 직접 열을 방출해 전력 밀도를 <strong>121%</strong> 높일 수 있다고 제시됩니다. 컴팩트한 설계에서 더 높은 연속 전력 처리를 지원합니다.", "直接從頂面散熱，功率密度據報可提升 <strong>121%</strong>，讓緊湊設計能支援更高的持續功率輸出。"],
  areaTitle: ["釋放電路板空間", "基板スペースを節約", "기판 공간 절감", "釋放電路板空間"],
  areaText: ["相較傳統功率佈局，整合式設計可減少 <strong>70%–80%</strong> 的 PCB 面積需求，將空間留給系統其他部分。", "従来の電源レイアウトと比べ、統合設計はPCB面積を<strong>70～80%</strong>削減でき、システムの他の部分にスペースを確保できます。", "기존 전력 레이아웃과 비교해 통합 설계는 PCB 면적을 <strong>70~80%</strong> 줄여 시스템의 다른 부분에 공간을 확보할 수 있습니다.", "相較傳統功率佈局，整合式設計可減少 <strong>70%–80%</strong> 的 PCB 面積需求，將空間留給系統其他部分。"],
  costTitle: ["面板級製程降低成本", "パネルレベル製造でコストを低減", "패널 수준 제조로 비용 절감", "面板級製程降低成本"],
  costText: ["面板級重構製程可降低總封裝支出，製造成本據估最高可節省 <strong>30%</strong>。", "パネルレベルで再構成する工程によりパッケージ総費用を抑え、製造コストを最大<strong>30%</strong>削減できるとされています。", "패널 수준 재구성 공정으로 전체 패키징 비용을 낮춰 제조 비용을 최대 <strong>30%</strong> 절감할 수 있다고 제시됩니다.", "面板級重構製程可降低總封裝支出，製造成本據估最高可節省 <strong>30%</strong>。"],
  testingTitle: ["提升測試效率", "テスト効率を向上", "테스트 효율 향상", "提升測試效率"],
  testingText: ["面板級測試可帶來 <strong>50 倍</strong>的測試效率提升，讓品質保證流程更適合量產規模。", "パネルレベルテストにより、テスト効率は<strong>50倍</strong>に向上し、量産時の品質保証を効率化できます。", "패널 수준 테스트는 테스트 효율을 <strong>50배</strong> 높여 대량 생산 품질 보증을 간소화할 수 있습니다.", "面板級測試可帶來 <strong>50 倍</strong>的測試效率提升，讓品質保證流程更適合量產規模。"],
  inductanceTitle: ["縮短路徑，降低寄生效應", "経路を短くし、寄生成分を低減", "경로 단축과 기생 성분 저감", "縮短路徑，降低寄生效應"],
  inductanceText: ["微孔銅路徑旨在降低寄生電感、切換損耗與 EMI。這種電氣設計空間有助於更有效地選用高效能功率元件，晶片成本最高可望降低 <strong>30%</strong>。", "マイクロビア銅配線は、寄生インダクタンス、スイッチング損失、EMIの低減を目指します。電気設計上の余裕により、高性能パワーデバイスをより効率的に選定でき、チップコストを最大<strong>30%</strong>削減できる可能性があります。", "마이크로비아 구리 경로는 기생 인덕턴스, 스위칭 손실, EMI를 줄이도록 설계됩니다. 이러한 전기적 여유는 고성능 전력 소자를 더 효율적으로 선택하도록 도와 칩 비용을 최대 <strong>30%</strong> 낮출 수 있습니다.", "微孔銅路徑旨在降低寄生電感、切換損耗與 EMI。這種電氣設計空間有助於更有效地選用高效能功率元件，晶片成本最高可望降低 <strong>30%</strong>。"],
  qualification: ["效能與成本數據為設計比較及目標；實際結果取決於測試條件、系統設計與生產配置。", "性能・コストの数値は設計比較および目標値です。実際の結果は試験条件、システム設計、生産構成によって異なります。", "성능 및 비용 수치는 설계 비교와 목표치이며 실제 결과는 테스트 조건, 시스템 설계, 생산 구성에 따라 달라집니다.", "效能與成本數據為設計比較及目標；實際結果取決於測試條件、系統設計與生產配置。"],
  posterOpen: ["開啟全尺寸疊層架構示意圖", "スタックアップ図を原寸大で開く", "적층 구조 그림 전체 크기로 열기", "開啟全尺寸疊層架構示意圖"],
  posterAlt: ["NOVACORA FOPLP 與頂面散熱 IPM 封裝疊層架構示意圖", "NOVACORA FOPLPおよびトップサイド冷却IPMパッケージの積層構造図", "NOVACORA FOPLP 및 상부 냉각 IPM 패키지 적층 구조 그림", "NOVACORA FOPLP 與頂面散熱 IPM 封裝疊層架構示意圖"],
  posterCaption: ["FOPLP + TSC 封裝疊層示意圖。點選圖片可檢視全尺寸版本。", "FOPLP + TSCパッケージの積層構造図。画像を選択すると原寸大で表示します。", "FOPLP + TSC 패키지 적층 구조 그림입니다. 이미지를 선택하면 전체 크기로 볼 수 있습니다.", "FOPLP + TSC 封裝疊層示意圖。點選圖片可檢視全尺寸版本。"],
  backHome: ["← 返回首頁", "← ホームに戻る", "← 홈으로 돌아가기", "← 返回首頁"],
  dialogLabel: ["全尺寸封裝疊層架構示意圖", "パッケージ積層構造図（原寸大）", "패키지 적층 구조 그림 전체 크기", "全尺寸封裝疊層架構示意圖"],
  close: ["關閉", "閉じる", "닫기", "關閉"]
};

const languages = ["en", "zh-Hans", "ja", "ko", "zh-Hant"];
const selector = document.querySelector("#language");
const localized = document.querySelectorAll("[data-i18n], [data-i18n-html], [data-i18n-aria], [data-i18n-alt]");
const english = {};

localized.forEach((element) => {
  for (const [attribute, property] of [["i18n", "textContent"], ["i18nHtml", "innerHTML"], ["i18nAria", "ariaLabel"], ["i18nAlt", "alt"]]) {
    const key = element.dataset[attribute];
    if (key && !(key in english)) english[key] = element[property];
  }
});

function setLanguage(language) {
  if (!languages.includes(language)) return;
  const index = languages.indexOf(language) - 1;
  document.documentElement.lang = language;
  document.title = language === "en" ? english.pageTitle : translations.pageTitle[index];
  selector.value = language;
  localized.forEach((element) => {
    for (const [property, translationKey] of [
      ["textContent", "i18n"],
      ["innerHTML", "i18nHtml"],
      ["ariaLabel", "i18nAria"],
      ["alt", "i18nAlt"]
    ]) {
      const key = element.dataset[translationKey];
      if (!key) continue;
      const value = language === "en" ? english[key] : translations[key] && translations[key][index];
      if (value === undefined) {
        console.error(`Missing ${language} translation: ${key}`);
        continue;
      }
      if (property === "ariaLabel") element.setAttribute("aria-label", value);
      else element[property] = value;
    }
  });
}

selector.addEventListener("change", () => {
  setLanguage(selector.value);
  try {
    localStorage.setItem("novacora-language", selector.value);
  } catch (error) {
    console.warn("Language preference could not be saved.", error);
  }
});

try {
  const savedLanguage = localStorage.getItem("novacora-language");
  if (languages.includes(savedLanguage)) setLanguage(savedLanguage);
} catch (error) {
  console.warn("Language preference could not be read.", error);
}

const posterDialog = document.querySelector("#poster-dialog");
document.querySelector("#poster-open").addEventListener("click", () => posterDialog.showModal());
