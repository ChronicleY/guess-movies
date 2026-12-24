const movies = [
  {
    "id": "1292052",
    "title": "肖申克的救赎",
    "alias": "肖申克的救赎 / The Shawshank Redemption / 月黑高飞(港)  /  刺激1995(台)",
    "year": "1994",
    "region": "美国",
    "genres": "犯罪 剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2936346968.jpg"
  },
  {
    "id": "1291546",
    "title": "霸王别姬",
    "alias": "霸王别姬 / 再见，我的妾  /  Farewell My Concubine",
    "year": "1993",
    "region": "中国大陆 中国香港",
    "genres": "剧情 爱情 同性",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2911205318.jpg"
  },
  {
    "id": "1292722",
    "title": "泰坦尼克号",
    "alias": "泰坦尼克号 / Titanic / 铁达尼号(港 / 台)",
    "year": "1997",
    "region": "美国",
    "genres": "剧情 爱情 灾难",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p457760035.jpg"
  },
  {
    "id": "1292720",
    "title": "阿甘正传",
    "alias": "阿甘正传 / Forrest Gump / 福雷斯特·冈普",
    "year": "1994",
    "region": "美国",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p510876253.jpg"
  },
  {
    "id": "1291561",
    "title": "千与千寻",
    "alias": "千与千寻 / 千と千尋の神隠し / 神隐少女(台)  /  千与千寻的神隐",
    "year": "2001",
    "region": "日本",
    "genres": "剧情 动画 奇幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2557573348.jpg"
  },
  {
    "id": "1889243",
    "title": "星际穿越",
    "alias": "星际穿越 / Interstellar / 星际启示录(港)  /  星际效应(台)",
    "year": "2014",
    "region": "美国 英国 加拿大",
    "genres": "剧情 科幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2614988097.jpg"
  },
  {
    "id": "1292063",
    "title": "美丽人生",
    "alias": "美丽人生 / La vita è bella / 一个快乐的传说(港)  /  Life Is Beautiful",
    "year": "1997",
    "region": "意大利",
    "genres": "剧情 喜剧 爱情 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2578474613.jpg"
  },
  {
    "id": "1295644",
    "title": "这个杀手不太冷",
    "alias": "这个杀手不太冷 / Léon / 终极追杀令(台)  /  杀手莱昂",
    "year": "1994",
    "region": "法国 美国",
    "genres": "剧情 动作 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2913554676.jpg"
  },
  {
    "id": "3541415",
    "title": "盗梦空间",
    "alias": "盗梦空间 / Inception / 潜行凶间(港)  /  全面启动(台)",
    "year": "2010",
    "region": "美国 英国",
    "genres": "剧情 科幻 悬疑 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p513344864.jpg"
  },
  {
    "id": "1292064",
    "title": "楚门的世界",
    "alias": "楚门的世界 / The Truman Show / 真人Show(港)  /  真人戏",
    "year": "1998",
    "region": "美国",
    "genres": "剧情 科幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p479682972.jpg"
  },
  {
    "id": "1295124",
    "title": "辛德勒的名单",
    "alias": "辛德勒的名单 / Schindler's List / 舒特拉的名单(港)  /  辛德勒名单",
    "year": "1993",
    "region": "美国",
    "genres": "剧情 历史 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p492406163.jpg"
  },
  {
    "id": "3011091",
    "title": "忠犬八公的故事",
    "alias": "忠犬八公的故事 / Hachi: A Dog's Tale / 秋田犬八千(港)  /  忠犬小八(台)",
    "year": "2009",
    "region": "美国 英国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2587099240.jpg"
  },
  {
    "id": "1292001",
    "title": "海上钢琴师",
    "alias": "海上钢琴师 / La leggenda del pianista sull'oceano / 声光伴我飞(港)  /  一九零零的传奇",
    "year": "1998",
    "region": "意大利",
    "genres": "剧情 音乐",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2914698334.jpg"
  },
  {
    "id": "25662329",
    "title": "疯狂动物城",
    "alias": "疯狂动物城 / Zootopia / 优兽大都会(港)  /  动物方城市(台)",
    "year": "2016",
    "region": "美国",
    "genres": "喜剧 动画 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2924128964.jpg"
  },
  {
    "id": "3793023",
    "title": "三傻大闹宝莱坞",
    "alias": "三傻大闹宝莱坞 / 3 Idiots / 三个傻瓜(台)  /  作死不离3兄弟(港)",
    "year": "2009",
    "region": "印度",
    "genres": "剧情 喜剧 爱情 歌舞",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p579729551.jpg"
  },
  {
    "id": "2131459",
    "title": "机器人总动员",
    "alias": "机器人总动员 / WALL·E / 太空奇兵·威E(港)  /  瓦力(台)",
    "year": "2008",
    "region": "美国",
    "genres": "科幻 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2934742160.jpg"
  },
  {
    "id": "1291549",
    "title": "放牛班的春天",
    "alias": "放牛班的春天 / Les choristes / 歌声伴我心(港)  /  唱诗班男孩",
    "year": "2004",
    "region": "法国 瑞士 德国",
    "genres": "剧情 音乐",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2884280708.jpg"
  },
  {
    "id": "1296141",
    "title": "控方证人",
    "alias": "控方证人 / Witness for the Prosecution / 雄才伟略  /  情妇",
    "year": "1957",
    "region": "美国",
    "genres": "剧情 犯罪 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2927451337.jpg"
  },
  {
    "id": "1307914",
    "title": "无间道",
    "alias": "无间道 / 無間道 / Infernal Affairs  /  Mou gaan dou",
    "year": "2002",
    "region": "中国香港",
    "genres": "剧情 犯罪 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2597979873.jpg"
  },
  {
    "id": "20495023",
    "title": "寻梦环游记",
    "alias": "寻梦环游记 / Coco / 玩转极乐园(港)  /  可可夜总会(台)",
    "year": "2017",
    "region": "美国",
    "genres": "喜剧 动画 奇幻 音乐",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2505426431.jpg"
  },
  {
    "id": "1292213",
    "title": "大话西游之大圣娶亲",
    "alias": "大话西游之大圣娶亲 / 西遊記大結局之仙履奇緣 / 西游记完结篇仙履奇缘  /  齐天大圣西游记",
    "year": "1995",
    "region": "中国香港 中国大陆",
    "genres": "喜剧 爱情 奇幻 古装",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2455050536.jpg"
  },
  {
    "id": "5912992",
    "title": "熔炉",
    "alias": "熔炉 / 도가니 / 无声呐喊(港)  /  漩涡",
    "year": "2011",
    "region": "韩国",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1363250216.jpg"
  },
  {
    "id": "6786002",
    "title": "触不可及",
    "alias": "触不可及 / Intouchables / 闪亮人生(港)  /  逆转人生(台)",
    "year": "2011",
    "region": "法国",
    "genres": "剧情 喜剧",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1454261925.jpg"
  },
  {
    "id": "1291841",
    "title": "教父",
    "alias": "教父 / The Godfather / Mario Puzo's The Godfather",
    "year": "1972",
    "region": "美国",
    "genres": "剧情 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p616779645.jpg"
  },
  {
    "id": "1295038",
    "title": "哈利·波特与魔法石",
    "alias": "哈利·波特与魔法石 / Harry Potter and the Sorcerer's Stone / 哈利波特1：神秘的魔法石(港 / 台)",
    "year": "2001",
    "region": "美国 英国",
    "genres": "奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2913781448.jpg"
  },
  {
    "id": "1293172",
    "title": "末代皇帝",
    "alias": "末代皇帝 / The Last Emperor / 末代皇帝溥仪(港)  /  L'ultimo imperatore",
    "year": "1987",
    "region": "英国 意大利 中国大陆 法国",
    "genres": "剧情 传记 历史",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p452089833.jpg"
  },
  {
    "id": "1849031",
    "title": "当幸福来敲门",
    "alias": "当幸福来敲门 / The Pursuit of Happyness / 寻找快乐的故事(港)  /  追求快乐",
    "year": "2006",
    "region": "美国",
    "genres": "剧情 传记 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2220721286.jpg"
  },
  {
    "id": "1291560",
    "title": "龙猫",
    "alias": "龙猫 / となりのトトロ / 邻居托托罗  /  邻家的豆豆龙",
    "year": "1988",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2540924496.jpg"
  },
  {
    "id": "1292365",
    "title": "活着",
    "alias": "活着 / 人生  /  Lifetimes",
    "year": "1994",
    "region": "中国大陆 中国香港",
    "genres": "剧情 历史 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2597919477.jpg"
  },
  {
    "id": "3319755",
    "title": "怦然心动",
    "alias": "怦然心动 / Flipped / 萌动青春  /  青春萌动",
    "year": "2010",
    "region": "美国",
    "genres": "剧情 喜剧 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p501177648.jpg"
  },
  {
    "id": "1851857",
    "title": "蝙蝠侠：黑暗骑士",
    "alias": "蝙蝠侠：黑暗骑士 / The Dark Knight / 蝙蝠侠前传2：黑暗骑士  /  黑暗骑士(台)",
    "year": "2008",
    "region": "美国 英国",
    "genres": "剧情 动作 科幻 犯罪 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p462657443.jpg"
  },
  {
    "id": "1291552",
    "title": "指环王3：王者无敌",
    "alias": "指环王3：王者无敌 / The Lord of the Rings: The Return of the King / 魔戒三部曲：王者再临(台 / 港)",
    "year": "2003",
    "region": "美国 新西兰",
    "genres": "剧情 动作 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2642829472.jpg"
  },
  {
    "id": "26752088",
    "title": "我不是药神",
    "alias": "我不是药神 / 中国药神  /  印度药神",
    "year": "2018",
    "region": "中国大陆",
    "genres": "剧情 喜剧",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2527119568.jpg"
  },
  {
    "id": "1300267",
    "title": "乱世佳人",
    "alias": "乱世佳人 / Gone with the Wind / 飘",
    "year": "1939",
    "region": "美国",
    "genres": "剧情 历史 爱情 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1963126880.jpg"
  },
  {
    "id": "3742360",
    "title": "让子弹飞",
    "alias": "让子弹飞 / 让子弹飞一会儿  /  火烧云",
    "year": "2010",
    "region": "中国大陆 中国香港",
    "genres": "剧情 喜剧 动作 西部",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1512562287.jpg"
  },
  {
    "id": "2129039",
    "title": "飞屋环游记",
    "alias": "飞屋环游记 / Up / 冲天救兵(港)  /  天外奇迹(台)",
    "year": "2009",
    "region": "美国",
    "genres": "剧情 喜剧 动画 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p485887754.jpg"
  },
  {
    "id": "25958717",
    "title": "海蒂和爷爷",
    "alias": "海蒂和爷爷 / Heidi / 飘零燕(港)  /  海蒂",
    "year": "2015",
    "region": "德国 瑞士",
    "genres": "剧情 冒险 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2554525534.jpg"
  },
  {
    "id": "1308807",
    "title": "哈尔的移动城堡",
    "alias": "哈尔的移动城堡 / ハウルの動く城 / 哈尔移动城堡(港)  /  霍尔的移动城堡(台)",
    "year": "2004",
    "region": "日本",
    "genres": "爱情 动画 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2907583906.jpg"
  },
  {
    "id": "1293182",
    "title": "十二怒汉",
    "alias": "十二怒汉 / 12 Angry Men / 12怒汉  /  十二怒汉",
    "year": "1957",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2173577632.jpg"
  },
  {
    "id": "21937452",
    "title": "素媛",
    "alias": "素媛 / 소원 / 许愿  /  希望：为爱重生(台)",
    "year": "2013",
    "region": "韩国",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2118532944.jpg"
  },
  {
    "id": "1305487",
    "title": "猫鼠游戏",
    "alias": "猫鼠游戏 / Catch Me If You Can / 逍遥法外  /  捉智双雄(港)",
    "year": "2002",
    "region": "美国 加拿大",
    "genres": "传记 犯罪 剧情",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p453924541.jpg"
  },
  {
    "id": "1291583",
    "title": "天空之城",
    "alias": "天空之城 / 天空の城ラピュタ / 天空之城拉普他  /  空中城堡拉普他",
    "year": "1986",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2892409201.jpg"
  },
  {
    "id": "1291858",
    "title": "鬼子来了",
    "alias": "鬼子来了 / Devils on the Doorstep",
    "year": "2000",
    "region": "中国大陆",
    "genres": "剧情 喜剧",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2930874010.jpg"
  },
  {
    "id": "26387939",
    "title": "摔跤吧！爸爸",
    "alias": "摔跤吧！爸爸 / Dangal / 我和我的冠军女儿(台)  /  打死不离3父女(港)",
    "year": "2016",
    "region": "印度",
    "genres": "剧情 传记 运动 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2401676338.jpg"
  },
  {
    "id": "1929463",
    "title": "少年派的奇幻漂流",
    "alias": "少年派的奇幻漂流 / Life of Pi / 少年Pi的奇幻漂流  /  漂流少年Pi",
    "year": "2012",
    "region": "美国 中国台湾 英国 加拿大",
    "genres": "剧情 奇幻 冒险",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1784592701.jpg"
  },
  {
    "id": "1291548",
    "title": "死亡诗社",
    "alias": "死亡诗社 / Dead Poets Society / 暴雨骄阳(港)  /  春风化雨(台)",
    "year": "1989",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2575465690.jpg"
  },
  {
    "id": "1291572",
    "title": "指环王2：双塔奇兵",
    "alias": "指环王2：双塔奇兵 / The Lord of the Rings: The Two Towers / 魔戒二部曲：双城奇谋  /  指环王II：双塔",
    "year": "2002",
    "region": "美国 新西兰",
    "genres": "剧情 动作 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2640236255.jpg"
  },
  {
    "id": "1296736",
    "title": "钢琴家",
    "alias": "钢琴家 / The Pianist / 钢琴战曲(港)  /  战地琴人(台)",
    "year": "2002",
    "region": "英国 法国 波兰 德国 美国",
    "genres": "剧情 传记 战争 音乐",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1381339291.jpg"
  },
  {
    "id": "27060077",
    "title": "绿皮书",
    "alias": "绿皮书 / Green Book / 绿簿旅友(港)  /  幸福绿皮书(台)",
    "year": "2018",
    "region": "美国 中国大陆",
    "genres": "剧情 喜剧 传记 音乐",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2531065411.jpg"
  },
  {
    "id": "1299398",
    "title": "大话西游之月光宝盒",
    "alias": "大话西游之月光宝盒 / 西遊記第壹佰零壹回之月光寶盒 / 西游记101回月光宝盒  /  齐天大圣东游记",
    "year": "1995",
    "region": "中国香港 中国大陆",
    "genres": "喜剧 爱情 奇幻 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2561721372.jpg"
  },
  {
    "id": "30170448",
    "title": "何以为家",
    "alias": "何以为家 / كفرناحوم / 迦百农  /  星仔打官司(港)",
    "year": "2018",
    "region": "黎巴嫩 美国 法国 塞浦路斯 卡塔尔 英国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2875749222.jpg"
  },
  {
    "id": "1298624",
    "title": "闻香识女人",
    "alias": "闻香识女人 / Scent of a Woman / 女人香  /  女人的芳香",
    "year": "1992",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2550757929.jpg"
  },
  {
    "id": "1418019",
    "title": "大闹天宫",
    "alias": "大闹天宫 / 大闹天宫 上下集  /  The Monkey King",
    "year": "1961",
    "region": "1978(中国大陆)",
    "genres": "中国大陆",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2184505167.jpg"
  },
  {
    "id": "1291843",
    "title": "黑客帝国",
    "alias": "黑客帝国 / The Matrix / 22世纪杀人网络(港)  /  廿二世纪杀人网络(港)",
    "year": "1999",
    "region": "美国",
    "genres": "动作 科幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p451926968.jpg"
  },
  {
    "id": "1291571",
    "title": "指环王1：护戒使者",
    "alias": "指环王1：护戒使者 / The Lord of the Rings: The Fellowship of the Ring / 指环王1：魔戒再现  /  指环王I：护戒使者",
    "year": "2001",
    "region": "新西兰 美国 英国",
    "genres": "剧情 动作 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2197698335.jpg"
  },
  {
    "id": "1299131",
    "title": "教父2",
    "alias": "教父2 / The Godfather: Part II / 教父续集(港)  /  教父II",
    "year": "1974",
    "region": "美国",
    "genres": "剧情 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2194138787.jpg"
  },
  {
    "id": "1293839",
    "title": "罗马假日",
    "alias": "罗马假日 / Roman Holiday / 金枝玉叶(港)  /  罗马假期(台)",
    "year": "1953",
    "region": "美国",
    "genres": "喜剧 剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2189265085.jpg"
  },
  {
    "id": "1301753",
    "title": "狮子王",
    "alias": "狮子王 / The Lion King / 狮子王3D",
    "year": "1994",
    "region": "美国",
    "genres": "动画 冒险 歌舞",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p726659067.jpg"
  },
  {
    "id": "1291828",
    "title": "天堂电影院",
    "alias": "天堂电影院 / Nuovo Cinema Paradiso / 星光伴我心(港)  /  新天堂乐园(台)",
    "year": "1988",
    "region": "意大利 法国",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2653054340.jpg"
  },
  {
    "id": "1291818",
    "title": "饮食男女",
    "alias": "饮食男女 / 飲食男女 / Eat Drink Man Woman",
    "year": "1994",
    "region": "中国台湾 美国",
    "genres": "剧情 家庭",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1910899751.jpg"
  },
  {
    "id": "21937445",
    "title": "辩护人",
    "alias": "辩护人 / 변호인 / 逆权大状(港)  /  正义辩护人(台)",
    "year": "2013",
    "region": "韩国",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2158166535.jpg"
  },
  {
    "id": "1485260",
    "title": "本杰明·巴顿奇事",
    "alias": "本杰明·巴顿奇事 / The Curious Case of Benjamin Button / 奇幻逆缘(港)  /  班杰明的奇幻旅程(台)",
    "year": "2008",
    "region": "美国",
    "genres": "剧情 爱情 奇幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2192535722.jpg"
  },
  {
    "id": "1292000",
    "title": "搏击俱乐部",
    "alias": "搏击俱乐部 / Fight Club / 搏击会(港)  /  斗阵俱乐部(台)",
    "year": "1999",
    "region": "美国",
    "genres": "剧情 动作 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1910931622.jpg"
  },
  {
    "id": "1306029",
    "title": "美丽心灵",
    "alias": "美丽心灵 / A Beautiful Mind / 有你终生美丽(港)  /  美丽境界(台)",
    "year": "2001",
    "region": "美国",
    "genres": "传记 剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1665997400.jpg"
  },
  {
    "id": "3008247",
    "title": "穿条纹睡衣的男孩",
    "alias": "穿条纹睡衣的男孩 / The Boy in the Striped Pajamas / 穿条纹衣服的男孩  /  穿条纹衣的男孩",
    "year": "2008",
    "region": "英国 美国",
    "genres": "剧情 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1473670352.jpg"
  },
  {
    "id": "1291543",
    "title": "功夫",
    "alias": "功夫 / 功夫3D  /  Kung Fu Hustle",
    "year": "2004",
    "region": "中国大陆 中国香港",
    "genres": "动作 喜剧 犯罪 奇幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2219011938.jpg"
  },
  {
    "id": "3011235",
    "title": "哈利·波特与死亡圣器(下)",
    "alias": "哈利·波特与死亡圣器(下) / Harry Potter and the Deathly Hallows: Part 2 / 哈利波特7：死神的圣物2(港 / 台)",
    "year": "2011",
    "region": "美国 英国",
    "genres": "奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2913457020.jpg"
  },
  {
    "id": "1293350",
    "title": "两杆大烟枪",
    "alias": "两杆大烟枪 / Lock, Stock and Two Smoking Barrels / 够姜四小强(港)  /  两根枪管(台)",
    "year": "1998",
    "region": "英国",
    "genres": "剧情 喜剧 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792443418.jpg"
  },
  {
    "id": "1292220",
    "title": "情书",
    "alias": "情书 / Love Letter / When I Close My Eyes  /  Letters of Love",
    "year": "1995",
    "region": "日本",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2648230660.jpg"
  },
  {
    "id": "1294408",
    "title": "音乐之声",
    "alias": "音乐之声 / The Sound of Music / 仙乐飘飘处处闻(港)  /  真善美(台)",
    "year": "1965",
    "region": "美国",
    "genres": "剧情 传记 爱情 歌舞",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2585102899.jpg"
  },
  {
    "id": "1900841",
    "title": "窃听风暴",
    "alias": "窃听风暴 / Das Leben der Anderen / 窃听者(港)  /  他人的生活",
    "year": "2006",
    "region": "德国",
    "genres": "剧情 悬疑",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1808872109.jpg"
  },
  {
    "id": "1291544",
    "title": "哈利·波特与阿兹卡班的囚徒",
    "alias": "哈利·波特与阿兹卡班的囚徒 / Harry Potter and the Prisoner of Azkaban / 哈利波特3：阿兹卡班的逃犯(港 / 台)",
    "year": "2004",
    "region": "英国 美国",
    "genres": "奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2913456870.jpg"
  },
  {
    "id": "1652587",
    "title": "阿凡达",
    "alias": "阿凡达 / Avatar /",
    "year": "2009",
    "region": "美国",
    "genres": "动作 科幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2180085848.jpg"
  },
  {
    "id": "1292402",
    "title": "西西里的美丽传说",
    "alias": "西西里的美丽传说 / Malèna / 真爱伴我行(台)  /  玛莲娜",
    "year": "2000",
    "region": "意大利 美国",
    "genres": "剧情 战争 情色",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2441988159.jpg"
  },
  {
    "id": "26580232",
    "title": "看不见的客人",
    "alias": "看不见的客人 / Contratiempo / 死无对证(港)  /  布局(台)",
    "year": "2016",
    "region": "西班牙",
    "genres": "剧情 犯罪 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2498971355.jpg"
  },
  {
    "id": "1292849",
    "title": "拯救大兵瑞恩",
    "alias": "拯救大兵瑞恩 / Saving Private Ryan / 雷霆救兵(港)  /  抢救雷恩大兵(台)",
    "year": "1998",
    "region": "美国",
    "genres": "剧情 战争",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1014542496.jpg"
  },
  {
    "id": "1293544",
    "title": "沉默的羔羊",
    "alias": "沉默的羔羊 / The Silence of the Lambs / 沉默的羔羊",
    "year": "1991",
    "region": "美国",
    "genres": "剧情 犯罪 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1593414327.jpg"
  },
  {
    "id": "1303021",
    "title": "小鞋子",
    "alias": "小鞋子 / بچه های آسمان / 天堂的孩子  /  小童鞋",
    "year": "1997",
    "region": "伊朗",
    "genres": "剧情 儿童 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2165511465.jpg"
  },
  {
    "id": "36445098",
    "title": "还有明天",
    "alias": "还有明天 / C'è ancora domani / 明天还有梦(港)  /  我们还有明天(台)",
    "year": "2023",
    "region": "意大利",
    "genres": "剧情 喜剧 历史",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2918279456.jpg"
  },
  {
    "id": "1292343",
    "title": "蝴蝶效应",
    "alias": "蝴蝶效应 / The Butterfly Effect / 蝴蝶效应",
    "year": "2004",
    "region": "美国 加拿大",
    "genres": "剧情 悬疑 科幻 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2209066019.jpg"
  },
  {
    "id": "11525673",
    "title": "布达佩斯大饭店",
    "alias": "布达佩斯大饭店 / The Grand Budapest Hotel / 布达佩斯大酒店(港)  /  欢迎来到布达佩斯大饭店(台)",
    "year": "2014",
    "region": "美国 德国 英国",
    "genres": "剧情 喜剧 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2183539003.jpg"
  },
  {
    "id": "1292224",
    "title": "飞越疯人院",
    "alias": "飞越疯人院 / One Flew Over the Cuckoo's Nest / 飞越杜鹃窝(台)  /  飞越喜鹊巢",
    "year": "1975",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792238287.jpg"
  },
  {
    "id": "2334904",
    "title": "禁闭岛",
    "alias": "禁闭岛 / Shutter Island / 不赦岛(港)  /  隔离岛(台)",
    "year": "2010",
    "region": "美国",
    "genres": "剧情 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p450262388.jpg"
  },
  {
    "id": "1292656",
    "title": "心灵捕手",
    "alias": "心灵捕手 / Good Will Hunting / 骄阳似我(港)  /  心灵捕手",
    "year": "1997",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p480965695.jpg"
  },
  {
    "id": "1780330",
    "title": "致命魔术",
    "alias": "致命魔术 / The Prestige / 死亡魔法(港)  /  顶尖对决(台)",
    "year": "2006",
    "region": "英国 美国",
    "genres": "剧情 科幻 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p480383375.jpg"
  },
  {
    "id": "1291832",
    "title": "低俗小说",
    "alias": "低俗小说 / Pulp Fiction / 危险人物(港)  /  黑色追缉令(台)",
    "year": "1994",
    "region": "美国",
    "genres": "剧情 喜剧 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1910902213.jpg"
  },
  {
    "id": "1292434",
    "title": "一一",
    "alias": "一一 / Yi yi  /  Yi yi: A One and a Two",
    "year": "2000",
    "region": "中国台湾 日本",
    "genres": "剧情 爱情 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2923629857.jpg"
  },
  {
    "id": "1296996",
    "title": "哈利·波特与密室",
    "alias": "哈利·波特与密室 / Harry Potter and the Chamber of Secrets / 哈利波特2：消失的密室(港 / 台)",
    "year": "2002",
    "region": "英国 美国",
    "genres": "奇幻 冒险",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2913781951.jpg"
  },
  {
    "id": "5322596",
    "title": "超脱",
    "alias": "超脱 / Detachment / 人间师格(台)",
    "year": "2011",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1305562621.jpg"
  },
  {
    "id": "1302425",
    "title": "喜剧之王",
    "alias": "喜剧之王 / 喜劇之王 / King of Comedy",
    "year": "1999",
    "region": "中国香港",
    "genres": "喜剧 剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2917778954.jpg"
  },
  {
    "id": "1297192",
    "title": "致命ID",
    "alias": "致命ID / Identity / 杀人游戏  /  致命身份",
    "year": "2003",
    "region": "美国",
    "genres": "剧情 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2497887020.jpg"
  },
  {
    "id": "1300299",
    "title": "杀人回忆",
    "alias": "杀人回忆 / 살인의 추억 / 谋杀回忆  /  杀手回忆录",
    "year": "2003",
    "region": "韩国",
    "genres": "剧情 动作 犯罪 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1633113220.jpg"
  },
  {
    "id": "1294371",
    "title": "摩登时代",
    "alias": "摩登时代 / Modern Times / The Masses  /  Les Temps modernes",
    "year": "1936",
    "region": "美国",
    "genres": "剧情 喜剧 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2263408369.jpg"
  },
  {
    "id": "1298070",
    "title": "加勒比海盗",
    "alias": "加勒比海盗 / Pirates of the Caribbean: The Curse of the Black Pearl / 加勒比海盗1：黑珍珠号的诅咒  /  神鬼奇航：鬼盗船魔咒(台)",
    "year": "2003",
    "region": "美国",
    "genres": "动作 冒险 奇幻",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1596085504.jpg"
  },
  {
    "id": "1292679",
    "title": "春光乍泄",
    "alias": "春光乍泄 / 春光乍洩 / 一起快乐  /  Happy Together",
    "year": "1997",
    "region": "中国香港 日本 韩国",
    "genres": "剧情 爱情 同性",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p465939041.jpg"
  },
  {
    "id": "3442220",
    "title": "海豚湾",
    "alias": "海豚湾 / The Cove / 血色海湾(台)  /  海湾",
    "year": "2009",
    "region": "美国",
    "genres": "纪录片",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2559579779.jpg"
  },
  {
    "id": "1292262",
    "title": "美国往事",
    "alias": "美国往事 / Once Upon a Time in America / 四海兄弟(台)  /  义薄云天(港)",
    "year": "1984",
    "region": "美国 意大利",
    "genres": "犯罪 剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p477229647.jpg"
  },
  {
    "id": "1292223",
    "title": "七宗罪",
    "alias": "七宗罪 / Se7en / 火线追缉令(台)  /  7宗罪",
    "year": "1995",
    "region": "美国",
    "genres": "剧情 犯罪 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2219586434.jpg"
  },
  {
    "id": "1865703",
    "title": "红辣椒",
    "alias": "红辣椒 / パプリカ / 盗梦侦探(港 / 台)",
    "year": "2006",
    "region": "日本",
    "genres": "动画 悬疑 科幻 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2794776839.jpg"
  },
  {
    "id": "1306249",
    "title": "唐伯虎点秋香",
    "alias": "唐伯虎点秋香 / 唐伯虎點秋香 / Flirting Scholar",
    "year": "1993",
    "region": "中国香港",
    "genres": "喜剧 爱情 古装",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2357915564.jpg"
  }
];
