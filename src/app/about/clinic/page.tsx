// src/app/about/clinic/page.tsx
import React from 'react'
import Link from '@/components/IntentLink'
import { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
// ✨ 1. 引入動畫組件
import ScrollAnimation from '@/components/ScrollAnimation'

// 1. 引入資料
import { facilitiesData } from '@/data/facilities'
import { getTreatmentBySlug } from '@/data/treatments'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dryichen.com.tw').trim()
const PAGE_PATH = '/about/clinic'
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`

const clinicFaq = [
  {
    question: '肩膀、膝蓋或運動傷害，要照 X 光還是超音波？',
    answer: '兩者觀察的組織不同。X 光主要看骨骼與關節排列；肌肉骨骼超音波可動態觀察肌腱、韌帶、肌肉與神經。醫師會依受傷機轉、症狀與檢查結果決定是否需要影像檢查。',
  },
  {
    question: '第一次看診可以直接做復健或注射嗎？',
    answer: '是否安排復健、進一步影像檢查或自費治療，需由醫師完成問診與評估後決定。每位患者的病因、恢復階段與風險不同，不宜只依設備名稱自行選療程。',
  },
  {
    question: '診所位於哪裡？是否有停車？',
    answer: '宸新復健科位於 300 新竹市東區光復路一段 371 號 B1，鄰近關埔與新竹科學園區，院旁設有專屬汽機車停車空間；實際車位狀況以現場為準。',
  },
]

// ==========================================
// 2. 資料處理邏輯 (混合與排序 - 完整保留)
// ==========================================
const allItems = facilitiesData.map((item) => {
  if ((item as any).isTreatment) {
    const treatment = getTreatmentBySlug(item.id);
    if (treatment) {
      const targetImage = (treatment as any).image || (treatment.images && treatment.images.length > 0 ? treatment.images[0].src : '/images/clinic/default.webp');
      return {
        id: treatment.slug,
        title: treatment.title,
        description: treatment.description,
        imageUrl: targetImage,
        isTreatment: true,
      };
    }
  }
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    imageUrl: item.imageUrl,
    isTreatment: false,
  };
});

// ==========================================
// 3. Meta 設定 (優化 Title 並加入 Geo 標籤)
// ==========================================
export const metadata: Metadata = { 
  // 修正：移除後綴診所名，避免與 layout.tsx 模板疊加
  title: '新竹東區復健科環境與設備｜數位X光、肌骨超音波、復健與早療空間',
  description: '宸新復健科位於新竹市東區光復路、鄰近關埔與竹科，介紹數位X光、肌骨超音波、骨科復健、兒童早療、Redcord、器械皮拉提斯及專屬停車等院內環境與服務。',
  keywords: ['新竹東區復健科', '關埔復健科', '竹科復健科', '光復路復健科', '新竹復健科設備', '新竹X光檢查', '新竹肌骨超音波', '新竹兒童早療', '骨科復健', '復健科停車'],
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    title: '新竹東區復健科環境與設備｜宸新復健科',
    description: '位於新竹市東區光復路，認識數位X光、肌骨超音波、復健與兒童早療空間，以及院內治療服務。',
    url: CANONICAL_URL,
    type: 'website',
    siteName: '新竹宸新復健科診所',
    locale: 'zh_TW',
  },
  // 加入在地化 Geo 標記
  other: {
    'geo.region': 'TW-HCH',
    'geo.placename': '新竹市',
  }
}

export default function ClinicPage() {
  // ==========================================
  // 4. Schema 結構化資料 (完整保留)
  // ==========================================
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首頁', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '關於我們', item: `${SITE_URL}/about` }, 
      { '@type': 'ListItem', position: 3, name: '環境與設備', item: CANONICAL_URL },
    ],
  }

  const jsonLdPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${CANONICAL_URL}#webpage`,
    name: '診所環境與設備介紹',
    description: '新竹市東區光復路復健科診所的檢查設備、復健空間、兒童早療環境與院內服務導覽。',
    url: CANONICAL_URL,
    inLanguage: 'zh-TW',
    about: ['數位X光', '肌肉骨骼超音波', '骨科復健', '兒童早療', '運動治療'],
    spatialCoverage: {
      '@type': 'Place',
      name: '新竹市東區、關埔與新竹科學園區周邊',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '光復路一段371號B1',
        addressLocality: '新竹市',
        addressRegion: '東區',
        postalCode: '300',
        addressCountry: 'TW',
      },
    },
    publisher: { '@id': `${SITE_URL}/#medical-clinic` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${CANONICAL_URL}/${item.id}`,
        name: item.title,
        image: item.imageUrl
      }))
    }
  }

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${CANONICAL_URL}#faq`,
    mainEntity: clinicFaq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <>
      <JsonLd data={jsonLdBreadcrumb} />
      <JsonLd data={jsonLdPage} />
      <JsonLd data={jsonLdFaq} />
      
      {/* ✨ 5. 放置動畫邏輯組件 */}
      <ScrollAnimation />

      <div className="min-h-screen bg-slate-900 text-slate-300 pt-0 -mt-6 pb-12 md:pt-0 md:-mt-8 md:pb-16">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ✨ 6. 返回按鈕區塊動畫 */}
          <div className="animate-on-scroll">
            {/* ✨ 修改處：移除 prefetch={false} 屬性，回復背景智慧靜態預載 */}
            <Link href="/about" className="inline-flex items-center text-cyan-400 mb-2 hover:text-cyan-300 transition-colors group">
                <i className="fa-solid fa-arrow-left mr-2 group-hover:-translate-x-1 transition-transform"></i> 返回關於我們
            </Link>
          </div>

          {/* ✨ 7. 標題區塊動畫 */}
          <div className="mb-12 text-center animate-on-scroll">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-wider">專業醫療設備與環境</h1>
              <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full mb-4"></div>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                宸新復健科位於新竹市東區光復路一段、鄰近關埔與竹科。我們引進完整的檢查與復健設備，並打造成人骨科復健、兒童早療及運動訓練空間，協助醫師從評估、診斷到功能恢復安排合適流程。
              </p>
          </div>

          <section className="grid gap-5 md:grid-cols-3 mb-12 animate-on-scroll delay-100" aria-label="診所設備特色">
            {[
              ['先釐清問題，再安排治療', '數位 X 光協助觀察骨骼與關節；肌肉骨骼超音波可動態評估肌腱、韌帶、肌肉與神經。實際檢查由醫師依症狀與理學檢查判斷。'],
              ['成人、兒童分區規劃', '院內設有骨科復健區、兒童早療專區及運動訓練設備，讓不同年齡與功能需求都有適合的空間。'],
              ['新竹東區就醫動線', '地址為 300 新竹市東區光復路一段 371 號 B1，鄰近關埔與竹科，並設有專屬汽機車停車空間。'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
                <h2 className="text-lg font-bold text-cyan-300 mb-3">{title}</h2>
                <p className="text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </section>

          <div className="mb-6 animate-on-scroll">
            <h2 className="text-2xl font-bold text-white">院內環境、檢查設備與服務導覽</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">設備頁為院內實際環境介紹；標示「治療服務導覽」的頁面是方便瀏覽的分身網址，正式完整內容仍以治療專區為主要版本。</p>
          </div>

          {/* ✨ 8. 卡片網格區塊 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-on-scroll delay-100">
            {allItems.map((item) => (
              /* ✨ 修改處：移除 prefetch={false} 屬性，解凍背景快取，換回極速流暢的秒開體感 */
              <Link 
                key={item.id} 
                href={`/about/clinic/${item.id}`} 
                className="group bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 flex flex-col"
              >
                  {/* 圖片區塊 (優化 Alt 描述) */}
                  <div className="h-48 overflow-hidden relative bg-slate-800">
                    <img 
                      src={item.imageUrl} 
                      alt={`新竹宸新復健科專業設備介紹：${item.title}`} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                    {item.isTreatment && (
                      <span className="absolute left-4 top-4 rounded-full border border-amber-300/40 bg-slate-950/90 px-3 py-1 text-xs font-bold text-amber-300">治療服務導覽</span>
                    )}
                  </div>
                  
                  {/* 文字區塊 */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors flex items-center justify-between">
                       {item.title}
                       <i className="fa-solid fa-angle-right opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all text-sm"></i>
                    </h2>
                    
                    <p className="text-slate-400 line-clamp-2 mb-4 flex-grow text-sm leading-relaxed">
                       {item.description}
                    </p>
                    
                    <div className="text-right mt-auto">
                       <span className="text-cyan-400 font-semibold text-sm group-hover:underline decoration-cyan-400/50 underline-offset-4">
                         了解更多 <i className="fa-solid fa-arrow-right ml-1 text-xs"></i>
                       </span>
                    </div>
                  </div>
              </Link>
            ))}
          </div>

          <section className="mt-14 rounded-2xl border border-slate-700 bg-slate-800/50 p-6 md:p-8 animate-on-scroll" aria-labelledby="clinic-faq-title">
            <h2 id="clinic-faq-title" className="text-2xl font-bold text-white">就醫與設備常見問題</h2>
            <div className="mt-6 space-y-4">
              {clinicFaq.map((item) => (
                <details key={item.question} className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
                  <summary className="cursor-pointer font-bold text-cyan-300">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  )
}
