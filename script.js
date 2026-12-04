const items = {
  piano: {
    title: "婚禮後的琴譜",
    pages: [
      "琴鍵上還留著一點潮氣。紅紙喜字貼在銀行大廳的柱子上，花束已經開始垂下來。",
      "今天替同事彈完了整場婚禮。掌聲散去以後，我才想起自己一整天都在等一封信。"
    ]
  },
  letter19: {
    title: "第十九封家書",
    pages: [
      "信紙上寫的是家裡的近況：父親的咳嗽、妹妹寄來的布料，還有晚飯後窗邊那盆花又開了一朵。",
      "寫到最後，筆尖停了好一會兒。想問阿貴什麼時候回來，最後只寫下：「天冷了，記得多添一件衣服。」"
    ]
  },
  oldLetter: {
    title: "上一封信",
    pages: [
      "紙上的日期比今天早了好幾天。信裡說潮州的工作還算順利，等事情告一段落就會再寫信回來。",
      "信封邊角有一道摺痕。你把它壓平，放在新信旁邊，像是這樣就能讓兩封信接上。"
    ]
  },
  bible: {
    title: "父親帶去的聖經",
    pages: [
      "父親把聖經用舊布包好，帶去鳳山打聽消息。書頁間夾著一張寫了地址的紙，字跡被雨水暈開。",
      "多年以後，這本書回到家裡。翻到詩篇時，裡面夾著你們的結婚照。紙比照片還薄，邊緣磨得發白。"
    ]
  },
  returned: {
    title: "退回的信",
    pages: [
      "信封完整地回來了。郵戳沒有新的日期，封口也沒有拆過，只有收件欄旁多了一個冷硬的印記。",
      "吳先生把信交到你手上，沒有多說什麼。父親聽完託話，決定立刻去新營通知阿貴的養父母。"
    ]
  },
  satchel: {
    title: "小皮包",
    pages: [
      "皮包裡有幾張收據、一支短鉛筆和一張折得很小的便箋。沒有任何東西能說明他現在被帶去了哪裡。",
      "你把皮包抱在膝上坐了很久。外頭有人經過，每一次腳步聲都讓你以為是他回來了。"
    ]
  },
  firstLetter: {
    title: "九月的第一封回信",
    pages: [
      "信終於從臺北寄來。字跡還是阿貴的。他說自己暫時平安，也記掛著家裡，叫大家不要太擔心。",
      "你讀了兩遍，才發現自己一直憋著氣。父親把眼鏡摘下來，低頭擦了很久。"
    ]
  },
  clothes: {
    title: "摺好的衣物",
    pages: [
      "妹妹把厚衣一件件摺齊，袖口朝同一個方向。你摸了摸布料，想著臺北的牢房是不是比臺南冷得多。",
      "衣物寄出後，只能等下一次收信。每個星期二，家裡的人都會不自覺地望向門口。"
    ]
  },
  cradle: {
    title: "光兒的搖籃",
    pages: [
      "光兒睡著時，手指總是握得緊緊的。你把搖籃推近窗邊，讓白天的光落在他的臉上。",
      "他的父親還沒見過他。你把這句話寫進日記，又把它塗掉，改成：「今天他睡得很好。」"
    ]
  },
  photo: {
    title: "寄往臺北的相片",
    pages: [
      "相片裡的光兒還很小，襁褓邊緣露出一隻手。拍照時他哭了，照片裡卻像是正要開口說話。",
      "阿貴回信說，那天夜裡他看了很久，想像孩子長大後的模樣。他盼望光兒有一天能讀醫學。"
    ]
  },
  newspaper: {
    title: "那一天的報紙",
    pages: [
      "友人帶來的報紙被雨打濕，摺線間沾著深色的油墨。你讀到熟悉的名字，後面只剩下兩個字：槍決。",
      "報紙記載，行刑在前一天清晨於臺北馬場町。懷裡的光兒哭了起來，你才發現自己一直沒有呼吸。"
    ]
  },
  weddingPhoto: {
    title: "夾在聖經裡的結婚照",
    pages: [
      "照片上的兩個人站得有些拘謹。婚後不到半年，你們就分隔兩地，靠著一封一封的信認識彼此。",
      "照片背後沒有寫字。父親說，這張相片一直夾在聖經裡，跟著阿貴走過最後一段路。"
    ]
  },
  lastLetter: {
    title: "沒有寄出的信",
    pages: [
      "這封信沒有寄出的郵戳。信裡，他把掛念留給你和光兒，盼你們照顧好彼此，繼續把日子過下去。",
      "你讀完後，把信貼在胸口。紙張已經泛黃，摺痕仍清楚，像是他離開前又小心地摺過一次。"
    ]
  },
  diary: {
    title: "整理成冊的日記",
    pages: [
      "你把家書、日記和寫給光兒的叮嚀依日期排好。每一頁都有不同的筆勢，有些地方還留著看守所檢查過的痕跡。",
      "這本冊子不是為了替誰下結論。你只想讓光兒有一天能讀見：在那些信裡，他的父親一直把家人放在心上。"
    ]
  }
};

