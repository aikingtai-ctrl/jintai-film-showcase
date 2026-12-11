window.registerProject({
  "id": "wdd-london-comedy-v41-51s",
  "title": "武丹丹｜伦敦街头喜剧｜V4.1 小脸稳态锁",
  "subtitle": "2026-11-26 · V4.1 · 已验收本地终版",
  "logline": "替代站内旧 V3；V4 全 11 镜重铸，V4.1 增加稳态小脸身份锁和 S10 落井动作修复，原音乐及拟音保留。",
  "date": "2026-11-26",
  "tags": [
    "V4.1",
    "已生成",
    "终版归档",
    "4:3",
    "MDMZ SAM 3.1"
  ],
  "model": "MDMZ SAM 3.1 + MiniMax H3 Character Swap / FaceFusion",
  "modelShort": "MDMZ SAM 3.1",
  "poster": "media/img-cca7be3c5c3905531b2e.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-london-comedy-v41-51s--51503c51a38afb09ddc7.mp4",
    "duration": 50.581,
    "width": 1288,
    "height": 960,
    "fps": "24/1"
  },
  "meta": {
    "shots": 11,
    "generated": 11,
    "durationSec": 50.581,
    "resolution": "1288×960",
    "fps": "24/1",
    "aspect": "4:3",
    "style": "替代站内旧 V3；V4 全 11 镜重铸，V4.1 增加稳态小脸身份锁和 S10 落井动作修复，原音乐及拟音保留。"
  },
  "synopsis": [
    "替代站内旧 V3；V4 全 11 镜重铸，V4.1 增加稳态小脸身份锁和 S10 落井动作修复，原音乐及拟音保留。",
    "V4 基底逐镜提示词和 seed 来自源脚本；V4.1 对小脸做后期精修，S10 另用 Viggle 镜段重拍。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "V4 基底逐镜提示词和 seed 来自源脚本；V4.1 对小脸做后期精修，S10 另用 Viggle 镜段重拍。"
    },
    {
      "stage": "成片与验收",
      "tool": "MDMZ SAM 3.1 + MiniMax H3 Character Swap / FaceFusion",
      "note": "V4.1 终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "QA01_V41_全11镜16帧对比表",
      "image": "media/img-4218a7e85a6e60e92660.webp",
      "desc": "V4.1 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA02",
      "name": "QA03_V41_全11镜77帧核验",
      "image": "media/img-085174a5fa976c320f93.webp",
      "desc": "V4.1 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA03",
      "name": "QA04_V41_小脸与伞动作3倍特写",
      "image": "media/img-4ed0f63e89c3f34e3104.jpg",
      "desc": "V4.1 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "S01 · 伦敦街头 V4.1",
      "start": 0,
      "end": 3.125,
      "duration": 3.125,
      "framing": "生成镜段/接力窗",
      "action": "S01 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Rear-view shot on rainy stone sidewalk; replace ONLY the woman on the RIGHT walking away past the open manhole holding white coffee cup in right hand and closed black umbrella in left hand; keep the person wearing a red scarf walking on the left untouched.",
      "seed": 64010,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-ed129e45a94b17b70239.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S02",
      "title": "S02 · 伦敦街头 V4.1",
      "start": 3.125,
      "end": 8.125,
      "duration": 5,
      "framing": "生成镜段/接力窗",
      "action": "S02 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Colonnade cab stand; preserve black London taxi, businessman tugging red tie, closed umbrella raising/lowering physics, and pedestrians untouched.",
      "seed": 64020,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-865954de1b7f4b9b3910.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S03",
      "title": "S03 · 伦敦街头 V4.1",
      "start": 8.125,
      "end": 13.083333,
      "duration": 4.958333,
      "framing": "生成镜段/接力窗",
      "action": "S03 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Narrow brown brick alley with puddles; keep her boots firmly planted on the damp stone alley, crisp sharp facial features even from mid/far distance, white coffee cup, and falling white bedsheet + man waving from upper-left window untouched.",
      "seed": 64030,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-fd684e319b64afd1df37.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S04",
      "title": "S04 · 伦敦街头 V4.1",
      "start": 13.083333,
      "end": 18.166667,
      "duration": 5.083333,
      "framing": "生成镜段/接力窗",
      "action": "S04 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Dark red-brick vaulted tunnel; replace ONLY the woman walking right-to-left holding white coffee cup in one hand and tightly gripping closed black umbrella shaft in the other to flick a giant pizza slice into the silver metal trash can while a brown rat watches beside the can.",
      "seed": 64040,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-7e2ac8fe6b2755c8fa55.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S05",
      "title": "S05 · 伦敦街头 V4.1",
      "start": 18.166667,
      "end": 23.125,
      "duration": 4.958333,
      "framing": "生成镜段/接力窗",
      "action": "S05 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Outdoor basketball court green iron fence; boots grounded firmly on wet sidewalk without floating, sharp clear face, holding white coffee cup and raising her closed black umbrella vertically to balance/block the falling basketball; keep boys behind fence untouched.",
      "seed": 64050,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-04fe8873ec8bbc29c839.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S06",
      "title": "S06 · 伦敦街头 V4.1",
      "start": 23.125,
      "end": 28.166667,
      "duration": 5.041667,
      "framing": "生成镜段/接力窗",
      "action": "S06 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Pink Notting Hill house sidewalk; stand firmly under the large OPEN black overhead umbrella shielding from watering can splash from window above, holding white coffee cup; keep the bearded man holding paper bag on the left and elderly woman at upper window 100% untouched.",
      "seed": 64060,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-a99007ec918af348d4f0.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S07",
      "title": "S07 · 伦敦街头 V4.1",
      "start": 28.166667,
      "end": 33.166667,
      "duration": 5,
      "framing": "生成镜段/接力窗",
      "action": "S07 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Brick street with silver-white van opening rear doors spilling cardboard boxes and oranges; grounded sidewalk boots and phone gesture.",
      "seed": 64070,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-77e7305439b5435c6844.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S08",
      "title": "S08 · 伦敦街头 V4.1",
      "start": 33.166667,
      "end": 39.166667,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S08 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Waist-up side profile on left tapping the street painter's Tower Bridge canvas easel with her umbrella tip and sipping coffee; keep the male painter on the right and Tower Bridge painting untouched.",
      "seed": 64080,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-59fca297a6321fbdfec9.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S09",
      "title": "S09 · 伦敦街头 V4.1",
      "start": 39.166667,
      "end": 44.166667,
      "duration": 5,
      "framing": "生成镜段/接力窗",
      "action": "S09 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. ONLY the passing headless adult woman's coat, legs, lowered closed umbrella, and coffee cup walking quickly right-to-left behind the little girl in bright red coat near stone fountain balustrade; by 1.8 seconds she exits completely off the left edge leaving ONLY the little girl standing alone — NEVER invent or place any woman in the center of the frame, and keep the red-coat child 100% untouched.",
      "seed": 64090,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-e4002cdb15e0e05816db.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S10",
      "title": "S10 · 伦敦街头 V4.1",
      "start": 44.166667,
      "end": 50.208333,
      "duration": 6.041667,
      "framing": "生成镜段/接力窗",
      "action": "S10 · 伦敦街头 V4.1",
      "prompt": "subject_definitions:\n<Video 1> is the source 4:3 overcast London Parliament Square clip showing a woman falling straight down into an open dark street manhole.\n<Picture 1> is frame 0 showing <Subject 1>, the 40-year-old East Asian woman in warm caramel-camel belted coat, black turtleneck, slim black trousers, black Chelsea boots, and shoulder-length wavy jet-black hair holding a coffee cup and closed black umbrella.\n<Picture 2> is frame 26 showing the empty wet manhole after she has disappeared underground leaving only her closed black umbrella resting across the rim.\n\nsummary:\n[video editing + rapid downward manhole fall] <Subject 1> from <Picture 1> steps over the open manhole and drops vertically straight down into the dark manhole following <Video 1> pixel-for-pixel in natural overcast Big Ben daylight, leaving only her closed black umbrella on the rim matching <Picture 2>.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Preserve 100% of Big Ben, Houses of Parliament, wet stone pavement, red bus, distant pedestrians, and exact downward falling timing/physics and umbrella resting pose.\n- <Picture 1> (appears at [Shot 1]): keyframe 0 locking <Subject 1>'s camel coat, jet-black wavy hair, black trousers, boots, and white coffee cup.\n- <Picture 2> (appears at frame 26): keyframe 26 locking the empty manhole with closed black umbrella across the rim.\n\ndetailed_description:\nRealistic British overcast comedy shot matching <Video 1> motion.\n[Shot 1] {00:00.000 - 00:01.200s} At 0.000s <Subject 1> in caramel coat and dark hair steps over the manhole edge; from 0.250s to 0.900s she plunges vertically straight down into the dark manhole in natural downward motion blur matching <Video 1>, vanishing completely underground by 1.000s while leaving only her closed black umbrella across the manhole rim through 00:03.750s.\n\nvisual_rendering_style:\nCool overcast London daylight, muted contrast, natural shadows, 100% identical camera framing to <Video 1>.\n\naudio_style:\nSilent ambient pass-through.",
      "seed": 64109,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-822a847a6e6f7ec4ade3.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    },
    {
      "id": "S11",
      "title": "S11 · 伦敦街头 V4.1",
      "start": 50.208333,
      "end": 50.416667,
      "duration": 0.208334,
      "framing": "生成镜段/接力窗",
      "action": "S11 · 伦敦街头 V4.1",
      "prompt": "Use <Video_1> as the master scene and performance. Replace ONLY the masked subject in <Video_1> with the 40-year-old East Asian woman from <Picture_1>, wearing shoulder-length soft-wavy jet-black hair, warm caramel-camel double-breasted belted long wool-cashmere coat, black knit turtleneck, slim black trousers, and grounded black leather Chelsea boots. Calm unsmiling deadpan British comedy demeanor, never smiling. Strictly preserve cool-grey overcast London daylight exposure, subdued natural skin luminance, damp pavement contact shadows, and keep ALL other people, props, and camera perspective from <Video_1> 100% untouched. Closing rear-view walk away down overcast wet London street holding white coffee cup and closed black umbrella in left hand.",
      "seed": 64110,
      "sourceMode": "v4_generated_v41_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-5ca74dde9684299e43f6.jpg",
      "refs": [
        {
          "label": "QA01_V41_全11镜16帧对比表",
          "src": "media/img-4218a7e85a6e60e92660.webp"
        }
      ]
    }
  ],
  "generation": {
    "model": "MDMZ SAM 3.1 + MiniMax H3 Character Swap / FaceFusion",
    "params": [
      {
        "k": "终版规格",
        "v": "1288×960 · 24/1 · 50.581s"
      },
      {
        "k": "版本",
        "v": "V4.1"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "逐镜 prompt 为源脚本函数和源计划重建的文本，不等同于平台提交日志逐字存证。",
      "替代站内旧 V3；V4 全 11 镜重铸，V4.1 增加稳态小脸身份锁和 S10 落井动作修复，原音乐及拟音保留。",
      "封装总时长 50.581s，视频轨实际 50.417s；镜段缩略图与时间边界以视频轨为准。"
    ]
  },
  "deliverables": [
    {
      "name": "武丹丹_伦敦街头喜剧_现代英伦高定造型_全3DViggleH3_V2终版_24fps.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-london-comedy-v41-51s--51503c51a38afb09ddc7.mp4",
      "note": "V4.1 终版 · 50.581s"
    }
  ]
});
