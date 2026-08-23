interface JsonLdProps {
  data: Record<string, any>
}

const DOCTOR_PROFILE_URL = 'https://www.dryichen.com.tw/about/doctors'
const DOCTOR_ID = `${DOCTOR_PROFILE_URL}#dr-yichen`
const PMR_MEMBER_DIRECTORY_URL = 'https://www.pmr.org.tw/associator/associator-all.asp?w/'

function normalizeDoctorEntity(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(normalizeDoctorEntity)
  }

  if (!value || typeof value !== 'object') {
    return value
  }

  const entity = Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, normalizeDoctorEntity(child)])
  ) as Record<string, any>

  const types = Array.isArray(entity['@type']) ? entity['@type'] : [entity['@type']]
  const isPerson = types.includes('Person') || types.includes('Physician')
  const isDrLin = typeof entity.name === 'string' && entity.name.replace(/\s|醫師/g, '') === '林羿辰'

  if (!isPerson || !isDrLin) {
    return entity
  }

  // 所有內容頁都指向同一位醫師實體；完整資格只在醫師介紹頁揭露並以可見文字佐證。
  entity['@type'] = 'Person'
  entity['@id'] = DOCTOR_ID
  entity.name = '林羿辰醫師'
  entity.url = DOCTOR_PROFILE_URL
  entity.jobTitle ||= '復健科專科醫師、宸新復健科診所院長'

  if (Array.isArray(entity.sameAs)) {
    entity.sameAs = entity.sameAs.filter((url: unknown) => url !== PMR_MEMBER_DIRECTORY_URL)
  }

  return entity
}

/**
 * JSON-LD 结构化数据组件
 * 用于 SEO 和搜索引擎理解页面内容
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(normalizeDoctorEntity(data)) }}
    />
  )
}
