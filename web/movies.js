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
  },
  {
    "id": "6985810",
    "title": "狩猎",
    "alias": "狩猎 / Jagten / 诬网(港)  /  谎言的烙印(台)",
    "year": "2012",
    "region": "丹麦 瑞典",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1546987967.jpg"
  },
  {
    "id": "27010768",
    "title": "寄生虫",
    "alias": "寄生虫 / 기생충 / 寄生上流(台)  /  上流寄生族(港)",
    "year": "2019",
    "region": "韩国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2561439800.jpg"
  },
  {
    "id": "1297359",
    "title": "幽灵公主",
    "alias": "幽灵公主 / もののけ姫 / 魔法公主  /  幽灵少女",
    "year": "1997",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2920895053.jpg"
  },
  {
    "id": "1305164",
    "title": "甜蜜蜜",
    "alias": "甜蜜蜜 / Comrades: Almost a Love Story",
    "year": "1996",
    "region": "中国香港",
    "genres": "剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2223011274.jpg"
  },
  {
    "id": "3395373",
    "title": "蝙蝠侠：黑暗骑士崛起",
    "alias": "蝙蝠侠：黑暗骑士崛起 / The Dark Knight Rises / 蝙蝠侠前传3：黑暗骑士崛起  /  黑暗骑士：黎明升起(台)",
    "year": "2012",
    "region": "美国 英国",
    "genres": "剧情 动作 科幻 犯罪 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1706428744.jpg"
  },
  {
    "id": "1428581",
    "title": "天书奇谭",
    "alias": "天书奇谭 / 天书奇谭4K纪念版  /  The Legend of Sealed Book",
    "year": "1983",
    "region": "2021",
    "genres": "中国大陆",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2700138245.jpg"
  },
  {
    "id": "1461403",
    "title": "茶馆",
    "alias": "茶馆 / The Teahouse",
    "year": "1982",
    "region": "中国大陆",
    "genres": "剧情 历史",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2528965424.jpg"
  },
  {
    "id": "11026735",
    "title": "超能陆战队",
    "alias": "超能陆战队 / Big Hero 6 / 大英雄联盟(港)  /  大英雄天团(台)",
    "year": "2014",
    "region": "美国",
    "genres": "喜剧 动作 科幻 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2224568669.jpg"
  },
  {
    "id": "1297630",
    "title": "第六感",
    "alias": "第六感 / The Sixth Sense / 鬼眼(港)  /  灵异第六感(台)",
    "year": "1999",
    "region": "美国",
    "genres": "剧情 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2220184425.jpg"
  },
  {
    "id": "10533913",
    "title": "头脑特工队",
    "alias": "头脑特工队 / Inside Out / 玩转脑朋友(港)  /  脑筋急转弯(台)",
    "year": "2015",
    "region": "美国",
    "genres": "喜剧 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2874927470.jpg"
  },
  {
    "id": "10777687",
    "title": "7号房的礼物",
    "alias": "7号房的礼物 / 7번방의 선물 / 戆爸的礼物(港)  /  7号囚房的礼物",
    "year": "2013",
    "region": "韩国",
    "genres": "剧情 喜剧 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1816276065.jpg"
  },
  {
    "id": "1291990",
    "title": "爱在日落黄昏时",
    "alias": "爱在日落黄昏时 / Before Sunset / 日落巴黎(港)  /  爱在日落巴黎时(台)",
    "year": "2004",
    "region": "美国 法国",
    "genres": "剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2191788134.jpg"
  },
  {
    "id": "1296339",
    "title": "爱在黎明破晓前",
    "alias": "爱在黎明破晓前 / Before Sunrise / 情留半天(港)  /  爱在黎明破晓时(台)",
    "year": "1995",
    "region": "美国 奥地利 瑞士",
    "genres": "剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2555762374.jpg"
  },
  {
    "id": "1309055",
    "title": "哈利·波特与火焰杯",
    "alias": "哈利·波特与火焰杯 / Harry Potter and the Goblet of Fire / 哈利波特4：火杯的考验(港 / 台)",
    "year": "2005",
    "region": "英国 美国",
    "genres": "悬疑 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2913456904.jpg"
  },
  {
    "id": "1395091",
    "title": "未麻的部屋",
    "alias": "未麻的部屋 / Perfect Blue / 蓝色恐惧(港 / 台)",
    "year": "1997",
    "region": "日本",
    "genres": "剧情 犯罪 动画 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1351050722.jpg"
  },
  {
    "id": "1787291",
    "title": "被嫌弃的松子的一生",
    "alias": "被嫌弃的松子的一生 / 嫌われ松子の一生 / 花样奇缘(港)  /  令人讨厌的松子的一生(台)",
    "year": "2006",
    "region": "日本",
    "genres": "剧情 歌舞",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p884763596.jpg"
  },
  {
    "id": "4202302",
    "title": "借东西的小人阿莉埃蒂",
    "alias": "借东西的小人阿莉埃蒂 / 借りぐらしのアリエッティ / 借物少女艾莉缇(台)  /  借东西的小矮人亚莉亚蒂(港)",
    "year": "2010",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p617533616.jpg"
  },
  {
    "id": "1291999",
    "title": "重庆森林",
    "alias": "重庆森林 / 重慶森林 / Chungking Express",
    "year": "1994",
    "region": "中国香港",
    "genres": "剧情 爱情",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p792381411.jpg"
  },
  {
    "id": "1293359",
    "title": "菊次郎的夏天",
    "alias": "菊次郎的夏天 / 菊次郎の夏 / 菊次郎之夏  /  Kikujirô no natsu",
    "year": "1999",
    "region": "日本",
    "genres": "剧情 喜剧",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2620392435.jpg"
  },
  {
    "id": "2149806",
    "title": "入殓师",
    "alias": "入殓师 / おくりびと / 礼仪师之奏鸣曲(港)  /  礼仪师(台)",
    "year": "2008",
    "region": "日本",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2707581855.jpg"
  },
  {
    "id": "10577869",
    "title": "时空恋旅人",
    "alias": "时空恋旅人 / About Time / 回到最爱的一天(港)  /  真爱每一天(台)",
    "year": "2013",
    "region": "英国 美国",
    "genres": "喜剧 爱情 奇幻",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2070153774.jpg"
  },
  {
    "id": "1418834",
    "title": "断背山",
    "alias": "断背山 / Brokeback Mountain / 断臂山  /  BBM",
    "year": "2005",
    "region": "美国 加拿大",
    "genres": "剧情 爱情 同性 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2169104127.jpg"
  },
  {
    "id": "1292370",
    "title": "剪刀手爱德华",
    "alias": "剪刀手爱德华 / Edward Scissorhands / 幻海奇缘(港)  /  剪刀手爱德华",
    "year": "1990",
    "region": "美国",
    "genres": "剧情 爱情 奇幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p480956937.jpg"
  },
  {
    "id": "1858711",
    "title": "玩具总动员3",
    "alias": "玩具总动员3 / Toy Story 3 / 反斗奇兵3(港)  /  玩具的故事3",
    "year": "2010",
    "region": "美国",
    "genres": "喜剧 动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1283675359.jpg"
  },
  {
    "id": "1418200",
    "title": "傲慢与偏见",
    "alias": "傲慢与偏见 / Pride & Prejudice / 傲慢与偏见2005  /  Pride And Prejudice",
    "year": "2005",
    "region": "法国 英国 美国",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2016401659.jpg"
  },
  {
    "id": "1294639",
    "title": "勇敢的心",
    "alias": "勇敢的心 / Braveheart / 惊世未了缘(港)  /  梅尔吉勃逊之英雄本色(台)",
    "year": "1995",
    "region": "美国",
    "genres": "动作 传记 剧情 历史 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2455767018.jpg"
  },
  {
    "id": "2353023",
    "title": "驯龙高手",
    "alias": "驯龙高手 / How to Train Your Dragon / 驯龙记(港)",
    "year": "2010",
    "region": "美国",
    "genres": "动画 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2210954024.jpg"
  },
  {
    "id": "10437779",
    "title": "新世界",
    "alias": "新世界 / 신세계 / 暗黑新世界(台)  /  New World",
    "year": "2013",
    "region": "韩国",
    "genres": "剧情 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1903379979.jpg"
  },
  {
    "id": "21318488",
    "title": "消失的爱人",
    "alias": "消失的爱人 / Gone Girl / 失踪的女孩  /  失踪女孩",
    "year": "2014",
    "region": "美国",
    "genres": "剧情 犯罪 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2221768894.jpg"
  },
  {
    "id": "1292337",
    "title": "无人知晓",
    "alias": "无人知晓 / 誰も知らない / 谁知赤子心(港)  /  无人知晓的夏日清晨(台)",
    "year": "2004",
    "region": "日本",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p661160053.jpg"
  },
  {
    "id": "1297447",
    "title": "倩女幽魂",
    "alias": "倩女幽魂 / 倩女幽魂(87版)  /  倩女幽魂：妖魔道",
    "year": "1987",
    "region": "中国香港",
    "genres": "爱情 奇幻 武侠 古装",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2918554634.jpg"
  },
  {
    "id": "1291557",
    "title": "花样年华",
    "alias": "花样年华 / 花樣年華 / 花样年华导演特别版  /  花样年华4K修复版",
    "year": "2000",
    "region": "中国香港",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2918312477.jpg"
  },
  {
    "id": "1828115",
    "title": "色，戒",
    "alias": "色，戒 / 色|戒  /  色·戒",
    "year": "2007",
    "region": "中国台湾 中国大陆 美国 中国香港",
    "genres": "剧情 爱情 情色",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p453716305.jpg"
  },
  {
    "id": "26628357",
    "title": "一个叫欧维的男人决定去死",
    "alias": "一个叫欧维的男人决定去死 / En man som heter Ove / 明天别再来敲门(台)  /  想死冇咁易(港)",
    "year": "2015",
    "region": "瑞典",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2406624993.jpg"
  },
  {
    "id": "1294240",
    "title": "教父3",
    "alias": "教父3 / The Godfather: Part III / 教父第三集  /  教父 III",
    "year": "1990",
    "region": "美国",
    "genres": "剧情 犯罪",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2169664351.jpg"
  },
  {
    "id": "1291579",
    "title": "怪兽电力公司",
    "alias": "怪兽电力公司 / Monsters, Inc. / 怪兽公司(港)  /  怪物公司",
    "year": "2001",
    "region": "美国",
    "genres": "儿童 喜剧 动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2513247938.jpg"
  },
  {
    "id": "1297518",
    "title": "九品芝麻官",
    "alias": "九品芝麻官 / 九品芝麻官之白面包青天  /  Hail the Judge",
    "year": "1994",
    "region": "中国香港",
    "genres": "剧情 喜剧 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p648370300.jpg"
  },
  {
    "id": "1300992",
    "title": "完美的世界",
    "alias": "完美的世界 / A Perfect World / 强盗保镳",
    "year": "1993",
    "region": "美国",
    "genres": "剧情 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2190556408.jpg"
  },
  {
    "id": "1292215",
    "title": "天使爱美丽",
    "alias": "天使爱美丽 / Le Fabuleux destin d'Amélie Poulain / 艾蜜莉的异想世界(台)  /  天使艾米莉",
    "year": "2001",
    "region": "法国 德国",
    "genres": "剧情 喜剧 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2447590313.jpg"
  },
  {
    "id": "25814705",
    "title": "小森林 夏秋篇",
    "alias": "小森林 夏秋篇 / リトル・フォレスト 夏・秋 / 小森食光 / 夏秋篇(台)",
    "year": "2014",
    "region": "日本",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2232317770.jpg"
  },
  {
    "id": "1307315",
    "title": "哪吒闹海",
    "alias": "哪吒闹海 / Prince Nezha's Triumph Against Dragon King  /  Nezha Conquers the Dragon King",
    "year": "1979",
    "region": "中国大陆",
    "genres": "冒险 动画 奇幻",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2532803206.jpg"
  },
  {
    "id": "6307447",
    "title": "被解救的姜戈",
    "alias": "被解救的姜戈 / Django Unchained / 被解放的姜戈  /  决杀令(台)",
    "year": "2012",
    "region": "美国",
    "genres": "剧情 动作 西部 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1800813767.jpg"
  },
  {
    "id": "1291875",
    "title": "阳光灿烂的日子",
    "alias": "阳光灿烂的日子 / In the Heat of the Sun",
    "year": "1994",
    "region": "中国大陆 中国香港",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2582946597.jpg"
  },
  {
    "id": "1297052",
    "title": "侧耳倾听",
    "alias": "侧耳倾听 / 耳をすませば / 心之谷(台)  /  梦幻街少女(港)",
    "year": "1995",
    "region": "日本",
    "genres": "剧情 爱情 动画",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p456692072.jpg"
  },
  {
    "id": "25986180",
    "title": "釜山行",
    "alias": "釜山行 / 부산행 / 尸杀列车(港)  /  尸速列车(台)",
    "year": "2016",
    "region": "韩国",
    "genres": "动作 惊悚 灾难",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2360940399.jpg"
  },
  {
    "id": "1292274",
    "title": "幸福终点站",
    "alias": "幸福终点站 / The Terminal / 机场客运站(港)  /  航站情缘(台)",
    "year": "2004",
    "region": "美国",
    "genres": "喜剧 剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p854757687.jpg"
  },
  {
    "id": "26799731",
    "title": "请以你的名字呼唤我",
    "alias": "请以你的名字呼唤我 / Call Me by Your Name / 以你的名字呼唤我(港 / 台)",
    "year": "2017",
    "region": "意大利 法国 巴西 美国",
    "genres": "剧情 爱情 同性",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2505525050.jpg"
  },
  {
    "id": "3287562",
    "title": "神偷奶爸",
    "alias": "神偷奶爸 / Despicable Me / 卑鄙的我  /  坏蛋奖门人(港)",
    "year": "2010",
    "region": "美国 法国",
    "genres": "喜剧 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792776858.jpg"
  },
  {
    "id": "1303037",
    "title": "喜宴",
    "alias": "喜宴 / 囍宴 / The Wedding Banquet",
    "year": "1993",
    "region": "中国台湾 美国",
    "genres": "剧情 喜剧 爱情 同性 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2249048907.jpg"
  },
  {
    "id": "25814707",
    "title": "小森林 冬春篇",
    "alias": "小森林 冬春篇 / リトル・フォレスト 冬・春 / 小森食光 / 冬春篇(台)",
    "year": "2015",
    "region": "日本",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2258078370.jpg"
  },
  {
    "id": "35426925",
    "title": "机器人之梦",
    "alias": "机器人之梦 / Robot Dreams / 再见机器人(台)  /  汪汪梦里人(港)",
    "year": "2023",
    "region": "西班牙 法国",
    "genres": "剧情 动画 音乐",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2928203369.jpg"
  },
  {
    "id": "4268598",
    "title": "告白",
    "alias": "告白 / 自白  /  母亲",
    "year": "2010",
    "region": "日本",
    "genres": "剧情 悬疑",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p689520756.jpg"
  },
  {
    "id": "5989818",
    "title": "萤火之森",
    "alias": "萤火之森 / 蛍火の杜へ / 萤火之社  /  Hotarubi no mori e",
    "year": "2011",
    "region": "日本",
    "genres": "剧情 爱情 动画 奇幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1675053073.jpg"
  },
  {
    "id": "1295399",
    "title": "七武士",
    "alias": "七武士 / 七人の侍 / 七侠四义(港)  /  七剑客(港)",
    "year": "1954",
    "region": "日本",
    "genres": "动作 冒险 剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2215886505.jpg"
  },
  {
    "id": "4920389",
    "title": "头号玩家",
    "alias": "头号玩家 / Ready Player One / 玩家一号  /  挑战者1号(港)",
    "year": "2018",
    "region": "美国",
    "genres": "动作 科幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2516578307.jpg"
  },
  {
    "id": "3072124",
    "title": "玛丽和麦克斯",
    "alias": "玛丽和麦克斯 / Mary and Max / 玛丽和马克思  /  巧克力情缘(台)",
    "year": "2009",
    "region": "澳大利亚 美国",
    "genres": "剧情 喜剧 动画",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2923412445.jpg"
  },
  {
    "id": "24733428",
    "title": "心灵奇旅",
    "alias": "心灵奇旅 / Soul / 灵魂奇遇记(港)  /  灵魂急转弯(台)",
    "year": "2020",
    "region": "美国",
    "genres": "动画 奇幻 音乐",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2595591069.jpg"
  },
  {
    "id": "10463953",
    "title": "模仿游戏",
    "alias": "模仿游戏 / The Imitation Game / 解码游戏(港)  /  模拟游戏",
    "year": "2014",
    "region": "英国 美国",
    "genres": "剧情 传记 战争 同性",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2922986728.jpg"
  },
  {
    "id": "1293181",
    "title": "惊魂记",
    "alias": "惊魂记 / Psycho / 精神病患者  /  触目惊心(港)",
    "year": "1960",
    "region": "美国",
    "genres": "悬疑 惊悚 恐怖",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1021883305.jpg"
  },
  {
    "id": "1307856",
    "title": "背靠背，脸对脸",
    "alias": "背靠背，脸对脸 / 背对背，脸对脸  /  Back to Back, Face to Face",
    "year": "1994",
    "region": "中国大陆 中国香港",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2505048077.jpg"
  },
  {
    "id": "1291545",
    "title": "大鱼",
    "alias": "大鱼 / Big Fish / 大鱼奇缘(港)  /  大智若鱼(台)",
    "year": "2003",
    "region": "美国",
    "genres": "剧情 爱情 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p692813374.jpg"
  },
  {
    "id": "1422283",
    "title": "高山下的花环",
    "alias": "高山下的花环 / 卫国军魂(港)  /  Wreaths at the Foot of the Mountain",
    "year": "1984",
    "region": "1985",
    "genres": "中国大陆",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2319879389.jpg"
  },
  {
    "id": "26683290",
    "title": "你的名字。",
    "alias": "你的名字。 / 君の名は。 / 你的名字  /  君之名",
    "year": "2016",
    "region": "日本",
    "genres": "剧情 爱情 动画",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p2910701461.jpg"
  },
  {
    "id": "1291992",
    "title": "末路狂花",
    "alias": "末路狂花 / Thelma & Louise / 塞尔玛与路易丝",
    "year": "1991",
    "region": "美国 英国 法国",
    "genres": "剧情 喜剧 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1910924635.jpg"
  },
  {
    "id": "26325320",
    "title": "血战钢锯岭",
    "alias": "血战钢锯岭 / Hacksaw Ridge / 钢锯岭  /  钢铁英雄(台)",
    "year": "2016",
    "region": "澳大利亚 美国",
    "genres": "剧情 传记 历史 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2398141939.jpg"
  },
  {
    "id": "1316510",
    "title": "射雕英雄传之东成西就",
    "alias": "射雕英雄传之东成西就 / 射鵰英雄傳之東成西就 / 东成西就  /  大英雄 (日本)",
    "year": "1993",
    "region": "中国香港",
    "genres": "喜剧 奇幻 武侠 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2609063922.jpg"
  },
  {
    "id": "1306861",
    "title": "我是山姆",
    "alias": "我是山姆 / I Am Sam / 不一样的爸爸(港)  /  他不笨，他是我爸爸(台)",
    "year": "2001",
    "region": "美国",
    "genres": "剧情 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p652417775.jpg"
  },
  {
    "id": "4917726",
    "title": "阳光姐妹淘",
    "alias": "阳光姐妹淘 / 써니 / 阳光姊妹淘(港)  /  桑尼",
    "year": "2011",
    "region": "韩国",
    "genres": "剧情 喜剧",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1374786017.jpg"
  },
  {
    "id": "1302467",
    "title": "黑客帝国3：矩阵革命",
    "alias": "黑客帝国3：矩阵革命 / The Matrix Revolutions / 22世纪杀人网络3：惊变世纪(港)  /  骇客任务完结篇：最后战役(台)",
    "year": "2003",
    "region": "美国",
    "genres": "动作 科幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p443461818.jpg"
  },
  {
    "id": "21360417",
    "title": "恐怖直播",
    "alias": "恐怖直播 / 더 테러 라이브 / 死亡“动”新闻(港)  /  恐怖攻击直播(台)",
    "year": "2013",
    "region": "韩国",
    "genres": "剧情 犯罪 悬疑",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2016930906.jpg"
  },
  {
    "id": "1578507",
    "title": "谍影重重3",
    "alias": "谍影重重3 / The Bourne Ultimatum / 叛谍追击3：最后通牒(港)  /  神鬼认证：最后通牒 (台)",
    "year": "2007",
    "region": "美国 德国 法国 英国",
    "genres": "动作 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792223507.jpg"
  },
  {
    "id": "27119724",
    "title": "小丑",
    "alias": "小丑 / Joker / 小丑起源电影：罗密欧  /  Romeo",
    "year": "2019",
    "region": "美国 加拿大",
    "genres": "剧情 犯罪 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2567198874.jpg"
  },
  {
    "id": "1307106",
    "title": "无间道2",
    "alias": "无间道2 / 無間道II / 无间道前传  /  Infernal Affairs II",
    "year": "2003",
    "region": "中国香港",
    "genres": "剧情 犯罪 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p958008320.jpg"
  },
  {
    "id": "26611804",
    "title": "三块广告牌",
    "alias": "三块广告牌 / Three Billboards Outside Ebbing, Missouri / 广告牌杀人事件(港)  /  意外(台)",
    "year": "2017",
    "region": "英国 美国",
    "genres": "剧情 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2502943384.jpg"
  },
  {
    "id": "1417598",
    "title": "电锯惊魂",
    "alias": "电锯惊魂 / Saw / 恐惧斗室(港)  /  夺魂锯(台)",
    "year": "2004",
    "region": "美国",
    "genres": "悬疑 惊悚 恐怖",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p726839485.jpg"
  },
  {
    "id": "1793929",
    "title": "达拉斯买家俱乐部",
    "alias": "达拉斯买家俱乐部 / Dallas Buyers Club / 续命枭雄(港)  /  药命俱乐部(台)",
    "year": "2013",
    "region": "美国",
    "genres": "剧情 传记 同性",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2166160837.jpg"
  },
  {
    "id": "1907966",
    "title": "疯狂原始人",
    "alias": "疯狂原始人 / The Croods / 古鲁家族(港 / 台)",
    "year": "2013",
    "region": "美国",
    "genres": "喜剧 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1867084027.jpg"
  },
  {
    "id": "1862151",
    "title": "疯狂的石头",
    "alias": "疯狂的石头 / Crazy Stone",
    "year": "2006",
    "region": "中国大陆 中国香港",
    "genres": "喜剧 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p712241453.jpg"
  },
  {
    "id": "1293460",
    "title": "雨中曲",
    "alias": "雨中曲 / Singin' in the Rain / 万花嬉春(港 / 台)",
    "year": "1952",
    "region": "美国",
    "genres": "喜剧 歌舞 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1612355875.jpg"
  },
  {
    "id": "1300374",
    "title": "绿里奇迹",
    "alias": "绿里奇迹 / The Green Mile / 绿色奇迹(台)  /  绿色英里",
    "year": "1999",
    "region": "美国",
    "genres": "犯罪 剧情 奇幻 悬疑",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p767586451.jpg"
  },
  {
    "id": "1292226",
    "title": "2001太空漫游",
    "alias": "2001太空漫游 / 2001: A Space Odyssey / 2001：星际漫游  /  2001：太空奥德赛",
    "year": "1968",
    "region": "英国 美国",
    "genres": "科幻 惊悚 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2926647970.jpg"
  },
  {
    "id": "10808442",
    "title": "爱在午夜降临前",
    "alias": "爱在午夜降临前 / Before Midnight / 情约半生(港)  /  爱在午夜希腊时(台)",
    "year": "2013",
    "region": "美国 希腊",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2074715729.jpg"
  },
  {
    "id": "25895901",
    "title": "海街日记",
    "alias": "海街日记 / 海街diary / 海街女孩日记(港)  /  Kamakura Diary",
    "year": "2015",
    "region": "日本",
    "genres": "剧情 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2242546753.jpg"
  },
  {
    "id": "25917973",
    "title": "心迷宫",
    "alias": "心迷宫 / 殡棺  /  The Coffin in the Mountain",
    "year": "2014",
    "region": "中国大陆",
    "genres": "剧情 犯罪 悬疑",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2926020289.jpg"
  },
  {
    "id": "1292208",
    "title": "上帝之城",
    "alias": "上帝之城 / Cidade de Deus / 无主之城(港)  /  无法无天(台)",
    "year": "2002",
    "region": "巴西 法国",
    "genres": "犯罪 剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p455677490.jpg"
  },
  {
    "id": "1304447",
    "title": "记忆碎片",
    "alias": "记忆碎片 / Memento / 凶心人(港)  /  记忆拼图(台)",
    "year": "2000",
    "region": "美国",
    "genres": "犯罪 剧情 悬疑 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2931989223.jpg"
  },
  {
    "id": "1291585",
    "title": "风之谷",
    "alias": "风之谷 / 風の谷のナウシカ / 风谷少女  /  Kaze no tani no Naushika",
    "year": "1984",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1917567652.jpg"
  },
  {
    "id": "1297574",
    "title": "英雄本色",
    "alias": "英雄本色 / A Better Tomorrow  /  Gangland Boss",
    "year": "1986",
    "region": "中国香港",
    "genres": "剧情 动作 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2504997087.jpg"
  },
  {
    "id": "3011051",
    "title": "恐怖游轮",
    "alias": "恐怖游轮 / Triangle / 汪洋血迷宮(台)  /  轮回三角",
    "year": "2009",
    "region": "英国 澳大利亚",
    "genres": "科幻 悬疑 奇幻 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2933909877.jpg"
  },
  {
    "id": "1295409",
    "title": "纵横四海",
    "alias": "纵横四海 / 縱橫四海 / Once a Thief",
    "year": "1991",
    "region": "中国香港",
    "genres": "剧情 喜剧 动作 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2931740648.jpg"
  },
  {
    "id": "1297880",
    "title": "芙蓉镇",
    "alias": "芙蓉镇 / Hibiscus Town",
    "year": "1987",
    "region": "中国大陆",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2575337180.jpg"
  },
  {
    "id": "6534248",
    "title": "无敌破坏王",
    "alias": "无敌破坏王 / Wreck-It Ralph / 破坏王拉尔夫  /  破坏王大冒险",
    "year": "2012",
    "region": "美国",
    "genres": "喜剧 动画 奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1735642656.jpg"
  },
  {
    "id": "1307811",
    "title": "魔女宅急便",
    "alias": "魔女宅急便 / 魔女の宅急便 / 魔女琪琪(台)  /  小魔女限时专送",
    "year": "1989",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p456676352.jpg"
  },
  {
    "id": "1292329",
    "title": "牯岭街少年杀人事件",
    "alias": "牯岭街少年杀人事件 / 牯嶺街少年殺人事件 / A Brighter Summer Day",
    "year": "1991",
    "region": "中国台湾",
    "genres": "剧情 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p848381236.jpg"
  },
  {
    "id": "27622447",
    "title": "小偷家族",
    "alias": "小偷家族 / 万引き家族 / Shoplifters  /  Une Affaire de Famille",
    "year": "2018",
    "region": "日本",
    "genres": "剧情 犯罪 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2530599636.jpg"
  },
  {
    "id": "1310177",
    "title": "东京教父",
    "alias": "东京教父 / 東京ゴッドファーザーズ / Tokyo Godfathers",
    "year": "2003",
    "region": "日本",
    "genres": "剧情 喜剧 动画",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2066810983.jpg"
  },
  {
    "id": "1291578",
    "title": "冰川时代",
    "alias": "冰川时代 / Ice Age / 冰河世纪  /  冰原历险记",
    "year": "2002",
    "region": "美国",
    "genres": "喜剧 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1910895719.jpg"
  },
  {
    "id": "1291822",
    "title": "卢旺达饭店",
    "alias": "卢旺达饭店 / Hotel Rwanda / 卢安达饭店(台)",
    "year": "2004",
    "region": "英国 南非 意大利 美国",
    "genres": "剧情 传记 历史 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p470419493.jpg"
  },
  {
    "id": "1959195",
    "title": "忠犬八公物语",
    "alias": "忠犬八公物语 / ハチ公物語 / 八千公物语  /  阿八的故事",
    "year": "1987",
    "region": "日本",
    "genres": "剧情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2603716224.jpg"
  },
  {
    "id": "2133323",
    "title": "白日梦想家",
    "alias": "白日梦想家 / The Secret Life of Walter Mitty / 发梦王大历险(港)  /  白日梦冒险王(台)",
    "year": "2013",
    "region": "美国 英国",
    "genres": "剧情 喜剧 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2893896472.jpg"
  },
  {
    "id": "3792799",
    "title": "岁月神偷",
    "alias": "岁月神偷 / 歲月神偷 / 1969太空漫游  /  Echoes Of The Rainbow",
    "year": "2010",
    "region": "中国香港 中国大陆",
    "genres": "剧情 家庭",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p456666151.jpg"
  },
  {
    "id": "25934014",
    "title": "爱乐之城",
    "alias": "爱乐之城 / La La Land / 星声梦里人(港)  /  乐来越爱你(台)",
    "year": "2016",
    "region": "美国",
    "genres": "剧情 爱情 歌舞",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2934269059.jpg"
  },
  {
    "id": "34874432",
    "title": "花束般的恋爱",
    "alias": "花束般的恋爱 / 花束みたいな恋をした / 她和他的恋爱花期(港)  /  爱如花束 恋恋不忘",
    "year": "2021",
    "region": "日本",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2868462052.jpg"
  },
  {
    "id": "3075287",
    "title": "源代码",
    "alias": "源代码 / Source Code / 启动原始码(台)  /  危机解密(港)",
    "year": "2011",
    "region": "美国 加拿大",
    "genres": "科幻 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p988260245.jpg"
  },
  {
    "id": "1867345",
    "title": "遗愿清单",
    "alias": "遗愿清单 / The Bucket List / 玩转身前事(港)  /  一路玩到挂(台)",
    "year": "2007",
    "region": "美国",
    "genres": "冒险 喜剧 剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2676812053.jpg"
  },
  {
    "id": "27059130",
    "title": "大佛普拉斯",
    "alias": "大佛普拉斯 / The Great Buddha+",
    "year": "2017",
    "region": "中国台湾",
    "genres": "剧情 喜剧",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2505928032.jpg"
  },
  {
    "id": "24750126",
    "title": "荒蛮故事",
    "alias": "荒蛮故事 / Relatos salvajes / 蛮荒故事  /  生命中最抓狂的小事(台)",
    "year": "2014",
    "region": "阿根廷 西班牙",
    "genres": "剧情 喜剧 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2919686972.jpg"
  },
  {
    "id": "3592854",
    "title": "疯狂的麦克斯4：狂暴之路",
    "alias": "疯狂的麦克斯4：狂暴之路 / Mad Max: Fury Road / 末日先锋：战甲飞车(港)  /  疯狂麦斯：愤怒道(台)",
    "year": "2015",
    "region": "澳大利亚 美国",
    "genres": "动作 科幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2236181653.jpg"
  },
  {
    "id": "1293323",
    "title": "大红灯笼高高挂",
    "alias": "大红灯笼高高挂 / Raise The Red Lantern  /  Épouses et concubines",
    "year": "1991",
    "region": "中国大陆 中国香港 中国台湾",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1254404823.jpg"
  },
  {
    "id": "1308857",
    "title": "可可西里",
    "alias": "可可西里 / Kekexili: Mountain Patrol",
    "year": "2004",
    "region": "中国大陆 中国香港",
    "genres": "剧情 犯罪",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2363208684.jpg"
  },
  {
    "id": "5300054",
    "title": "波西米亚狂想曲",
    "alias": "波西米亚狂想曲 / Bohemian Rhapsody / 波希米亚狂想曲：摇滚传说(港)  /  波希米亚狂想曲(台)",
    "year": "2018",
    "region": "英国 美国",
    "genres": "剧情 传记 同性 音乐",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2549558913.jpg"
  },
  {
    "id": "4848115",
    "title": "你看起来好像很好吃",
    "alias": "你看起来好像很好吃 / おまえうまそうだな / 你看起来很好吃(台)  /  你看上去好像很好吃",
    "year": "2010",
    "region": "日本",
    "genres": "剧情 动画 儿童",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p709670262.jpg"
  },
  {
    "id": "2209573",
    "title": "贫民窟的百万富翁",
    "alias": "贫民窟的百万富翁 / Slumdog Millionaire / 一百万零一夜(港)  /  贫民百万富翁(台)",
    "year": "2008",
    "region": "英国",
    "genres": "剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2434249040.jpg"
  },
  {
    "id": "1438652",
    "title": "无耻混蛋",
    "alias": "无耻混蛋 / Inglourious Basterds / 希魔撞正杀人狂(港)  /  恶棍特工(台)",
    "year": "2009",
    "region": "德国 美国",
    "genres": "剧情 犯罪",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2575043939.jpg"
  },
  {
    "id": "1291844",
    "title": "终结者2：审判日",
    "alias": "终结者2：审判日 / Terminator 2: Judgment Day / 未来战士2(港)  /  魔鬼终结者2(台)",
    "year": "1991",
    "region": "美国 法国",
    "genres": "动作 科幻",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p1910909085.jpg"
  },
  {
    "id": "1293908",
    "title": "城市之光",
    "alias": "城市之光 / City Lights / City Lights: A Comedy Romance in Pantomime  /  Lichter der Großstadt",
    "year": "1931",
    "region": "美国",
    "genres": "喜剧 剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2170238828.jpg"
  },
  {
    "id": "2051007",
    "title": "哈利·波特与死亡圣器(上)",
    "alias": "哈利·波特与死亡圣器(上) / Harry Potter and the Deathly Hallows: Part 1 / 哈利波特7：死神的圣物1(港 / 台)",
    "year": "2010",
    "region": "英国 美国",
    "genres": "奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2913456984.jpg"
  },
  {
    "id": "25773932",
    "title": "爆裂鼓手",
    "alias": "爆裂鼓手 / Whiplash / 鼓动真我(港)  /  进击的鼓手(台)",
    "year": "2014",
    "region": "美国",
    "genres": "剧情 音乐",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2915975989.jpg"
  },
  {
    "id": "1303394",
    "title": "青蛇",
    "alias": "青蛇 / Green Snake",
    "year": "1993",
    "region": "中国香港 中国大陆",
    "genres": "剧情 爱情 奇幻 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2923862788.jpg"
  },
  {
    "id": "1292328",
    "title": "东邪西毒",
    "alias": "东邪西毒 / 東邪西毒 / Ashes of Time",
    "year": "1994",
    "region": "中国香港 中国台湾",
    "genres": "剧情 动作 爱情 武侠 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1982176012.jpg"
  },
  {
    "id": "1978709",
    "title": "黑天鹅",
    "alias": "黑天鹅 / Black Swan / 夺命黑天鹅  /  霸王别鹅(豆友译名)",
    "year": "2010",
    "region": "美国",
    "genres": "剧情 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2549648344.jpg"
  },
  {
    "id": "1292287",
    "title": "新龙门客栈",
    "alias": "新龙门客栈 / 新龍門客棧 / New Dragon Gate Inn",
    "year": "1992",
    "region": "中国香港 中国大陆",
    "genres": "动作 爱情 武侠 古装",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1421018669.jpg"
  },
  {
    "id": "1300117",
    "title": "千钧一发",
    "alias": "千钧一发 / Gattaca / 变种异煞(港)  /  自然人",
    "year": "1997",
    "region": "美国",
    "genres": "剧情 科幻 惊悚",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792423963.jpg"
  },
  {
    "id": "4739952",
    "title": "初恋这件小事",
    "alias": "初恋这件小事 / สิ่งเล็กเล็กที่เรียกว่า...รัก / 初恋那件小事(港)  /  暗恋那点小事",
    "year": "2010",
    "region": "泰国",
    "genres": "剧情 喜剧 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1505312273.jpg"
  },
  {
    "id": "1302827",
    "title": "人工智能",
    "alias": "人工智能 / A.I. Artificial Intelligence / AI人工智慧",
    "year": "2001",
    "region": "美国",
    "genres": "剧情 科幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p792257137.jpg"
  },
  {
    "id": "1959877",
    "title": "崖上的波妞",
    "alias": "崖上的波妞 / 崖の上のポニョ / 悬崖上的金鱼姬  /  悬崖上的金鱼公主",
    "year": "2008",
    "region": "日本",
    "genres": "动画 奇幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2627847859.jpg"
  },
  {
    "id": "25807345",
    "title": "彗星来的那一夜",
    "alias": "彗星来的那一夜 / Coherence / 相干性  /  相干效应",
    "year": "2013",
    "region": "美国 英国",
    "genres": "科幻 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2187896734.jpg"
  },
  {
    "id": "1457217",
    "title": "哈利·波特与凤凰社",
    "alias": "哈利·波特与凤凰社 / Harry Potter and the Order of the Phoenix / 哈利波特5：凤凰会的密令(港 / 台)",
    "year": "2007",
    "region": "英国 美国",
    "genres": "奇幻 冒险",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2913456924.jpg"
  },
  {
    "id": "1296909",
    "title": "虎口脱险",
    "alias": "虎口脱险 / La grande vadrouille / 横冲直撞出重围(港)  /  大進擊(台)",
    "year": "1966",
    "region": "法国 英国",
    "genres": "喜剧 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2399597512.jpg"
  },
  {
    "id": "1291870",
    "title": "雨人",
    "alias": "雨人 / Rain Man / 手足情未了(港)  /  手足情深",
    "year": "1988",
    "region": "美国",
    "genres": "剧情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2353324612.jpg"
  },
  {
    "id": "25980443",
    "title": "海边的曼彻斯特",
    "alias": "海边的曼彻斯特 / Manchester by the Sea / 情系海边之城(港)",
    "year": "2016",
    "region": "美国",
    "genres": "剧情 家庭",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2421855655.jpg"
  },
  {
    "id": "25864085",
    "title": "火星救援",
    "alias": "火星救援 / The Martian / 火星任务(港)  /  绝地救援(台)",
    "year": "2015",
    "region": "英国 美国 匈牙利 约旦",
    "genres": "剧情 科幻 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2264592493.jpg"
  },
  {
    "id": "1291879",
    "title": "罗生门",
    "alias": "罗生门 / 羅生門 / Rashomon",
    "year": "1950",
    "region": "日本",
    "genres": "剧情 犯罪 悬疑",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1598883511.jpg"
  },
  {
    "id": "4202982",
    "title": "冰雪奇缘",
    "alias": "冰雪奇缘 / Frozen / 魔雪奇缘(港)  /  冰雪大冒险",
    "year": "2013",
    "region": "美国",
    "genres": "喜剧 动画 奇幻 歌舞",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2151245053.jpg"
  },
  {
    "id": "1309163",
    "title": "恋恋笔记本",
    "alias": "恋恋笔记本 / The Notebook / 忘了·忘不了(港)  /  手札情缘(台)",
    "year": "2004",
    "region": "美国",
    "genres": "剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p483604864.jpg"
  },
  {
    "id": "1304141",
    "title": "黑客帝国2：重装上阵",
    "alias": "黑客帝国2：重装上阵 / The Matrix Reloaded / 22世纪杀人网络2：决战未来(港)  /  骇客任务：重装上阵(台)",
    "year": "2003",
    "region": "美国",
    "genres": "动作 科幻",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p443461390.jpg"
  },
  {
    "id": "1292401",
    "title": "真爱至上",
    "alias": "真爱至上 / Love Actually / 真的恋爱了(港)  /  爱是您，爱是我(台)",
    "year": "2003",
    "region": "英国 美国 法国",
    "genres": "喜剧 剧情 爱情",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p475600770.jpg"
  },
  {
    "id": "26374197",
    "title": "蜘蛛侠：平行宇宙",
    "alias": "蜘蛛侠：平行宇宙 / Spider-Man: Into the Spider-Verse / 蜘蛛侠：新纪元  /  蜘蛛人：新宇宙(台)",
    "year": "2018",
    "region": "美国",
    "genres": "动作 科幻 动画 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2535851348.jpg"
  },
  {
    "id": "1308767",
    "title": "谍影重重2",
    "alias": "谍影重重2 / The Bourne Supremacy / 叛谍追击2：机密圈套(港)  /  神鬼认证：神鬼疑云(台)",
    "year": "2004",
    "region": "美国 德国",
    "genres": "动作 悬疑 惊悚",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p667644866.jpg"
  },
  {
    "id": "2222996",
    "title": "步履不停",
    "alias": "步履不停 / 歩いても 歩いても / 横山家之味(港 / 台)",
    "year": "2008",
    "region": "日本",
    "genres": "剧情 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2375245718.jpg"
  },
  {
    "id": "1307394",
    "title": "千年女优",
    "alias": "千年女优 / 千年女優 / Millennium Actress",
    "year": "2001",
    "region": "日本",
    "genres": "动画 剧情 爱情",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2215102596.jpg"
  },
  {
    "id": "26787574",
    "title": "奇迹男孩",
    "alias": "奇迹男孩 / Wonder / 奇迹",
    "year": "2017",
    "region": "美国 中国香港",
    "genres": "剧情 儿童 家庭",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2938128419.jpg"
  },
  {
    "id": "27113517",
    "title": "血观音",
    "alias": "血观音 / 血觀音 / 修罗花  /  The Bold, the Corrupt, and the Beautiful",
    "year": "2017",
    "region": "中国台湾",
    "genres": "剧情 悬疑",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2505008756.jpg"
  },
  {
    "id": "1419936",
    "title": "战争之王",
    "alias": "战争之王 / Lord of War / 军火之王(台 / 港)",
    "year": "2005",
    "region": "美国 德国",
    "genres": "剧情 犯罪",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p792282381.jpg"
  },
  {
    "id": "1291936",
    "title": "攻壳机动队",
    "alias": "攻壳机动队 / 攻殻機動隊 / Ghost in the Shell",
    "year": "1995",
    "region": "日本",
    "genres": "动作 科幻 动画",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2921045013.jpg"
  },
  {
    "id": "25977027",
    "title": "小姐",
    "alias": "小姐 / 아가씨 / 下女诱罪(港)  /  下女的诱惑(台)",
    "year": "2016",
    "region": "韩国",
    "genres": "剧情 悬疑 情色 同性",
    "url": "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2355555424.jpg"
  },
  {
    "id": "1428175",
    "title": "血钻",
    "alias": "血钻 / Blood Diamond / 血钻石(台)  /  血腥钻石",
    "year": "2006",
    "region": "美国 德国 英国",
    "genres": "剧情 惊悚 冒险",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1244017073.jpg"
  },
  {
    "id": "26615208",
    "title": "隐藏人物",
    "alias": "隐藏人物 / Hidden Figures / NASA无名英雌(港)  /  关键少数(台)",
    "year": "2016",
    "region": "美国",
    "genres": "剧情 传记 历史",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2408195287.jpg"
  },
  {
    "id": "1293964",
    "title": "魂断蓝桥",
    "alias": "魂断蓝桥 / Waterloo Bridge / 滑铁卢桥  /  断桥残梦",
    "year": "1940",
    "region": "美国",
    "genres": "剧情 爱情 战争",
    "url": "https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2351134499.jpg"
  },
  {
    "id": "1304102",
    "title": "谍影重重",
    "alias": "谍影重重 / The Bourne Identity / 叛谍追击(港)  /  神鬼认证(台)",
    "year": "2002",
    "region": "美国 德国 捷克",
    "genres": "动作 悬疑 惊悚",
    "url": "https://img2.doubanio.com/view/photo/s_ratio_poster/public/p1597183981.jpg"
  }
];
