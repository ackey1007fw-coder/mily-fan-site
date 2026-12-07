/**
 * SHOWROOM rooms みりぃ introduced in her fan room on 2026-12-07.
 * Names and grouping are kept in her posting order. Do not invent profiles.
 */
export const INTRODUCED_ROOMS_POSTED_ON = "2026-12-07" as const;
export const INTRODUCED_ROOMS_ROUTE = "/activities/live/rooms/" as const;
export const INTRODUCED_ROOMS_PAGE_TITLE = "みりぃが紹介した配信仲間のルーム集";
export const INTRODUCED_ROOMS_CONTEXT_NOTE =
  "2026年12月7日、ミスサークル2026終了後に みりぃ が紹介したルーム";
export const INTRODUCED_ROOMS_ORDER_NOTE = "※順不同";

export type IntroducedRoom = {
  id: string;
  name: string;
  url: string;
};

export type IntroducedRoomCategory = {
  id: string;
  heading: string;
  rooms: IntroducedRoom[];
};

export const introducedRoomsIntro = [
  "下記に貼るのは大好きな配信仲間のリンクです🔗🩵🫧",
  "夢を追って頑張る下記の配信者に背中を押される日々でした。",
  "こんな配信者になりたい！見ていて楽しい！そんな配信ばかりです。",
  "たくさんの出会いに感謝💐✨",
  "私をたくさん応援してくれた素敵な方々なので、フォローして配信覗きに行ってください☺️",
  "私はこれからも彼ら彼女らを応援し続けます🎉✨",
  "それと同時に、私も頑張りますC(ò_óˇ)🔥",
] as const;

export const introducedRoomsClosing = [
  "以上‼️ たーくさんごめんね🤣🙏🏻",
  "実はこんなにもたくさんのルームに支えられてきたのです🥲💖",
  "みりぃルームを自ら見つけてくれたあなたも、別ルームから私をフォローして足を運んでくれたことがきっかけのあなたも本当に私の大切な存在です (˶'ᵕ'˶)♡",
  "これからもどうぞよろしくお願いいたします‼️",
  "※順不同です",
] as const;