const scenes = {
  bank: {
    label: "臺南・銀行大廳",
    art: `<rect width="1000" height="700" fill="#34332e"/><rect y="0" width="1000" height="100" fill="#252522"/><g stroke="#777365" stroke-width="14"><path d="M100 80v460M300 80v460M500 80v460M700 80v460M900 80v460"/></g><g fill="#b5a990" opacity=".23"><rect x="30" y="115" width="120" height="340"/><rect x="230" y="115" width="120" height="340"/><rect x="430" y="115" width="120" height="340"/><rect x="630" y="115" width="120" height="340"/><rect x="830" y="115" width="120" height="340"/></g><path d="M0 560h1000v140H0Z" fill="#201e1a"/><g transform="translate(145 380)"><rect x="0" y="120" width="330" height="20" fill="#171716"/><rect x="35" y="140" width="18" height="170" fill="#191816"/><rect x="278" y="140" width="18" height="170" fill="#191816"/><path d="M40 118V30q120-80 250 0v88" fill="#252421" stroke="#151513" stroke-width="8"/><g fill="#aaa184"><rect x="85" y="48" width="24" height="35"/><rect x="135" y="38" width="24" height="45"/><rect x="185" y="50" width="24" height="33"/></g></g><g transform="translate(560 360)"><path d="M0 160h340v18H0Z" fill="#161615"/><path d="M20 160V35q140-62 280 0v125" fill="#22211e" stroke="#121211" stroke-width="8"/><g fill="#9c8b6b"><circle cx="92" cy="72" r="13"/><circle cx="170" cy="52" r="15"/><circle cx="246" cy="76" r="12"/></g><path d="M168 50v-52m0 0q-50-42-78 3 35 28 78-3m0 0q52-48 83-1-38 34-83 1" fill="#81724e"/></g>`,
    hotspots: [{ id: "piano", icon: "♬", label: "琴譜", x: 39, y: 62 }]
  },
  desk: {
    label: "臺南・家中書桌",
    art: `<defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#34332c"/><stop offset="1" stop-color="#1b1a17"/></linearGradient><radialGradient id="glow"><stop stop-color="#c1a06b" stop-opacity=".55"/><stop offset="1" stop-color="#c1a06b" stop-opacity="0"/></radialGradient></defs><rect width="1000" height="700" fill="url(#wall)"/><rect x="625" y="80" width="280" height="300" fill="#182023" stroke="#171816" stroke-width="18"/><path d="M765 80v300M625 230h280" stroke="#171816" stroke-width="13"/><g stroke="#aab1a9" opacity=".35" stroke-width="2"><path d="M680 95l-45 150M720 112l-46 135M860 90l-32 119"/></g><ellipse cx="425" cy="510" rx="440" ry="260" fill="url(#glow)"/><path d="M80 490h620v34H80Zm38 34v176h22V524m500 0v176h22V524" fill="#181815"/><g transform="translate(270 370) rotate(-4)"><rect width="320" height="210" fill="#c6bea8"/><path d="M25 42h270M25 78h150M25 105h170M25 132h140" stroke="#797469" stroke-width="8"/><path d="M24 24h270" stroke="#9e4338" stroke-width="7"/></g><g transform="translate(110 350)"><path d="M0 50h130l-15 80H15Z" fill="#897650"/><path d="M65 130v108" stroke="#665a42" stroke-width="14"/></g>`,
    hotspots: [
      { id: "letter19", icon: "✉", label: "第十九封信", x: 43, y: 69 },
      { id: "oldLetter", icon: "✉", label: "舊信", x: 19, y: 76 }
    ]
  },
  doorway: {
    label: "臺南・住家門廊",
    art: `<rect width="1000" height="700" fill="#222321"/><path d="M150 40h700v660H150Z" fill="#34342f" stroke="#151615" stroke-width="24"/><path d="M200 86h600v614H200Z" fill="#242522"/><path d="M490 86v614" stroke="#131412" stroke-width="12"/><circle cx="740" cy="385" r="13" fill="#b49b6a"/><path d="M0 530h1000v170H0Z" fill="#191a18"/><path d="M50 110l-35 190m165-180l-42 230m785-220l-40 205" stroke="#9ba5a0" stroke-width="4" opacity=".3"/>`,
    hotspots: [{ id: "returned", icon: "✉", label: "退回的信", x: 54, y: 82 }]
  },
  prayer: {
    label: "臺南・客廳禱告",
    art: `<rect width="1000" height="700" fill="#292923"/><rect x="620" y="90" width="270" height="280" fill="#151c1f"/><path d="M755 90v280M620 230h270" stroke="#151715" stroke-width="12"/><path d="M100 500h800v30H100Zm45 30v170h20V530m650 0v170h20V530" fill="#191916"/><g transform="translate(360 360)"><path d="M0 0h150v110q-75 40-150 0Z" fill="#c3baa2"/><path d="M75 5v112M0 54h150" stroke="#8e8067" stroke-width="3"/><path d="M54 33h42m-21-21v42" stroke="#753f38" stroke-width="6"/></g><g fill="#151716"><circle cx="210" cy="465" r="35"/><path d="M150 600q-2-100 60-100t60 100Z"/><circle cx="790" cy="465" r="35"/><path d="M730 600q-2-100 60-100t60 100Z"/></g><path d="M478 458h50v-70h-50v70m25-98v-28" stroke="#b09b6d" stroke-width="12"/>`,
    hotspots: [
      { id: "bible", icon: "✚", label: "聖經", x: 50, y: 61 },
      { id: "returned", icon: "✉", label: "退回的信", x: 76, y: 70 }
    ]
  },
  search: {
    label: "鳳山・尋訪途中",
    art: `<rect width="1000" height="700" fill="#3c3a30"/><path d="M0 500q250-90 500 0t500 0v200H0Z" fill="#25251f"/><path d="M0 520q180-140 390-20t420-30q100-60 190-10v120H0Z" fill="#34352e"/><path d="M120 510V170h230v340m55 0V120h245v390m70 0V210h180v300" fill="#22231f" stroke="#151614" stroke-width="12"/><g fill="#b6a478" opacity=".5"><rect x="160" y="235" width="30" height="38"/><rect x="245" y="235" width="30" height="38"/><rect x="455" y="194" width="34" height="40"/><rect x="560" y="194" width="34" height="40"/><rect x="760" y="270" width="35" height="40"/></g><path d="M484 510V420q20-35 42 0v90" fill="#9f906a"/><path d="M0 575q220-25 440 0t560 0" stroke="#88816e" stroke-width="3" opacity=".4"/>`,
    hotspots: [
      { id: "bible", icon: "✚", label: "父親帶著的聖經", x: 52, y: 68 },
      { id: "satchel", icon: "▣", label: "阿貴留下的小皮包", x: 69, y: 76 }
    ]
  },
  letter: {
    label: "臺南・九月來信",
    art: `<rect width="1000" height="700" fill="#32302a"/><rect x="120" y="90" width="760" height="520" fill="#24231f" stroke="#161614" stroke-width="14"/><path d="M170 145h660v420H170Z" fill="#1e201e"/><path d="M225 540h550" stroke="#52483a" stroke-width="3"/><g transform="translate(360 220) rotate(-5)"><rect width="340" height="230" fill="#c6c0ac"/><path d="M0 0l170 125L340 0" fill="#e1d8c2" stroke="#847e70" stroke-width="4"/><path d="M0 230l122-112m218 112L218 118" fill="none" stroke="#847e70" stroke-width="4"/><circle cx="170" cy="125" r="13" fill="#93483c"/></g><path d="M100 610h800v90H100Z" fill="#191916"/>`,
    hotspots: [{ id: "firstLetter", icon: "✉", label: "第一封回信", x: 53, y: 62 }]
  },
  nursery: {
    label: "臺南・光兒出生後",
    art: `<rect width="1000" height="700" fill="#35332d"/><rect x="650" y="80" width="240" height="270" fill="#182024" stroke="#171816" stroke-width="16"/><path d="M770 80v270M650 215h240" stroke="#151715" stroke-width="12"/><path d="M90 510h820v32H90Zm40 32v158h20V542m700 0v158h20V542" fill="#181815"/><g transform="translate(300 260)"><path d="M0 200q40-210 200-200t200 200l-40 160H40Z" fill="#827961"/><path d="M50 190q150-90 300 0l-30 135H80Z" fill="#b8ae98"/><ellipse cx="200" cy="165" rx="52" ry="40" fill="#c6bda8"/><path d="M170 175q30 20 60 0" stroke="#776f61" stroke-width="3" fill="none"/><path d="M130 218q70-42 140 0" stroke="#8c3d37" stroke-width="5" fill="none"/></g><g transform="translate(790 390)"><path d="M0 80q40-90 120-30" stroke="#89816d" stroke-width="12" fill="none"/><circle cx="30" cy="90" r="27" fill="#9c8e6e"/><circle cx="90" cy="55" r="20" fill="#9c8e6e"/></g>`,
    hotspots: [
      { id: "cradle", icon: "✦", label: "搖籃裡的光兒", x: 50, y: 62 },
      { id: "firstLetter", icon: "✉", label: "阿貴的來信", x: 77, y: 73 }
    ]
  },
  photograph: {
    label: "臺南・寄往臺北",
    art: `<rect width="1000" height="700" fill="#222320"/><path d="M80 535h840v165H80Z" fill="#191a17"/><g transform="translate(250 110) rotate(4)"><rect width="500" height="390" fill="#d0c8b2"/><rect x="25" y="25" width="450" height="340" fill="#6d756d"/><rect x="45" y="45" width="410" height="300" fill="#333b39"/><path d="M70 270q150-140 290-50t95 125H70Z" fill="#777966"/><ellipse cx="260" cy="180" rx="75" ry="85" fill="#bdb39d"/><path d="M195 210q70 40 136-5v100H195Z" fill="#c7bea9"/><rect x="70" y="290" width="360" height="45" fill="#7d796c"/></g><path d="M190 573l150-115" stroke="#a28d67" stroke-width="12" opacity=".45"/>`,
    hotspots: [{ id: "photo", icon: "▣", label: "光兒的相片", x: 50, y: 59 }]
  },
  winter: {
    label: "臺南・入冬以後",
    art: `<rect width="1000" height="700" fill="#292b28"/><rect x="590" y="60" width="300" height="350" fill="#161e22" stroke="#171816" stroke-width="18"/><path d="M740 60v350M590 230h300" stroke="#171816" stroke-width="12"/><g stroke="#b0b8b2" stroke-width="3" opacity=".35"><path d="M650 75l-50 150m150-140l-55 145m115 15l-50 140"/></g><path d="M90 475h830v35H90Zm45 35v190h20V510m700 0v190h20V510" fill="#181917"/><g transform="translate(230 360)"><path d="M0 45h300v110H0Z" fill="#99896d"/><path d="M28 0h245v55H28Z" fill="#b8ad96"/><path d="M70 0v155m100-155v155m75-155v155" stroke="#ddd3bc" stroke-width="8" opacity=".6"/></g><g transform="translate(720 430)"><path d="M0 30h80l-8 120H8Z" fill="#887d63"/><path d="M40 30V0m0 0q-25-35 0-48 25 13 0 48" stroke="#d3a66d" stroke-width="5" fill="#d3a66d"/></g>`,
    hotspots: [
      { id: "clothes", icon: "▤", label: "寄去臺北的衣物", x: 39, y: 70 },
      { id: "bible", icon: "✚", label: "聖經", x: 75, y: 61 }
    ]
  },
  newspaper: {
    label: "臺南・十一月二十九日",
    art: `<rect width="1000" height="700" fill="#252421"/><rect x="0" y="0" width="1000" height="700" fill="#7e332d" opacity=".12"/><g transform="translate(205 90) rotate(-4)"><rect width="590" height="500" fill="#bbb6a5"/><rect x="26" y="24" width="538" height="70" fill="#454640"/><text x="295" y="73" text-anchor="middle" fill="#ded9ca" font-size="38" font-family="serif">臺南新報</text><path d="M38 130h510" stroke="#77796f" stroke-width="8"/><text x="295" y="225" text-anchor="middle" fill="#282824" font-size="34" font-family="serif">馬場町消息</text><path d="M58 260h470M58 290h420M58 320h460" stroke="#72746b" stroke-width="10"/><rect x="58" y="355" width="472" height="96" fill="#2c2d29"/><text x="294" y="419" text-anchor="middle" fill="#e5ddc8" font-size="42" font-family="serif">槍決</text></g><path d="M100 610q270-55 530 0t370 0" stroke="#7d3b33" stroke-width="8" opacity=".55"/>`,
    hotspots: [
      { id: "newspaper", icon: "▤", label: "報紙上的消息", x: 50, y: 56 },
      { id: "cradle", icon: "✦", label: "懷裡的光兒", x: 84, y: 78 }
    ]
  },
  train: {
    label: "前往臺北的夜車",
    art: `<rect width="1000" height="700" fill="#292b29"/><rect x="90" y="80" width="820" height="490" rx="20" fill="#363630" stroke="#171816" stroke-width="22"/><rect x="145" y="130" width="710" height="300" fill="#11191c"/><path d="M500 130v300" stroke="#181a18" stroke-width="16"/><g fill="#343b39"><rect x="190" y="300" width="80" height="130"/><rect x="335" y="260" width="42" height="170"/><rect x="680" y="280" width="110" height="150"/></g><g stroke="#9ca7a1" stroke-width="3" opacity=".28"><path d="M220 130l-70 160m210-160l-70 170m440-170l-60 180"/></g><path d="M0 570h1000v130H0Z" fill="#1a1b18"/><path d="M100 560h800v35H100Z" fill="#4a4941"/><g transform="translate(350 515)"><path d="M0 120q30-150 150-150t150 150v65H0Z" fill="#57584e"/><circle cx="150" cy="0" r="45" fill="#8d846d"/></g>`,
    hotspots: [
      { id: "bible", icon: "✚", label: "父親帶去的聖經", x: 51, y: 76 },
      { id: "weddingPhoto", icon: "▣", label: "聖經裡的相片", x: 72, y: 68 }
    ]
  },
  keepsake: {
    label: "臺北・領回的遺物",
    art: `<rect width="1000" height="700" fill="#282723"/><path d="M100 495h800v205H100Z" fill="#181816"/><g transform="translate(210 160)"><path d="M0 80q160-120 320 0v340q-160-120-320 0Z" fill="#91866b" stroke="#151513" stroke-width="12"/><path d="M320 80q160-120 320 0v340q-160-120-320 0Z" fill="#a1977c" stroke="#151513" stroke-width="12"/><path d="M320 80v340" stroke="#514b3d" stroke-width="8"/><path d="M245 190v112m-56-56h112" stroke="#744039" stroke-width="13"/><g transform="translate(360 198) rotate(3)"><rect width="200" height="145" fill="#d0c7b0"/><rect x="12" y="12" width="176" height="121" fill="#626b63"/><circle cx="100" cy="54" r="28" fill="#b9af98"/><path d="M42 118q58-80 116 0" fill="#b9af98"/></g></g><path d="M370 510h280v95H370Z" fill="#38352e"/>`,
    hotspots: [{ id: "weddingPhoto", icon: "▣", label: "結婚照", x: 72, y: 62 }, { id: "bible", icon: "✚", label: "聖經", x: 49, y: 60 }]
  },
  archive: {
    label: "臺南・多年以後",
    art: `<defs><linearGradient id="archiveWall" x2="0" y2="1"><stop stop-color="#454642"/><stop offset="1" stop-color="#292a28"/></linearGradient><linearGradient id="archiveFloor" x2="0" y2="1"><stop stop-color="#383936"/><stop offset="1" stop-color="#171817"/></linearGradient><linearGradient id="archiveDesk" x2="0" y2="1"><stop stop-color="#68655c"/><stop offset=".18" stop-color="#45443e"/><stop offset="1" stop-color="#222321"/></linearGradient><linearGradient id="archivePaper" x2="0" y2="1"><stop stop-color="#d0cbbd"/><stop offset=".55" stop-color="#aaa797"/><stop offset="1" stop-color="#827f73"/></linearGradient><linearGradient id="archiveWindow" x2="0" y2="1"><stop stop-color="#171c1e"/><stop offset="1" stop-color="#3b3e3a"/></linearGradient><pattern id="archiveBrick" width="112" height="44" patternUnits="userSpaceOnUse"><path d="M0 1h112M0 43h112M56 1v21M0 22h112M18 22v21" fill="none" stroke="#111312" stroke-opacity=".42" stroke-width="2"/></pattern><pattern id="archiveWood" width="130" height="42" patternUnits="userSpaceOnUse"><path d="M0 8q34-5 72 0t58 0M0 25q46-4 86 0t44 0" fill="none" stroke="#aaa394" stroke-opacity=".14" stroke-width="2"/></pattern></defs><rect width="1000" height="700" fill="#1c1d1b"/><rect x="0" y="0" width="1000" height="394" fill="url(#archiveWall)"/><rect x="0" y="0" width="1000" height="394" fill="url(#archiveBrick)" opacity=".72"/><path d="M0 382h1000v26H0Z" fill="#171817"/><rect y="408" width="1000" height="292" fill="url(#archiveFloor)"/><path d="M0 440h1000M0 495h1000M0 566h1000M0 655h1000M160 408l-80 292m330-292l-20 292m300-292l42 292m250-292l110 292" stroke="#111312" stroke-opacity=".42" stroke-width="4"/><g><rect x="90" y="82" width="258" height="230" fill="#151716" stroke="#111312" stroke-width="17"/><rect x="108" y="99" width="222" height="194" fill="url(#archiveWindow)"/><path d="M219 99v194m-111-98h222" stroke="#171918" stroke-width="12"/><path d="M119 130l-26 112m72-142l-35 149m147-137l-30 128m72-114l-29 108" stroke="#c3c4bd" stroke-opacity=".18" stroke-width="4"/><path d="M65 70q60-34 124 0v258q-68-22-124 0Zm195 0q47-31 110 0v258q-60-20-110 0Z" fill="#343531" opacity=".8"/><path d="M366 96h94v226h-94z" fill="#242522"/><path d="M378 113h70v192h-70z" fill="#343532"/><path d="M379 113l69 191M448 113l-69 191" stroke="#131514" stroke-width="5"/><g transform="translate(646 124)"><rect width="240" height="264" fill="#171918" stroke="#121413" stroke-width="16"/><rect x="13" y="13" width="214" height="238" fill="url(#archiveWindow)"/><path d="M120 13v238M13 136h214" stroke="#171918" stroke-width="10"/><path d="M26 30l-33 110m94-112L56 139m145-96l-28 97" stroke="#c0c2ba" stroke-opacity=".14" stroke-width="4"/></g><path d="M0 406h1000v35H0Z" fill="#262724"/><path d="M0 441h1000v14H0Z" fill="#151615"/><path d="M92 444l58-12h690l69 12-73 154H160Z" fill="url(#archiveDesk)" stroke="#141514" stroke-width="9"/><path d="M160 598h678l-32 102H194Z" fill="#242523"/><path d="M92 444l58-12h690l69 12-73 154H160Z" fill="url(#archiveWood)" opacity=".9"/><path d="M200 596v104m600-104v104" stroke="#111312" stroke-width="20"/><ellipse cx="512" cy="526" rx="294" ry="81" fill="#111312" opacity=".65"/><g transform="translate(266 352) rotate(-2 245 112)"><path d="M0 45q194-42 244 6v185q-112-39-244 6Z" fill="#272824" stroke="#141514" stroke-width="10"/><path d="M244 51q76-59 244-14v197q-118-40-244 2Z" fill="#292a27" stroke="#141514" stroke-width="10"/><path d="M7 43q119-37 233 4v164q-111-27-234 12Z" fill="url(#archivePaper)"/><path d="M251 47q118-42 229-10v185q-121-37-229-10Z" fill="url(#archivePaper)"/><path d="M244 47v164" stroke="#66645b" stroke-width="8"/><path d="M252 50q-10 70 0 159" fill="none" stroke="#e1dccd" stroke-opacity=".42" stroke-width="3"/><g fill="none" stroke="#55544d" stroke-width="2" opacity=".68"><path d="M29 79q82-12 180-5m-176 24q80-12 174-5m-171 25q82-12 174-4m-171 24q90-10 168-4m-166 24q70-11 164-4m-164 24q83-9 163-4"/><path d="M277 76q70-15 176-3m-176 23q94-12 179-4m-177 24q81-11 178-4m-177 24q73-10 174-3m-174 24q92-8 177-2"/></g><path d="M43 69q3 76-3 126m180-124q-3 64 1 124m61-116q2 74-1 135m173-131q-2 68 1 131" stroke="#817d70" stroke-opacity=".42" stroke-width="2"/><g transform="translate(287 117) rotate(4)"><rect x="-7" y="-7" width="121" height="83" fill="#dad4c3" opacity=".88"/><rect width="107" height="68" fill="#373a38"/><rect x="6" y="6" width="95" height="56" fill="#60645f"/><path d="M8 52q27-30 43-14t43-17v35H8Z" fill="#969487"/><circle cx="55" cy="23" r="10" fill="#b8b2a1"/></g><path d="M42 228q96-24 186 5m48-2q105-33 184-4" fill="none" stroke="#4b4b45" stroke-width="2" opacity=".6"/></g><g transform="translate(837 445)"><path d="M0 34q12-43 50-42t53 42l-12 43H12Z" fill="#8a887f" stroke="#191a18" stroke-width="5"/><path d="M20 74h65l-10 39H28Z" fill="#393b38"/><path d="M52 72v-35" stroke="#252724" stroke-width="5"/><path d="M10 31h75" stroke="#242624" stroke-width="5"/></g><g transform="translate(184 444)"><path d="M0 37q7-48 38-48t39 48l-8 36H10Z" fill="#77786f"/><path d="M5 72h66l-10 48H15Z" fill="#343633"/><path d="M17 114l-10 83m51-83l15 83" stroke="#252724" stroke-width="13"/></g>`,
    hotspots: [
      { id: "diary", icon: "▤", label: "裝訂成冊的日記", x: 45, y: 64 },
      { id: "lastLetter", icon: "✉", label: "最後的信", x: 64, y: 63 },
      { id: "cradle", icon: "✦", label: "搖籃旁的光兒", x: 18, y: 68 }
    ]
  }
};

