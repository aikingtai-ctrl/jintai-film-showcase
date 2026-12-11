window.registerProject({
  "id": "last-ferry-rainy-night-60s",
  "title": "雨夜最后一班渡轮｜FeiHou v8 连续故事",
  "subtitle": "2026-12-02 · 终版 · 已验收本地终版",
  "logline": "雨夜密电、加密盒与最后渡轮构成 60 秒十镜连续故事；四句对白配中文字幕和整轨配乐。",
  "date": "2026-12-02",
  "tags": [
    "终版",
    "已生成",
    "终版归档",
    "16:9",
    "MiniMax H3 FeiHou v8"
  ],
  "model": "MiniMax H3 FeiHou v8 + ACE-Step 1.5 XL",
  "modelShort": "MiniMax H3 FeiHou v8",
  "poster": "media/img-017cfe98a3491f241091.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--839a1199beeee9694f87.mp4",
    "duration": 60,
    "width": 1312,
    "height": 736,
    "fps": "24/1"
  },
  "meta": {
    "shots": 10,
    "generated": 10,
    "durationSec": 60,
    "resolution": "1312×736",
    "fps": "24/1",
    "aspect": "16:9",
    "style": "雨夜密电、加密盒与最后渡轮构成 60 秒十镜连续故事；四句对白配中文字幕和整轨配乐。"
  },
  "synopsis": [
    "雨夜密电、加密盒与最后渡轮构成 60 秒十镜连续故事；四句对白配中文字幕和整轨配乐。",
    "十镜的完整提示词与 seed 来自原始 storyboard.json；源镜头和最终混音字幕母带分别归档。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "十镜的完整提示词与 seed 来自原始 storyboard.json；源镜头和最终混音字幕母带分别归档。"
    },
    {
      "stage": "成片与验收",
      "tool": "MiniMax H3 FeiHou v8 + ACE-Step 1.5 XL",
      "note": "终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "final_master_10frames",
      "image": "media/img-8f7cdc709650b5639653.webp",
      "desc": "终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA02",
      "name": "qc_shots_01_05",
      "image": "media/img-0a6c869987674eaacc40.webp",
      "desc": "终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA03",
      "name": "qc_shots_06_10",
      "image": "media/img-a353dc6400521fedd38d.webp",
      "desc": "终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "S01 · 霓虹雨街回头",
      "start": 0,
      "end": 6,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S01 · 霓虹雨街回头",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat with upturned collar from <Picture 1>, keeping his exact facial structure, short black hair, and weathered calm eyes.\n<Audio 1> is the deep calm Mandarin male voice reference for <Subject 1>.\n\nsummary:\nMedium close-up cinematic shot at night on a rain-slicked amber-and-cyan neon old port street, 35mm anamorphic lens, shallow depth of field. Raindrops glisten on <Subject 1>'s dark wet wool trench collar as he turns smoothly from three-quarter profile to face the camera and speaks calmly in the deep Mandarin voice of <Audio 1>: '时间到了，我们该走了。'\n\ndetailed_description:\n0-2.5s: Standing under warm amber streetlamp glow and cool cyan neon reflections in falling night rain, <Subject 1> looks down the misty street in three-quarter profile, raindrops catching on his upturned dark wool coat collar.\n2.5-6.0s: He turns his head deliberately toward the lens, meets the camera with steady composed eyes, and speaks '时间到了，我们该走了。' in a deep calm Mandarin voice, subtle breath in the cool night air.\n\noverall_soundscape:\nSteady soft night rain pattering on wet asphalt, distant harbor city hush, and clear dry Mandarin male dialogue speaking '时间到了，我们该走了。' matching <Audio 1>.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120201,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--9da503f260292216bdc9.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-cfad31e1d5115a2d75ed.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": "时间到了，我们该走了。"
    },
    {
      "id": "S02",
      "title": "S02 · 暗巷车灯追逼",
      "start": 6,
      "end": 12,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S02 · 暗巷车灯追逼",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man from <Picture 1>, wearing the full-length wet dark wool trench coat, dark turtleneck, dark trousers, and black leather boots from <Picture 2>.\n\nsummary:\nMedium-wide low-angle tracking shot moving behind and slightly to the side of <Subject 1> striding briskly down a glistening rain-soaked brick alley under a flickering cyan neon sign at night. Bright white car headlights suddenly sweep across the wet walls behind him, casting his long shadow forward.\n\ndetailed_description:\n0-3.0s: Camera tracks smoothly behind <Subject 1> walking briskly away from a wet alley intersection, rainwater streaming down dark asphalt puddles reflecting cyan neon and amber wall lamps.\n3.0-6.0s: Suddenly two bright cold-white car headlights sweep across the wet brick walls and puddles from behind him, throwing his sharp dark trench-coat shadow forward as he quickens his stride and glances slightly over his shoulder.\n\noverall_soundscape:\nLips remain closed, completely silent. Heavy night rain pouring on stone, brisk leather boot footsteps splashing through shallow puddles, and a low menacing car engine rumbling nearer down the alley.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120202,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--331da5401881cfddc484.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-2eeb25fc65236ffdaf20.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    },
    {
      "id": "S03",
      "title": "S03 · 怀中加密盒红灯",
      "start": 12,
      "end": 18,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S03 · 怀中加密盒红灯",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial features and upturned rain-speckled collar.\n<Audio 1> is the deep calm Mandarin male voice reference for <Subject 1>.\n\nsummary:\nTight medium close-up of <Subject 1> pressed beside a dark wet stone archway in falling neon rain. His rain-wet hand slips inside his trench coat, briefly pulls out a small scratched dark gunmetal encrypted drive with a tiny pulsing red LED, pockets it back, and speaks urgently yet calmly in Mandarin matching <Audio 1>: '他们比预计快了十分钟。'\n\ndetailed_description:\n0-2.6s: Back pressed near a damp stone archway lit by warm amber wall light and cool cyan spill, <Subject 1> reaches inside his wet black wool trench coat, checks a small scratched black gunmetal encrypted drive whose tiny red LED pulses twice in his palm, then tucks it safely back into his inner pocket.\n2.6-6.0s: He glances sharply toward the misty alley entrance and speaks clearly in a low urgent Mandarin voice matching <Audio 1>: '他们比预计快了十分钟。'\n\noverall_soundscape:\nRain pattering steadily on stone eaves, soft wet wool rustle, distant tire hiss on wet pavement, and clear low Mandarin male voice speaking '他们比预计快了十分钟。'.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--a85bbdb11435e9267540.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-50bbe261332e3f69c626.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": "他们比预计快了十分钟。"
    },
    {
      "id": "S04",
      "title": "S04 · 窄巷疾行入雾",
      "start": 18,
      "end": 24,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S04 · 窄巷疾行入雾",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial features, short black hair, and wet trench collar.\n\nsummary:\nDynamic handheld medium tracking shot moving sideways through a narrow steam-filled neon back-alley with dripping pipes and glowing amber-cyan puddles. <Subject 1> rounds a wet brick corner at a brisk urgent pace and brushes rainwater from his brow.\n\ndetailed_description:\n0-3.0s: Handheld camera glides sideways alongside <Subject 1> hurrying past glistening brick walls, steam rising from a street grate under dim cyan and warm amber alley lights.\n3.0-6.0s: Rounding a sharp dark corner, he wipes rainwater swiftly off his forehead with his wet hand, eyes focused ahead as rain pours off overhead metal eaves into glowing puddles.\n\noverall_soundscape:\nLips remain closed, completely silent. Fast wet leather footsteps splashing through puddles, steady rhythmic breathing, dripping water pipes, and heavy pouring rain.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120204,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--36b32ab07add36c39210.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-daff000efec438eb6bca.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    },
    {
      "id": "S05",
      "title": "S05 · 电话亭藏身屏息",
      "start": 24,
      "end": 30,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S05 · 电话亭藏身屏息",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial features and upturned wet collar.\n\nsummary:\nMedium close-up inside a rain-streaked glass street telephone booth lit by a dim warm amber overhead bulb. <Subject 1> presses his shoulder against the condensation-fogged glass, one hand guarding his inner chest pocket, remaining still as cold white car headlights sweep slowly across the rain-blurred glass behind him and pass.\n\ndetailed_description:\n0-3.0s: Inside the tight warm amber-lit glass booth covered in rain streaks, <Subject 1> leans his shoulder quietly against the wet frame, holding his breath with one hand pressed over his chest pocket.\n3.0-6.0s: Bright cold-white headlights rake across the rain-spotted glass behind him from left to right, briefly illuminating raindrops on his face before fading back into dark cyan night as his eyes track the passing light.\n\noverall_soundscape:\nLips remain closed, completely silent. Muffled rain drumming steadily on the booth glass roof and panes, and a car passing outside through wet water-slicked asphalt.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120205,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--9a9e862560addb852eee.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-710877cef90a24c850bf.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    },
    {
      "id": "S06",
      "title": "S06 · 拨通密电克制失守",
      "start": 30,
      "end": 36,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S06 · 拨通密电克制失守",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial structure and wet dark wool collar.\n<Audio 1> is the deep calm Mandarin male voice reference for <Subject 1>.\n\nsummary:\nIntimate close-up inside the warm amber rain-streaked glass telephone booth. <Subject 1> holds a dark corded telephone handset to his ear, face composed as he speaks softly in Mandarin matching <Audio 1>: '东西在我手里，码头见。' Half a second after finishing the line, his eyelids dip slightly, his gaze drops down for a beat, his jaw tightens once as he swallows gently, and his hand lowers the receiver.\n\ndetailed_description:\n0-4.0s: Close-up lit by warm amber booth light with cool cyan rain bokeh outside the wet glass. <Subject 1> holds the dark telephone receiver steady against his ear, keeping his brow level and voice calm as he speaks clearly in Mandarin matching <Audio 1>: '东西在我手里，码头见。'\n4.0-6.0s: Half a second after the last syllable, his upper eyelids dip slightly, his gaze lowers toward the dark glass floor, his jaw muscle clenches once as he swallows quietly, and he slowly lowers the handset from his ear.\n\noverall_soundscape:\nMuffled rain tapping on booth glass, subtle telephone receiver click, and clear intimate Mandarin male voice speaking '东西在我手里，码头见。'.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120206,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--6ff92dfc63a259e8fe88.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-3cfa2511f06442bd4840.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": "东西在我手里，码头见。"
    },
    {
      "id": "S07",
      "title": "S07 · 推门入雨赴江岸",
      "start": 36,
      "end": 42,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S07 · 推门入雨赴江岸",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man from <Picture 1>, wearing the full-length wet dark wool trench coat, dark trousers, and black boots from <Picture 2>.\n\nsummary:\nMedium shot from outside the rain-drenched glowing amber telephone booth looking toward misty stone steps leading down to the riverfront. <Subject 1> pushes open the folding glass door, steps back out into heavy rain, pulls up his wet coat collar, and strides purposefully down toward the glowing harbor lights.\n\ndetailed_description:\n0-3.0s: From the rain-slicked sidewalk outside the glowing amber booth, <Subject 1> pushes the metal-framed glass door open and steps directly into the downpour, tugging his upturned wet black wool collar tighter around his neck.\n3.0-6.0s: He walks briskly away down wet granite steps toward amber-and-cyan waterfront pier lights shimmering through river mist.\n\noverall_soundscape:\nLips remain closed, completely silent. Metallic booth door creak, sudden rush of heavy outdoor rain, wet footsteps descending stone steps, and a deep distant ferry horn echoing across water.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120207,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--ae582da02f046c7a3f41.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-bd9d3effcdf6b9a74e14.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    },
    {
      "id": "S08",
      "title": "S08 · 雨夜栈桥最后渡轮",
      "start": 42,
      "end": 48,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S08 · 雨夜栈桥最后渡轮",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man from <Picture 1>, wearing the full-length dark wet wool trench coat and dark boots from <Picture 2>.\n\nsummary:\nWide cinematic establishing shot of a rain-swept concrete-and-timber river pier at night. Warm tungsten pier lamps reflect on rippling dark water beside a weathered dark commuter ferry glowing with warm amber cabin windows. <Subject 1> walks steadily along the glistening pier toward the boarding ramp through drifting mist.\n\ndetailed_description:\n0-3.0s: Wide anamorphic riverfront frame showing the dark steel ferry moored at the wet timber pier, warm golden cabin lights shimmering across rain-dimpled black river water and cyan mist.\n3.0-6.0s: In the lower-center pier walkway, <Subject 1> in his long dark trench coat walks steadily past puddles beneath glowing dock lamps toward the open boarding gangway.\n\noverall_soundscape:\nLips remain closed, completely silent. Deep resonant ship ferry horn echoing over water, gentle waves lapping against timber pilings, and steady night rain.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120208,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--12e6459ecba5dc7a9da8.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-f9b6493025ca19e8408c.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    },
    {
      "id": "S09",
      "title": "S09 · 码头栏杆交托收线",
      "start": 48,
      "end": 54,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S09 · 码头栏杆交托收线",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial features and rain-speckled dark coat collar.\n<Audio 1> is the deep calm Mandarin male voice reference for <Subject 1>.\n\nsummary:\nMedium close-up beside a wet iron pier railing and mooring bollard under warm golden dock light, with the softly lit ferry glowing behind in rain mist. <Subject 1> slides the small scratched black gunmetal encrypted drive (tiny red LED glowing) neatly inside a dark waterproof pouch beside the bollard, taps it once with his wet fingers, lifts his eyes toward the camera, and speaks softly in Mandarin matching <Audio 1>: '记住，天亮之前别回头。'\n\ndetailed_description:\n0-2.4s: Beside the rain-beaded iron pier railing, <Subject 1> slips the small scratched dark gunmetal encrypted drive with its tiny red LED glowing cleanly into a dark waterproof canvas pouch resting by the wet bollard, then taps the pouch once firmly with his gloved/wet fingers.\n2.4-6.0s: He lifts his head in warm amber dock light with cool cyan ferry mist behind, looks steadily toward the lens, and speaks quietly in his deep Mandarin voice matching <Audio 1>: '记住，天亮之前别回头。'\n\noverall_soundscape:\nSteady rain on iron railing, gentle river water lapping against the ferry hull, subtle cloth-and-metal tap, and clear low Mandarin male dialogue speaking '记住，天亮之前别回头。'.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120209,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--5b3a4707702842a4348b.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-2e91d5a00c171a1d75a7.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": "记住，天亮之前别回头。"
    },
    {
      "id": "S10",
      "title": "S10 · 渡轮启航背影入雾",
      "start": 54,
      "end": 60,
      "duration": 6,
      "framing": "生成镜段/接力窗",
      "action": "S10 · 渡轮启航背影入雾",
      "prompt": "subject_definitions:\n<Subject 1> is the middle-aged East Asian man in the wet dark wool trench coat from <Picture 1>, keeping his exact facial features, short black hair, and wet dark trench coat.\n\nsummary:\nSlow cinematic pull-back shot from medium close-up to medium-wide on the ferry's upper deck railing under a warm amber deck lamp at night. <Subject 1> stands alone in his wet black wool trench coat watching the amber-and-cyan neon city skyline recede into cool rainy river mist as the ferry glides away.\n\ndetailed_description:\n0-3.0s: Medium shot at the ferry's wet steel upper deck rail under a warm overhead bulb; <Subject 1> stands quietly looking back toward the glowing rainy harbor, exhaling one calm breath.\n3.0-6.0s: The camera slowly pulls back as the ferry moves steadily into open dark river mist, framing his solitary dark trench silhouette against distant blurred amber and cyan city lights fading behind rain.\n\noverall_soundscape:\nLips remain closed, completely silent. Low rhythmic ferry diesel hum, soft rain across the river surface, water wake, and one gentle fading harbor horn.\n\nnon_diegetic_music:\nNone.",
      "seed": 2026120210,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--e4252b43a0beb6ae173e.mp4",
      "status": "原生生成镜头已归档；终版另经衔接、字幕与整轨配乐混音。",
      "thumb": "media/img-337e09e250c7aba3509c.jpg",
      "refs": [
        {
          "label": "final_master_10frames",
          "src": "media/img-8f7cdc709650b5639653.webp"
        }
      ],
      "dialogueText": ""
    }
  ],
  "generation": {
    "model": "MiniMax H3 FeiHou v8 + ACE-Step 1.5 XL",
    "params": [
      {
        "k": "终版规格",
        "v": "1312×736 · 24/1 · 60.000s"
      },
      {
        "k": "版本",
        "v": "终版"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "每镜提示词取自原始分镜 JSON；对白、音效和音乐以交付母带为准。",
      "雨夜密电、加密盒与最后渡轮构成 60 秒十镜连续故事；四句对白配中文字幕和整轨配乐。"
    ]
  },
  "deliverables": [
    {
      "name": "雨夜最后一班渡轮_60秒_FeiHou_v8_成片.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/last-ferry-rainy-night-60s--839a1199beeee9694f87.mp4",
      "note": "终版 · 60.000s"
    }
  ]
});
