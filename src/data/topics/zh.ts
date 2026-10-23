import type { TopicLocaleContent } from '../topic-types';

export const zh: TopicLocaleContent = {
  'ruta-cascadas-tobera': {
    slug: 'ruta-cascadas-tobera',
    category: 'tobera',
    title: '托贝拉瀑布步道：如何走莫利纳尔小径',
    metaTitle: '托贝拉瀑布路线：起点、距离与看点',
    metaDescription: `如何走托贝拉瀑布旁的莫利纳尔步道（Paseo del Molinar）：从休闲区出发、观景台、所需时间与通往弗里亚斯的连接。`,
    intro: `莫利纳尔步道（Paseo del Molinar）是一条有路标、难度低的步道，让你不必离开托贝拉村就能看到托贝拉瀑布和莫利纳尔河上几处较小的瀑布。步道从村属的休闲区步行出发，距主入口约 400 米。`,
    sections: [
      { id: 'start', heading: '路线从哪开始', body: `步道始于托贝拉休闲区，那里有桌椅、洗手间（按休闲区开放时间）、说明牌和自行车架。从这里沿着夯实并设有标志的小路（白色—红色地方步道 SL-BU 17）环绕瀑布，回到起点形成环线。` },
      { id: 'views', heading: '观景台与看点', body: `沿途有上观景台（可达、俯瞰主瀑布）和瀑布底部下方的下观景台，可看到活体石灰华。沿河床还有几处较小瀑布和旧磨坊遗迹，正是地名由来。` },
      { id: 'time', heading: '时间与难度', body: `完整环线按轻松步速约需 1.5–2.5 小时，上段为缓坡。雨后地面易滑，建议穿包脚防滑鞋。` },
    ],
    faq: [
      { q: '适合老人和小孩吗？', a: `大部分适合。上观景台为缓坡可步行；下到瀑底需留意湿滑岩石。婴儿车可留在休闲区。` },
      { q: '可以不跟向导自己走吗？', a: `可以。路标和说明牌支持自助游览。团体地质导览可在弗里亚斯市政旅游办公室咨询。` },
      { q: '有到弗里亚斯的长步道吗？', a: `有。PR-BU 15（Raíces de Castilla）是连接本区多个村镇的较长路线，另有标志支路沿莫利纳尔河岸连接托贝拉与弗里亚斯老城。` },
    ],
    related: ['como-llegar', 'aparcamiento', 'que-ver-en-tobera', 'fotos', 'ruta-frias-tobera'],
  },

  'como-llegar': {
    slug: 'como-llegar',
    category: 'practico',
    title: '如何到达托贝拉（布尔戈斯省弗里亚斯辖区）',
    metaTitle: '如何到达托贝拉：自驾、巴士与最后几公里',
    metaDescription: `如何自驾从布尔戈斯、毕尔巴鄂或维多利亚前往托贝拉瀑布，最后一段走 BU-V-1002，以及到弗里亚斯的公共交通。`,
    intro: `托贝拉是布尔戈斯省拉斯梅林达德斯地区弗里亚斯市的一个村。自驾最方便；乘公共交通可到弗里亚斯，再步行或打车走完最后一段。`,
    sections: [
      { id: 'car', heading: '自驾', body: `从布尔戈斯市区（约 78 公里，约 1 小时 10 分）走 N-234 到布里维斯卡，再经 BU-V-1001、BU-V-1002 前往弗里亚斯和托贝拉。最后 3 公里弯道较急，雨天或雪天请小心。` },
      { id: 'public', heading: '公共交通', body: `有布尔戈斯—布里维斯卡的巴士，可转乘到弗里亚斯，在托贝拉路口下车，距上观景台约 1 公里多的铺装路。周末班次较少，出行前请确认。从布尔戈斯、维多利亚、毕尔巴鄂或桑坦德机场建议租车。` },
      { id: 'gps', heading: '导航如何设目的地', body: `使用地址「C. San Vicente, 2, 09211 Tobera, Burgos」或官方 Google 地图链接。最后一段会失去信号，出发前请下载路线。` },
    ],
    faq: [
      { q: '没有车能去托贝拉吗？', a: `可以：搭巴士到弗里亚斯，再步行/打车走完最后一段，但班次有限。详见「无车出行」页。` },
      { q: '有收费或必走高速吗？', a: `没有。全程走普通公路（N-234 及地方公路），唯一花费是油费，托贝拉停车免费。` },
      { q: '离毕尔巴鄂多远？', a: `约 90–100 公里（约 1 小时 30 分—1 小时 45 分），经 A-625 / N-625、N-232 前往弗里亚斯一带。` },
    ],
    related: ['aparcamiento', 'sin-coche', 'ruta-frias-tobera', 'excursion-desde-bilbao', 'excursion-desde-burgos'],
  },

  'aparcamiento': {
    slug: 'aparcamiento',
    category: 'practico',
    title: '托贝拉在哪里停车：区域与限制',
    metaTitle: '托贝拉停车：休闲区、紧邻入口与周末封闭',
    metaDescription: `托贝拉瀑布附近停车：村属休闲区（免费）与紧邻入口区域，及其季节性时间与封闭安排。`,
    intro: `托贝拉瀑布附近的停车为公共且免费，由弗里亚斯市政府管理。了解两个区域和旺季封闭安排能避免扑空。`,
    sections: [
      { id: 'area', heading: '托贝拉休闲区', body: `主要选择：数十个免费车位，含无障碍车位、自行车架和日间指示牌。距上观景台约 400 米（步行约 6 分钟）。` },
      { id: 'immediate', heading: '紧邻入口区域', body: `步道起点旁有少量车位，保留给行动不便者和应急车辆。春至秋的周末及节假日的 11:00–17:00，这一紧邻入口通常对私家车封闭，以保障安全与容量。` },
      { id: 'tip', heading: '避免没车位的建议', body: `春夏季请在 09:00 前或傍晚抵达。若紧邻入口封闭，停在休闲区，步行约 15 分钟下坡到下游观景台。` },
    ],
    faq: [
      { q: '停车收费吗？', a: `不收。两个区域均公共免费，现场无商业收费停车场。` },
      { q: '有房车车位吗？', a: `休闲区可停轿车；过夜请使用保护区外的合规房车区。` },
      { q: '托贝拉能充电吗？', a: `托贝拉和瀑布均无充电点。最近已知充电桩在弗里亚斯（老桥停车场，慢充）和布里维斯卡（快充）。` },
    ],
    related: ['como-llegar', 'accesibilidad', 'con-ninos', 'bano-y-normas'],
  },

  'fotos': {
    slug: 'fotos',
    category: 'tobera',
    title: '托贝拉瀑布摄影：在哪拍、何时拍',
    metaTitle: '托贝拉瀑布照片：最佳观景台与光线',
    metaDescription: `托贝拉瀑布摄影指南：上下观景台拍摄点、最佳光线与爱护环境。`,
    intro: `托贝拉瀑布因石灰华跌水和河岸林相，是拉斯梅林达德斯地区被拍得最多的景点之一。以下是最能利用光线的点位与时机。`,
    sections: [
      { id: 'points', heading: '拍摄点', body: `上观景台俯瞰主瀑布（约 22 米）和石灰岩峡谷，适合广角；瀑底侧光凸显石灰华结晶与水面倒影。托贝拉峡谷（Cañón de Tobera）岩壁可见地层与喀斯特泉。` },
      { id: 'light', heading: '最佳光线', body: `清晨（春夏日出）在上观景台对比更好、逆光更少；日落暖光衬托秋叶。拍流水慢门请带三脚架。` },
      { id: 'respect', heading: '负责任摄影', body: `请勿离开观景台或下水拍照：石灰华脆弱且属 Natura 2000 保护。未经许可勿飞无人机，勿惊扰崖栖鸟类。` },
    ],
    faq: [
      { q: '可以飞无人机吗？', a: `未经明确许可不行。该区域受保护，无人机飞行受保护与安全规则限制。` },
      { q: '哪个季节最好拍？', a: `春季水量大且有野 orchids；秋季落叶色彩好。冬季边缘可见冰晶。` },
    ],
    related: ['ruta-cascadas-tobera', 'mejor-epoca', 'que-ver-en-tobera', 'mapa'],
  },

  'bano-y-normas': {
    slug: 'bano-y-normas',
    category: 'tobera',
    title: '托贝拉能游泳吗？规定与禁止事项',
    metaTitle: '托贝拉能游泳吗？游泳、用火与野餐规定',
    metaDescription: `托贝拉瀑布区域规定：水潭禁止游泳、禁止一切用火与烧烤，以及何处可野餐。`,
    intro: `托贝拉瀑布区域受 Natura 2000 网络与森林防火规定保护，到访前值得了解相关规定。`,
    sections: [
      { id: 'swim', heading: '游泳', body: `禁止人员在水潭中游泳：为保护本地河虾（受保护物种）并防范河水突涨。欣赏水体最佳方式是站在观景台。` },
      { id: 'fire', heading: '用火、烧烤与炉具', body: `整个保护 perimeter 绝对禁止（卡斯蒂利亚—莱昂森林防火法）。高或极高风险期罚款可能很高。` },
      { id: 'picnic', heading: '野餐', body: `仅可在村属休闲区指定桌椅处进行，不可在步道、观景台或河床野餐。` },
    ],
    faq: [
      { q: '为什么不能游泳？', a: `为保护受保护的水生物种，也出于防范河水突涨的安全考虑。` },
      { q: '那在哪里吃？', a: `在休闲区桌椅（禁火）或托贝拉、弗里亚斯的餐饮店。` },
      { q: '步道上能抽烟吗？', a: `高火险期不可；为保护环境也最好避免。` },
    ],
    related: ['con-perro', 'picnic-y-merenderos', 'aparcamiento', 'con-ninos'],
  },

  'mejor-epoca': {
    slug: 'mejor-epoca',
    category: 'tobera',
    title: '托贝拉最佳游览季节',
    metaTitle: '托贝拉最佳游览季节：水量、天气与推荐',
    metaDescription: `何时游览托贝拉瀑布：各季水量、气候、人流及避免拥挤与打滑的建议。`,
    intro: `托贝拉瀑布全年可游，但莫利纳尔河水量随季节变化很大。选对日期能提升体验与出片。`,
    sections: [
      { id: 'spring', heading: '春季（3–6 月）', body: `冬雨与融雪后水量最大，河岸葱绿、野 orchids 盛开。步道可能湿滑，请穿合适鞋。` },
      { id: 'autumn', heading: '秋季（9–11 月）', body: `落叶林呈赭红、人少，光线好、气温宜人，适合步行。` },
      { id: 'summer-winter', heading: '夏冬', body: `夏季林荫清凉，但避开正午（12–16 时）；冬季静谧，边缘可见冰晶，但步道更滑。` },
    ],
    faq: [
      { q: '什么时候水最多？', a: `3 至 6 月冬雨与融雪后；9 月通常最小。` },
      { q: '有旺季拥挤吗？', a: `春夏周末与节假日的 11:00–17:00 较挤，早到或傍晚停车更轻松。` },
    ],
    related: ['fotos', 'ruta-cascadas-tobera', 'bano-y-normas', 'con-ninos'],
  },

  'que-ver-en-tobera': {
    slug: 'que-ver-en-tobera',
    category: 'tobera',
    title: '托贝拉看点：建议游览顺序',
    metaTitle: '托贝拉看点：瀑布、莫利纳尔步道、遗产与观景台',
    metaDescription: `托贝拉除瀑布外的看点：莫利纳尔步道、观景台、磨坊遗迹与村落环境。`,
    intro: `托贝拉虽小，但集中了几处近距离的看点。以下顺序帮你从容游览。`,
    sections: [
      { id: 'order', heading: '建议顺序', body: `1) 在休闲区与说明牌停留。2) 上到上观景台。3) 下行至下观景台与瀑底。4) 沿河床看较小瀑布与磨坊遗迹。5) 在村中喝咖啡或用餐。` },
      { id: 'heritage', heading: '民族志遗产', body: `莫利纳尔河得名于沿河一系列历史磨坊，其水渠与石墙在步道上可见。圣维森特教堂与圣玛利亚—德拉奥斯小堂补充了村落及周边的文化兴趣。` },
      { id: 'nature', heading: '自然环境', body: `托贝拉峡谷与河岸林为受保护栖息地（Natura 2000）。只看不摸：石灰华生长极慢且脆弱。` },
    ],
    faq: [
      { q: '在托贝拉需要多久？', a: `若走步道并停下来用餐，约 2–4 小时。上午中段通常最佳。` },
      { q: '只为瀑布值得来吗？', a: `值得，但结合 8 公里外的弗里亚斯会让一天更完整。` },
    ],
    related: ['ruta-cascadas-tobera', 'rio-molinar-y-molinos', 'ermitas-y-puente-tobera', 'que-ver-en-frias', 'donde-comer'],
  },

  'que-ver-en-frias': {
    slug: 'que-ver-en-frias',
    category: 'frias',
    title: '弗里亚斯看点：中世纪小镇指南',
    metaTitle: '弗里亚斯看点：城堡、古桥、悬空民居与圣维森特教堂',
    metaDescription: `距托贝拉 8 公里的弗里亚斯中世纪小镇看点：城堡、加固古桥、悬空民居、教堂与埃布罗河观景。`,
    intro: `弗里亚斯是布尔戈斯保存最完好的中世纪聚落之一，也是托贝拉瀑布的自然补充。若安排好交通，半天或下午都装得下。`,
    sections: [
      { id: 'old-town', heading: '老城', body: `弗里亚斯保留石板街、岩上城堡、埃布罗河上加固的老桥，以及临河悬空民居，是一段紧凑又出片的步行。` },
      { id: 'sanvicente', heading: '圣维森特·马尔蒂尔教堂', body: `圣维森特堂区教堂是弗里亚斯主要宗教建筑，也是步行中的地标。开放时间请咨询旅游办公室。` },
      { id: 'base', heading: '以弗里亚斯为基地', body: `弗里亚斯汇集数家餐厅和补给店（距瀑布 8 公里），是托贝拉路线后用餐的合理地点。` },
    ],
    faq: [
      { q: '托贝拉到弗里亚斯多久？', a: `自驾约 8 公里（10–15 分钟）。步行走标志步道是更长的一天，见专门路线页。` },
      { q: '只为瀑布值得去弗里亚斯吗？', a: `值得。瀑布 + 弗里亚斯是本区最完整的组合。` },
    ],
    related: ['castillo-de-frias', 'puente-medieval-frias', 'casas-colgadas-frias', 'iglesia-san-vicente-frias', 'donde-comer'],
  },

  'donde-comer': {
    slug: 'donde-comer',
    category: 'comer',
    title: '托贝拉与弗里亚斯在哪里吃',
    metaTitle: '托贝拉与弗里亚斯哪里吃：餐厅类型与如何选择',
    metaDescription: `托贝拉瀑布附近用餐：托贝拉与弗里亚斯的餐厅、卡斯蒂利亚菜，以及按场景如何选择。`,
    intro: `瀑布路线后，本区在托贝拉村与 8 公里外的弗里亚斯都有餐饮。本页按位置与餐型比较，不推荐具体商家。`,
    sections: [
      { id: 'tobera', heading: '在托贝拉吃', body: `村中有临河餐饮，适合走完瀑布后不挪车就用餐，为家庭式、自然场景。` },
      { id: 'frias', heading: '在弗里亚斯吃', body: `弗里亚斯选择更多：传统卡斯蒂利亚餐厅、pinchos 与 raciones 小酒馆、老城中的甜点与咖啡。是当天午餐的合理基地。` },
      { id: 'choose', heading: '如何选择', body: `若想路线后快速吃，留在托贝拉；想散步比较，去弗里亚斯。旺季请预订，并确认营业时间（村镇可能变动）。` },
    ],
    faq: [
      { q: '瀑布现场有餐厅吗？', a: `保护区内没有；最近在托贝拉村，步行或开车几分钟。` },
      { q: '周末不预订能吃吗？', a: `旺季建议预订，弗里亚斯尤其。` },
      { q: '过敏或特殊饮食有选项吗？', a: `直接向店家询问；传统菜通常可调，但请确认。` },
    ],
    related: ['entre-pozas', 'ortiz-frias', 'el-albergue-frias', 'meson-fridas', 'desayunos-y-cafe'],
  },

  'frias-y-tobera-un-dia': {
    slug: 'frias-y-tobera-un-dia',
    category: 'rutas',
    title: '弗里亚斯与托贝拉一日游：完整行程',
    metaTitle: '弗里亚斯与托贝拉一日游：上午、午餐与下午安排',
    metaDescription: `托贝拉 + 弗里亚斯一日行程：上午瀑布步道、弗里亚斯午餐、下午中世纪漫步。`,
    intro: `本区最完整的组合是同一天游览托贝拉瀑布与弗里亚斯中世纪老城。此行程兼顾自然与遗产。`,
    sections: [
      { id: 'morning', heading: '上午：托贝拉瀑布', body: `早到（旺季 09:00 前），停在休闲区，走莫利纳尔步道到观景台，约 2–3 小时。` },
      { id: 'lunch', heading: '弗里亚斯午餐', body: `上午中段或正午下行到弗里亚斯（8 公里）用餐，停老桥停车场。` },
      { id: 'afternoon', heading: '下午：中世纪弗里亚斯', body: `步行游览城堡、老桥、悬空民居与圣维森特教堂，以老城咖啡或 tapas 收尾。` },
    ],
    faq: [
      { q: '总共需要多少小时？', a: `从容节奏约 6–8 小时，含交通与用餐。` },
      { q: '能从托贝拉步行过去吗？', a: `标志的弗里亚斯—托贝拉步道可行但较累；开车对一整天更轻松。` },
    ],
    related: ['ruta-cascadas-tobera', 'que-ver-en-frias', 'donde-comer', 'ruta-frias-tobera', 'donde-dormir'],
  },

  'ruta-frias-tobera': {
    slug: 'ruta-frias-tobera',
    category: 'rutas',
    title: '弗里亚斯到托贝拉步行路线',
    metaTitle: '弗里亚斯—托贝拉路线：标志步道、距离与回程',
    metaDescription: `弗里亚斯到托贝拉沿莫利纳尔的步行路线：大约距离、路标与回程选项。`,
    intro: `有一条标志步道沿莫利纳尔河岸连接弗里亚斯老城与托贝拉村，适合想无车走完路线的人。`,
    sections: [
      { id: 'layout', heading: '路线走向', body: `步道沿莫利纳尔周边连接弗里亚斯与托贝拉，比村中瀑布步道更长，需要体能与饮水准备。` },
      { id: 'return', heading: '如何返回', body: `可原路返回，或结合交通（弗里亚斯的出租车或巴士）。出发前规划回程，尤其带小孩或宠物时。` },
      { id: 'care', heading: '注意事项', body: `穿合适鞋、带水与防晒。河岸路段雨后易滑。` },
    ],
    faq: [
      { q: '步行多久？', a: `取决于弗里亚斯具体起点；往返为几小时的一日行程。` },
      { q: '路标清楚吗？', a: `清楚，属本区标志步道网；请下载地图以防失联。` },
    ],
    related: ['frias-y-tobera-un-dia', 'como-llegar', 'sin-coche', 'con-ninos'],
  },

  'donde-dormir': {
    slug: 'donde-dormir',
    category: 'alojamiento',
    title: '托贝拉附近住哪里',
    metaTitle: '托贝拉附近住宿：弗里亚斯、拉内拉与周边比较',
    metaDescription: `托贝拉瀑布附近住宿：区域比较（弗里亚斯、村落、布里维斯卡）与住宿类型。`,
    intro: `若想清晨到瀑布或延长行程，就近住宿很合理。弗里亚斯及周边村落选择最多；布里维斯卡更远但服务更全。`,
    sections: [
      { id: 'frias', heading: '住弗里亚斯', body: `最完整区域：老城内小酒店、乡村住宿，以及夜晚散步老城的便利。距瀑布 8 公里。` },
      { id: 'hamlets', heading: '附近村落（拉内拉、托贝拉）', body: `部分村落有乡村住宿或含房的餐厅（如拉内拉的 El Molinar），适合贴近自然。` },
      { id: 'briviesca', heading: '布里维斯卡一带', body: `约 24 公里，服务更多（超市、加油站、卫生中心），但清晨到瀑布车程更长。` },
    ],
    faq: [
      { q: '离瀑布最近在哪？', a: `托贝拉村或拉内拉；弗里亚斯 8 公里也已方便。` },
      { q: '要提前订吗？', a: `旺季与周末要。预订前请核实执照与评价。` },
    ],
    related: ['casas-rurales', 'el-molinar-ranera', 'fin-de-semana', 'que-ver-en-frias'],
  },
};