scenes.bank.art = `<defs><linearGradient id="bankWall2" x2="0" y2="1"><stop stop-color="#565650"/><stop offset="1" stop-color="#333430"/></linearGradient><linearGradient id="bankFloor2" x2="0" y2="1"><stop stop-color="#55554e"/><stop offset="1" stop-color="#252624"/></linearGradient><linearGradient id="bankGlass2" x2="0" y2="1"><stop stop-color="#202628"/><stop offset="1" stop-color="#565852"/></linearGradient><pattern id="bankTile2" width="90" height="36" patternUnits="userSpaceOnUse"><path d="M0 1h90M0 35h90M45 1v17M0 18h90M22 18v17" fill="none" stroke="#1b1c1b" stroke-opacity=".5" stroke-width="2"/></pattern><pattern id="bankFloorTile2" width="110" height="50" patternUnits="userSpaceOnUse"><path d="M0 1h110M0 49h110M1 0v50m108-50v50" fill="none" stroke="#171918" stroke-opacity=".5" stroke-width="2"/></pattern></defs><rect width="1000" height="700" fill="#252624"/><rect width="1000" height="445" fill="url(#bankWall2)"/><rect width="1000" height="445" fill="url(#bankTile2)" opacity=".72"/><path d="M0 438h1000v28H0Z" fill="#171918"/><path d="M0 466h1000v234H0Z" fill="url(#bankFloor2)"/><path d="M0 466h1000v234H0Z" fill="url(#bankFloorTile2)" opacity=".62"/><g><rect x="34" y="120" width="238" height="298" fill="#171918" stroke="#181a19" stroke-width="17"/><rect x="51" y="137" width="204" height="264" fill="url(#bankGlass2)"/><path d="M119 137v264m68-264v264M51 225h204m-204 88h204" stroke="#171918" stroke-width="11"/><path d="M68 166l-36 154m106-166L94 306m130-134l-33 139" stroke="#c4c6bf" stroke-opacity=".13" stroke-width="5"/></g><g><path d="M316 82h88v354h-88Z" fill="#66665e"/><path d="M309 78h102v21H309Zm7 336h88v19h-88Z" fill="#77766d"/><path d="M330 104v300m47-300v300" stroke="#4a4b46" stroke-width="4"/><path d="M422 117h173v286H422Z" fill="#272927" stroke="#171918" stroke-width="12"/><path d="M435 130h147v260H435Z" fill="url(#bankGlass2)"/><path d="M484 130v260m49-260v260M435 216h147m-147 87h147" stroke="#171918" stroke-width="9"/><path d="M456 151l-39 157m126-153l-41 152" stroke="#c4c6bf" stroke-opacity=".12" stroke-width="4"/><path d="M607 82h94v354h-94Z" fill="#62625b"/><path d="M600 78h108v21H600Zm7 336h94v19h-94Z" fill="#77766d"/><path d="M626 104v300m48-300v300" stroke="#484944" stroke-width="4"/><path d="M733 116h225v290H733Z" fill="#202321" stroke="#171918" stroke-width="12"/><path d="M746 129h199v264H746Z" fill="url(#bankGlass2)"/><path d="M812 129v264m67-264v264M746 217h199m-199 88h199" stroke="#171918" stroke-width="10"/><path d="M776 146l-39 162m158-153l-38 158" stroke="#c4c6bf" stroke-opacity=".12" stroke-width="4"/></g><path d="M0 79h1000v14H0Zm0 344h1000v14H0Z" fill="#171918"/><g transform="translate(264 356)"><path d="M0 102h354v25H0Z" fill="#171918"/><path d="M28 126v194m298-194v194" stroke="#171918" stroke-width="15"/><path d="M12 101V44q6-23 32-27h265q26 5 31 27v57Z" fill="#1c1e1d" stroke="#0f1110" stroke-width="8"/><path d="M37 48h275v47H37Z" fill="#343632"/><path d="M42 54h266v37H42Z" fill="#d0ccbf"/><path d="M42 54v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37m24-37v37" stroke="#252624" stroke-width="3"/><path d="M58 54v21m49-21v21m48-21v21m48-21v21m48-21v21" stroke="#151716" stroke-width="8"/><path d="M15 99h326" stroke="#89877e" stroke-opacity=".38" stroke-width="3"/></g><g transform="translate(335 300)"><path d="M26 27q6-31 31-31t33 31l-4 30H30Z" fill="#77776f"/><path d="M17 57q36-16 78 0l32 72H-2Z" fill="#4a4b46"/><path d="M83 70q42 20 57 53" fill="none" stroke="#77776f" stroke-width="13"/><path d="M47 13q10-14 23 0" fill="none" stroke="#232523" stroke-width="5"/><path d="M10 130h98" stroke="#171918" stroke-width="7"/></g><g transform="translate(309 474)"><path d="M0 0h165v12H0Zm14 12v96m136-96v96" stroke="#1a1b1a" stroke-width="10"/><path d="M10 0q6-44 73-43t72 43" fill="#363733" stroke="#171918" stroke-width="6"/><path d="M-26 116q85-34 180 0" fill="none" stroke="#77766d" stroke-opacity=".28" stroke-width="4"/></g><g transform="translate(760 165)"><path d="M0 0v-30m-55 0h110" stroke="#171918" stroke-width="8"/><path d="M-37-30q37-48 74 0Z" fill="#77766d"/><path d="M-25-30q25 22 50 0" fill="none" stroke="#c0bdb0" stroke-opacity=".28" stroke-width="3"/></g>`;

