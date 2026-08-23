// src/app/about/clinic/[slug]/page.tsx

import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { facilitiesData, getFacilityById } from '@/data/facilities'
import { getTreatmentBySlug, getAllTreatmentSlugs } from '@/data/treatments'
import ArticleDetail, { ArticleData } from '@/components/ArticleDetail'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dryichen.com.tw').trim()

interface PageProps { params: { slug: string } } 

const facilityGuides: Record<string, { heading: string; points: string[]; note: string }> = {
  'waiting-area': {
    heading: '候診與無障礙動線重點',
    points: ['電梯可抵達 B1 診所樓層', '輪椅、助行器與嬰兒車可進入主要候診動線', '成人看診與親子就醫皆可使用的休息空間'],
    note: '若需要輪椅協助或有特殊就醫需求，可在報到時先告知現場人員。',
  },
  parking: {
    heading: '開車與騎車前往須知',
    points: ['診所位於新竹市東區光復路一段 371 號 B1', '鄰近關埔與新竹科學園區通勤區域', '院旁設有專屬汽機車停車空間'],
    note: '停車位仍可能受尖峰時段影響，實際位置與使用方式請依現場指引。',
  },
  'x-ray': {
    heading: '數位 X 光適合評估什麼？',
    points: ['疑似骨折、關節排列或退化變化', '脊椎側彎、骨齡與部分骨骼結構評估', '拍攝後由醫師結合理學檢查解讀影像'],
    note: 'X 光無法完整呈現肌腱與韌帶；孕婦、可能懷孕者或兒童拍攝前請主動告知醫療人員。',
  },
  ultrasound: {
    heading: '肌肉骨骼超音波適合評估什麼？',
    points: ['肌腱、韌帶、肌肉、滑囊與周邊神經', '可配合動作觀察組織的動態變化', '需要時可作為醫師執行精準注射的即時導引'],
    note: '是否需要超音波或注射治療，仍須由醫師依病史、身體檢查與影像結果判斷。',
  },
  'ortho-rehab': {
    heading: '骨科復健區可協助的方向',
    points: ['急慢性疼痛的物理治療與症狀控制', '受傷或手術後的關節活動度與肌力恢復', '由醫師與治療團隊依恢復階段調整復健計畫'],
    note: '復健儀器不是越多越好；療程內容、強度與頻率需依診斷及個人反應安排。',
  },
  'pediatric-early-intervention': {
    heading: '兒童早療空間與評估方向',
    points: ['依兒童需求安排物理、職能或語言相關評估', '透過遊戲與活動練習動作、感覺統合及溝通能力', '家長可與治療師討論居家練習與階段目標'],
    note: '兒童發展速度存在個別差異；是否需要早療及服務頻率，應以專業評估結果為準。',
  },
  redcord: {
    heading: 'Redcord 懸吊訓練重點',
    points: ['利用支撐與不穩定環境調整動作難度', '練習軀幹控制、肌肉協調與特定功能動作', '可依疼痛、肌力與動作品質漸進調整'],
    note: '懸吊訓練並非所有疼痛都適合，開始前需由治療人員評估動作與負荷。',
  },
  'pilates-reformer': {
    heading: '器械皮拉提斯的訓練特色',
    points: ['彈簧阻力可輔助或增加動作負荷', '著重呼吸、核心控制、關節活動與動作品質', '可依一般體能、姿勢需求或復健階段個別調整'],
    note: '若正處於急性疼痛、術後或有骨質疏鬆等狀況，應先接受醫療評估再安排課程。',
  },
  'scoliosis-rack': {
    heading: '脊椎側彎訓練評估重點',
    points: ['先了解側彎角度、旋轉、骨骼成熟度與症狀', '透過個別化擺位、呼吸與姿勢控制練習', '依成長階段追蹤，必要時與影像或其他專科評估配合'],
    note: '矯正架與運動訓練不能取代完整診斷；青少年仍在成長時，更需要依醫囑定期追蹤。',
  },
}

// ==========================================
// 1. SSG: 產生所有路徑
// ==========================================
export async function generateStaticParams() {
  const facilities = facilitiesData.map((item) => ({ slug: item.id }));
  const treatments = getAllTreatmentSlugs();
  return Array.from(new Set([...facilities, ...treatments].map((item) => item.slug)))
    .map((slug) => ({ slug }));
}

