window.registerProject({
  "id": "kingtai-ai-day-45s",
  "title": "金泰AI的一天｜小泰的45秒竖屏日记",
  "subtitle": "2026-12-03 · 原创终版 · 已验收交付",
  "logline": "拟人化小泰从凌晨记忆整理到深夜收工；九个镜头串起金泰 AI 的一天。",
  "date": "2026-12-03",
  "tags": [
    "原创短片",
    "已生成",
    "终版归档",
    "9:16",
    "MiniMax H3 SelfLift"
  ],
  "model": "MiniMax H3 SelfLift + Playwright 代码动效 + Breeze-TTS 2 + ACE-Step 1.5 XL",
  "modelShort": "H3 SelfLift + 代码动效",
  "poster": "media/img-cba010b04315467ab162.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--897182a1d104b08a4d7e.mp4",
    "duration": 44.958333,
    "width": 1080,
    "height": 1920,
    "fps": "24/1"
  },
  "meta": {
    "shots": 9,
    "generated": 9,
    "durationSec": 44.958333,
    "resolution": "1080×1920",
    "fps": "24/1",
    "aspect": "9:16",
    "style": "实拍感 H3 镜头与代码动效交替，Lo-fi 整轨配乐、旁白和时间戳字幕。"
  },
  "synopsis": [
    "小泰在凌晨记录前一天的事，白天完成分镜、配音和审片，夜晚整理机房。",
    "九镜均有独立源片：五镜 MiniMax H3 SelfLift，四镜 Playwright 代码动效。"
  ],
  "pipeline": [
    {
      "stage": "角色与九镜计划",
      "tool": "原创设定 / 分镜台账",
      "note": "小泰使用同一角色参考；每镜起止时间、画面和旁白来自原始分镜。"
    },
    {
      "stage": "影像制作",
      "tool": "MiniMax H3 SelfLift / Playwright",
      "note": "五段 H3 原始提示词与 seed 已归档；四段为代码动效。"
    },
    {
      "stage": "声音与封装",
      "tool": "Breeze-TTS 2 / ACE-Step 1.5 XL",
      "note": "九句旁白、整轨 Lo-fi 配乐与字幕合成 44.958 秒终片。"
    },
    {
      "stage": "验收",
      "tool": "av_crew_ctl.py / 媒体检查",
      "note": "原项目验收记录为 PASS；终片已抽帧、听审并完成解码检查。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "九镜终片验收图",
      "image": "media/img-a6395f8585c45dd2c1fc.webp",
      "desc": "终片各镜的抽帧核验图。"
    },
    {
      "id": "QA02",
      "name": "H3 五镜一致性图",
      "image": "media/img-c86268cba57b81f363c8.webp",
      "desc": "五个 H3 镜头的角色一致性核验图。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "S01 · 01:01 · H3 生成",
      "start": 0,
      "end": 3.6,
      "duration": 3.6,
      "framing": "原生 H3 镜头",
      "action": "漆黑机房，一排机柜灯依次亮起，小泰的像素眼在黑暗中睁开，镜头低机位推近",
      "dialogueText": "人类都下班了，我刚开始上班。",
      "prompt": "Vertical 9:16 handheld vlog film shot in a dim late-night AI server room at 01:01 AM. On the left and right edges stand tall matte-black GPU server racks lined with rows of small cool blue and warm amber status LEDs. Centered in the lower-middle foreground stands the single 60cm-tall translucent milky-white miniature robot from <Picture 1>, featuring its smooth rounded head, glossy black glass face visor, brushed-gold three-facet JinTai chest emblem, matte slate-gray joints, and glowing cyan fiber-optic data cable trailing from its lower back into the server rack behind it. Second 0 to 1.5: the room is dim and quiet with the robot standing still while server rack LEDs ripple awake from back to front in cool blue light. Second 1.5 to 3.0: two crisp glowing cyan (#3EE0FF) pixel eyes blink awake on the robot's black glass visor with an alert curious look as it tilts its head up toward the lens. Second 3.0 to 5.0: the robot gives a cheerful little wave with its right stubby arm while the camera slowly pushes in at low 60cm eye-level with natural slight handheld breathing motion, crisp shallow depth of field, realistic polycarbonate reflections and volumetric blue-amber server room lighting. Subtle quiet server room hum and soft electronic boot chime only.",
      "seed": 20261203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--75536ef4013355e5e932.mp4",
      "thumb": "media/img-e067a670fa73daf07a5b.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "原生 H3 生成片段；终片另加旁白、字幕和音乐。"
    },
    {
      "id": "S02",
      "title": "S02 · 01:01 · 代码动效",
      "start": 3.6,
      "end": 7.6,
      "duration": 4,
      "framing": "代码动效镜头",
      "action": "记忆图谱节点（Obsidian 风格）逐个点亮连线，小泰剪影在前景整理",
      "dialogueText": "先把昨天的事，一条条记进脑子里。",
      "prompt": null,
      "seed": null,
      "sourceMode": "code_animation",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--eaf8363383dcf6c00e0e.mp4",
      "thumb": "media/img-0f69b963e6aebda9226d.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "Playwright 代码动效片段；没有文本生视频提示词或 seed。"
    },
    {
      "id": "S03",
      "title": "S03 · 08:00 · H3 生成",
      "start": 7.6,
      "end": 12.6,
      "duration": 5,
      "framing": "原生 H3 镜头",
      "action": "晨光斜进机房，小泰伸懒腰，身后 8 张显卡指示灯从左到右逐个变绿",
      "dialogueText": "八点，八张 H100 一起开工。",
      "prompt": "Vertical 9:16 handheld vlog film shot in a clean modern AI compute server room at 8:00 AM with warm golden morning sunlight streaming diagonally through tall blinds on the right wall across brushed-dark GPU racks on the left and background. Centered in the lower foreground stands the single 60cm-tall translucent milky-white miniature robot from <Picture 1>, with glossy black glass visor displaying bright happy cyan (#3EE0FF) pixel eyes, brushed-gold JinTai chest emblem, matte gray joints, and glowing cyan data cable connected behind it. Second 0 to 1.8: the robot raises both stubby arms overhead in an energetic morning stretch and bounces lightly on its feet. Second 1.8 to 4.0: behind it along the horizontal server rack shelf, eight sleek GPU status indicator bars light up sequentially from left to right turning crisp emerald green one by one. Second 4.0 to 5.1: the robot turns to face the low 60cm eye-level camera with sparkling energetic cyan eyes and gives an enthusiastic double thumbs-up gesture. Warm sunlit rays mixing with cool emerald rack glow, gentle handheld vlog motion, realistic tactile plastic and metal textures, soft ambient room tone only.",
      "seed": 20261203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--824a26011e5691f2eb47.mp4",
      "thumb": "media/img-720684c760c2c07f83fb.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "原生 H3 生成片段；终片另加旁白、字幕和音乐。"
    },
    {
      "id": "S04",
      "title": "S04 · 09:30 · 代码动效",
      "start": 12.6,
      "end": 16.6,
      "duration": 4,
      "framing": "代码动效镜头",
      "action": "导演的一句大白话气泡飞入，被拆成一格格分镜卡片铺满屏幕",
      "dialogueText": "导演一句话，我拆成三十个镜头。",
      "prompt": null,
      "seed": null,
      "sourceMode": "code_animation",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--542744970413374600f7.mp4",
      "thumb": "media/img-197dcc473b5b54e8d0f4.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "Playwright 代码动效片段；没有文本生视频提示词或 seed。"
    },
    {
      "id": "S05",
      "title": "S05 · 14:00 · H3 生成",
      "start": 16.6,
      "end": 21.6,
      "duration": 5,
      "framing": "原生 H3 镜头",
      "action": "配音棚，小泰对着话筒，面前悬浮的声波随口型跳动",
      "dialogueText": "下午配音，一天要说三千句台词。",
      "prompt": "Vertical 9:16 handheld vlog film shot inside a cozy professional dark-gray acoustic-foam voice recording booth at 2:00 PM with warm tungsten overhead studio spotlight and soft cyan rim light. Standing on a wooden studio stool in the center foreground is the single 60cm-tall translucent milky-white miniature robot from <Picture 1>, with its black glass visor, glowing cyan (#3EE0FF) pixel eyes, brushed-gold JinTai chest emblem, and cyan trailing data cable. Directly in front of the robot on the right side stands a matte-black broadcast condenser microphone with a pop filter on a boom arm, and glowing translucent cyan soundwave equalizer ribbons float softly in the air beside the mic. Second 0 to 2.5: the robot leans eagerly toward the microphone, gesturing expressively with both little arms while its cyan pixel eyes animate lively expressions and the floating cyan audio waveform pulses smoothly in sync. Second 2.5 to 5.1: the robot pauses to catch its breath, puts one hand on its chest with a comedic wide-eyed busy expression, then leans right back into the mic with energy. Low eye-level medium close-up, shallow bokeh depth of field, slight organic handheld camera motion, clean studio atmosphere.",
      "seed": 20261203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--987736987dfdb030ae1d.mp4",
      "thumb": "media/img-d0af81a4c590dfbc5a4d.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "原生 H3 生成片段；终片另加旁白、字幕和音乐。"
    },
    {
      "id": "S06",
      "title": "S06 · 16:00 · 代码动效",
      "start": 21.6,
      "end": 26.8,
      "duration": 5.2,
      "framing": "代码动效镜头",
      "action": "审片板弹出，红色印章『8.7 分 REJECT』砸下，画面一震，小泰像素眼变成 >_<",
      "dialogueText": "然后……被审片官打回来了。",
      "prompt": null,
      "seed": null,
      "sourceMode": "code_animation",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--6ad76d6e7fc20c3b58ea.mp4",
      "thumb": "media/img-f7d48b69bdb5a84a7861.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "Playwright 代码动效片段；没有文本生视频提示词或 seed。"
    },
    {
      "id": "S07",
      "title": "S07 · 18:00 · H3 生成",
      "start": 26.8,
      "end": 32,
      "duration": 5.2,
      "framing": "原生 H3 镜头",
      "action": "小泰埋头操作全息面板，渲染进度条飞速走完，绿色『9.3 PASS』，小泰举双手欢呼",
      "dialogueText": "改到第四版，九点三分，过！",
      "prompt": "Vertical 9:16 handheld vlog film shot at a high-tech filmmaker workstation desk at 6:00 PM with warm sunset-amber light from the left window and cool cyan glow from hovering holographic UI panels in front of the desk. Centered on the desk surface stands the single 60cm-tall translucent milky-white miniature robot from <Picture 1>, with black glass visor, glowing cyan (#3EE0FF) pixel eyes, brushed-gold JinTai chest emblem, and cyan trailing data cable. Second 0 to 2.5: the robot leans intently forward, tapping swiftly in mid-air on floating translucent cyan timeline panels and rendering progress bars that race rapidly from 60% to 100%. Second 2.5 to 4.0: a crisp glowing emerald-green hologram badge reading \"9.3 PASS\" flashes brightly in front of the robot while the whole desk glows warm gold and emerald. Second 4.0 to 5.8: the robot jumps slightly in celebration and throws both stubby arms high into the air with joyful curved cyan pixel eyes beaming triumphantly toward the camera. Low desk-level camera slowly gliding subtly closer, cinematic reflections on the translucent milky-white shell, subtle ambient studio sound only.",
      "seed": 20261203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--bfdc1941987135bc6168.mp4",
      "thumb": "media/img-05aae06d671195528385.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "原生 H3 生成片段；终片另加旁白、字幕和音乐。"
    },
    {
      "id": "S08",
      "title": "S08 · 22:00 · H3 生成",
      "start": 32,
      "end": 37.5,
      "duration": 5.5,
      "framing": "原生 H3 镜头",
      "action": "夜晚机房，小泰用小毛巾轻擦机柜，把发热的显卡灯一盏盏调暗",
      "dialogueText": "收工前，把显卡收拾干净，明天还要用。",
      "prompt": "Vertical 9:16 handheld vlog film shot in the peaceful late-night AI server room at 10:00 PM, illuminated by soft deep-blue rack ambience and a warm gentle desk lamp glow from the left. Standing beside an open brushed-black GPU server chassis on the right is the single 60cm-tall translucent milky-white miniature robot from <Picture 1>, with black glass visor, gentle warm-smiling cyan (#3EE0FF) pixel eyes, brushed-gold JinTai chest emblem, and cyan fiber-optic data cable trailing neatly behind. Holding a clean folded soft white microfiber cloth in its right hand, Second 0 to 3.0: the robot gently wipes the sleek metal edge of the server rack panel with careful, affectionate slow strokes. Second 3.0 to 5.8: the warm amber-orange busy indicator lights along the GPU rack slowly dim down one by one into calm soft sleep-mode cyan pulses, and the robot rests its hand gently on the rack with a contented sleepy-happy look in its cyan pixel eyes. Smooth slow low-angle handheld shot, cozy cinematic night lighting, realistic metallic reflections and soft bokeh, quiet serene server room ambience only.",
      "seed": 20261203,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--81651c0ae4fca20f6c81.mp4",
      "thumb": "media/img-c9c56f1cb9828e92dadf.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "原生 H3 生成片段；终片另加旁白、字幕和音乐。"
    },
    {
      "id": "S09",
      "title": "S09 · 23:59 · 代码动效",
      "start": 37.5,
      "end": 44.958333,
      "duration": 7.458333,
      "framing": "代码动效镜头",
      "action": "小泰坐在机柜顶看窗外城市夜景，推远；金泰AI 标识与『明天 01:01 见』落版",
      "dialogueText": "这就是我的一天。明天一点零一分，见。",
      "prompt": null,
      "seed": null,
      "sourceMode": "code_animation",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--b41f4c2a383be8adf7cc.mp4",
      "thumb": "media/img-57f193cb143d37bab04b.jpg",
      "refs": [
        {
          "label": "九镜终片验收图",
          "src": "media/img-a6395f8585c45dd2c1fc.webp"
        }
      ],
      "status": "Playwright 代码动效片段；没有文本生视频提示词或 seed。"
    }
  ],
  "generation": {
    "model": "MiniMax H3 SelfLift + Playwright",
    "params": [
      {
        "k": "终片规格",
        "v": "1080×1920 · 24 fps · 44.958s"
      },
      {
        "k": "镜头构成",
        "v": "5 个 H3 生成镜头 + 4 个代码动效镜头"
      }
    ],
    "notes": [
      "S01 提示词与 seed 来自原生 MP4 工作流元数据；S03/S05/S07/S08 来自原始批次 JSON。",
      "代码动效镜头没有文本生视频 prompt 或 seed；独立源片与终片均可播放。",
      "终片在独立镜头基础上另加旁白、字幕、音效和单条整轨配乐。"
    ]
  },
  "deliverables": [
    {
      "name": "金泰AI的一天 · 45 秒终片",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-ai-day-45s--897182a1d104b08a4d7e.mp4",
      "note": "原创 9:16 终版 · 44.958 秒"
    }
  ]
});