scenes.desk.art = `<defs><linearGradient id="deskWall2" x2="0" y2="1"><stop stop-color="#484944"/><stop offset="1" stop-color="#292a27"/></linearGradient><linearGradient id="deskFloor2" x2="0" y2="1"><stop stop-color="#454640"/><stop offset="1" stop-color="#20211f"/></linearGradient><linearGradient id="deskTop2" x2="0" y2="1"><stop stop-color="#777166"/><stop offset=".18" stop-color="#5a554c"/><stop offset="1" stop-color="#33332f"/></linearGradient><linearGradient id="deskPaper2" x2="0" y2="1"><stop stop-color="#d5cfbf"/><stop offset="1" stop-color="#aaa797"/></linearGradient><linearGradient id="deskGlass2" x2="0" y2="1"><stop stop-color="#131a1c"/><stop offset="1" stop-color="#3d403d"/></linearGradient><radialGradient id="deskLamp2"><stop stop-color="#d0c6a9" stop-opacity=".48"/><stop offset="1" stop-color="#d0c6a9" stop-opacity="0"/></radialGradient><pattern id="deskWood2" width="140" height="34" patternUnits="userSpaceOnUse"><path d="M0 8q34-6 69 0t71 0M0 25q39-5 75 0t65 0" fill="none" stroke="#d4c9ae" stroke-opacity=".15" stroke-width="2"/></pattern></defs><rect width="1000" height="700" fill="#1d1e1c"/><rect width="1000" height="425" fill="url(#deskWall2)"/><path d="M0 76h1000v13H0M0 416h1000v17H0" fill="#171918"/><path d="M0 425h1000v275H0Z" fill="url(#deskFloor2)"/><g opacity=".36" fill="none" stroke="#111312" stroke-width="4"><path d="M0 136h386m-386 92h386m-386 91h386m-386 91h386"/><path d="M84 94v317m124-317v317m124-317v317"/></g><g><rect x="624" y="83" width="304" height="282" fill="#151716" stroke="#161817" stroke-width="18"/><rect x="642" y="101" width="268" height="246" fill="url(#deskGlass2)"/><path d="M776 101v246M642 224h268" stroke="#181a19" stroke-width="13"/><path d="M654 118l-55 170m116-154l-48 157m177-170l-56 183m34-95l-37 120" stroke="#c3c6c1" stroke-opacity=".2" stroke-width="4"/><path d="M604 76h344v20H604Zm0 276h344v19H604Z" fill="#77766c"/><path d="M611 94l-42 250m329-250l37 250" fill="none" stroke="#1a1b1a" stroke-width="9"/><path d="M610 89q-43 140 0 287m334-287q45 140 0 287" fill="none" stroke="#77766c" stroke-opacity=".4" stroke-width="18"/></g><g transform="translate(68 112)"><path d="M0 0h210v221H0Z" fill="#252724" stroke="#171918" stroke-width="12"/><path d="M12 12h186v197H12Z" fill="#454740"/><path d="M23 171q38-58 76-5t84-18v51H23Z" fill="#292b28"/><path d="M30 33h92m-92 14h63" stroke="#a9a69a" stroke-opacity=".35" stroke-width="3"/><path d="M-11 225h232" stroke="#111312" stroke-width="12"/></g><g transform="translate(378 113)"><path d="M0 0h170v120H0Z" fill="#292a27" stroke="#171918" stroke-width="8"/><path d="M15 20h140v86H15Z" fill="#393a35"/><path d="M25 29h120m-120 12h110m-110 12h120m-120 12h74" stroke="#a8a496" stroke-opacity=".42" stroke-width="4"/><path d="M80 120v18m-60 0h120" stroke="#171918" stroke-width="7"/></g><ellipse cx="432" cy="480" rx="520" ry="294" fill="url(#deskLamp2)"/><path d="M88 472h820l-58 74H148Z" fill="#111312" opacity=".8"/><path d="M66 444l42-18h806l42 18-61 152H127Z" fill="url(#deskTop2)" stroke="#141514" stroke-width="10"/><path d="M66 444l42-18h806l42 18-61 152H127Z" fill="url(#deskWood2)" opacity=".9"/><path d="M127 596h768l-34 104H161Zm72 0v104m552-104v104" fill="#242522"/><path d="M165 598v102m610-102v102" stroke="#151615" stroke-width="17"/><g transform="translate(276 382) rotate(-3 150 100)"><path d="M0 14q147-22 292-3v202q-147-16-292 1Z" fill="#272825" stroke="#181918" stroke-width="7"/><path d="M8 16q138-20 276-3v180q-135-13-276 2Z" fill="url(#deskPaper2)"/><path d="M18 45q119-11 255-2m-251 23q114-9 244-1m-241 23q113-10 237-2m-235 23q105-8 221-2m-220 23q91-8 201-2m-200 22q112-8 212-2" fill="none" stroke="#615e55" stroke-opacity=".55" stroke-width="3"/><path d="M18 37q92-8 151-3m-150 6l12 123m249-124q-9 72 3 127" fill="none" stroke="#787469" stroke-opacity=".36" stroke-width="2"/><path d="M6 17q31 69 1 177" fill="none" stroke="#e8e2d4" stroke-opacity=".32" stroke-width="3"/></g><g transform="translate(190 475) rotate(5)"><path d="M0 0l102 49L0 105-102 49Z" fill="url(#deskPaper2)" stroke="#5b594f" stroke-width="4"/><path d="M-102 49l102 12 102-12M0 61v44" fill="none" stroke="#716d61" stroke-width="3"/><path d="M-85 25l85 42 85-42" fill="none" stroke="#e5dece" stroke-opacity=".48" stroke-width="2"/></g><g transform="translate(740 407)"><path d="M-32 19q32-20 64 0v43h-64Z" fill="#282a27" stroke="#111312" stroke-width="5"/><path d="M-23 23h46v31h-46Z" fill="#5c5b51"/><path d="M-18 25v24m12-24v24m12-24v24" stroke="#9e9a8b" stroke-opacity=".38" stroke-width="2"/><path d="M0 19v-14" stroke="#131514" stroke-width="4"/></g><g transform="translate(842 402)"><path d="M0 0q8-30 37-30t37 30l-11 16H11Z" fill="#69675e" stroke="#181918" stroke-width="5"/><path d="M37-26v-31" stroke="#181918" stroke-width="5"/><path d="M16 5h42" stroke="#c5bfae" stroke-opacity=".32" stroke-width="3"/></g>`;

