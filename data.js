// Real-time verified data (collected 2026-12-14) for Shanghai -> 10 destinations (Dec 18 Fri - Dec 21 Mon, 2026)
// All totals are for 2 ADULTS, 4 Days 3 Nights, INCLUDING at least 1x 20kg checked baggage allowance!

const DESTINATIONS = [
  {
    id: 'qingdao',
    name: '山东·青岛',
    shortName: '青岛',
    province: '山东半岛',
    tagline: '预算最宽裕！19日飘小雪、20–21日大晴天，栈桥喂西伯利亚海鸥 + 红瓦蓝海出片封神。',
    weatherSummary: '19日小雪，20–21日大晴（-2℃～7℃）',
    packingTip: '防风羽绒服 + 围巾帽子，海边风大但20日后阳光极舒适',
    tags: ['snow', 'sunny', 'sea'],
    isRedEyeOrLong: false,
    comfortScore: 96,
    sceneryScore: 88,
    comfortBadge: '✅ 1.5h直飞含托运 · 极舒适',
    mapPos: { x: 404, y: 158, lx: 11, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '⛅', cond: '多云', temp: '0~4℃' },
      { date: '12/19 周六', icon: '🌨️', cond: '小雪', temp: '-1~3℃' },
      { date: '12/20 周日', icon: '☀️', cond: '晴朗', temp: '-2~3℃' },
      { date: '12/21 周一', icon: '☀️', cond: '晴暖', temp: '0~7℃' }
    ],
    photos: [
      { url: 'images/qingdao_1.jpg', caption: '雪后青岛栈桥海滨与翩飞海鸥实拍', source: '冬日实拍参考' },
      { url: 'images/qingdao_2.jpg', caption: '青岛雪后傍晚红瓦老城与海岸全景', source: '图虫冬日实拍' },
      { url: 'images/qingdao_3.jpg', caption: '青岛老城区初冬红瓦街景航拍', source: '12月航拍实景' }
    ],
    transportOptions: [
      {
        name: '吉祥航空直飞（HO1075/HO1200）',
        shortLabel: '吉祥直飞 1h40m',
        schedule: '去 07:20 PVG→09:00 TAO ｜ 回 21:50 TAO→23:25 PVG',
        duration: '1h 40m',
        priceForTwo: 1438,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '含2人免费20kg托运'
      },
      {
        name: '高铁二等座直达（D2146/D2911）',
        shortLabel: '高铁直达 4h16m',
        schedule: '去 08:41 上海→12:57 青岛西 ｜ 回 18:56 青岛西→23:13 虹桥',
        duration: '4h 16m',
        priceForTwo: 1056,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '高铁免费随身行李'
      },
      {
        name: '虹桥白天直飞（东航/山航舒适时刻）',
        shortLabel: '虹桥早去晚回 1h35m',
        schedule: '去 08:05 SHA→09:35 TAO ｜ 回 20:30 TAO→22:10 PVG',
        duration: '1h 35m',
        priceForTwo: 1785,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '含免费托运行李'
      }
    ],
    hotelOptions: [
      { name: '舒适连锁/海景民宿（3晚）', area: '栈桥 / 五四广场地铁沿线', priceForThreeNights: 660 },
      { name: '高品质海景设计酒店（3晚）', area: '八大关 / 麦岛一线海景', priceForThreeNights: 1140 }
    ],
    baseFoodAndTicketsForTwo: 1200,
    optionalAddons: [
      { name: '崂山太清宫景区联票 + 观光车（2人）', priceForTwo: 220 },
      { name: '升级海鲜蒸汽锅 + 精酿原浆大餐', priceForTwo: 300 }
    ],
    xhsTips: [
      '12月是西伯利亚海鸥季，上午9点前去栈桥买5块钱油条喂海鸥，阳光顺光超级出片！',
      '19日预报小雪、20日大晴，刚好拍到「红瓦白雪+蓝海」的绝版限定机位（强烈推荐信号山旋转观景台）。',
      '吃海鲜别去景区门口拉客店，去营口路海鲜市场现买现去啤酒屋加工，2人150元吃到扶墙。'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '⛅ 多云 0~4℃',
        theme: '抵达青岛 · 老城红瓦 Citywalk + 栈桥落日',
        stops: [
          { time: '09:00', title: '抵达胶东机场 / 地铁8号线进市区', desc: '寄存行李至栈桥/五四广场附近酒店，轻松开逛。', cost: '地铁 ¥14/2人', transitToNext: '地铁+步行 50分钟' },
          { time: '12:00', title: '劈柴院 / 台东老字号午餐', desc: '来一碗地道海肠捞饭 + 鲅鱼水饺 + 青岛一厂鲜啤。', cost: '餐费 ¥130/2人', transitToNext: '打车 10分钟' },
          { time: '14:30', title: '圣弥厄尔天主教堂 → 大学路网红红墙 → 琴屿路', desc: '小红书高赞海边S弯咖啡馆，冬日人少直接包场拍照。', cost: '免费（咖啡 ¥60）', transitToNext: '沿海漫步 15分钟' },
          { time: '17:00', title: '小青岛公园日落 + 营口路啤酒屋海鲜', desc: '看灯塔亮灯，晚上体验本地人最爱的塑料袋打散啤+辣炒蛤蜊。', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '🌨️ 小雪 -1~3℃',
        theme: '雪落红瓦老城 · 信号山 + 栈桥海鸥 + 八大关',
        stops: [
          { time: '09:00', title: '栈桥喂海鸥（冬日限定）', desc: '飘雪配成群海鸥，抓拍大片氛围感直接拉满。', cost: '免费（油条 ¥5）', transitToNext: '步行+打车 12分钟' },
          { time: '11:00', title: '信号山公园（360°俯瞰雪后红瓦老城）', desc: '红顶蘑菇楼顶层旋转观景台，雪天青岛最震撼机位！', cost: '门票 ¥20/2人', transitToNext: '打车 15分钟' },
          { time: '14:00', title: '八大关万国建筑群 → 第二海水浴场洞穴堤坝', desc: '冬日落雪的法式/德式洋房安静又浪漫，必拍海边石洞机位。', cost: '免费', transitToNext: '地铁 20分钟' },
          { time: '18:30', title: '五四广场灯光秀 + 奥帆中心晚餐', desc: '看“五月的风”海滨夜景灯光秀。', cost: '餐费 ¥160/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 晴朗 -2~3℃',
        theme: '雪后大晴天 · 崂山山海公路 OR 小麦岛野餐日落',
        stops: [
          { time: '09:30', title: '崂山太清游览区（青山渔村红瓦山海）', desc: '晴天海面湛蓝如画，乘坐环海大巴看“海上第一名山”。', cost: '淡季门票+车 ¥220/2人', transitToNext: '地铁11号线 1小时' },
          { time: '15:30', title: '小麦岛公园（青岛版济州岛）', desc: '360°环海大草坪配冬日暖阳，坐等橘子海日落与驻唱。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '19:00', title: '闽江路/云霄路地道鲁菜晚餐', desc: '点九转大肠、油泼扇贝、葱烧海参小份。', cost: '餐费 ¥190/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 晴暖 0~7℃',
        theme: '啤酒博物馆微醺 · 伴手礼采买 + 舒适返沪',
        stops: [
          { time: '10:00', title: '青岛啤酒博物馆（A+B馆）', desc: '品尝刚下线的原浆+纯生+啤酒豆，室内暖和又好玩。', cost: '门票 ¥120/2人', transitToNext: '步行 15分钟' },
          { time: '13:30', title: '台东步行街扫货伴手礼 + 午晚餐', desc: '买脂渣、白花蛇草水整蛊伴手礼、烤鱿鱼。', cost: '餐费 ¥140/2人', transitToNext: '地铁8号线 1小时' },
          { time: '19:30', title: '前往胶东机场 / 青岛站返程回沪', desc: '吉祥航空 21:50 起飞，23:25 落地上海浦东（或高铁18:56返虹桥）。', cost: '地铁 ¥14/2人' }
        ]
      }
    ]
  },
  {
    id: 'xian',
    name: '陕西·西安',
    shortName: '西安',
    province: '关中平原',
    tagline: '“一下雪，西安就成了长安”！18–19日中雪、20–21日放晴，虹桥直飞含托运比高铁还便宜！',
    weatherSummary: '18–19日小到中雪，20–21日转晴（-3℃～0℃）',
    packingTip: '长款羽绒服 + 防滑鞋 + 暖宝宝，城墙风大记得戴耳罩手套',
    tags: ['snow', 'sunny'],
    isRedEyeOrLong: false,
    comfortScore: 91,
    sceneryScore: 95,
    comfortBadge: '✅ 虹桥直飞2.5h · 撞上雪落长安',
    mapPos: { x: 256, y: 192, lx: -34, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '❄️', cond: '中雪', temp: '-2~0℃' },
      { date: '12/19 周六', icon: '🌨️', cond: '小雪转阴', temp: '-3~0℃' },
      { date: '12/20 周日', icon: '☀️', cond: '转晴', temp: '-4~2℃' },
      { date: '12/21 周一', icon: '☀️', cond: '晴朗', temp: '-3~3℃' }
    ],
    photos: [
      { url: 'images/xian_1.jpg', caption: '雪后天晴的西安大雁塔古塔冬景实拍', source: '冬日实拍参考' },
      { url: 'images/xian_2.jpg', caption: '大雪落在大唐不夜城与大雁塔实拍', source: '12月雪景实拍' },
      { url: 'images/xian_3.jpg', caption: '12月底西安大唐不夜城冬夜华灯实拍', source: '12月夜景实拍' }
    ],
    transportOptions: [
      {
        name: '春秋虹桥直飞（9C8675/9C6402）+ 20kg托运',
        shortLabel: '虹桥直飞 2h30m',
        schedule: '去 06:55 SHA→09:35 XIY ｜ 回 17:40 XIY→20:00 SHA',
        duration: '2h 30m',
        priceForTwo: 1920,
        baggageFeeForTwo: 180,
        localTransferForTwo: 0,
        baggageNote: '已计入1件20kg往返托运¥180'
      },
      {
        name: '东航 C919 虹桥直飞（MU2335）',
        shortLabel: '东航C919 2h25m',
        schedule: '去 07:15 SHA→09:40 XIY ｜ 回 15:40/17:40',
        duration: '2h 25m',
        priceForTwo: 2310,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '全服务航司含免费托运'
      },
      {
        name: '春秋午后轻松直飞（9C8947，不用早起）',
        shortLabel: '午后虹桥直飞 2h50m',
        schedule: '去 14:35 SHA→17:25 XIY ｜ 回 18:30 XIY→20:45 SHA',
        duration: '2h 50m',
        priceForTwo: 2138,
        baggageFeeForTwo: 180,
        localTransferForTwo: 0,
        baggageNote: '已计入1件20kg托运¥180'
      }
    ],
    hotelOptions: [
      { name: '南门/钟楼地铁口舒适酒店（3晚）', area: '地铁2号线沿线，去哪都方便', priceForThreeNights: 720 },
      { name: '大雁塔/曲江唐风精品酒店（3晚）', area: '步行可达大唐不夜城', priceForThreeNights: 1180 }
    ],
    baseFoodAndTicketsForTwo: 1350,
    optionalAddons: [
      { name: '《长恨歌》冬季实景演出双人票', priceForTwo: 536 },
      { name: '大雁塔唐装汉服雪景妆造跟拍（1人）', priceForTwo: 299 }
    ],
    xhsTips: [
      '西安高铁往返要 ¥1,304+/人且坐6小时，这次虹桥直飞加完托运行李也比高铁省 ¥500+ 还省4小时！',
      '周五周六正好下雪，大慈恩寺红墙+大雁塔雪景是小红书顶级出片点；陕历博提前5天整点在官方公众号抢免费票。',
      '吃地道碳水别只在回民街主街买，拐进「洒金桥」和「大皮院」吃胖子甑糕、马洪小炒泡馍、子午路张记肉夹馍！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '❄️ 中雪 -2~0℃',
        theme: '初雪落长安 · 钟鼓楼 + 洒金桥碳水 + 大唐不夜城',
        stops: [
          { time: '09:35', title: '落地咸阳机场 → 地铁14号转2号线进城', desc: '入住南门/钟楼附近酒店，午间先去洒金桥热乎开吃。', cost: '地铁 ¥16/2人', transitToNext: '地铁 55分钟' },
          { time: '12:00', title: '洒金桥美食扫街（腊牛肉夹馍 + 糊辣汤 + 甑糕）', desc: '雪天吃一碗滚烫的肉丸糊辣汤，幸福感爆棚。', cost: '餐费 ¥90/2人', transitToNext: '步行 15分钟' },
          { time: '14:30', title: '钟楼雪景机位（开元商城5楼观景台）', desc: '小红书爆火免费机位，雪中拍钟楼全景绝美！', cost: '免费', transitToNext: '地铁 20分钟' },
          { time: '18:00', title: '大雁塔南广场 → 大唐不夜城雪夜漫步', desc: '大雪配盛唐华灯，一路逛吃长安大牌档毛笔酥、葫芦鸡。', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '🌨️ 小雪转阴 -3~0℃',
        theme: '室内避寒国宝日 · 陕历博 + 碑林 + 广仁寺红墙雪景',
        stops: [
          { time: '09:30', title: '陕西历史博物馆（或西安博物院）', desc: '雪天最佳室内行程，看镶金兽首玛瑙杯与大唐遗宝。', cost: '免费（需预约）', transitToNext: '打车 15分钟' },
          { time: '13:30', title: '小南门/大皮院吃地道羊肉泡馍 + 冰峰', desc: '自己手掰馍，配糖蒜和辣子超级暖胃。', cost: '餐费 ¥110/2人', transitToNext: '地铁 15分钟' },
          { time: '15:30', title: '广仁寺（雪中藏传红墙金顶）', desc: '西安唯一藏传格鲁派寺院，落雪时拍照堪比小故宫。', cost: '免费', transitToNext: '打车 12分钟' },
          { time: '18:30', title: '永宁门古城墙夜景 + 醉长安晚餐', desc: '感受雪后城墙灯火。', cost: '餐费 ¥170/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 转晴 -4~2℃',
        theme: '雪后放晴 · 秦始皇兵马俑 + 西安城墙日落骑行',
        stops: [
          { time: '08:30', title: '地铁9号线转公交直达秦始皇兵马俑', desc: '放晴去临潼不冷不泥泞，请官方讲解员听秦军历史。', cost: '门票+讲解 ¥320/2人', transitToNext: '地铁返城 1小时' },
          { time: '15:30', title: '登西安城墙（永宁门上）看雪后夕阳', desc: '晴空下远眺终南山雪顶与古都飞檐。', cost: '门票 ¥108/2人', transitToNext: '步行 10分钟' },
          { time: '19:00', title: '南门夜市 / 德福巷小酒馆 + 陕菜烤肉', desc: '吃孜然烤筋、烤油馍、桂花稠酒。', cost: '餐费 ¥160/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 晴朗 -3~3℃',
        theme: '早市烟火气 · 小南门早市 + 轻松返沪',
        stops: [
          { time: '08:30', title: '小南门早市（油茶麻花 + 菜盒 + 甑糕）', desc: '体验最真实的老西安晨间烟火气，顺便买石榴干/绿豆糕伴手礼。', cost: '餐费+伴手礼 ¥120/2人', transitToNext: '地铁 1小时' },
          { time: '14:30', title: '前往咸阳机场，17:40 虹桥直飞返沪', desc: '20:00 稳稳落地上海虹桥，周一晚早早回家休息！', cost: '地铁 ¥16/2人' }
        ]
      }
    ]
  },
  {
    id: 'beijing',
    name: '北京',
    shortName: '北京',
    province: '京津冀',
    tagline: '4天全程大晴天！高铁4.5h/直飞2h双优，故宫淡季门票仅¥40，蓝天红墙光影绝美。',
    weatherSummary: '18–21日全程晴/晴间多云（-10℃～3℃）',
    packingTip: '干冷晴天，抓绒+中长羽绒服+护手霜润唇膏，室内暖气极足',
    tags: ['sunny'],
    isRedEyeOrLong: false,
    comfortScore: 90,
    sceneryScore: 90,
    comfortBadge: '✅ 高铁/直飞皆优 · 全程晴',
    mapPos: { x: 356, y: 118, lx: -34, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '☀️', cond: '晴间多云', temp: '-10~1℃' },
      { date: '12/19 周六', icon: '☀️', cond: '晴朗', temp: '-9~2℃' },
      { date: '12/20 周日', icon: '⛅', cond: '多云', temp: '-8~3℃' },
      { date: '12/21 周一', icon: '☀️', cond: '晴间多云', temp: '-9~2℃' }
    ],
    photos: [
      { url: 'images/beijing_1.jpg', caption: '12月故宫太和殿晴冬红墙琉璃瓦实拍', source: '故宫博物院12月实拍' },
      { url: 'images/beijing_2.jpg', caption: '12月京城冬韵故宫红墙光影实拍', source: '京城12月实拍' },
      { url: 'images/beijing_3.jpg', caption: '冬日晴天慕田峪长城雄浑山脊风光', source: '北京冬日实拍' }
    ],
    transportOptions: [
      {
        name: '高铁二等座（上海虹桥↔北京南 G532/G531）',
        shortLabel: '高铁直达 5h47m',
        schedule: '去 06:31 虹桥→12:18 北京南 ｜ 回 06:08/10:00 返虹桥',
        duration: '5h 47m',
        priceForTwo: 2148,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '高铁免费带大行李'
      },
      {
        name: '国航 + 吉祥直飞（PVG↔PKX）',
        shortLabel: '直飞含托运 2h15m',
        schedule: '去 06:40 PVG→08:55 PKX ｜ 回 21:20 PKX→23:30 PVG',
        duration: '2h 15m',
        priceForTwo: 2174,
        baggageFeeForTwo: 0,
        localTransferForTwo: 70,
        baggageNote: '全服务航司含免费托运'
      },
      {
        name: '复兴号标杆最快高铁（G8/G9 仅4.5h）',
        shortLabel: '复兴号标杆 4h26m',
        schedule: '去 08:00 虹桥→12:26 北京南 ｜ 回 10:00 北京南→14:35 虹桥',
        duration: '4h 26m',
        priceForTwo: 2768,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '时间最稳、市中心直达'
      }
    ],
    hotelOptions: [
      { name: '二三环地铁沿线舒适连锁（3晚）', area: '崇文门 / 朝阳门 / 磁器口周边', priceForThreeNights: 960 },
      { name: '前门/王府井核心区精品酒店（3晚）', area: '步行可达天安门与胡同', priceForThreeNights: 1380 }
    ],
    baseFoodAndTicketsForTwo: 1400,
    optionalAddons: [
      { name: '慕田峪长城往返缆车 + 滑道（2人）', priceForTwo: 280 },
      { name: '四季民福故宫景观位烤鸭升级', priceForTwo: 200 }
    ],
    xhsTips: [
      '12月北京进入淡季，故宫门票仅 ¥40、颐和园仅 ¥20、天坛仅 ¥10，且晴天蓝到像自带滤镜！',
      '拍故宫日落一定要在下午3点半前登景山万春亭，12月4点半左右金色夕阳洒满紫禁城金顶，震撼到失语。',
      '铜锅涮肉推荐南门涮肉或鸦儿李记，2人不到200元吃手切鲜羊肉配麻酱烧饼！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☀️ 晴间多云 -10~1℃',
        theme: '抵达帝都 · 什刹海胡同漫步 + 铜锅涮肉',
        stops: [
          { time: '12:30', title: '抵达北京南站 / 大兴机场 → 酒店放行李', desc: '选地铁2/5号线沿线，去哪都方便。', cost: '地铁 ¥12/2人', transitToNext: '地铁 25分钟' },
          { time: '14:30', title: '鼓楼红墙 → 烟袋斜街 → 什刹海冰面', desc: '下午阳光斜照在青砖灰瓦胡同里，老北京氛围极浓。', cost: '免费', transitToNext: '步行 15分钟' },
          { time: '18:00', title: '鸦儿李记 / 南门涮肉（炭火铜锅）', desc: '冬夜来一顿地道老北京手切鲜羊肉+糖蒜！', cost: '餐费 ¥210/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '☀️ 晴朗 -9~2℃',
        theme: '紫禁城晴日大片 · 故宫深度游 + 景山金顶日落',
        stops: [
          { time: '08:30', title: '故宫博物院（淡季人少，中轴线+珍宝馆+东西六宫）', desc: '冬日晴空下的红墙黄瓦光影极佳，记得提前7天抢票。', cost: '淡季门票 ¥80/2人', transitToNext: '神武门出，过马路即达' },
          { time: '15:30', title: '景山公园万春亭（俯瞰紫禁城落日）', desc: '花¥2买一张全北京最值门票，看夕阳给紫禁城镀金。', cost: '门票 ¥4/2人', transitToNext: '步行 15分钟' },
          { time: '18:30', title: '东华门四季民福烤鸭 / 河沿肉饼', desc: '酥脆烤鸭卷饼+炸酱面。', cost: '餐费 ¥260/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '⛅ 多云 -8~3℃',
        theme: '长城好汉 · 慕田峪长城 + 颐和园十七孔桥金光穿洞',
        stops: [
          { time: '08:00', title: '东直门乘景区直通车 → 慕田峪长城', desc: '相比八达岭人少景美，冬季枯木映雄关极有大片感。', cost: '直通车+门票 ¥240/2人', transitToNext: '返城地铁 1.5小时' },
          { time: '15:30', title: '颐和园（冬至前后限定：十七孔桥金光穿洞！）', desc: '12月中旬正是“金光穿洞”最佳观赏期，16:00前去南湖岛占机位！', cost: '淡季门票 ¥40/2人', transitToNext: '地铁 35分钟' },
          { time: '19:00', title: '簋街/牛街热乎晚餐（羊蝎子/卤煮/门钉肉饼）', desc: '冬日进补天花板。', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 晴间多云 -9~2℃',
        theme: '天坛蓝天祈年殿 + 伴手礼返沪',
        stops: [
          { time: '08:30', title: '天坛公园（祈年殿晨光）', desc: '淡季联票仅¥28/人，蓝天映衬蓝色琉璃瓦绝美。', cost: '联票 ¥56/2人', transitToNext: '地铁 20分钟' },
          { time: '12:00', title: '稻香村零号店买现烤点心 → 返沪', desc: '乘高铁或飞机返回上海。', cost: '餐费+伴手礼 ¥150/2人' }
        ]
      }
    ]
  },
  {
    id: 'shenyang',
    name: '辽宁·沈阳',
    shortName: '沈阳',
    province: '东北辽沈',
    tagline: '全程晴天 + 碳水与搓澡天堂！吉祥航空含20kg托运竟比春秋+买行李还省¥50！',
    weatherSummary: '18/20/21日晴，19日多云（-15℃～-3℃）',
    packingTip: '东北干冷，厚羽绒服+加绒裤+触屏手套（早市拍照付钱刚需）',
    tags: ['sunny'],
    isRedEyeOrLong: false,
    comfortScore: 88,
    sceneryScore: 84,
    comfortBadge: '✅ 吉祥直飞含托运 · 纯享受',
    mapPos: { x: 434, y: 98, lx: 11, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '☀️', cond: '晴朗', temp: '-14~-3℃' },
      { date: '12/19 周六', icon: '⛅', cond: '多云', temp: '-15~-3℃' },
      { date: '12/20 周日', icon: '☀️', cond: '多云转晴', temp: '-13~-6℃' },
      { date: '12/21 周一', icon: '☀️', cond: '晴朗', temp: '-14~-4℃' }
    ],
    photos: [
      { url: 'images/shenyang_1.jpg', caption: '雪韵沈阳故宫红墙松柏实拍', source: '冬日实拍参考' },
      { url: 'images/shenyang_2.jpg', caption: '沈阳故宫大政殿冬雪全景实拍', source: '冬日实拍参考' },
      { url: 'images/shenyang_3.png', caption: '沈阳冬日小河沿早市烟火气俯拍', source: '沈阳1月实拍' }
    ],
    transportOptions: [
      {
        name: '吉祥航空直飞（含2人免费20kg托运）',
        shortLabel: '吉祥直飞含托运 2h35m',
        schedule: '去 浦东早/午直飞 ｜ 回 17:45–20:35 左右返浦东',
        duration: '2h 35m',
        priceForTwo: 2110,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '比春秋+行李还省¥50！含2件托运'
      },
      {
        name: '春秋航空直飞 + 1件20kg托运',
        shortLabel: '春秋直飞 2h35m',
        schedule: '去 06:50 PVG→09:25 SHE ｜ 回 17:45 SHE→20:35 PVG',
        duration: '2h 35m',
        priceForTwo: 1980,
        baggageFeeForTwo: 180,
        localTransferForTwo: 0,
        baggageNote: '已计入1件20kg往返托运¥180'
      }
    ],
    hotelOptions: [
      { name: '中街/沈阳站地铁沿线舒适酒店（3晚）', area: '逛故宫、西塔街、早市极近', priceForThreeNights: 600 },
      { name: '2晚舒适酒店 + 1晚网红洗浴中心过夜', area: '清河半岛 / 泡泡森林体验拉满', priceForThreeNights: 850 }
    ],
    baseFoodAndTicketsForTwo: 1400,
    optionalAddons: [
      { name: '棋盘山冰雪大世界滑雪/娱雪（2人）', priceForTwo: 280 }
    ],
    xhsTips: [
      '算上冬装托运行李后，吉祥航空 ¥1,055/人（¥2,110/2人）直接完胜春秋（¥1,980+¥180行李=¥2,160），果断选吉祥！',
      '小河沿早市6:30–8:30最热闹，驴打滚、油炸糕、牛肉火勺、羊杂汤人均20元吃到撑！',
      '沈阳洗浴是全国天花板：花 ¥200/人就能泡室外雪地温泉 + 搓澡 + 车厘子/草莓自助 + 电竞影院躺平一下午！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☀️ 晴朗 -14~-3℃',
        theme: '红墙故宫 · 沈阳故宫 + 张学良旧居 + 中街夜景',
        stops: [
          { time: '10:30', title: '落地桃仙机场 → 地铁2号线进城入住中街', desc: '换上加厚羽绒服，出门就是老城核心。', cost: '地铁 ¥14/2人', transitToNext: '步行 10分钟' },
          { time: '12:00', title: '老四季抻面 + 熏鸡架（沈阳灵魂第一餐）', desc: '一碗鸡汤抻面配炭烤/熏鸡架，人均25元！', cost: '餐费 ¥55/2人', transitToNext: '步行 12分钟' },
          { time: '13:30', title: '沈阳故宫（大政殿+红墙晴日大片）', desc: '下午2点斜阳打在红墙上，比北京故宫更小巧好拍。', cost: '门票 ¥100/2人', transitToNext: '步行 10分钟' },
          { time: '16:00', title: '张学良旧居（大帅府）→ 中街吃锅包肉/中街冰点', desc: '零下10度吃一根中街老冰棍才叫东北！', cost: '门票+餐 ¥220/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '⛅ 多云 -15~-3℃',
        theme: '早市烟火 + 西塔韩餐 + 全国洗浴天花板躺平',
        stops: [
          { time: '07:00', title: '小河沿早市（碳水狂欢）', desc: '打卡现炸油条、酸菜馅饼、豆腐脑、冻梨、热乎驴打滚。', cost: '餐费 ¥60/2人', transitToNext: '打车 15分钟' },
          { time: '11:00', title: '西塔风情街（全国最正宗朝鲜族美食聚集地）', desc: '买打糕、辣白菜，午饭吃炭火烤鳗鱼/雪花牛肉。', cost: '餐费 ¥220/2人', transitToNext: '打车 25分钟' },
          { time: '14:30', title: '清河半岛 / 泡泡森林洗浴中心（泡汤+搓澡+水果自由）', desc: '室外零下十几度泡热气腾腾的无边温泉，室内躺平吃水果追剧！', cost: '门票+搓澡 ¥420/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 多云转晴 -13~-6℃',
        theme: '东北工业风 + 辽宁省博 + 铁锅炖',
        stops: [
          { time: '09:30', title: '中国工业博物馆 / 辽宁省博物馆（室内暖和免费）', desc: '看镇馆之宝《簪花仕女图》或巨型工业机械装置。', cost: '免费预约', transitToNext: '地铁 30分钟' },
          { time: '14:00', title: '红梅文创园 + 1905文化创意园', desc: '冬日晴天拍复古红砖工业风文艺大片。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '18:00', title: '正宗东北大鹅/排骨豆角铁锅炖', desc: '锅边贴一圈玉米饼子，热乎到心坎里。', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 晴朗 -14~-4℃',
        theme: '彩电塔早午餐 + 西塔买辣白菜拌菜 → 返沪',
        stops: [
          { time: '10:00', title: '西塔市场采买手信（辣白菜、明太鱼、米酒、红肠）', desc: '顺便吃一碗地道朝鲜族牛肉汤饭。', cost: '餐+手信 ¥180/2人', transitToNext: '地铁 45分钟' },
          { time: '15:30', title: '桃仙机场 17:45 直飞返沪，20:35 抵达上海', desc: '不熬夜、不赶路，周一晚轻松回家！', cost: '地铁 ¥14/2人' }
        ]
      }
    ]
  },
  {
    id: 'weihai',
    name: '山东·威海',
    shortName: '威海',
    province: '胶东半岛',
    tagline: '航班时刻天花板！东航虹桥早去晚回2h直达，19日飘雪看海 + 烟墩角免费看西伯利亚大天鹅！',
    weatherSummary: '19日雨夹雪，20–21日多云（-2℃～4℃）',
    packingTip: '海边风大湿冷，务必带防风帽/耳罩 + 厚防风羽绒服',
    tags: ['snow', 'sea'],
    isRedEyeOrLong: false,
    comfortScore: 93,
    sceneryScore: 92,
    comfortBadge: '✅ 东航虹桥黄金时刻 · 2h直飞',
    mapPos: { x: 428, y: 146, lx: 10, ly: -4 },
    weather: [
      { date: '12/18 周五', icon: '☁️', cond: '阴/多云', temp: '0~3℃' },
      { date: '12/19 周六', icon: '🌨️', cond: '雨夹雪', temp: '-1~3℃' },
      { date: '12/20 周日', icon: '⛅', cond: '多云', temp: '-2~3℃' },
      { date: '12/21 周一', icon: '⛅', cond: '多云', temp: '-1~4℃' }
    ],
    photos: [
      { url: 'images/weihai_1.png', caption: '冬日飘雪中的威海火炬八街海景尽头实拍', source: '威海冬雪实拍' },
      { url: 'images/weihai_2.jpg', caption: '威海布鲁威斯号沉船冬日孤寂电影感实拍', source: '冬日实拍参考' },
      { url: 'images/weihai_3.jpg', caption: '威海荣成烟墩角雪地大天鹅与海鸥实拍', source: '12月天鹅实拍' }
    ],
    transportOptions: [
      {
        name: '东航虹桥直飞（07:40去 / 21:00回）',
        shortLabel: '东航虹桥直飞 2h',
        schedule: '去 07:40 SHA→09:45 WEH ｜ 回 21:00 WEH→22:55 SHA',
        duration: '2h 00m',
        priceForTwo: 2590,
        baggageFeeForTwo: 180,
        localTransferForTwo: 0,
        baggageNote: '预留1件20kg托运¥180（若舱位含免费托运则立省）'
      },
      {
        name: '上航/东航午间浦东直飞（不用早起）',
        shortLabel: '浦东午间直飞 1h55m',
        schedule: '去 12:15 PVG→14:10 WEH ｜ 回 21:00 WEH→22:55 SHA',
        duration: '1h 55m',
        priceForTwo: 3152,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '含托运行李，但预算会略超5K'
      }
    ],
    hotelOptions: [
      { name: '国际海水浴场/韩乐坊淡季海景房（3晚）', area: '冬天价格腰斩，¥220/晚住一线海景！', priceForThreeNights: 660 },
      { name: '精致设计师海景民宿（3晚）', area: '火炬八街/猫头山周边', priceForThreeNights: 960 }
    ],
    baseFoodAndTicketsForTwo: 1250,
    optionalAddons: [
      { name: '荣成线一日租车自驾（含油费，最自由）', priceForTwo: 220 }
    ],
    xhsTips: [
      '威海冬天所有顶流景点（火炬八街、猫头山、布鲁威斯沉船、那香海、烟墩角天鹅湖）全部 0 门票！',
      '火炬八街早上7:30–8:30去没人和车，雪花飘落+尽头大海，秒出《情书》同款韩剧感。',
      '韩乐坊是国内韩餐天花板之一，必吃正宗脊骨土豆汤、烤五花肉、芝士炸鸡，2人一顿仅 ¥120！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☁️ 多云 0~3℃',
        theme: '抵达威海 · 环海路猫头山 + 国际海水浴场日落',
        stops: [
          { time: '09:45', title: '落地威海大水泊机场 → 机场大巴进城', desc: '入住国际海水浴场或韩乐坊，200+元住一线海景。', cost: '大巴 ¥40/2人', transitToNext: '打车 20分钟' },
          { time: '12:30', title: '韩乐坊地道韩餐午餐（脊骨土豆汤+冷面）', desc: '热腾腾的韩式火锅暖胃开局。', cost: '餐费 ¥130/2人', transitToNext: '打车/租小电驴 20分钟' },
          { time: '14:30', title: '环海路：猫头山 2号/3号观景台 → 葡萄滩', desc: '小红书封神悬崖海景，巨石伸入深蓝大海。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '17:00', title: '国际海水浴场落日 + 海边咖啡馆取暖', desc: '冬日海边人极少，静静看晚霞。', cost: '饮品+晚餐 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '🌨️ 雨夹雪 -1~3℃',
        theme: '雪落海边！火炬八街 + 威海公园大相框 + 悦海公园灯塔',
        stops: [
          { time: '08:00', title: '火炬八街（趁雪拍“镰仓平替”）', desc: '19日正好雨夹雪，彩色小房子+斜坡+大海，氛围感无敌！', cost: '免费', transitToNext: '打车 20分钟' },
          { time: '11:30', title: '威海公园大相框 → 海源公园木栈道渔船', desc: '超好拍的冬日小众渔港，雪后渔船配蓝海极有电影感。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '15:00', title: '悦海公园灯塔 + 半月湾沙滩', desc: '雪中白灯塔与海草房，记得戴防风帽！', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '18:00', title: '巧克力渔家 / 海鲜大排档（海肠捞饭+蒸汽海鲜）', desc: '冬天肥美乳山生蚝必点！', cost: '餐费 ¥190/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '⛅ 多云 -2~3℃',
        theme: '荣成线精华一日游 · 那香海 + 布鲁威斯沉船 + 烟墩角大天鹅',
        stops: [
          { time: '09:00', title: '租车/拼车出发 → 那香海钻石沙滩', desc: '洁白沙滩配孤寂守望者咖啡馆，绝美北欧风。', cost: '拼车/包车 ¥260/2人', transitToNext: '车程 20分钟' },
          { time: '11:30', title: '布鲁威斯号沉船（小红书爆款机位）', desc: '巨轮搁浅在冰冷海面，成群海鸥盘旋，自带末日大片滤镜！', cost: '免费', transitToNext: '车程 30分钟' },
          { time: '14:30', title: '烟墩角天鹅湖（12月限定：近距离看数百只西伯利亚大天鹅）', desc: '冬天来威海最不能错过的治愈画面！买一包玉米就能近拍天鹅起飞。', cost: '免费（玉米 ¥10）', transitToNext: '返程市区 1小时' },
          { time: '18:30', title: '返回韩乐坊吃炭火韩式烤肉', desc: '犒劳吹了一天海风的自己。', cost: '餐费 ¥170/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '⛅ 多云 -1~4℃',
        theme: '欧乐坊早市 + 威高广场买韩国零食 → 晚班虹桥直飞返沪',
        stops: [
          { time: '10:00', title: '幸福门 + 威海韩国商品城扫货', desc: '买超便宜进口韩国零食、海苔、拉面。', cost: '餐+手信 ¥180/2人', transitToNext: '机场大巴 1小时' },
          { time: '18:30', title: '前往威海机场，东航 21:00 直飞上海虹桥', desc: '22:55 落地虹桥机场，回家超方便！', cost: '大巴 ¥40/2人' }
        ]
      }
    ]
  },
  {
    id: 'jiuzhaigou',
    name: '四川·九寨沟 + 成都',
    shortName: '九寨沟',
    province: '川西阿坝',
    tagline: '自然风景天花板！4天全程晴间多云，冬季蓝冰+碧蓝海子+雪山同框，淡季门票仅¥80！',
    weatherSummary: '18–21日全程晴/晴间多云（-8℃～6℃）',
    packingTip: '高原早晚-8℃极冷、中午有太阳暖和，洋葱穿衣+防滑鞋+墨镜防晒',
    tags: ['sunny', 'snow'],
    isRedEyeOrLong: false,
    comfortScore: 76,
    sceneryScore: 99,
    comfortBadge: '🏔️ 飞成都+1.5h高铁 · 风景封神',
    mapPos: { x: 162, y: 220, lx: -42, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '☀️', cond: '晴间多云', temp: '-8~5℃' },
      { date: '12/19 周六', icon: '☀️', cond: '晴朗', temp: '-8~6℃' },
      { date: '12/20 周日', icon: '⛅', cond: '多云', temp: '-7~5℃' },
      { date: '12/21 周一', icon: '☀️', cond: '多云转晴', temp: '-9~4℃' }
    ],
    photos: [
      { url: 'images/jiuzhaigou_1.jpg', caption: '四川九寨沟冬雪蓝白呼应梦幻冰雪世界实拍', source: '九寨冬日实拍' },
      { url: 'images/jiuzhaigou_2.jpg', caption: '九寨沟冬季雪松与碧蓝彩池实拍', source: '九寨冬日实拍' },
      { url: 'images/jiuzhaigou_3.jpg', caption: '九寨沟冬日雪山林海与澄澈海子实拍', source: '九寨冬日实拍' }
    ],
    transportOptions: [
      {
        name: '春秋虹桥直飞天府 + 成都↔九寨高铁 + 20kg托运',
        shortLabel: '虹桥飞3.5h + 高铁1h45m',
        schedule: '去 07:45 SHA→11:15 TFU + 高铁 ｜ 回 20:00 TFU→22:35 SHA',
        duration: '飞3.5h+铁1.8h',
        priceForTwo: 2140,
        baggageFeeForTwo: 180,
        localTransferForTwo: 746,
        baggageNote: '含1件20kg托运¥180 + 2人高铁¥546 + 景区大巴¥200'
      },
      {
        name: '东航虹桥白天直飞 + 成都↔九寨高铁',
        shortLabel: '东航直飞 + 高铁',
        schedule: '去 09:55 SHA→13:20 TFU ｜ 回 17:30/20:00',
        duration: '飞3.5h+铁1.8h',
        priceForTwo: 2442,
        baggageFeeForTwo: 0,
        localTransferForTwo: 746,
        baggageNote: '含免费托运，总预算略微贴近5K'
      }
    ],
    hotelOptions: [
      { name: '九寨沟口2晚淡季酒店 + 成都1晚（共3晚）', area: '淡季九寨酒店低至¥180/晚！', priceForThreeNights: 580 },
      { name: '九寨沟口地暖精品民宿2晚 + 成都太古里1晚', area: '地暖极舒适', priceForThreeNights: 920 }
    ],
    baseFoodAndTicketsForTwo: 1300,
    optionalAddons: [
      { name: '黄龙风景区淡季门票 + 上行索道（2人）', priceForTwo: 280 }
    ],
    xhsTips: [
      '11/16–3/31 是九寨沟官方淡季，门票从 ¥190 暴跌到 ¥80（含观光车仅 ¥160/人），而且游客不到旺季十分之一！',
      '川青铁路开通后，成都东→黄龙九寨站只要 1h39m–1h57m（二等座 ¥130–¥143），彻底告别8小时盘山大巴！',
      '冬季五花海、长海蓝冰、诺日朗冰瀑在晴天阳光下蓝得像宝石，进沟带墨镜和保温杯！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☀️ 晴间多云 -8~5℃',
        theme: '上海虹桥飞成都 → 高铁直奔九寨沟口',
        stops: [
          { time: '07:45', title: '春秋 9C8819 上海虹桥 → 11:15 成都天府机场', desc: '乘地铁18号线转7号线直达成都东站（约1h10m）。', cost: '地铁 ¥22/2人', transitToNext: '地铁 70分钟' },
          { time: '14:30', title: '成都东站 → 黄龙九寨站（动车约1h55m）', desc: '穿行岷江峡谷看窗外雪山，抵达后乘景区直通大巴至沟口。', cost: '已含在接驳预算内', transitToNext: '景区大巴 1.5小时' },
          { time: '18:30', title: '入住九寨沟口地暖酒店 + 牦牛肉汤锅', desc: '好好休息适应海拔（约2000m，基本无高反）。', cost: '餐费 ¥160/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '☀️ 晴朗 -8~6℃',
        theme: '九寨沟全天暴走（Y字形经典全景：蓝冰+五花海+雪山）',
        stops: [
          { time: '08:30', title: '检票进沟 → 观光车直奔日则沟（箭竹海→熊猫海→五花海）', desc: '晴天上午10点阳光直射五花海，水底钙化枯木与蓝绿渐变绝美！', cost: '淡季门票+车 ¥320/2人', transitToNext: '景区观光车 15分钟' },
          { time: '12:30', title: '诺日朗冰瀑（冬季限定巨型冰挂奇观）+ 午餐', desc: '自带自热米饭或在中心吃热餐，阳光下拍照超壮观。', cost: '餐费 ¥80/2人', transitToNext: '景区观光车 25分钟' },
          { time: '14:00', title: '则查洼沟（长海蓝冰 + 五彩池）→ 树正群海出沟', desc: '长海冬季结成厚厚蓝冰，五彩池依然碧蓝不冻！', cost: '已含', transitToNext: '步行回酒店' },
          { time: '18:30', title: '沟口藏式土火锅 + 青稞饼', desc: '暖呼呼恢复体力。', cost: '餐费 ¥150/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '⛅ 多云 -7~5℃',
        theme: '松潘古城 / 返程成都 → 玉林路吃火锅逛太古里',
        stops: [
          { time: '09:30', title: '大巴返回黄龙九寨站 → 动车返成都东站', desc: '可选上午顺游松潘古城，下午抵成都无缝切换美食模式！', cost: '已含在接驳预算内', transitToNext: '动车 1h45m' },
          { time: '16:30', title: '成都春熙路 / 太古里 / 人民公园鹤鸣茶社', desc: '晒太阳喝盖碗茶，瞬间从雪山穿越到安逸成都。', cost: '喝茶 ¥50/2人', transitToNext: '地铁 15分钟' },
          { time: '19:00', title: '玉林路地道社区老火锅 + 冰粉', desc: '毛肚鸭肠黄喉炫起来！', cost: '餐费 ¥220/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 多云转晴 -9~4℃',
        theme: '大熊猫基地 / 宽窄巷子 → 晚班直飞虹桥',
        stops: [
          { time: '09:00', title: '成都大熊猫繁育研究基地（看花花！）或 东郊记忆', desc: '冬天大熊猫最活跃，满园子打滚啃竹子！', cost: '门票 ¥110/2人', transitToNext: '地铁 40分钟' },
          { time: '13:30', title: '建设路小吃 / 蹄花汤 + 买兔头火锅底料', desc: '16:30 乘地铁18号线前往天府机场，20:00 飞回虹桥。', cost: '餐+手信 ¥180/2人' }
        ]
      }
    ]
  },
  {
    id: 'dalian',
    name: '辽宁·大连',
    shortName: '大连',
    province: '辽东半岛',
    tagline: '机票白菜价！吉祥含托运2人仅¥1,612，全程晴间多云看海喂海鸥。（最低价春秋为晚班红眼故排靠后）',
    weatherSummary: '18/20/21日晴间多云（-6℃～2℃）',
    packingTip: '海风4-5级，防风羽绒服+围巾手套，鞋底防滑',
    tags: ['sunny', 'sea'],
    isRedEyeOrLong: true,
    comfortScore: 72,
    sceneryScore: 85,
    comfortBadge: '⚠️ 低价春秋为21:40晚班，建议选吉祥',
    mapPos: { x: 422, y: 126, lx: 10, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '☀️', cond: '晴转多云', temp: '-4~2℃' },
      { date: '12/19 周六', icon: '⛅', cond: '多云', temp: '-6~2℃' },
      { date: '12/20 周日', icon: '☀️', cond: '多云转晴', temp: '-3~-1℃' },
      { date: '12/21 周一', icon: '☀️', cond: '多云/晴', temp: '-2~2℃' }
    ],
    photos: [
      { url: 'images/dalian_1.jpg', caption: '雪后的大连星海广场冬夜全景实拍', source: '大连冬日实拍' },
      { url: 'images/dalian_2.jpg', caption: '大连老虎滩渔人码头冬日渔港实拍', source: '大连冬日实拍' },
      { url: 'images/dalian_3.jpg', caption: '大连渔人码头飘雪停泊渔船实拍', source: '大连冬雪实拍' }
    ],
    transportOptions: [
      {
        name: '吉祥航空直飞（含2人免费20kg托运）',
        shortLabel: '吉祥直飞含托运 2h',
        schedule: '浦东直飞周水子机场，时刻比春秋更友好',
        duration: '2h 00m',
        priceForTwo: 1612,
        baggageFeeForTwo: 0,
        localTransferForTwo: 0,
        baggageNote: '比春秋+行李还省¥108！含2件托运'
      },
      {
        name: '春秋直飞（21:40晚班去）+ 1件20kg托运',
        shortLabel: '春秋晚班直飞 2h',
        schedule: '去 21:40 PVG→23:40 DLC ｜ 回 17:00 DLC→19:10 PVG',
        duration: '2h 00m',
        priceForTwo: 1540,
        baggageFeeForTwo: 180,
        localTransferForTwo: 0,
        baggageNote: '去程深夜落地，已计入¥180托运'
      }
    ],
    hotelOptions: [
      { name: '中山广场/星海广场淡季舒适酒店（3晚）', area: '俄式老建筑群周边，地铁直达', priceForThreeNights: 660 },
      { name: '星海湾海景高层酒店（3晚）', area: '推窗即见跨海大桥夜景', priceForThreeNights: 1050 }
    ],
    baseFoodAndTicketsForTwo: 1200,
    optionalAddons: [
      { name: '大连圣亚海洋世界 / 老虎滩极地馆（2人室内保暖）', priceForTwo: 320 }
    ],
    xhsTips: [
      '和沈阳一样：算上托运行李后，吉祥航空 ¥806/人（含20kg托运）直接比春秋+行李便宜，还能避开23:40深夜落地！',
      '小红书必拍机位：莲花山观景台俯瞰星海湾跨海大桥、银沙滩悬崖木栈道、渔人码头彩色欧式房子+海鸥。',
      '201路百年木质有轨电车只要 ¥2，穿梭在冬日老街像动漫场景；必吃喜鼎海胆水饺、焖子、海鲜烧烤！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☀️ 晴转多云 -4~2℃',
        theme: '抵达浪漫之都 · 星海广场夜景 + 跨海大桥灯光',
        stops: [
          { time: '抵达', title: '落地周水子机场 → 地铁2号线直达市中心（仅25分钟！）', desc: '大连机场离市区极近，放下行李就能逛。', cost: '地铁 ¥8/2人', transitToNext: '地铁 20分钟' },
          { time: '16:30', title: '星海广场喂海鸥 + 看跨海大桥亮灯', desc: '冬日蓝调时刻拍跨海大桥S弯绝美。', cost: '免费', transitToNext: '步行 10分钟' },
          { time: '19:00', title: '品海楼 / 日月昇渔家菜晚餐', desc: '海肠捞饭、炸蛎蝗、海菜包子必点。', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '⛅ 多云 -6~2℃',
        theme: '绝美滨海线 · 银沙滩 + 莲花山 + 渔人码头',
        stops: [
          { time: '09:30', title: '银沙滩公园 → 跨海大桥最佳观景点', desc: '顺着山路下到海边，大桥就在头顶横跨海面。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '11:30', title: '莲花山观景台（俯瞰大连山海城全景）', desc: '可徒步或乘小火车登顶，视野震撼。', cost: '小火车 ¥100/2人', transitToNext: '打车 20分钟' },
          { time: '14:30', title: '老虎滩渔人码头（猫的天空之城 + 灯塔 + 渔船）', desc: '像极了欧洲海滨小镇，点杯热拿铁晒太阳。', cost: '咖啡 ¥60/2人', transitToNext: '打车 20分钟' },
          { time: '18:30', title: '大连地道海鲜烧烤 + 焖子', desc: '碳烤海肠、烤海胆、大生蚝吃到爽。', cost: '餐费 ¥200/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 多云转晴 -3~-1℃',
        theme: '复古Citywalk · 201有轨电车 + 威尼斯水城 + 俄式风情街',
        stops: [
          { time: '10:00', title: '乘201路复古木质老电车 → 中山广场欧式建筑群', desc: '在百年建筑之间听电车叮当声。', cost: '车费 ¥4/2人', transitToNext: '打车 10分钟' },
          { time: '13:00', title: '东方水城（冬日晴空运河）+ 东港海边栈道', desc: '冬日人少清净，随手拍出欧洲街头感。', cost: '免费', transitToNext: '打车 15分钟' },
          { time: '17:30', title: '喜鼎海胆水饺 / 交大夜市小吃', desc: '大连美食王牌，鲜掉眉毛！', cost: '餐费 ¥180/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 多云/晴 -2~2℃',
        theme: '俄罗斯风情街采买 + 轻松返沪',
        stops: [
          { time: '10:00', title: '南山风情街喝咖啡 + 俄罗斯风情街买大列巴/巧克力', desc: '悠闲收尾，下午乘地铁25分钟直达机场返沪。', cost: '餐+手信 ¥160/2人' }
        ]
      }
    ]
  },
  {
    id: 'laojunshan',
    name: '河南·洛阳 + 老君山',
    shortName: '老君山',
    province: '中原豫西',
    tagline: '小红书冬日顶流“远赴人间惊鸿宴”！18–19日中雪、20日晴登金顶！（因高铁5.5h+大巴2h排靠后）',
    weatherSummary: '18–19日中雪，20日多云转晴（-7℃～2℃）',
    packingTip: '山顶极寒大风，必带防滑冰爪(山下¥10)+厚羽绒服+帽子手套+手机暖贴',
    tags: ['snow', 'sunny'],
    isRedEyeOrLong: true,
    comfortScore: 68,
    sceneryScore: 98,
    comfortBadge: '🚆 高铁5.5h+大巴2h · 雪景封神',
    mapPos: { x: 306, y: 186, lx: -42, ly: -6 },
    weather: [
      { date: '12/18 周五', icon: '🌨️', cond: '小雪', temp: '-2~0℃' },
      { date: '12/19 周六', icon: '❄️', cond: '中雪转阴', temp: '-5~0℃' },
      { date: '12/20 周日', icon: '☀️', cond: '转晴', temp: '-7~2℃' },
      { date: '12/21 周一', icon: '☀️', cond: '晴朗', temp: '-5~4℃' }
    ],
    photos: [
      { url: 'images/laojunshan_1.jpg', caption: '洛阳老君山12月雪光映金顶云海实拍', source: '老君山12月实拍' },
      { url: 'images/laojunshan_2.jpg', caption: '老君山山顶雪景与金顶亮灯华灯天宫全景', source: '老君山冬雪实拍' },
      { url: 'images/laojunshan_3.jpg', caption: '老君山冬雪暮色金殿亮灯近景实拍', source: '老君山亮灯实拍' }
    ],
    transportOptions: [
      {
        name: '高铁二等座（上海虹桥↔洛阳龙门 G3288/G3298）',
        shortLabel: '高铁直达 6h37m',
        schedule: '去 07:46 虹桥→14:23 洛阳龙门 ｜ 回 10:55→17:38 虹桥',
        duration: '6h 37m',
        priceForTwo: 1996,
        baggageFeeForTwo: 0,
        localTransferForTwo: 240,
        baggageNote: '高铁免费带行李 + 含洛阳↔老君山往返大巴¥240'
      },
      {
        name: '最快高铁（G1916 5h26m / G1820 5h32m）',
        shortLabel: '最快高铁 5h26m',
        schedule: '去 16:09 虹桥→21:35 洛阳龙门 ｜ 回 12:38→18:10 虹桥',
        duration: '5h 26m',
        priceForTwo: 2172,
        baggageFeeForTwo: 0,
        localTransferForTwo: 240,
        baggageNote: '车程省1小时，免费带行李'
      }
    ],
    hotelOptions: [
      { name: '洛阳市区2晚 + 老君山脚民宿1晚（共3晚）', area: '龙门/应天门周边 + 栾川山脚', priceForThreeNights: 600 },
      { name: '老君山山顶青旅/标间1晚 + 市区2晚', area: '可免去天黑赶下山，看清晨云海日出', priceForThreeNights: 980 }
    ],
    baseFoodAndTicketsForTwo: 1630,
    optionalAddons: [
      { name: '洛邑古城汉服妆造雪景写真（1人）', priceForTwo: 198 }
    ],
    xhsTips: [
      '这次天气堪称天赐良机：周五周六下中雪积厚雪，周日放晴上老君山，既能看到白雪雾凇，又能看到晴空云海+金顶亮灯！',
      '⚠️ 冬季老君山一级索道下午 15:00–15:30 停止上行！务必周日一早 8:30 前进山，坐一级+二级索道省力直达十里画屏。',
      '冬季金顶 17:40 左右亮灯（持续约30分钟），看完亮灯立刻排索道下山；山下买10元冰爪+带保温杯热水！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '🌨️ 小雪 -2~0℃',
        theme: '高铁抵神都洛阳 · 应天门雪夜 + 洛邑古城汉服',
        stops: [
          { time: '14:23', title: '抵达洛阳龙门站 → 地铁入住老城/应天门附近', desc: '洛阳酒店和物价极亲民，一碗牛肉汤只要12元！', cost: '地铁 ¥8/2人', transitToNext: '打车 15分钟' },
          { time: '17:30', title: '应天门雪夜亮灯 → 洛邑古城灯火漫步', desc: '小雪纷飞中的盛唐宫阙与灯笼长街，古风氛围拉满。', cost: '免费（应天门登楼¥60/2人）', transitToNext: '步行 10分钟' },
          { time: '20:00', title: '十字街夜市 / 管记水席（连汤肉片 + 牡丹燕菜）', desc: '热酸辣汤水席在雪夜喝太爽了！', cost: '餐费 ¥120/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '❄️ 中雪转阴 -5~0℃',
        theme: '雪中龙门石窟 + 白马寺 → 傍晚直达老君山脚住',
        stops: [
          { time: '09:00', title: '龙门石窟（雪落卢舍那大佛，震撼心灵！）', desc: '上午逛西山石窟+东山看全景，淡季人少不用挤。', cost: '门票 ¥180/2人', transitToNext: '打车 35分钟' },
          { time: '13:30', title: '洛阳地道牛肉汤/不翻汤午餐 → 逛白马寺', desc: '雪中的红墙古刹和异国佛殿群极出片。', cost: '门票+餐 ¥150/2人', transitToNext: '景区直通车 2小时' },
          { time: '16:30', title: '乘直通车/拼车前往栾川老君山脚入住', desc: '提前买好冰爪、自热米饭和暖宝宝，养精蓄锐明早冲金顶！', cost: '晚餐 ¥100/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 转晴 -7~2℃',
        theme: '高光时刻！雪后初晴登老君山（十里画屏 + 金顶亮灯）',
        stops: [
          { time: '08:30', title: '乘一级云景/中灵索道 + 二级峰林索道上山', desc: '强烈建议两级索道都坐，把体力留给山顶绝美栈道！', cost: '门票+双程两级索道 ¥600/2人', transitToNext: '步行栈道 2小时' },
          { time: '11:30', title: '十里画屏（雪松悬崖绝壁，一步一仙境）', desc: '雪后放晴的云海在脚下翻涌，随手一拍都是壁纸！', cost: '山顶泡面/自带午餐 ¥40', transitToNext: '步行 40分钟' },
          { time: '17:40', title: '金顶道观群亮灯仪式（“远赴人间惊鸿宴”！）', desc: '暮色蓝调+万盏金灯齐亮，看完立刻坐索道下山乘车返洛阳市区。', cost: '返程大巴已含' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 晴朗 -5~4℃',
        theme: '一碗热乎豆腐汤收尾 → 高铁舒适返沪',
        stops: [
          { time: '08:30', title: '老城喝一碗正宗丸子汤/牛肉汤 + 买牡丹酥', desc: '10:55 乘 G3298（或12:38 G1820）返回上海虹桥！', cost: '餐+手信 ¥100/2人' }
        ]
      }
    ]
  },
  {
    id: 'harbin',
    name: '黑龙江·哈尔滨',
    shortName: '哈尔滨',
    province: '北国冰城',
    tagline: '18–20日全程晴冷！纯正俄式冰雪童话。（因最低价含21:55红眼返程且预算紧贴5K排靠后）',
    weatherSummary: '18日多云/晴，19–20日晴（-21℃～-9℃）',
    packingTip: '极寒装备！长款充绒250g+羽绒服、加绒雪地靴、雷锋帽、厚手套、手机暖贴',
    tags: ['sunny', 'snow'],
    isRedEyeOrLong: true,
    comfortScore: 62,
    sceneryScore: 95,
    comfortBadge: '⚠️ 最低价含00:55红眼返程 · 预算紧',
    mapPos: { x: 472, y: 58, lx: -42, ly: 4 },
    weather: [
      { date: '12/18 周五', icon: '☀️', cond: '多云/晴', temp: '-21~-11℃' },
      { date: '12/19 周六', icon: '☀️', cond: '晴朗', temp: '-21~-16℃' },
      { date: '12/20 周日', icon: '☀️', cond: '晴朗', temp: '-15~-9℃' },
      { date: '12/21 周一', icon: '⛅', cond: '多云', temp: '-16~-10℃' }
    ],
    photos: [
      { url: 'images/harbin_1.jpg', caption: '哈尔滨12月圣索菲亚教堂雪夜亮灯实拍', source: '12月冰城实拍' },
      { url: 'images/harbin_2.jpg', caption: '哈尔滨冰雪大世界冬夜璀璨冰雕城堡实拍', source: '冰雕实拍参考' },
      { url: 'images/harbin_3.jpg', caption: '哈尔滨冬日雪景街景实拍', source: '12月冰城实拍' }
    ],
    transportOptions: [
      {
        name: '春秋浦东直飞（晚班返程）+ 1件20kg托运',
        shortLabel: '直飞 2h55m（红眼返）',
        schedule: '去 07:30 PVG→10:25 HRB ｜ 回 21:55 HRB→00:55+1 PVG',
        duration: '2h 55m',
        priceForTwo: 2918,
        baggageFeeForTwo: 200,
        localTransferForTwo: 0,
        baggageNote: '已计入1件20kg往返托运¥200'
      },
      {
        name: '春秋白天舒适返程（9C6804 13:40回）+ 托运',
        shortLabel: '直飞 3h（白天返程）',
        schedule: '去 07:30 PVG→10:25 HRB ｜ 回 13:40 HRB→17:00 PVG',
        duration: '3h 00m',
        priceForTwo: 3018,
        baggageFeeForTwo: 200,
        localTransferForTwo: 0,
        baggageNote: '拒绝熬夜！仅贵¥100/2人'
      }
    ],
    hotelOptions: [
      { name: '地铁沿线高性价比连锁（3晚）', area: '博物馆/哈西站周边（避开中央大街溢价）', priceForThreeNights: 780 },
      { name: '中央大街/索菲亚步行可达酒店（3晚）', area: '核心景区圈，省打车费', priceForThreeNights: 1180 }
    ],
    baseFoodAndTicketsForTwo: 800,
    optionalAddons: [
      { name: '冰雪大世界双人门票（2人，勾选后略超5K）', priceForTwo: 656 }
    ],
    xhsTips: [
      '预算紧卡 5K 的两大秘诀：① 酒店住地铁沿线（哈西/博物馆站）省 ¥400+；② 不买高价冰雪大世界可逛免费的音乐长廊大雪人 + 松花江冰面 + 索菲亚教堂！',
      '强烈建议多花 ¥100（2人总计）选 13:40 白天返程，避免凌晨1点落地浦东打车又花掉 ¥150！',
      '红专街早市吃油炸糕、排骨包子、冻梨；正餐去老厨家吃锅包肉、山河屯铁锅炖，东北菜量极大，2人点2个菜就够！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '☀️ 多云/晴 -21~-11℃',
        theme: '初见冰城 · 中央大街 + 圣索菲亚教堂蓝调夜景',
        stops: [
          { time: '10:25', title: '落地太平机场 → 机场大巴进城入住', desc: '全副武装穿好秋裤羽绒服雪地靴！', cost: '大巴 ¥40/2人', transitToNext: '地铁 20分钟' },
          { time: '13:00', title: '中央大街百年面包石 + 马迭尔冰棍', desc: '逛巴洛克老建筑，吃一根原味马迭尔+热乎红肠。', cost: '小吃 ¥60/2人', transitToNext: '步行 10分钟' },
          { time: '16:00', title: '圣索菲亚教堂（16:00亮灯，蓝调时刻封神！）', desc: '哈尔滨冬季15:50就天黑，亮灯瞬间像走进童话。', cost: '广场免费', transitToNext: '步行 15分钟' },
          { time: '18:30', title: '老厨家锅包肉 + 拔丝地瓜 + 杀猪菜', desc: '地道东北硬菜，份量超大！', cost: '餐费 ¥150/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '☀️ 晴朗 -21~-16℃',
        theme: '早市烟火 + 音乐长廊巨型大雪人 + 松花江冰面',
        stops: [
          { time: '07:30', title: '红专街早市（热气腾腾的东北早晨）', desc: '打卡尹胖子油炸糕、巧克力油条、蛋堡、羊汤。', cost: '餐费 ¥50/2人', transitToNext: '打车 20分钟' },
          { time: '10:30', title: '群力音乐长廊（免费拍18米网红大雪人！）', desc: '晴天雪白的大雪人配蓝天超级可爱！', cost: '免费', transitToNext: '打车 20分钟' },
          { time: '13:30', title: '防洪纪念塔 → 松花江冰面漫步/冰滑梯', desc: '体验走在冰封大江上的震撼，看夕阳落江面。', cost: '免费', transitToNext: '地铁 15分钟' },
          { time: '17:30', title: '俄式西餐（华梅/波特曼）或 铁锅炖', desc: '红菜汤+罐焖牛肉+俄式大列巴。', cost: '餐费 ¥190/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '☀️ 晴朗 -15~-9℃',
        theme: '中华巴洛克老街 + 太阳岛雪博会 / 冰雪大世界（可选）',
        stops: [
          { time: '10:00', title: '中华巴洛克历史文化街区（免费拍照）', desc: '老道外百年中西合璧院落，吃张包铺排骨包子。', cost: '餐费 ¥80/2人', transitToNext: '地铁 20分钟' },
          { time: '14:30', title: '哈尔滨大剧院雪景 OR 冰雪大世界（可在右侧勾选加购）', desc: '大剧院外立面纯白流线型配雪地极出片；若预算宽松可进冰雪大世界看冰灯！', cost: '大剧院外景免费' },
          { time: '19:00', title: '东北烧烤 + 烤冷面收官', desc: '感受冰城夜宵文化。', cost: '餐费 ¥140/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '⛅ 多云 -16~-10℃',
        theme: '道里菜市场买伴手礼 → 返沪',
        stops: [
          { time: '09:30', title: '道里菜市场扫货（秋林里道斯红肠、大列巴、俄式糖果）', desc: '选 13:40 白天返程 17:00 到浦东，或 21:55 晚班返沪。', cost: '手信+大巴 ¥150/2人' }
        ]
      }
    ]
  },
  {
    id: 'changbaishan',
    name: '吉林·长白山',
    shortName: '长白山',
    province: '长白山脉',
    tagline: '隐藏黑马！18日小雪转晴、19日晴看天池概率极高！（因最低价为06:30早班+01:15红眼返程排最后）',
    weatherSummary: '18日小雪转晴，19日晴，20日多云（-27℃～-10℃）',
    packingTip: '长白山天池顶-27℃！必须带加厚防风羽绒服、护脸面罩、滑雪手套、厚雪地靴',
    tags: ['snow', 'sunny'],
    isRedEyeOrLong: true,
    comfortScore: 58,
    sceneryScore: 98,
    comfortBadge: '⚠️ 06:30去+01:15红眼返 · 预算压线',
    mapPos: { x: 486, y: 88, lx: -44, ly: 16 },
    weather: [
      { date: '12/18 周五', icon: '🌨️', cond: '小雪转晴', temp: '-23~-10℃' },
      { date: '12/19 周六', icon: '☀️', cond: '晴转多云', temp: '-27~-13℃' },
      { date: '12/20 周日', icon: '⛅', cond: '阴转多云', temp: '-22~-10℃' },
      { date: '12/21 周一', icon: '☀️', cond: '多云转晴', temp: '-20~-9℃' }
    ],
    photos: [
      { url: 'images/changbaishan_1.jpg', caption: '长白山天池冬季冰封雪峰全景实拍', source: '长白山冬日实拍' },
      { url: 'images/changbaishan_2.jpg', caption: '长白山魔界12月清晨雾凇河流实拍', source: '12月魔界实拍' },
      { url: 'images/changbaishan_3.png', caption: '吉林长白山冬季魔界雾凇漂流实拍', source: '长白山漂流实拍' }
    ],
    transportOptions: [
      {
        name: '春秋浦东直飞长白山（晚班返）+ 1件20kg托运',
        shortLabel: '直飞 2h45m（红眼返）',
        schedule: '去 06:30 PVG→09:15 NBS ｜ 回 22:20 NBS→01:15+1 PVG',
        duration: '2h 45m',
        priceForTwo: 2760,
        baggageFeeForTwo: 200,
        localTransferForTwo: 160,
        baggageNote: '含1件20kg托运¥200 + 机场大巴¥160'
      },
      {
        name: '春秋白天返程（12:55 NBS→15:35 PVG）+ 托运',
        shortLabel: '直飞 2h45m（白天返）',
        schedule: '去 06:30 PVG→09:15 NBS ｜ 回 12:55 NBS→15:35 PVG',
        duration: '2h 45m',
        priceForTwo: 2958,
        baggageFeeForTwo: 200,
        localTransferForTwo: 160,
        baggageNote: '不熬红眼，总预算略超5K（约¥5,168）'
      }
    ],
    hotelOptions: [
      { name: '二道白河镇高性价比地暖酒店（3晚）', area: '北坡镇上，吃饭交通极便宜', priceForThreeNights: 660 },
      { name: '二道白河镇带火山温泉酒店（3晚）', area: '免费泡真火山温泉', priceForThreeNights: 1050 }
    ],
    baseFoodAndTicketsForTwo: 1190,
    optionalAddons: [
      { name: '魔界清晨雾凇漂流（2人，小红书爆款）', priceForTwo: 200 },
      { name: '皇冠假日/蓝景火山雪地温泉（2人）', priceForTwo: 320 }
    ],
    xhsTips: [
      '5K内拿下长白山的唯一密码：千万别住2000+/晚的万达度假区，住「二道白河镇」（¥220/晚地暖极暖和）！',
      '19日（周六）预报大晴天！长白山天池能否开放全看风雪，周六大晴天看到冰封天池的概率极高！',
      '想吃延吉美食又嫌延吉机票贵？二道白河镇满街都是正宗朝鲜族烤肉、冷面、参鸡汤，或者坐高铁1.5h（¥50）去延吉吃一顿！'
    ],
    itinerary: [
      {
        dateShort: '12/18 周五',
        weatherBadge: '🌨️ 小雪转晴 -23~-10℃',
        theme: '直飞长白山 · 二道白河镇雪景 + 朝鲜族烤肉',
        stops: [
          { time: '09:15', title: '落地长白山机场 → 拼车/大巴至二道白河镇', desc: '车程约1.5小时，沿途全是白桦林雪海！', cost: '已含接驳预算', transitToNext: '镇内步行' },
          { time: '14:00', title: '美人松空中廊桥公园 + 稻米驿站打卡', desc: '免费绝美雪松森林，拍《盗墓笔记》云顶天宫同款氛围！', cost: '免费', transitToNext: '打车 10分钟' },
          { time: '18:00', title: '镇上吃正宗延边朝鲜族烤肉 / 参鸡汤', desc: '人均60元吃出延吉同款美味。', cost: '餐费 ¥130/2人' }
        ]
      },
      {
        dateShort: '12/19 周六',
        weatherBadge: '☀️ 晴转多云 -27~-13℃',
        theme: '趁大晴天冲北坡！冰封天池 + 长白瀑布 + 温泉鸡蛋',
        stops: [
          { time: '08:00', title: '长白山北坡集散中心入园 → 换乘倒站车冲天池主峰', desc: '周六晴天视野最佳！一睹冰封圣湖与16座雪峰环抱！', cost: '门票+环保车+倒站车 ¥610/2人', transitToNext: '景区环保车 20分钟' },
          { time: '12:30', title: '聚龙温泉群吃温泉煮鸡蛋 + 长白瀑布冰瀑', desc: '零下20度捧着滚烫的83℃火山温泉鸡蛋，蛋清像豆花！', cost: '温泉蛋+简餐 ¥60/2人', transitToNext: '景区环保车 15分钟' },
          { time: '14:30', title: '绿渊潭 + 地下森林雪原徒步', desc: '林海雪原童话世界，16:30出园回镇吃东北铁锅炖。', cost: '晚餐 ¥150/2人' }
        ]
      },
      {
        dateShort: '12/20 周日',
        weatherBadge: '⛅ 阴转多云 -22~-10℃',
        theme: '魔界清晨雾凇漂流 + 雪绒花驯鹿园 / 火山温泉',
        stops: [
          { time: '06:30', title: '早起冲魔界雾凇漂流（可在右侧勾选加购）', desc: '清晨不冻河水面雾气缭绕，两岸挂满晶莹雾凇，宛如仙境！', cost: '可选加购 ¥200/2人', transitToNext: '回镇补觉 2小时' },
          { time: '13:30', title: '雪绒花驯鹿园 / 恩都里小镇拍照', desc: '雪地里喂驯鹿、围炉煮茶拍照。', cost: '下午茶 ¥90/2人', transitToNext: '镇内打车' },
          { time: '18:00', title: '铁锅炖大鹅或延边冷面锅包肉', desc: '热乎收官。', cost: '餐费 ¥140/2人' }
        ]
      },
      {
        dateShort: '12/21 周一',
        weatherBadge: '☀️ 多云转晴 -20~-9℃',
        theme: '镇上买松子/人参手信 → 返程回沪',
        stops: [
          { time: '10:00', title: '二道白河镇闲逛买东北开口松子、蓝莓干', desc: '乘大巴前往长白山机场返沪（若选12:55白天返程更舒适）。', cost: '手信+餐 ¥120/2人' }
        ]
      }
    ]
  }
];
