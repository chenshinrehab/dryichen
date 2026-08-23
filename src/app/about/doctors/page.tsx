// src/app/about/doctors/page.tsx
import React from 'react'
import Link from '@/components/IntentLink'
import { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import Image from 'next/image'
import ClinicHoursModal from '@/components/ClinicHoursModal'
// ✨ 1. 引入動畫組件
import ScrollAnimation from '@/components/ScrollAnimation'

const SITE_URL = 'https://www.dryichen.com.tw'
const PAGE_PATH = '/about/doctors'
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`

// ==========================================
// 1. Meta 設定 (優化 Title、加入 Geo 與 OG)
// ==========================================
export const metadata: Metadata = { 
  // 修正：僅提供標題，讓 layout.tsx 的模板加上「 | 新竹宸新復健科」避免重複
  title: '林羿辰醫師介紹｜台大醫學系、復健專科、研究論文與媒體採訪｜新竹宸新復健科',
  description: '新竹復健科推薦林羿辰醫師。台大醫學系畢業，具備復健專科與骨質疏鬆專科雙資格。專精超音波導引PRP注射、增生療法、兒童骨齡評估與各類運動傷害治療，是您值得信賴的骨科復健專家。',
  authors: [{ name: '林羿辰醫師', url: SITE_URL }],
  publisher: '宸新復健科診所',
  keywords: ['林羿辰', '林羿辰醫師', 'Yi-Chen Lin', '新竹復健科醫師', '台大醫師', '運動醫學', 'PRP注射', '增生療法', 'PubMed論文', '康健雜誌採訪'],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: '林羿辰醫師介紹 - 台大雙專科院長 | 新竹宸新復健科',
    description: '新竹復健科推薦林羿辰醫師。台大醫學系畢業，具備復健專科與骨質疏鬆專科雙資格。',
    url: CANONICAL_URL,
    type: 'profile',
    images: [`${SITE_URL}/images/doctor/c.webp`],
    siteName: '新竹宸新復健科診所',
  },
  // 加入在地化標記
  other: {
    'geo.region': 'TW-HCH',
    'geo.placename': '新竹市',
  }
}

export default function DoctorsPage() {
  const currentUrl = CANONICAL_URL

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首頁', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '關於我們', item: `${SITE_URL}/about` },
      { '@type': 'ListItem', position: 3, name: '醫師團隊', item: currentUrl },
    ],
  }

  const jsonLdPhysicianPage = {
    '@context': 'https://schema.org',
    // Google 支援的個人介紹頁類型，主要實體為林羿辰醫師。
    '@type': 'ProfilePage',
    '@id': `${currentUrl}#webpage`,
    'url': currentUrl,
    'name': '林羿辰 醫師介紹 | 宸新復健科診所院長',
    'description': '新竹宸新復健科院長林羿辰醫師，台大雙專科背景，專精復健醫學、骨質疏鬆症、超音波導引 PRP 注射與各種運動傷害精準治療。',
    'dateCreated': '2026-01-25',
    'dateModified': '2026-08-23',
    
    // 1. 作者區塊 (Author)：醫療 SEO 的權威核心
    'author': {
      '@type': 'Person',
      '@id': `${SITE_URL}/about/doctors#dr-yichen`,
      'name': '林羿辰醫師',
      'alternateName': ['林羿辰', 'Yi-Chen Lin'],
      'jobTitle': '復健科專科醫師、宸新復健科診所院長',
      'url': `${SITE_URL}/about/doctors`,
      'image': `${SITE_URL}/images/main/a.webp`,
      'gender': 'http://schema.org/Male',
      
      // 學歷背景：強化 EEAT (Person 支援屬性)
      'alumniOf': {
        '@type': 'EducationalOrganization',
        'name': '國立台灣大學醫學系'
      },
      
      // 僅保留可直接辨識個人身分的官方資料頁；會員名冊為共用搜尋頁，不可作為 sameAs。
      'sameAs': [
        'https://ma.mohw.gov.tw/Accessibility/DOCSearch/DOCBasicData?DOC_SEQ=2bJQOvvE5EX3U6eK7eSvhw%253D%253D'
      ],
      'memberOf': {
        '@type': 'Organization',
        'name': '台灣復健醫學會',
        'url': 'https://www.pmr.org.tw/'
      },
      'identifier': [
        {
          '@type': 'PropertyValue',
          'propertyID': '台灣復健醫學會會員編號',
          'value': '1495'
        },
        {
          '@type': 'PropertyValue',
          'propertyID': '復健科專科醫師證書字號',
          'value': '專字第1331號'
        }
      ],
      
      // 專業證照 (Credentials)：GEO (AI 搜尋) 判斷可信度的鐵證
      'hasCredential': [
        {
          '@type': 'EducationalOccupationalCredential',
          'name': '醫事人員執業資格',
          'credentialCategory': '醫師證書',
          'url': 'https://ma.mohw.gov.tw/Accessibility/DOCSearch/DOCBasicData?DOC_SEQ=2bJQOvvE5EX3U6eK7eSvhw%253D%253D',
          'recognizedBy': {
            '@type': 'Organization',
            'name': '中華民國衛生福利部'
          }
        },
        {
          '@type': 'EducationalOccupationalCredential',
          'name': '復健科專科醫師資格',
          'credentialCategory': '復健科專科醫師證書',
          'url': 'https://www.pmr.org.tw/associator/associator-all.asp?w/',
          'identifier': {
            '@type': 'PropertyValue',
            'propertyID': '復健科專科醫師證書字號',
            'value': '專字第1331號'
          },
          'recognizedBy': {
            '@type': 'Organization',
            'name': '台灣復健醫學會'
          }
        },
        {
          '@type': 'EducationalOccupationalCredential',
          'name': '骨質疏鬆症學會專科醫師資格',
          'credentialCategory': '骨質疏鬆症學會專科醫師證書',
          'url': 'https://www.toa1997.org.tw/orthopedist/?n=%E6%9E%97%E7%BE%BF%E8%BE%B0&h=&c=&a=',
          'recognizedBy': {
            '@type': 'Organization',
            'name': '中華民國骨質疏鬆症學會'
          }
        }
      ]
    },
  
    // 2. 發佈者區塊 (Publisher)：標註為正式醫療機構
    // ✨ 修正：使用更精準的醫學診所類型（MedicalClinic）並補強聯繫資訊
    'publisher': { '@id': `${SITE_URL}/#medical-clinic` },
  
    // 3. 頁面主要實體 (MainEntity)：將網頁焦點精確錨定在林醫師身上
    'mainEntity': {
      '@type': 'Person',
      '@id': `${SITE_URL}/about/doctors#dr-yichen`,
      'name': '林羿辰醫師',
      'alternateName': ['林羿辰', 'Yi-Chen Lin'],
      'jobTitle': '復健科專科醫師、宸新復健科診所院長',
      'image': `${SITE_URL}/images/doctor/c.webp`,
      'description': '台大醫學系畢業，具備復健科專科與骨鬆雙專科醫師資歷。專精超音波導引PRP注射與運動傷害治療。',
      'telephone': '+886-3-5647999',
      'url': `${SITE_URL}/about/doctors`,
      'memberOf': {
        '@type': 'Organization',
        'name': '台灣復健醫學會',
        'url': 'https://www.pmr.org.tw/'
      },
      'identifier': [
        {
          '@type': 'PropertyValue',
          'propertyID': '台灣復健醫學會會員編號',
          'value': '1495'
        },
        {
          '@type': 'PropertyValue',
          'propertyID': '復健科專科醫師證書字號',
          'value': '專字第1331號'
        }
      ],
      
      // 林醫師個人維持實際資格；診所團隊的骨科專科另標示在 MedicalClinic。
      'knowsAbout': [
        'Physical Medicine and Rehabilitation',
        'Musculoskeletal Rehabilitation',
        'Sports Medicine',
        'Ultrasound-guided Injection',
        'Prolotherapy',
        'PRP Injection',
        'Osteoporosis'
      ],
  
      // 在地服務地點
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '光復路一段371號B1',
        'addressLocality': '新竹市',
        'addressRegion': '東區',
        'postalCode': '300',
        'addressCountry': 'TW'
      },
      
      // 醫師隸屬診所 (Person 支援屬性)
      'worksFor': { '@id': `${SITE_URL}/#medical-clinic` },
      'sameAs': [
        'https://ma.mohw.gov.tw/Accessibility/DOCSearch/DOCBasicData?DOC_SEQ=2bJQOvvE5EX3U6eK7eSvhw%253D%253D'
      ]
    }
  }

  const jsonLdScholarlyArticle = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': 'https://doi.org/10.1097/MD.0000000000023612',
    headline: 'Greenstick fracture of the ulnar shaft following physical therapy in an adult: A case report',
    datePublished: '2020-12-11',
    author: [
      { '@id': `${SITE_URL}/about/doctors#dr-yichen` },
      { '@type': 'Person', name: 'Wei-Te Wang' },
    ],
    isPartOf: {
      '@type': 'Periodical',
      name: 'Medicine (Baltimore)',
    },
    volumeNumber: '99',
    issueNumber: '50',
    pagination: 'e23612',
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'PMID', value: '33327331' },
      { '@type': 'PropertyValue', propertyID: 'PMCID', value: 'PMC7738091' },
      { '@type': 'PropertyValue', propertyID: 'DOI', value: '10.1097/MD.0000000000023612' },
    ],
    sameAs: [
      'https://pubmed.ncbi.nlm.nih.gov/33327331/',
      'https://doi.org/10.1097/MD.0000000000023612',
    ],
  }

  const mediaCoverage = [
    {
      headline: '誰說老了不能打籃球？63歲阿嬤找回青春動力！換3種打法，中高齡也能熱血投籃',
      url: 'https://www.commonhealth.com.tw/article/94441',
      datePublished: '2026-08-20',
      topic: '中高齡籃球、運動風險與安全調整',
      isAccessibleForFree: true,
    },
    {
      headline: '彎腰就閃到腰？3動作重建天然護腰力，喚醒核心肌群',
      url: 'https://www.commonhealth.com.tw/article/94153',
      datePublished: '2026-06-30',
      topic: '下背痛、核心穩定與運動處方',
      isAccessibleForFree: false,
    },
    {
      headline: '蝴蝶袖晃不停，不敢穿無袖？復健科醫師教3招改善，提升手臂肌力、肩膀更穩',
      url: 'https://www.commonhealth.com.tw/article/94316',
      datePublished: '2026-07-31',
      topic: '手臂肌力、姿勢與肩關節穩定',
      isAccessibleForFree: false,
    },
  ]

  const jsonLdMediaCoverage = {
    '@context': 'https://schema.org',
    '@graph': mediaCoverage.map((article) => ({
      '@type': 'Article',
      '@id': article.url,
      headline: article.headline,
      url: article.url,
      datePublished: article.datePublished,
      publisher: {
        '@type': 'Organization',
        name: '康健雜誌',
        url: 'https://www.commonhealth.com.tw/',
      },
      contributor: { '@id': `${SITE_URL}/about/doctors#dr-yichen` },
      mentions: { '@id': `${SITE_URL}/about/doctors#dr-yichen` },
      isAccessibleForFree: article.isAccessibleForFree,
    })),
  }
  // ✨ 新增 FAQ 的 JSON-LD 結構化資料，大幅提升 Google SGE 與 AI 抓取機率
  const jsonLdFAQPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        'name': '為什麼選擇林羿辰醫師？',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '林醫師為台大醫學系畢業並接受完整醫學訓練，具備國家認證之復健專科醫師資格。從醫以來經手超過10萬名個案，具備極為豐富的臨床經驗。'
        }
      },
      {
        '@type': 'Question',
        'name': '為什麼運動傷害要找林醫師？',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '林醫師本身熱愛運動，擅長網球與健身，擁有健身教練執照、網球教練執照及校隊經歷，亦成立了一支業餘籃球隊。對於各種運動傷害有深刻的親身經歷，加上門診中有大量滑雪、攀岩及各類賽事受傷的運動族群，因此能以專業且感同身受的角度提供最適合的治療。'
        }
      },
      {
        '@type': 'Question',
        'name': '為什麼增生注射或 PRP 要找林醫師？',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '林醫師堅持使用高規格超音波儀器，搭配精準的超音波導引注射技術，將藥劑準確送達受傷部位以發揮最佳療效。無論是腳踝扭傷、韌帶與半月板受傷、網球肘等各類運動傷害，或是各種退化性關節炎，皆擁有豐富且成功的治療經驗。'
        }
      }
    ]
  }

  return (
    <>
      <JsonLd data={jsonLdBreadcrumb} />
      <JsonLd data={jsonLdPhysicianPage} />
      <JsonLd data={jsonLdScholarlyArticle} />
      <JsonLd data={jsonLdMediaCoverage} />
      <JsonLd data={jsonLdFAQPage} />
      
      {/* ✨ 2. 放置動畫觸發器 */}
      <ScrollAnimation />
      
      <div className="min-h-screen bg-slate-900 text-slate-300 pt-0 -mt-10 md:-mt-12 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* ✨ 3. 返回按鈕動畫 */}
          <div className="animate-on-scroll">
            {/* ✨ 修改處：移除 prefetch={false} 屬性，回復背景智慧靜態預載 */}
            <Link href="/about" className="inline-flex items-center text-cyan-400 mb-8 hover:text-cyan-300 transition-colors group">
                <i className="fa-solid fa-arrow-left mr-2 group-hover:-translate-x-1 transition-transform"></i> 返回關於我們
            </Link>
          </div>

          <section>
                {/* ✨ 4. 整張醫師名片大區塊加上進場動畫 */}
                <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden shadow-2xl relative animate-on-scroll delay-100">
                   <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                   
                   <div className="flex flex-col lg:flex-row items-center">
                      
                      {/* 照片區域：增加稍微明顯的延遲 */}
                      <div className="w-full lg:w-[40%] relative aspect-[9/16] shrink-0 bg-slate-800 self-start animate-on-scroll delay-200">
  <Image 
    src="/images/doctor/c.webp"
    alt="新竹復健科推薦醫師：林羿辰院長 - 台大醫學系雙專科背景" 
    fill 
    priority 
    // @ts-ignore
    fetchPriority="high" 
    className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-700" 
    sizes="(max-width: 1024px) 100vw, 40vw" 
  />
  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-slate-900/30 pointer-events-none"></div>
</div>

                      {/* 文字區域 */}
                      <div className="w-full lg:w-[60%] p-8 flex flex-col justify-center relative z-10 animate-on-scroll delay-300">
                          
                          <div className="mb-6">
                             <h1 className="text-4xl md:text-5xl font-bold font-sans text-white mb-3 tracking-wide leading-tight">
                                林羿辰 <span className="text-2xl text-cyan-400 font-medium ml-1 whitespace-nowrap">醫師</span>
                             </h1>
                             {/* ✨ 補強 H2：強化專業形象與關鍵字權重 */}
                             <h2 className="text-xl text-slate-300 border-l-4 border-cyan-500 pl-4 mb-2">
                               復健科專科醫師・新竹宸新復健科診所院長
                             </h2>
                             <div className="flex flex-wrap gap-2 mt-3">
                                <span className="text-xs bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded border border-cyan-700/50">台大醫學系</span>
                                <span className="text-xs bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded border border-cyan-700/50">復健科專科醫師</span>
                                <span className="text-xs bg-cyan-900/30 text-cyan-300 px-2 py-1 rounded border border-cyan-700/50">教練醫師</span>
                             </div>
                          </div>

                          <div className="mb-8 text-slate-300 text-base lg:text-lg leading-relaxed space-y-4">
                             <p>
                                林羿辰醫師畢業於<strong className="text-cyan-400 font-normal">國立台灣大學醫學系</strong>，曾任職於<strong className="text-cyan-400 font-normal">馬偕紀念醫院</strong>。
                             </p>
                              <p>
                                具備<strong className="text-cyan-400 font-normal">復健專科</strong>與<strong className="text-cyan-400 font-normal">骨質疏鬆專科</strong>雙重專科，並持有<strong className="text-cyan-400 font-normal">美國運動學會 (ACE-CPT)</strong> 國際私人教練證照及<strong className="text-cyan-400 font-normal">中華民國網球協會教練</strong> 證照。
                              </p>
                             <p>
                                復健科專科醫師證書字號：<strong className="text-cyan-400 font-normal">專字第1331號</strong>；台灣復健醫學會會員編號：<strong className="text-cyan-400 font-normal">1495</strong>。
                             </p>
                             <p>
                                專長於<strong>超音波導引注射</strong>、<strong>增生療法</strong>、各類<strong>運動傷害</strong>及<strong>兒童生長發育</strong>評估。
                             </p>
                          </div>

                          <div className="grid grid-cols-1 gap-6">
                            <div>
                                <h3 className="text-sm font-bold text-pink-400 uppercase tracking-wider mb-3 border-b border-slate-700 pb-2 flex items-center">
                                    <i className="fa-solid fa-star mr-2"></i> 主治專長
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {['超音波導引注射', 'PRP 高濃度血小板', '增生療法', '兒童生長評估', '運動傷害治療'].map((item, idx) => (
                                        <span key={idx} className="bg-slate-700/50 hover:bg-cyan-900/30 text-slate-200 hover:text-cyan-300 px-3 py-1.5 rounded-full text-sm transition-colors border border-slate-600 hover:border-cyan-500/50 cursor-default">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-cyan-400 uppercase tracking-wider mb-3 border-b border-slate-700 pb-2 flex items-center">
                                        <i className="fa-solid fa-graduation-cap mr-2"></i> 學歷與資格
                                    </h3>
                                    <ul className="space-y-2 text-slate-300 text-base">
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>台大醫學系畢業</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>復健科專科醫師（專字第1331號）</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>台灣復健醫學會會員（編號1495）</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>ACE-CPT 美國私人教練</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>中華民國網球協會教練</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-cyan-400 uppercase tracking-wider mb-3 border-b border-slate-700 pb-2 flex items-center">
                                        <i className="fa-solid fa-briefcase mr-2"></i> 專業經歷
                                    </h3>
                                    <ul className="space-y-2 text-slate-300 text-base">
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>馬偕醫院主治醫師</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>台灣增生療法醫學會</li>
                                      <li className="flex items-start"><span className="text-cyan-500 mr-2 mt-1 text-xs">●</span>台大網球校隊</li>
                                    </ul>
                                </div>
                            </div>
                          </div>
                          
                          {/* ✨ 按鈕區塊 */}
                          <div className="mt-8 pt-5 border-t border-slate-700/50 flex flex-wrap gap-4 animate-on-scroll delay-500">
                              {/* ✨ 修改處：移除 prefetch={false} 屬性，回復背景智慧靜態預載 */}
                              <Link 
                                href="/treatments" 
                                className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-all duration-300 font-bold flex items-center gap-2 group shadow-lg shadow-cyan-500/20 cursor-pointer"
                              >
                                  <i className="fa-solid fa-stethoscope text-xl group-hover:scale-110 transition-transform"></i>
                                  查看治療項目
                              </Link>
                              
                              <ClinicHoursModal />
                          </div>

                      </div>
                   </div>
                </div>
          </section>

          {/* ✨ 新增：臨床與運動醫學經驗亮點區塊 (強化 Experience 第一手經驗) */}
          <section className="mt-12 animate-on-scroll delay-300">
              <div className="bg-gradient-to-r from-slate-800 to-cyan-900/30 border border-slate-700 rounded-2xl p-8 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-cyan-500"></div>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <i className="fa-solid fa-user-doctor text-cyan-400 mr-3"></i> 豐富臨床與運動醫學經驗
                  </h2>
                  <div className="flex flex-col space-y-4 text-slate-300 leading-relaxed text-lg">
                      <p>
                          從醫以來已<strong className="text-cyan-400 font-normal">經手超過 10 萬案例</strong>，超音波導引注射包含PRP<strong className="text-cyan-400 font-normal">一年超過五千案例</strong>，具備極為豐富的臨床診斷及精準注射經驗。
                      </p>
                      <p>
                          同時也是許多<strong className="text-cyan-400 font-normal">新竹地區職業與業餘球員指名的專屬醫師</strong>，熟稔各項運動，擅長且對各種運動傷害的預防與治療擁有豐富的臨床成功實績。
                      </p>
                  </div>
              </div>
          </section>
{/* 區塊 1：左右滑動證書欄 */}
<section className="mt-12 animate-on-scroll delay-400">
  <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-8 shadow-xl overflow-hidden">
    <h2 className="text-2xl font-bold text-cyan-400 mb-6 border-b border-slate-700 pb-3 flex items-center">
      <i className="fa-solid fa-award mr-3"></i> 專業認證資歷
    </h2>
    
    <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-thin scrollbar-thumb-cyan-500 scrollbar-track-slate-800 snap-x items-end">
      {[
        { src: '/images/doctor/certificate/certificate1.webp', alt: '林羿辰醫師 - 中華民國復健科專科醫師證書', label: '復健科專科醫師證書', isPortrait: true },
        { src: '/images/doctor/certificate/certificate7.webp', alt: '林羿辰醫師 - 中華民國骨鬆專科醫師證書', label: '骨鬆專科醫師證書', isPortrait: false},
        { src: '/images/doctor/certificate/certificate2.webp', alt: '林羿辰醫師 - 國立台灣大學醫學系成績優良獎狀', label: '台大醫學成績優良獎', isPortrait: false },
        { src: '/images/doctor/certificate/certificate3.webp', alt: '林羿辰醫師 - 美國運動學會 ACE-CPT 國際私人教練證照', label: 'ACE-CPT 國際教練證照', isPortrait: false },
        { src: '/images/doctor/certificate/certificate4.webp', alt: '林羿辰醫師 - 國立台灣大學醫學系畢業證書', label: '台大醫學系畢業證書', isPortrait: false },
        { src: '/images/doctor/certificate/certificate5.webp', alt: '林羿辰醫師 - 肌肉骨骼超音波訓練認證證書', label: '超音波認證', isPortrait: true },
        { src: '/images/doctor/certificate/certificate6.webp', alt: '林羿辰醫師 - 中華民國醫師證書', label: '醫師證書', isPortrait: true },
      ].map((cert, index) => (
        <figure key={index} className={`flex-shrink-0 snap-center ${cert.isPortrait ? 'w-[180px] md:w-[220px]' : 'w-[260px] md:w-[320px]'}`}>
          
          <div className={`relative w-full overflow-hidden rounded-lg border border-slate-600 bg-slate-900 shadow-md ${cert.isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
            <Image 
              src={cert.src} 
              alt={cert.alt} 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-500" 
            />
          </div>

          <figcaption className="text-xs text-slate-400 mt-2 text-center bg-slate-900/30 py-2 rounded truncate px-2 border border-slate-700/50">
            {cert.label}
          </figcaption>
          
        </figure>
      ))}
    </div>
    <p className="text-slate-500 text-xs mt-2 text-right">← 左右滑動檢視更多 →</p>
  </div>
</section>


          {/* ✨ 新增：常見問答 FAQ (配合頂部的 JSON-LD) */}
          <section className="mt-12 animate-on-scroll delay-500">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <i className="fa-regular fa-circle-question text-cyan-400 mr-3"></i> 常見問答 FAQ
              </h2>
              <div className="space-y-4">
                  {/* Q1 */}
                  <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-cyan-300 mb-3">為什麼選擇林羿辰醫師？</h3>
                      <p className="text-slate-300 leading-relaxed">
                          林醫師為台大醫學系畢業並接受完整醫學訓練，具備國家認證之復健專科醫師資格。從醫以來經手超過10萬名個案，具備極為豐富的臨床經驗。
                      </p>
                  </div>
                  {/* Q2 */}
                  <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-cyan-300 mb-3">為什麼運動傷害要找林醫師？</h3>
                      <p className="text-slate-300 leading-relaxed">
                          林醫師本身熱愛運動，擅長網球與健身，擁有健身及網球教練執照及校隊經歷，亦成立了一支業餘籃球隊。對於各種運動傷害有深刻的親身經歷，加上門診中有大量滑雪、攀岩及各類賽事受傷的運動族群，因此能以專業且感同身受的角度提供最適合的治療。
                      </p>
                  </div>
                  {/* Q3 */}
                  <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-cyan-300 mb-3">為什麼增生注射或 PRP 要找林醫師？</h3>
                      <p className="text-slate-300 leading-relaxed">
                          林醫師堅持使用高規格超音波儀器，搭配精準的超音波導引注射技術，將藥劑準確送達受傷部位以發揮最佳療效。無論是腳踝扭傷、韌帶與半月板受傷、網球肘等各類運動傷害，或是各種退化性關節炎，皆擁有豐富且成功的治療經驗。
                      </p>
                  </div>
              </div>
          </section>


{/* 區塊 3：權威連結查詢 */}
<section className="mt-8 animate-on-scroll delay-400">
    <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl px-8 py-4 shadow-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            <h3 className="text-2xl font-bold text-white flex items-center shrink-0">
                <i className="fa-solid fa-link text-cyan-400 mr-3"></i> 
                官方資格驗證
            </h3>

            <p className="text-sm text-slate-300 text-center lg:text-left max-w-sm">
              復健科專科醫師（專字第1331號），登錄於台灣復健醫學會會員名冊（會員編號1495）。開啟名冊後請搜尋「林羿辰」。
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full lg:w-auto">
                <a 
                  href="https://ma.mohw.gov.tw/Accessibility/DOCSearch/DOCBasicData?DOC_SEQ=2bJQOvvE5EX3U6eK7eSvhw%3D%3D" 
                  target="_blank" 
                  rel="noopener" 
                  className="flex items-center justify-center px-8 py-3 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-400 border border-slate-600 transition-all font-medium group min-w-[220px]"
                >
                    <i className="fa-solid fa-hospital-user text-lg mr-3 group-hover:scale-110 transition-transform"></i>
                    <span className="text-sm">衛生福利部查詢</span>
                </a>

                <a 
                  href="https://www.pmr.org.tw/associator/associator-all.asp?w/" 
                  target="_blank" 
                  rel="noopener" 
                  className="flex items-center justify-center px-8 py-3 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-400 border border-slate-600 transition-all font-medium group min-w-[220px]"
                >
                    <i className="fa-solid fa-user-doctor text-lg mr-3 group-hover:scale-110 transition-transform"></i>
                    <span className="text-sm">會員名冊查驗（搜尋林羿辰）</span>
                </a>

                <a 
                  href="https://www.toa1997.org.tw/orthopedist/?n=%E6%9E%97%E7%BE%BF%E8%BE%B0&h=&c=&a=" 
                  target="_blank" 
                  rel="noopener" 
                  className="flex items-center justify-center px-8 py-3 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-400 border border-slate-600 transition-all font-medium group min-w-[220px]"
                >
                    <i className="fa-solid fa-user-doctor text-lg mr-3 group-hover:scale-110 transition-transform"></i>
                    <span className="text-sm">骨鬆醫學會查詢</span>
                </a>
            </div>
            
        </div>
    </div>
</section>
          
          {/* 區塊 2：學術發表與研究 */}
          <section className="mt-8 animate-on-scroll delay-400">
            <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <i className="fa-solid fa-book-medical text-cyan-400 mr-3"></i>
                學術論文發表
              </h2>
              <article className="mt-6 rounded-xl border border-cyan-500/30 bg-slate-900/50 p-5 md:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">PubMed indexed research</p>
                <h3 className="mt-3 text-xl font-bold leading-relaxed text-white">
                  Greenstick fracture of the ulnar shaft following physical therapy in an adult: A case report
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  <strong className="text-cyan-300">Lin YC</strong>, Wang WT. <em>Medicine (Baltimore)</em>. 2020;99(50):e23612.
                </p>
                <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-800/80 p-3"><dt className="text-slate-500">PMID</dt><dd className="mt-1 font-semibold text-slate-200">33327331</dd></div>
                  <div className="rounded-lg bg-slate-800/80 p-3"><dt className="text-slate-500">PMCID</dt><dd className="mt-1 font-semibold text-slate-200">PMC7738091</dd></div>
                  <div className="rounded-lg bg-slate-800/80 p-3"><dt className="text-slate-500">DOI</dt><dd className="mt-1 break-all font-semibold text-slate-200">10.1097/MD.0000000000023612</dd></div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="https://pubmed.ncbi.nlm.nih.gov/33327331/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-bold text-cyan-300 hover:bg-cyan-500/20">
                    PubMed 論文資料 <i className="fa-solid fa-up-right-from-square ml-2 text-xs"></i>
                  </a>
                  <a href="https://doi.org/10.1097/MD.0000000000023612" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300">
                    DOI 永久連結 <i className="fa-solid fa-up-right-from-square ml-2 text-xs"></i>
                  </a>
                </div>
              </article>
            </div>
          </section>

          <section className="mt-8 animate-on-scroll delay-400">
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-6 shadow-xl backdrop-blur md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white"><i className="fa-regular fa-newspaper mr-3 text-amber-300"></i>媒體採訪與專家諮詢</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">受《康健雜誌》採訪，針對運動傷害、核心訓練及中高齡運動提供復健醫學觀點。</p>
                </div>
                <span className="text-xs font-semibold text-amber-300">第三方媒體公開資料</span>
              </div>
              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                {mediaCoverage.map((article) => (
                  <article key={article.url} className="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-900/55 p-5 hover:border-amber-400/40">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-bold text-amber-300">康健雜誌</span>
                      <span className="text-slate-500">{article.datePublished}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-7 text-white">{article.headline}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-400">採訪主題：{article.topic}</p>
                    <div className="mt-auto pt-5">
                      <span className={`mr-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${article.isAccessibleForFree ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-700 text-slate-300'}`}>
                        {article.isAccessibleForFree ? '免費全文' : '訂戶內容'}
                      </span>
                      <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-cyan-300 hover:text-cyan-200">
                        閱讀採訪 <i className="fa-solid fa-arrow-right ml-1 text-xs"></i>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  )
}