const sceneDetails = {
  desk: `<g fill="none" stroke="#d0c8b7" stroke-opacity=".23" stroke-width="3"><path d="M650 111l-43 165m112-149l-39 145m155-163l-50 183m-35-105l-24 92"/><path d="M100 502q160-12 310 0t250 0M115 513q140-8 255 0m55 0q115-9 220 0"/><path d="M286 394l41 18m-49 57l64 25m199-119l-43 26"/></g><path d="M271 575q153-17 320-1" fill="none" stroke="#141513" stroke-opacity=".32" stroke-width="8"/>`,
  doorway: `<g fill="none" stroke="#cbc9c0" stroke-opacity=".25" stroke-width="4"><path d="M74 114l-40 187m120-177l-48 220m772-203l-34 166m87-150l-47 199"/><path d="M66 570q126-24 240 0t239 0m-399 42q170-23 310 0m136-6q122-23 237 0"/></g><path d="M0 535h1000" stroke="#101211" stroke-opacity=".5" stroke-width="9"/>`,
  prayer: `<g fill="none" stroke="#d0cec5" stroke-opacity=".2" stroke-width="3"><path d="M660 107l-39 130m108-124l-32 119m125-113l-42 137"/><path d="M150 535h700m-680 20h660m-640 20h620"/><path d="M404 382q37-17 74 0m-74 18q37-17 74 0m-74 18q37-17 74 0"/></g><path d="M360 481q146 28 292 0" fill="none" stroke="#131413" stroke-opacity=".35" stroke-width="8"/>`,
  search: `<g fill="none" stroke="#c9c7bc" stroke-opacity=".22" stroke-width="3"><path d="M138 207v278m22-279v275m196-323v355m37-354v350m241-334v337m32-337v337"/><path d="M0 551q160-23 315 2t327 0m-530 42q220-28 410 0"/><path d="M183 248h29m34 0h32m174-47h31m34 0h32m167 72h35"/></g><g fill="#c7c4b8" opacity=".12"><path d="M28 540q46-55 94 0t92 0v28H28Zm678-7q38-45 80 0t82 0v31H706Z"/></g>`,
  letter: `<g transform="translate(360 220) rotate(-5)" fill="none" stroke="#504d45" stroke-opacity=".34" stroke-width="2"><path d="M3 8q28 44 2 212m335-212q-24 39 1 210"/><path d="M4 20l166 105L336 20m-211 99l-88 105m218-105l85 105"/><path d="M22 218q92-16 167 4t129-2"/></g><path d="M120 630q192-14 391 0t370 0" fill="none" stroke="#aaa395" stroke-opacity=".16" stroke-width="3"/>`,
  nursery: `<g fill="none" stroke="#d1cbbc" stroke-opacity=".24" stroke-width="3"><path d="M670 100v234m27-234v234m136-234v234m28-234v234"/><path d="M341 478q159-43 318 0m-294 23q133-34 270 0m-220 24q87-25 173 0"/><path d="M362 489l-16 78m228-78l16 78m-111-77v84"/></g><path d="M278 607q221-43 443 0" fill="none" stroke="#171817" stroke-opacity=".4" stroke-width="13"/>`,
  photograph: `<g transform="translate(250 110) rotate(4)" fill="none" stroke="#272824" stroke-opacity=".45" stroke-width="3"><path d="M11 18l28 19m419 282l-31 25M27 359l31-18m396-306l-32 21"/><path d="M47 315q88-18 169 3m110-247q56 7 87 36"/><path d="M76 71l-18 41m361 156l-19 58"/></g><path d="M115 565q180-17 368 0t390 0" fill="none" stroke="#c7c3b5" stroke-opacity=".17" stroke-width="3"/>`,
  winter: `<g fill="none" stroke="#c9c8bf" stroke-opacity=".23" stroke-width="3"><path d="M617 81l-45 168m115-145l-42 156m164-160l-45 176"/><path d="M256 418v80m42-80v80m148-80v80m46-80v80"/><path d="M244 389q115-17 278 0m-258 14q110-15 237 0"/><path d="M742 510q38 14 77 0m-74 16q32 12 68 0"/></g><path d="M85 475h845" stroke="#bdbbad" stroke-opacity=".2" stroke-width="3"/>`,
  newspaper: `<g transform="translate(205 90) rotate(-4)" fill="none" stroke="#363731" stroke-opacity=".38"><path d="M18 22l18 454m520-438l-14 425M36 104q130-8 245 0m15 0q124-8 230 0"/><path d="M67 264v68m26-68v68m24-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68m25-68v68"/><path d="M32 349q118 13 228-3m-214 18q98 12 196-2"/></g><path d="M120 617q230-23 436 0t326 0" fill="none" stroke="#c0b9a7" stroke-opacity=".13" stroke-width="4"/>`,
  train: `<g fill="none" stroke="#d0cec5" stroke-opacity=".22" stroke-width="3"><path d="M191 145l-49 151m143-150l-54 162m349-157l-48 160m139-157l-54 165"/><path d="M172 441q170-14 328 0t316 0"/><path d="M178 474h641m-610 12h574"/></g><g fill="none" stroke="#171918" stroke-opacity=".6" stroke-width="5"><path d="M209 326h41m81-66h29m346 84h105"/><path d="M110 568h780"/></g>`,
  keepsake: `<g transform="translate(210 160)" fill="none" stroke="#37352e" stroke-opacity=".45" stroke-width="3"><path d="M22 143q143-66 276 0m-276 31q138-58 276 0m-276 31q129-52 276 0m-276 31q137-54 276 0m45-93q142-61 274 0m-274 31q140-52 274 0m-274 31q132-49 274 0"/><path d="M319 84v307m-306-248q8 158-3 226m591-224q-7 121 3 222"/><path d="M361 198h197m-197 11h197m-197 11h197"/></g><path d="M374 531h250m-236 13h222" fill="none" stroke="#bdb5a3" stroke-opacity=".22" stroke-width="3"/>`
};

