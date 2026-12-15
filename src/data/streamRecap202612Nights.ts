import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote, VIDEO_MATERIAL_NOTE } from "./streamRecapRules.ts";

export const night14: StreamRecap = {
  "id": "2026-12-14-night",
  "date": "2026-12-14",
  "dateLabel": "2026.12.14（月）",
  "theme": "夜のラジオ、ここからがスタート",
  "broadcastLabel": "21:30頃〜 約45分",
  "platformLabel": "SHOWROOM",
  "summary": "ファイナルまで支えてくれた人たちに、声で届けたありがとう。挑戦を続けながら自分の魅力も弱みも知っていきたいと話しました。",
  "highlights": [
    {
      "timestamp": "0:14:51",
      "title": "ここからがスタート",
      "body": "夢を叶えると決意を口にし、最後に「任せて、みんな」と呼びかけました。",
      "clip": {
        "src": "/media/live-clips/mily-b288-20261214-r02.mp4",
        "poster": "/media/live-clips/mily-b288-20261214-r02-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 8.9,
        "sourceTimestamp": "0:14:51"
      }
    },
    {
      "timestamp": "0:19:26",
      "title": "支えてくれたみんなへ",
      "body": "ファイナルに立てることは当たり前じゃない。ここまで連れてきてくれたみんなに、ありがとうと伝えました。",
      "clip": {
        "src": "/media/live-clips/mily-b288-20261214-r03.mp4",
        "poster": "/media/live-clips/mily-b288-20261214-r03-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 16.35,
        "sourceTimestamp": "0:19:26"
      }
    },
    {
      "timestamp": "0:37:50",
      "title": "自分をもっと知りたい",
      "body": "これからもいろんなことに挑戦して自分を試し、実力も魅力も弱みも知って成長したいと語りました。",
      "clip": {
        "src": "/media/live-clips/mily-b288-20261214-r04.mp4",
        "poster": "/media/live-clips/mily-b288-20261214-r04-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 22.55,
        "sourceTimestamp": "0:37:50"
      }
    }
  ],
  "goals": [],
  "ranking": [],
  "timeline": [
    {
      "timestamp": "0:14:51",
      "label": "ここからがスタート"
    },
    {
      "timestamp": "0:19:26",
      "label": "支えてくれたみんなへ"
    },
    {
      "timestamp": "0:37:50",
      "label": "自分をもっと知りたい"
    }
  ],
  "nextNote": "",
  "sourceLabel": "2026年12月14日 夜のSHOWROOMラジオ配信（オーナー提供録画・抜粋の原音確認）",
  "verifiedAt": "2026-12-15",
  transcriptionNote: buildTranscriptionNote({
    material: VIDEO_MATERIAL_NOTE,
    stills: "静止画は配信用の見出しです。ラジオ配信の音声に添えています。",
    publishedClips: true,
    extra: "掲載した抜粋とその前後の音声を確認しました。",
  }),
};

export const night13: StreamRecap = {
  "id": "2026-12-13-night",
  "date": "2026-12-13",
  "dateLabel": "2026.12.13（日）",
  "theme": "夜の配信、ステージから見た景色",
  "broadcastLabel": "23:40頃〜 約39分",
  "platformLabel": "SHOWROOM",
  "summary": "表彰式のステージから見えたペンライトとみんなの表情。みりぃが客席の景色を振り返り、応援への感謝を伝えました。配信を通じて出会った人たちの話も。",
  "highlights": [
    {
      "timestamp": "0:06:54",
      "title": "表彰式を終えて",
      "body": "手を合わせ、深くおじぎをして応援に感謝。表彰式を終えて帰ってきたと報告し、楽しかったと笑顔で振り返りました。",
      "clip": {
        "src": "/media/live-clips/mily-b287-20261213-n01.mp4",
        "poster": "/media/live-clips/mily-b287-20261213-n01-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 13.9,
        "sourceTimestamp": "0:06:54"
      }
    },
    {
      "timestamp": "0:07:34",
      "title": "配信で出会えた人たち",
      "body": "やさしい配信者にこんなに出会えるとは思わなかったそう。ミスサーに挑戦し、配信を始めてよかったと話しました。",
      "clip": {
        "src": "/media/live-clips/mily-b287-20261213-n02.mp4",
        "poster": "/media/live-clips/mily-b287-20261213-n02-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 13.85,
        "sourceTimestamp": "0:07:34"
      }
    },
    {
      "timestamp": "0:13:36",
      "title": "ステージから見た景色",
      "body": "客席のペンライトだけでなく、みんなの表情まで見えたそうです。その景色を見せてくれた人たちにお礼を伝えました。",
      "clip": {
        "src": "/media/live-clips/mily-b287-20261213-n03.mp4",
        "poster": "/media/live-clips/mily-b287-20261213-n03-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 39.7,
        "sourceTimestamp": "0:13:36"
      }
    },
    {
      "timestamp": "0:38:54",
      "title": "おつみりのあとに",
      "body": "手を振っておやすみの挨拶。最後にもう一度、配信に来てくれた人たちへ感謝を伝えました。",
      "clip": {
        "src": "/media/live-clips/mily-b287-20261213-n04.mp4",
        "poster": "/media/live-clips/mily-b287-20261213-n04-poster.jpg",
        "width": 640,
        "height": 360,
        "durationSeconds": 16.8,
        "sourceTimestamp": "0:38:54"
      }
    }
  ],
  "goals": [],
  "ranking": [],
  "timeline": [
    {
      "timestamp": "0:06:54",
      "label": "表彰式を終えて"
    },
    {
      "timestamp": "0:07:34",
      "label": "配信で出会えた人たち"
    },
    {
      "timestamp": "0:13:36",
      "label": "ステージから見た景色"
    },
    {
      "timestamp": "0:38:54",
      "label": "おつみりのあとに"
    }
  ],
  "nextNote": "配信時点では、翌日21時30分からの配信を案内していました。",
  "sourceLabel": "2026年12月13日 夜のSHOWROOM配信（オーナー提供録画・抜粋の原音確認）",
  "verifiedAt": "2026-12-15",
  transcriptionNote: buildTranscriptionNote({
    material: VIDEO_MATERIAL_NOTE,
    stills: "表紙の静止画は同じ配信の映像から選びました。",
    publishedClips: true,
    extra: "掲載した抜粋とその前後の音声を確認しました。",
  }),
};
