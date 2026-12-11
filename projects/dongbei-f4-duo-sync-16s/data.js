window.registerProject({
  "id": "dongbei-f4-duo-sync-16s",
  "title": "东北F4｜图3图4双人替换｜音画同步版",
  "subtitle": "金泰 Seedance 2.5 生成基底 · 人脸修正 · 原片音乐同步重剪",
  "logline": "以原片双人表演为动作参考，用指定两人重拍画面，再修正人物面部、角色造型与原片音乐的时间关系。",
  "date": "2026-11-02",
  "tags": [
    "jeaess",
    "角色替换",
    "Seedance 2.5",
    "人脸修正",
    "音画同步",
    "16:9",
    "画布 385"
  ],
  "model": "Seedance 2.5 + 后期修正",
  "modelShort": "Seedance 2.5 + 后期修正",
  "poster": "media/img-2df039bea0671482ca40.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-f4-duo-sync-16s--f11f9fd878ce31ebbfd3.mp4",
    "duration": 16.466
  },
  "meta": {
    "shots": 1,
    "generated": 1,
    "durationSec": 17,
    "resolution": "1280×720",
    "fps": "30",
    "aspect": "16:9",
    "style": ""
  },
  "synopsis": [],
  "concept": {},
  "pipeline": [],
  "props": [],
  "docs": [],
  "sequences": [
    {
      "title": "全片",
      "sceneTag": "",
      "shots": [
        "S01"
      ]
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "新版双人造型生成基底",
      "start": 0,
      "duration": 17,
      "framing": "",
      "camera": "",
      "lighting": "",
      "cast": [],
      "sceneTag": "",
      "action": "@LC音色_角色一",
      "picture": "",
      "dialogue": [],
      "dialogueText": "",
      "sound": "",
      "notes": "",
      "firstFramePrompt": "",
      "prompt": "@LC音色_角色一\n【参考图身份与定妆】参考图1为画面右侧青年（用户图3）的新版定妆照：短黑发完整露出，无帽；深森林绿短工装夹克，有拉链与两个方形前袋；米白圆领T恤、沙色直筒裤、白球鞋。参考图2为画面左侧中年男子（用户图4）的新版定妆照：自然微卷短黑发、细金属框眼镜；焦糖棕V领针织开衫、三颗深色纽扣、浅蓝衬衫、深灰裤、棕皮鞋，无帽无领带。参考图3只用于双人左右站位、同一白色摄影棚、白桌、便携电子琴和银色笔记本电脑，以及上述两套服装的开场构图。人物面容依据前两张定妆照，整片保持同一张脸、发型、眼镜、衣服颜色和细节，不交换身份或服装。\n【表演与镜头】写实真人喜剧音乐短片，16:9，17秒，同一白色无影棚。0–2秒：画面右侧青年指向琴键，对左侧搭档自然说“就这，你试试。”；2–7.4秒：左侧中年人弹便携电子琴，右侧青年看着他打节拍；7.4–11.4秒：右侧青年靠近镜头，做自然滑稽但不变脸的微表情，左侧搭档始终在原位；11.4–16.4秒：节奏变满，青年退后在白色空间轻快跑跳、转身，左侧搭档从画面退出；16.4–17秒：青年站稳收势，便于按原片时长裁切。镜头从双人中景到青年近景再到全身宽景，动作连贯，每个镜头两人面容、眼镜、衣服绝对一致。眼镜只在左侧中年人脸上。只出现两人，无复制人影、幽灵影像、换脸、服装漂移。\n【声音和画面洁净度】最终会后期放回原视频完整音乐，请生成阶段不要另作背景音乐；角色一音色参照LC音频，只说上面一句台词，不念参考音频中的数数内容。不添加旁白、字幕、标题、文字、logo或水印。",
      "refs": [
        {
          "label": "上传参考图",
          "src": "media/img-4cf98f87b23a3f378577.webp"
        },
        {
          "label": "上传参考图",
          "src": "media/img-641b20afa83d869a04fd.webp"
        },
        {
          "label": "上传参考图",
          "src": "media/img-c0f0d8a03bf8bed61af3.webp"
        }
      ],
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-f4-duo-sync-16s--47523cd291f8d07882cd.mp4",
      "thumb": "media/img-2df039bea0671482ca40.jpg",
      "model": "seedance2.5",
      "params": "17s · seedance2.5 · jimeng_multimodal2video",
      "status": "已生成",
      "alts": [],
      "take": "视频生成 #4"
    }
  ],
  "generation": {
    "model": "Seedance 2.5 + 后期修正",
    "params": [
      {
        "k": "画布",
        "v": "AI Video Canvas #385：1 个视频节点 / 0 个参考节点 / 0 条连线"
      }
    ],
    "notes": []
  },
  "deliverables": [
    {
      "name": "音画同步终版",
      "note": "16.466 秒 · 人脸修正与原音乐同步重剪 · 用户审片待确认",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-f4-duo-sync-16s--f11f9fd878ce31ebbfd3.mp4"
    },
    {
      "name": "Seedance 2.5 生成基底",
      "note": "画布 385 视频生成 #4 · 17 秒 · 后期前",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-f4-duo-sync-16s--47523cd291f8d07882cd.mp4"
    },
    {
      "name": "角色一新版造型卡",
      "note": "图 3 人物 · 森林绿夹克",
      "src": "media/img-d8018ad1d8a817471ba7.webp"
    },
    {
      "name": "角色二新版造型卡",
      "note": "图 4 人物 · 焦糖开衫",
      "src": "media/img-1c9f42bcf96ecd2a49c4.webp"
    },
    {
      "name": "原视频参考",
      "note": "画布素材节点 · 本地副本",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-f4-duo-sync-16s--51d94193800bad5d51ce.mp4"
    },
    {
      "name": "金泰画布 385",
      "note": "原始生成节点与提示词",
      "src": ""
    }
  ]
});