const nodes = {
  bank: {
    chapter: "序章｜雨季",
    scene: "bank",
    date: "一九五〇年夏末・午後",
    text: "臺南的雨下了一整天。銀行大廳裡，同事林先生辦婚禮，請我彈琴。我頭痛得厲害，還是把曲子彈完。掌聲停下來時，我忽然想起阿貴的信已經好久沒到了。",
    hotspots: ["piano"],
    choices: [
      { text: "回家寫下第十九封信。", next: "write" },
      { text: "先問問收發室，今天有沒有我的信。", next: "write", response: "收發桌上沒有潮州寄來的信。你把空著的手收回袖口，等下班再說。" }
    ]
  },
  write: {
    chapter: "第一章｜第十九封信",
    scene: "desk",
    date: "同日・夜",
    text: "晚飯後，你坐到熟悉的桌前。日常瑣事一件件寫下來，寫到最後，才發現最想問的事仍然沒有寫出口。明早寄出，快的話，後天就會到潮州。",
    hotspots: ["letter19", "oldLetter"],
    choices: [
      { text: "把信封好，明早交給郵差。", next: "waiting" },
      { text: "讀一遍舊信，再把新信收進抽屜。", next: "waiting", response: "舊信裡的近況都很平常。你把兩封信疊在一起，告訴自己雨季會耽誤郵路。" }
    ]
  },
  waiting: {
    chapter: "第一章｜沒有回信",
    scene: "desk",
    date: "隔日・銀行",
    text: "隔天照常上班，你卻總留意收發室的動靜。一天過去，沒有回信，也沒有從潮州打來的長途電話。晚飯時，父親看出你心神不寧。",
    hotspots: ["oldLetter"],
    choices: [
      { text: "把心裡的擔心告訴父親。", next: "prayer" },
      { text: "先說服自己：也許只是工作忙、信路遲了。", next: "prayer", response: "你把不安留在心裡。父親沒有追問，只把飯菜往你面前挪近了一些。" }
    ]
  },
  prayer: {
    chapter: "第一章｜家中的禱告",
    scene: "prayer",
    date: "星期三・夜",
    text: "你們猜他或許被派去偏遠地方，也可能病了。禱告時，前陣子報紙上那些學生與知識分子被帶走的消息又浮上心頭。沒有人把那個猜測說完整。",
    hotspots: ["bible"],
    choices: [
      { text: "陪父親禱告，等到明天中午。", next: "returned" },
      { text: "把報上的消息說出來，請父親託人打聽。", next: "returned", response: "父親沉默了好一會兒，最後說：若明天中午仍沒有消息，他就去問問新營那邊。" }
    ]
  },
  returned: {
    chapter: "第一章｜原封退回",
    scene: "doorway",
    date: "隔日・銀行",
    text: "午休時，工友來說潮州瘧疾研究所的吳先生找你。他神情凝重，把前幾天寄出的那封信交還給你。信封沒有拆開，郵路也沒有替它帶去任何答案。",
    hotspots: ["returned"],
    choices: [
      { text: "聽吳先生說完他帶來的消息。", next: "newsFromWu" },
      { text: "先看清楚退件上的印記。", next: "newsFromWu", response: "印記冷硬又模糊。你再看不下去，只能等吳先生開口。" }
    ]
  },
  newsFromWu: {
    chapter: "第一章｜託來的話",
    scene: "prayer",
    date: "同日・家中",
    text: "父親急忙把你叫回家。吳先生已先去找過父親：阿貴被帶走了。他離開前只託人轉告，可能與學生時代參加自治會有關，覺得事情不會太嚴重。為了不留下牽連家人的證據，那封退回的信最後被燒掉。",
    hotspots: ["returned", "bible"],
    choices: [
      { text: "讓父親先趕去新營通知他的養父母。", next: "newying" },
      { text: "陪父親把信的事處理完，再一起想辦法。", next: "newying", response: "火光很小，紙邊先捲起來。你沒有把信上的字再讀一次。" }
    ]
  },
  newying: {
    chapter: "第一章｜尋人",
    scene: "search",
    date: "同日・新營",
    text: "父親冒雨趕到新營，向阿貴的養父母報告消息。那晚他很晚才回到家。你們沒有新的線索，只能在客廳再一次為遠方的人禱告。",
    hotspots: ["bible"],
    choices: [
      { text: "等父親回來，再商量下一步。", next: "belongings" },
      { text: "把家裡的聯絡地址重新抄一遍。", next: "belongings" }
    ]
  },
  belongings: {
    chapter: "第一章｜留下的小皮包",
    scene: "search",
    date: "星期六・臺南",
    text: "你身體不舒服，在家休養。瘧疾研究所的謝先生特地來訪，詢問事情經過，並交還阿貴留下的小皮包。捧著熟悉的皮革，你仍不知道他被帶去了哪裡。",
    hotspots: ["satchel", "bible"],
    choices: [
      { text: "把皮包收好，讓父親繼續打聽。", next: "search" },
      { text: "先問清楚謝先生最後一次見到阿貴的地方。", next: "search", response: "謝先生只能說出他所知道的片段，沒有哪一段能帶你找到他。" }
    ]
  },
  search: {
    chapter: "第一章｜尋人",
    scene: "search",
    date: "星期一・鳳山",
    text: "連日失眠後，父親帶著一本聖經動身前往鳳山。透過教友和衛生局的人幫忙，他終於得知阿貴確實入獄，卻早已被押往臺北看守所。跑遍幾個地方，還是沒能見到人。",
    hotspots: ["bible", "satchel"],
    choices: [
      { text: "寫信託住在臺北的妹妹打聽消息。", next: "longWait" },
      { text: "先把他留下的小皮包收好，等父親回來再商量。", next: "longWait" }
    ]
  },
  longWait: {
    chapter: "第二章｜漫長的等候",
    scene: "prayer",
    date: "數月後・臺南",
    text: "星期三的家庭禱告成了日子的刻度。三個多月裡，看守所沒有消息。你想問他好不好，卻找不到可以寄出的地址，也不知道哪一句話能平安抵達。",
    hotspots: ["bible"],
    choices: [
      { text: "把每週的禱告都記在日記裡。", next: "firstLetter" },
      { text: "每天留意信差，等一封不知何時會來的信。", next: "firstLetter" }
    ]
  },
  firstLetter: {
    chapter: "第二章｜九月十六日",
    scene: "letter",
    date: "下午四點・臺南",
    text: "九月十六日下午，終於收到阿貴的第一封信。全家懸著的心稍稍放下：他還在，也記掛著家。你有好多話想說，最後決定先寫些能讓他安心的事。",
    hotspots: ["firstLetter"],
    choices: [
      { text: "寫信告訴他，家裡一切平安。", next: "wifeLetter" },
      { text: "把父親和妹妹的問候也一併寫進去。", next: "wifeLetter", response: "信裡多了每個人的名字。你希望他讀到時，能感覺家裡仍圍在他身旁。" }
    ]
  },
  wifeLetter: {
    chapter: "第二章｜隔著信紙",
    scene: "letter",
    date: "九月十九日・夜",
    text: "你告訴他全家都平安，盼他照顧身體，也盼他早日回來。其實你快要生產了，最想去臺北看他，卻只能把這句遺憾留在信裡。",
    hotspots: ["firstLetter"],
    choices: [
      { text: "把信寄出，祈禱他能收到。", next: "birth" },
      { text: "把信摺好，隔天再寄。", next: "birth" }
    ]
  },
  birth: {
    chapter: "第二章｜光兒",
    scene: "nursery",
    date: "入秋・臺南",
    text: "光兒出生了。孩子特別愛哭，也特別惹人疼。你常看著他出了神：他還沒見過父親，而你只能把父親的聲音留在每週寄來的信裡。",
    hotspots: ["cradle"],
    choices: [
      { text: "把孩子的名字和近況寫給阿貴。", next: "fatherLetter" },
      { text: "先抱著光兒，等他睡熟後再寫信。", next: "fatherLetter" }
    ]
  },
  fatherLetter: {
    chapter: "第二章｜寫給孩子",
    scene: "nursery",
    date: "十月・清晨",
    text: "阿貴在信裡向岳父問起光兒，寫下歉意，也叮嚀孩子聽家人的教導、平安長大。讀著那些字，你彷彿看見他在另一個房間裡，努力想像孩子睡著或哭鬧的樣子。",
    hotspots: ["cradle", "firstLetter"],
    choices: [
      { text: "把這封信留給光兒長大後讀。", next: "photo" },
      { text: "現在就輕聲讀給光兒聽。", next: "photo", response: "孩子聽不懂信裡的話，只在你停下時眨了眨眼。你把信收好，等他長大再說。" }
    ]
  },
  photo: {
    chapter: "第二章｜寄一張相片",
    scene: "photograph",
    date: "十一月・臺南",
    text: "光兒又長大一些，咿呀聲像有許多話。你把他的相片寄去臺北。阿貴回信說，他看了很久，想著孩子長大後的模樣，也盼他將來走進醫學的世界。",
    hotspots: ["photo"],
    choices: [
      { text: "把回信放在搖籃旁，陪光兒睡一會兒。", next: "winter" },
      { text: "把相片和信都收進抽屜。", next: "winter" }
    ]
  },
  winter: {
    chapter: "第二章｜冬衣與聖誕",
    scene: "winter",
    date: "十一月下旬・臺南",
    text: "天氣冷了，你和妹妹替阿貴整理幾件衣服。聖誕節快到，他在信裡提起光兒的禮物；你也盼著有一天能全家團聚。這星期的信還沒來，不知道衣服夠不夠暖。",
    hotspots: ["clothes", "bible"],
    choices: [
      { text: "把摺好的衣物交給郵差。", next: "knock" },
      { text: "再檢查一次衣物，確認沒有漏掉厚外套。", next: "knock" }
    ]
  },
  knock: {
    chapter: "第三章｜報紙",
    scene: "newspaper",
    date: "十一月二十九日・中午",
    text: "中午過後，熟識的友人急促敲門，手裡捏著一份被雨打皺的報紙。他說不出完整的話。你接過報紙，先聞到濕紙和油墨的味道，再看見阿貴的名字。",
    hotspots: ["newspaper"],
    choices: [
      { text: "自己把報紙上的消息讀完。", next: "execution" },
      { text: "請父親告訴你，報紙寫了什麼。", next: "execution" }
    ]
  },
  execution: {
    chapter: "第三章｜馬場町",
    scene: "newspaper",
    date: "十一月二十九日・臺南",
    text: "報紙寫著：阿貴已於前一日清晨在臺北馬場町遭到槍決。光兒在你懷裡哭起來，你這才發現自己一直屏住呼吸。那一天的聲音好像全被抽走，只剩孩子的哭聲和紙上的黑字。",
    hotspots: ["newspaper", "cradle"],
    choices: [
      { text: "陪父親和妹妹連夜北上。", next: "taipei" },
      { text: "先讓父親安排北上，你抱著光兒準備出發。", next: "taipei" }
    ]
  },
  taipei: {
    chapter: "第三章｜最後一面",
    scene: "train",
    date: "隔日・臺北",
    text: "火車一路向北。到了臺北，你們領回遺物，也確認了再沒有等信的可能。阿貴的聖經還在，裡面夾著你們的結婚照。你沒有帶光兒見過父親，照片成了他們唯一一起留下的影像。",
    hotspots: ["bible", "weddingPhoto"],
    choices: [
      { text: "把聖經和相片一起帶回臺南。", next: "homeAgain" },
      { text: "請父親替你收好相片，先抱緊光兒。", next: "homeAgain" }
    ]
  },
  homeAgain: {
    chapter: "尾聲｜安靜下來的家",
    scene: "archive",
    date: "數日後・臺南",
    text: "回到家，日子忽然空了。再也不必在星期二守著門口等信，也不必半夜寫信報平安。你抱著光兒坐在窗邊，翻出阿貴留下的最後幾封信。",
    hotspots: ["lastLetter", "diary", "cradle"],
    choices: [
      { text: "讀完最後一封信，再整理他的日記。", next: "archive" },
      { text: "先把每封家書依照日期排好。", next: "archive" }
    ]
  },
  archive: {
    chapter: "尾聲｜留給光兒",
    scene: "archive",
    date: "多年以後・家中",
    text: "你把家書、日記和寫給光兒的叮嚀一頁頁整理裝訂。這些文字不會替他回答所有問題，但能讓他知道：在那些分隔兩地的日子裡，父親一直記掛著他。",
    hotspots: ["diary", "lastLetter"],
    choices: [
      { text: "把冊子放進書櫃，等光兒長大。", next: "ending" },
      { text: "從第一頁開始，讀給光兒聽。", next: "ending" }
    ]
  },
  ending: {
    chapter: "家書裡的名字",
    scene: "archive",
    date: "故事暫告一段落",
    text: "信紙泛黃了，字跡卻還在。光兒終有一天會讀到這些日記，知道一個家如何在失去之後，仍用記憶把彼此連在一起。",
    hotspots: ["diary"],
    choices: [{ text: "重新翻開第一頁。", next: "bank" }]
  }
};