// ==========================================
// 2. Meta 設定 (SEO)
// ==========================================
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug; 

  // A. 檢查是否為設備
  const facility = getFacilityById(slug);
  if (facility && !(facility as any).isTreatment) {
    const canonicalUrl = `${SITE_URL}/about/clinic/${slug}`;
    return {
      // 修正：移除後綴，交給 layout.tsx 模板處理以避免重複
      title: `${facility.title} - 診所設備介紹 | 新竹宸新復健科`, 
      authors: [{ name: '林羿辰醫師', url: SITE_URL }],
      publisher: '宸新復健科診所-林羿辰醫師',
      description: facility.description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: `${facility.title} | 新竹宸新復健科`,
        description: facility.description,
        url: canonicalUrl, // 修正：OG URL 應指向具體頁面而非首頁
        type: 'website',
        siteName: '新竹宸新復健科診所',
      },
      // 補上在地化標記
      other: {
        'geo.region': 'TW-HCH',
        'geo.placename': '新竹市',
      }
    };
  }

  // B. 檢查是否為治療
  const treatment = getTreatmentBySlug(slug);
  if (treatment) {
    const canonicalUrl = `${SITE_URL}/treatments/${slug}`;
    const mirrorUrl = `${SITE_URL}/about/clinic/${slug}`;
    return {
      title: `${treatment.title}院內服務導覽｜新竹宸新復健科`,
      description: `${treatment.description} 本頁為診所設備與服務導覽，完整治療說明以治療專區為準。`,
      alternates: {
        canonical: canonicalUrl, // 指向本尊
      },
      openGraph: {
        title: `${treatment.title}院內服務導覽 | 新竹宸新復健科`,
        description: treatment.description,
        url: mirrorUrl,
        type: 'website',
      },
      other: {
        'geo.region': 'TW-HCH',
        'geo.placename': '新竹市',
      }
    };
  }

  return { title: '頁面不存在' };
}

// ==========================================
// 3. 頁面主體
// ==========================================
export default function ClinicHybridPage({ params }: PageProps) {
  const slug = params.slug; 
  const currentUrl = `${SITE_URL}/about/clinic/${slug}`;

  // ----------------------------------------------------
  // 情境 A: 這是原本的診所設備
  // ----------------------------------------------------
  const facility = getFacilityById(slug);
  if (facility && !(facility as any).isTreatment) {
    const guide = facilityGuides[facility.id]
    const supplementalHtml = guide ? `
      <section>
        <h2>${guide.heading}</h2>
        <ul>${guide.points.map((point) => `<li>${point}</li>`).join('')}</ul>
        <h3>使用設備前的重要提醒</h3>
        <p>${guide.note}</p>
        <p>宸新復健科位於<strong>新竹市東區光復路一段 371 號 B1</strong>，鄰近關埔與新竹科學園區。實際檢查或訓練內容，請由醫師及治療團隊依個別狀況評估。</p>
      </section>
    ` : ''
    const articleData: ArticleData = {
      title: facility.title,
      description: facility.description,
      contentHtml: `${facility.contentHtml}${supplementalHtml}`,
      heroImage: facility.imageUrl, 
      youtubeVideoId: (facility as any).youtubeVideoId,
      keywords: facility.keywords,
      lastModified: facility.lastModified,
    };

    const jsonLdDevice = {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: `${facility.title} - 設備介紹`,
        description: facility.description,
        url: currentUrl,
        mainEntity: {
            '@type': 'MedicalDevice',
            name: facility.title,
            image: facility.imageUrl,
        }
    };

    return (
      <>
        <JsonLd data={jsonLdDevice} />
        <ArticleDetail 
          data={articleData} 
          backLink={{ href: '/about/clinic', label: '返回設備列表' }}
          currentUrl={currentUrl}
          layoutStyle="hero"
        />
      </>
    );
  }

  // ----------------------------------------------------
  // 情境 B: 治療項目
  // ----------------------------------------------------
  const treatment = getTreatmentBySlug(slug);
  if (treatment) {
      const canonicalUrl = `${SITE_URL}/treatments/${slug}`;
      const articleData: ArticleData = {
        title: treatment.title,
        subtitle: treatment.subtitle,
        description: treatment.description,
        contentHtml: treatment.contentHtml,
        images: treatment.images,
        youtubeVideoId: treatment.youtubeVideoId,
        whyChooseUs: treatment.whyChooseUs,
        treatmentFocus: treatment.treatmentFocus,
        qaList: treatment.qaList,
      };

      const jsonLdMirror = {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        '@id': `${currentUrl}#webpage`,
        url: currentUrl,
        name: `${treatment.title}院內服務導覽`,
        description: treatment.description,
        inLanguage: 'zh-TW',
        isPartOf: { '@id': `${SITE_URL}/about/clinic#webpage` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        about: { '@type': 'MedicalTherapy', name: treatment.title },
        publisher: { '@id': `${SITE_URL}/#medical-clinic` },
      };

      return (
        <>
          <JsonLd data={jsonLdMirror} />
          <ArticleDetail
            data={articleData}
            backLink={{ href: '/about/clinic', label: '返回設備與服務列表' }}
            currentUrl={currentUrl}
            layoutStyle="standard"
            canonicalNotice={{
              label: '院內服務導覽分身頁',
              description: '這個網址供您從診所環境與設備頁瀏覽；內容的正式主要版本與後續更新以治療專區為準。',
              href: `/treatments/${slug}`,
              linkLabel: `前往「${treatment.title}」正式完整頁`,
            }}
          />
        </>
      );
  }

  notFound();
}