export const introducedRoomCategories: IntroducedRoomCategory[] = [
  {
    id: "miss-circle-peers",
    heading: "ミスサー仲間",
    rooms: [
      { id: "showroom-571815", name: "応援大感謝‼️一ノ瀬せりな", url: "https://www.showroom-live.com/room/profile?room_id=571815" },
      { id: "showroom-576527", name: "神崎京華 #ミスサークル2026", url: "https://www.showroom-live.com/room/profile?room_id=576527" },
      { id: "showroom-573236", name: "新アバ配布中🙌🏻上地花🌻💖#ミスサークル2026", url: "https://www.showroom-live.com/room/profile?room_id=573236" },
      { id: "showroom-573239", name: "セミありがとう🌷 大西美羽那🪽👋#ミスサー2026", url: "https://www.showroom-live.com/room/profile?room_id=573239" },
      { id: "showroom-574741", name: "大沢美里愛 #ミスサー", url: "https://www.showroom-live.com/room/profile?room_id=574741" },
      { id: "showroom-574762", name: "10/29〜セミガチ‼️新明ハルカ🍓🎶#ミスサー2026", url: "https://www.showroom-live.com/room/profile?room_id=574762" },
      { id: "showroom-571851", name: "セミありがとう🫶高乘美空🍈🍑", url: "https://www.showroom-live.com/room/profile?room_id=571851" },
      { id: "showroom-573230", name: "キラ星激求‼️ガチ🔥大坪咲月🌙👑 #ミスサークル", url: "https://www.showroom-live.com/room/profile?room_id=573230" },
      { id: "showroom-574705", name: "ミスサー最終枠🔥😭赤平知優🎣☀️ #ミスサー2026", url: "https://www.showroom-live.com/room/profile?room_id=574705" },
      { id: "showroom-573255", name: "応援大感謝✨赤松愛莉👠🕯️ #ミスサークル2026", url: "https://www.showroom-live.com/room/profile?room_id=573255" },
      { id: "showroom-574752", name: "🆘キラ星大ピンチお願い😭大原奈弓🐙🌻🐬#ミスサークル2026", url: "https://www.showroom-live.com/room/profile?room_id=574752" },
      { id: "showroom-575457", name: "ガチ最終日❤️🔥キラ星感謝🥲🌻川さりら🌻💛#ミスサー2026", url: "https://www.showroom-live.com/room/profile?room_id=575457" },
      { id: "showroom-571774", name: "超ガチ最終日🔥辻本祐佳🪞🌙#ミスサークル2026", url: "https://www.showroom-live.com/room/profile?room_id=571774" },
    ],
  },
  {
    id: "fresh-campaign",
    heading: "フレキャン",
    rooms: [
      { id: "showroom-573246", name: "超ガチ‼️星見ゆめ(ほしみゆめ) #フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=573246" },
      { id: "showroom-571832", name: "太田徠未(くるみ)❤️🖤#フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=571832" },
      { id: "showroom-574783", name: "投票お願いします🥺💞熊谷心々菜🐻🥥#フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=574783" },
      { id: "showroom-573222", name: "須永伊紅(すながいく)🌻✨#フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=573222" },
      { id: "showroom-573263", name: "天宮あみ🍰⛩️ #フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=573263" },
      { id: "showroom-571782", name: "田中凛音🪄🎀 #フレキャン2026", url: "https://www.showroom-live.com/room/profile?room_id=571782" },
    ],
  },
  {
    id: "talent",
    heading: "タレント枠",
    rooms: [
      { id: "showroom-547860", name: "3️⃣🍊抽選願🥺潜り中　ニュージーランドなう🐏🇳🇿みかぽん", url: "https://www.showroom-live.com/room/profile?room_id=547860" },
      { id: "showroom-572679", name: "新アバ配布‼️12/14〜ガチイベ予定‼️さあや🎟️💝", url: "https://www.showroom-live.com/room/profile?room_id=572679" },
      { id: "showroom-573212", name: "12/7~クロワッサン🥐ガチイベよしの《愛乃》🧡🍍", url: "https://www.showroom-live.com/room/profile?room_id=573212" },
      { id: "showroom-567083", name: "木村虎童（こどー）🐯🎬🇯🇵×🎤@39回ジュノン挑戦中！", url: "https://www.showroom-live.com/room/profile?room_id=567083" },
      { id: "showroom-572765", name: "みつな🍯🌷　12/14〜静岡TGC 超ガチ❤️🔥", url: "https://www.showroom-live.com/room/profile?room_id=572765" },
      { id: "showroom-565053", name: "フォロー待ってます🫶まゆの🎀🐰 iito1st", url: "https://www.showroom-live.com/room/profile?room_id=565053" },
      { id: "showroom-579945", name: "ayumi💐💜ガチイベ中❤️🔥声優🗣️", url: "https://www.showroom-live.com/room/profile?room_id=579945" },
      { id: "showroom-342395", name: "ヒロシ君SHOWROOM", url: "https://www.showroom-live.com/room/profile?room_id=342395" },
    ],
  },
  {
    id: "announcer",
    heading: "アナウンサー枠",
    rooms: [
      { id: "showroom-536690", name: "レモン畑🍋レインボークリスタルくま配布中ゆるイベだよーみんな", url: "https://www.showroom-live.com/room/profile?room_id=536690" },
      { id: "showroom-575800", name: "但馬彩愛🎤", url: "https://www.showroom-live.com/room/profile?room_id=575800" },
      { id: "showroom-271546", name: "🐴うまみそ(まいか)の憩いの場🦑", url: "https://www.showroom-live.com/room/profile?room_id=271546" },
      { id: "showroom-58980", name: "まこじぃのまこちゃんねる！", url: "https://www.showroom-live.com/room/profile?room_id=58980" },
    ],
  },
  {
    id: "model",
    heading: "モデル枠",
    rooms: [
      { id: "showroom-577647", name: "超絶ガチ❤️🔥ことみ🐰💖", url: "https://www.showroom-live.com/room/profile?room_id=577647" },
      { id: "showroom-574565", name: "きほ🫧🌿 12/7〜京都愛和服ガチイベ目標対1位🥇", url: "https://www.showroom-live.com/room/profile?room_id=574565" },
      { id: "showroom-574701", name: "12/14〜ガチイベ❤️🔥はる🌿🌟/iito2ndモデル", url: "https://www.showroom-live.com/room/profile?room_id=574701" },
      { id: "showroom-552488", name: "ゆめ🌻🩵 クッキーイベ🍪", url: "https://www.showroom-live.com/room/profile?room_id=552488" },
      { id: "showroom-575595", name: "心音💛🎵ウエミュー決勝", url: "https://www.showroom-live.com/room/profile?room_id=575595" },
      { id: "showroom-486990", name: "かとっちルーム（仮）", url: "https://www.showroom-live.com/room/profile?room_id=486990" },
    ],
  },
  {
    id: "comedian",
    heading: "芸人枠",
    rooms: [
      { id: "showroom-175262", name: "あつこの知らない世界", url: "https://www.showroom-live.com/room/profile?room_id=175262" },
      { id: "showroom-571437", name: "増田ひまわりのしゃべくっKING", url: "https://www.showroom-live.com/room/profile?room_id=571437" },
      { id: "showroom-175172", name: "鈴本ちえのルーム", url: "https://www.showroom-live.com/room/profile?room_id=175172" },
      { id: "showroom-505939", name: "楽しく愉快で皆さんと癒しを届けたい目標は1000日", url: "https://www.showroom-live.com/room/profile?room_id=505939" },
    ],
  },
  {
    id: "idol",
    heading: "アイドル枠",
    rooms: [
      { id: "showroom-568513", name: "石上暉亜羅 Kiara's Garden🫖🕊️", url: "https://www.showroom-live.com/room/profile?room_id=568513" },
      { id: "showroom-571950", name: "高前七菜🦙", url: "https://www.showroom-live.com/room/profile?room_id=571950" },
      { id: "showroom-572471", name: "KyoKoのボンジュールーム🐰🍓", url: "https://www.showroom-live.com/room/profile?room_id=572471" },
    ],
  },
  {
    id: "liver",
    heading: "ライバー枠",
    rooms: [
      { id: "showroom-238916", name: "しばらくゆるイベ❣️おひよ湯room321inc", url: "https://www.showroom-live.com/room/profile?room_id=238916" },
      { id: "showroom-363327", name: "🌈🏰ポムポムもとおりワールド🌈", url: "https://www.showroom-live.com/room/profile?room_id=363327" },
      { id: "showroom-482758", name: "アプカミ準決勝❤️🔥Rina🧚♀️🫧", url: "https://www.showroom-live.com/room/profile?room_id=482758" },
      { id: "showroom-580224", name: "Sophiaのへや.⋆𝜗𝜚", url: "https://www.showroom-live.com/room/profile?room_id=580224" },
      { id: "showroom-198821", name: "うどんや＃フレキャン2026・ミスサークル2026データ", url: "https://www.showroom-live.com/room/profile?room_id=198821" },
    ],
  },
  {
    id: "music",
    heading: "ミュージック枠",
    rooms: [
      { id: "showroom-582688", name: "新！尾花史温🧡♨️", url: "https://www.showroom-live.com/room/profile?room_id=582688" },
      { id: "showroom-109132", name: "最新アバ配布中 ライブハウス ∞444🍀 by MAINN", url: "https://www.showroom-live.com/room/profile?room_id=109132" },
      { id: "showroom-340012", name: "鹿児島出身千葉東京から配信🎤ジャンク浦島🐢🏝️の部屋", url: "https://www.showroom-live.com/room/profile?room_id=340012" },
    ],
  },
  {
    id: "creator",
    heading: "クリエイター枠",
    rooms: [
      { id: "showroom-427607", name: "👀ぴか🪭ROCK恩🪢縁結びの🪢架け橋🌈ᵕ̈部屋🪭", url: "https://www.showroom-live.com/room/profile?room_id=427607" },
      { id: "showroom-570245", name: "那丘-SHOWROOMお役立ち情報", url: "https://www.showroom-live.com/room/profile?room_id=570245" },
    ],
  },
  {
    id: "actor",
    heading: "俳優枠",
    rooms: [
      { id: "showroom-581740", name: "栄田悠真（さかえだゆうま）🐬⚾🩵JUNON応援ありがとう", url: "https://www.showroom-live.com/room/profile?room_id=581740" },
      { id: "showroom-375720", name: "まっちゃんのまったり癒しをお届け✨", url: "https://www.showroom-live.com/room/profile?room_id=375720" },
      { id: "showroom-569335", name: "五十君和真", url: "https://www.showroom-live.com/room/profile?room_id=569335" },
      { id: "showroom-572273", name: "白羽 由奈_gio by seju", url: "https://www.showroom-live.com/room/profile?room_id=572273" },
      { id: "showroom-347571", name: "11月舞台👹秋田の優花子(ゆかこ)🌾", url: "https://www.showroom-live.com/room/profile?room_id=347571" },
    ],
  },
];

export function introducedRoomCount(categories = introducedRoomCategories): number {
  return categories.reduce((total, category) => total + category.rooms.length, 0);
}