const sceneArt = document.querySelector("#sceneArt");
const hotspots = document.querySelector("#hotspots");
const chapter = document.querySelector("#chapter");
const locationLabel = document.querySelector("#location");
const narrative = document.querySelector("#narrative");
const narrationLabel = document.querySelector("#narrationLabel");
const choices = document.querySelector("#choices");
const objectCount = document.querySelector("#objectCount");
const objectDialog = document.querySelector("#objectDialog");
const objectTitle = document.querySelector("#objectTitle");
const objectPage = document.querySelector("#objectPage");
const pageCount = document.querySelector("#pageCount");
const pageBack = document.querySelector("#pageBack");
const pageForward = document.querySelector("#pageForward");
const dialogClose = document.querySelector("#dialogClose");
const tapHint = document.querySelector("#tapHint");

let currentNode = "bank";
let openItem = null;
let openPage = 0;
let lastHotspotId = "";
let currentResponse = "";
const readItems = new Set();

function render() {
  const node = nodes[currentNode];
  const scene = scenes[node.scene];
  chapter.textContent = node.chapter;
  locationLabel.textContent = node.date;
  narrative.textContent = currentResponse || node.text;
  narrationLabel.textContent = currentNode === "ending" ? "淑姿的日記・最後一頁" : "淑姿的日記";
  sceneArt.dataset.changing = "true";
  sceneArt.innerHTML = `<svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" role="presentation">${scene.art}${sceneDetails[node.scene] || ""}</svg>`;
  requestAnimationFrame(() => { sceneArt.dataset.changing = "false"; });

  hotspots.replaceChildren();
  (node.hotspots || []).forEach((itemId) => {
    const item = items[itemId];
    const point = scene.hotspots.find((hotspot) => hotspot.id === itemId);
    if (!point) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `hotspot${readItems.has(itemId) ? " hotspot-seen" : ""}`;
    button.dataset.itemId = itemId;
    button.style.left = `${point.x}%`;
    button.style.top = `${point.y}%`;
    button.innerHTML = `<span class="hotspot-icon" aria-hidden="true"></span><span class="hotspot-label"></span>`;
    button.querySelector(".hotspot-icon").textContent = point.icon;
    button.querySelector(".hotspot-label").textContent = point.label;
    button.setAttribute("aria-label", `查看${point.label}`);
    button.title = point.label;
    button.addEventListener("click", () => showItem(itemId));
    hotspots.append(button);
  });
  tapHint.hidden = !(node.hotspots && node.hotspots.length);
  objectCount.textContent = `讀過的物件 ${readItems.size}`;

  choices.replaceChildren();
  (node.choices || []).forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.innerHTML = `<span class="choice-number">${index + 1}</span><span class="choice-text"></span><span class="choice-arrow" aria-hidden="true">›</span>`;
    button.querySelector(".choice-text").textContent = choice.text;
    button.addEventListener("click", () => choose(choice));
    choices.append(button);
  });
}

