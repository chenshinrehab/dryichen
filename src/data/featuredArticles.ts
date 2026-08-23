import type { NewsPost } from './news'

// 新增或外部採訪延伸文章集中在此，避免改寫既有大型文章資料檔。
export const featuredArticlesData: NewsPost[] = [
  {
    id: 'middle-aged-basketball-safety-guide',
    title: '40歲後還能打籃球嗎？中高齡安全打法、風險評估與防傷指南',
    lastModified: '2026-08-23',
    category: '衛教文章',
    date: '2026-08-23',
    summary: '年齡增加不代表必須離開球場。林羿辰醫師接受《康健雜誌》採訪後，由宸新復健科從臨床角度重新整理：中高齡族群可透過降低對抗、改打半場或以投籃為主，搭配心肺、骨質與基礎體能評估，更安全地享受籃球。',
    coverImage: '/images/news/article/basketball-injury-analysis.webp',
    seoTitle: '40歲後打籃球安全指南｜中高齡打法、暖身與運動傷害預防',
    seoDescription: '中高齡還能打籃球嗎？林羿辰復健科醫師整理40歲後的肌力、關節與骨質風險，提供投籃、半場、走動式籃球及暖身防傷建議。',
    keywords: [
      '中高齡打籃球',
      '40歲後運動',
      '高齡運動',
      '籃球運動傷害',
      '籃球暖身',
      '籃球護膝',
      '籃球護踝',
      '骨質疏鬆運動',
      '新竹復健科',
      '林羿辰醫師',
    ],
    contentHtml: `
<div style="background-color: #ecfeff; border-left: 4px solid #0891b2; padding: 1.5rem; margin-bottom: 2rem; border-radius: 0.5rem;">
  <p style="margin: 0; color: #334155; line-height: 1.8;">
    <strong style="color: #0e7490;">編輯說明：</strong>本文由宸新復健科依林羿辰醫師接受《康健雜誌》採訪的專業觀點，加入門診常見問題重新整理與延伸撰寫，並非康健原文轉載。想閱讀人物故事與完整採訪，可於文末前往《康健雜誌》原始文章。
  </p>
</div>

<p>不少人年輕時喜歡打籃球，到了40歲以後，卻因為膝蓋不適、體力下降或擔心受傷而不敢再上場。其實，<strong>年齡增加不等於必須停止運動，關鍵是重新選擇適合目前身體狀態的強度、打法與恢復節奏</strong>。</p>

<h2>40歲後打籃球，身體有哪些改變？</h2>
<p>隨年齡增加，肌肉量、爆發力、肌耐力及神經肌肉協調可能逐漸下降；急停、變向與落地時的反應，也可能不如年輕時迅速。關節軟骨彈性、本體感覺及骨質狀態同樣會影響運動安全。</p>
<p>這些變化可能讓中高齡球友更容易出現腳踝扭傷、膝關節半月板或韌帶受傷，以及落地或碰撞造成的骨折。若下肢力量不足，投籃時也可能過度依賴肩膀、手臂或手腕代償。</p>

<h2>不必硬打全場：三種較友善的籃球方式</h2>
<p>林羿辰醫師在《康健雜誌》採訪中建議，中高齡族群可依自身能力調整玩法：</p>
<ul>
  <li><strong>以定點或移動投籃為主：</strong>保留手眼協調與投籃樂趣，減少大量衝刺和身體碰撞。</li>
  <li><strong>改打半場：</strong>縮短移動距離，降低反覆全速折返帶來的心肺與下肢負荷。</li>
  <li><strong>採走動式打法：</strong>以走動取代高速跑動，避免突然衝刺、急停與激烈卡位。</li>
</ul>
<p>玩法調整不是「退步」，而是把運動變成能長期維持的生活習慣。適度的投籃、傳球與團隊互動，仍可兼顧活動量、協調訓練與社交參與。</p>

<h2>上場前，先確認三件事</h2>
<ol>
  <li><strong>心肺與心血管狀況：</strong>若過去有胸悶、暈厥、心律不整或心血管疾病，應先與醫師討論合適強度。</li>
  <li><strong>骨質與過去病史：</strong>停經後女性、曾發生低衝擊骨折或有骨質疏鬆風險者，可先評估骨質狀態。</li>
  <li><strong>基礎體能與舊傷：</strong>反覆膝痛、腳踝習慣性扭傷或長時間沒有規律運動者，不宜直接回到高強度比賽。</li>
</ol>

<h2>降低受傷風險的實用準備</h2>
<ul>
  <li>打球前安排循序漸進的動態暖身，不要一到球場就全力衝刺。</li>
  <li>平時訓練臀肌、股四頭肌、小腿與軀幹穩定能力，改善落地及變向控制。</li>
  <li>穿著尺寸合適、抓地與支撐性足夠的籃球鞋；有舊傷者可依專業建議使用護踝或護膝。</li>
  <li>從較短時間、較低強度開始，並在運動日之間保留恢復時間。</li>
  <li>疲勞時動作品質會下降；若已無法穩定落地或跟上節奏，應主動休息。</li>
</ul>

<h2>哪些情況不宜勉強繼續？</h2>
<p>若運動時出現胸痛、明顯呼吸困難、頭暈或接近昏厥，應立即停止並尋求醫療協助。若關節突然腫脹、無法承重、出現明顯不穩或疼痛持續惡化，也應接受專業評估，不要只靠貼布或止痛藥硬撐。</p>

<div style="background-color: #fff7ed; border: 1px solid #fdba74; padding: 1.5rem; margin-top: 2rem; border-radius: 0.75rem; color: #7c2d12;">
  <h2 style="color: #9a3412; margin-top: 0;">採訪原文與雙向連結說明</h2>
  <p style="margin-bottom: 0.75rem;">《康健雜誌》原文已明確標示諮詢專家為「宸新復健科診所院長林羿辰」，並連結至本站醫師介紹頁；本站則於此提供原始採訪連結，形成可驗證的來源關係。</p>
  <p style="margin-bottom: 0;">
    <a href="https://www.commonhealth.com.tw/article/94441?from=search" target="_blank" rel="noopener noreferrer" style="color: #c2410c; font-weight: bold; text-decoration: underline; text-underline-offset: 3px;">閱讀《康健雜誌》：誰說老了不能打籃球？63歲阿嬤找回青春動力！</a>
  </p>
</div>

<p style="margin-top: 2rem; font-size: 0.95rem; color: #94a3b8;">本文為一般健康與運動衛教，不能取代個別診斷。若有慢性病、骨質疏鬆、近期受傷或長期未運動，開始籃球訓練前可先接受醫療或運動能力評估。</p>
    `,
    referencesHtml: `
<ol>
  <li>梅緣緣。《康健雜誌》：〈誰說老了不能打籃球？63歲阿嬤找回青春動力！換3種打法，中高齡也能熱血投籃〉，2026-08-20。<a href="https://www.commonhealth.com.tw/article/94441?from=search" target="_blank" rel="noopener noreferrer">前往原始採訪</a></li>
</ol>
    `,
  },
]