function choose(choice) {
  currentResponse = choice.response || "";
  currentNode = choice.next;
  render();
  document.querySelector(".story-scroll").scrollTop = 0;
}

function showItem(itemId) {
  openItem = items[itemId];
  openPage = 0;
  lastHotspotId = itemId;
  readItems.add(itemId);
  render();
  updateItemDialog();
  objectDialog.showModal();
  dialogClose.focus();
}

function updateItemDialog() {
  const pages = openItem.pages;
  objectTitle.textContent = openItem.title;
  objectPage.textContent = pages[openPage];
  pageCount.textContent = `${openPage + 1} / ${pages.length}`;
  pageBack.disabled = openPage === 0;
  pageForward.disabled = openPage === pages.length - 1;
}

pageBack.addEventListener("click", () => {
  if (openPage === 0) return;
  openPage -= 1;
  updateItemDialog();
});
pageForward.addEventListener("click", () => {
  if (openPage >= openItem.pages.length - 1) return;
  openPage += 1;
  updateItemDialog();
});
dialogClose.addEventListener("click", () => objectDialog.close());
objectDialog.addEventListener("close", () => {
  document.querySelector(`.hotspot[data-item-id="${lastHotspotId}"]`)?.focus();
});
objectDialog.addEventListener("click", (event) => {
  if (event.target === objectDialog) objectDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (objectDialog.open || event.repeat) return;
  if (/^[1-3]$/.test(event.key)) {
    const choice = nodes[currentNode].choices?.[Number(event.key) - 1];
    if (choice) choose(choice);
  }
});

render();
