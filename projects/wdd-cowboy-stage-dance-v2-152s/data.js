window.registerProject({
  "id": "wdd-cowboy-stage-dance-v2-152s",
  "title": "武丹丹｜牛仔帽舞台舞｜V2 单帽稳态终版",
  "subtitle": "2026-11-30 · V2 · 已验收本地终版",
  "logline": "替代牛仔帽舞 V1；按用户反馈重新锁定单帽、服装与脸部，15 窗 V2 重制，152.083 秒 1080×2160。",
  "date": "2026-11-30",
  "tags": [
    "V2",
    "已生成",
    "终版归档",
    "1:2",
    "MiniMax H3 Viggle Remake"
  ],
  "model": "MiniMax H3 Viggle Remake + FaceFusion",
  "modelShort": "MiniMax H3 Viggle Remake",
  "poster": "media/img-7acdd6d2999ff937b72e.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-cowboy-stage-dance-v2-152s--42bb0dffeb58d31819d3.mp4",
    "duration": 152.083333,
    "width": 1080,
    "height": 2160,
    "fps": "24/1"
  },
  "meta": {
    "shots": 15,
    "generated": 15,
    "durationSec": 152.083333,
    "resolution": "1080×2160",
    "fps": "24/1",
    "aspect": "1:2",
    "style": "替代牛仔帽舞 V1；按用户反馈重新锁定单帽、服装与脸部，15 窗 V2 重制，152.083 秒 1080×2160。"
  },
  "synopsis": [
    "替代牛仔帽舞 V1；按用户反馈重新锁定单帽、服装与脸部，15 窗 V2 重制，152.083 秒 1080×2160。",
    "15 个接力窗、参考图 pin 和 seed 来自 V2 源计划与生产脚本；逐窗文本由提交时调用的纯函数重建。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "15 个接力窗、参考图 pin 和 seed 来自 V2 源计划与生产脚本；逐窗文本由提交时调用的纯函数重建。"
    },
    {
      "stage": "成片与验收",
      "tool": "MiniMax H3 Viggle Remake + FaceFusion",
      "note": "V2 终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "QA01_V2_全片24拍_原片vsV2终版",
      "image": "media/img-5201881bbc0f8b2c9d9a.webp",
      "desc": "V2 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA02",
      "name": "QA02_V2_双帽与动态马赛克根治专项核验板",
      "image": "media/img-cf2707f625c308d1e2cf.webp",
      "desc": "V2 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "W00",
      "title": "W00 · 牛仔帽舞 V2 接力窗",
      "start": 0,
      "end": 10.125,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W00 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W00) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 0 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 59 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 92 (REAR_BARE_HEAD) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 0.00s-10.83s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>. Whenever turning into a 180-degree rear view, her hair stays strictly shoulder-length above her upper shoulder blades (NEVER waist-length).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890000,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-7f6e85f3daf79e85f8c1.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W01",
      "title": "W01 · 牛仔帽舞 V2 接力窗",
      "start": 10.125,
      "end": 20.25,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W01 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W01) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 37 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 217 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 10.12s-20.96s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890037,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-773c457e19af69e46c25.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W02",
      "title": "W02 · 牛仔帽舞 V2 接力窗",
      "start": 20.25,
      "end": 30.375,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W02 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W02) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 61 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 141 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 247 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 20.25s-31.08s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890074,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-5b2dd0ebc60f56f9dd38.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W03",
      "title": "W03 · 牛仔帽舞 V2 接力窗",
      "start": 30.375,
      "end": 40.5,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W03 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W03) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 4 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 112 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 203 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 30.38s-41.21s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890111,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-8d4a31746755a692af55.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W04",
      "title": "W04 · 牛仔帽舞 V2 接力窗",
      "start": 40.5,
      "end": 50.625,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W04 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W04) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 64 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 181 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 40.50s-51.33s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890148,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-94b6ab110c65d99f2173.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W05",
      "title": "W05 · 牛仔帽舞 V2 接力窗",
      "start": 50.625,
      "end": 60.75,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W05 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W05) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 82 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 152 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 253 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 50.62s-61.46s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890185,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-f3cf019011894334a257.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W06",
      "title": "W06 · 牛仔帽舞 V2 接力窗",
      "start": 60.75,
      "end": 70.875,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W06 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W06) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 10 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 46 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 154 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 60.75s-71.58s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890222,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-66a311056aab406e23f6.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W07",
      "title": "W07 · 牛仔帽舞 V2 接力窗",
      "start": 70.875,
      "end": 81,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W07 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W07) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 102 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 70.88s-81.71s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890259,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-2226b2a1ca52af2d0655.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W08",
      "title": "W08 · 牛仔帽舞 V2 接力窗",
      "start": 81,
      "end": 91.125,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W08 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W08) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 51 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 172 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 248 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 81.00s-91.83s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890296,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-81172916342e0184a287.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W09",
      "title": "W09 · 牛仔帽舞 V2 接力窗",
      "start": 91.125,
      "end": 101.25,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W09 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W09) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 5 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 76 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 221 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 91.12s-101.96s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890333,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-f9dd88e9a7ec98f8e79d.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W10",
      "title": "W10 · 牛仔帽舞 V2 接力窗",
      "start": 101.25,
      "end": 111.375,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W10 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W10) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 49 (WORN_ON_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 219 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 101.25s-112.08s. STRICT SINGLE-HAT CONSERVATION LAW: There is strictly ONE SINGLE tan-brown cowboy hat in the entire scene — when worn on her head, her hands hold ZERO second hat; when held/tossed in her hand/chest, her head is 100% BARE-HEADED with ZERO hat on top (NEVER draw two cowboy hats in the same frame!).\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890370,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-a9973b2bf3d240008a4a.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W11",
      "title": "W11 · 牛仔帽舞 V2 接力窗",
      "start": 111.375,
      "end": 121.5,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W11 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W11) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 98 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 164 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 247 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 111.38s-122.21s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890407,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-f5c210e814805371173d.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W12",
      "title": "W12 · 牛仔帽舞 V2 接力窗",
      "start": 121.5,
      "end": 131.625,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W12 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2>, <Picture 3> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>, <Picture 3>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W12) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 4 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 81 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 3> (appears in [Shot 1]): reference - clean key frame at local frame 140 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 121.50s-132.33s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890444,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-e8964650affc7b0ed5a2.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W13",
      "title": "W13 · 牛仔帽舞 V2 接力窗",
      "start": 131.625,
      "end": 141.75,
      "duration": 10.125,
      "framing": "生成镜段/接力窗",
      "action": "W13 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W13) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 70 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 222 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 131.62s-142.46s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890481,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-50097549c7c90793b2cc.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    },
    {
      "id": "W14",
      "title": "W14 · 牛仔帽舞 V2 接力窗",
      "start": 141.75,
      "end": 152.083333,
      "duration": 10.333333,
      "framing": "生成镜段/接力窗",
      "action": "W14 · 牛仔帽舞 V2 接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical stage cowboy-hat dance performance segment.\n<Picture 1>, <Picture 2> are clean key frames of the target video.\n<Subject 1> (visible in <Picture 1>, <Picture 2>): the graceful 40-year-old East Asian woman with her exact high smooth rounded forehead, delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean lipstick, and neat shoulder-length side-parted soft-wavy jet-black hair ending cleanly above her collarbone and upper shoulder blades (NEVER waist-length), wearing a tailored deep crimson-burgundy matte stretch-velvet fitted cap-sleeve mock-neck stage dance top (bare forearms), a warm cognac saddle-leather waist belt with antique champagne-gold concho medallions, high-waisted warm ivory-cream tailored fluid wide-leg pleated trousers (sleek clean fabric with NO white feathers), and petite champagne-gold hoop earrings, and warm ivory-cream soft leather low-heel stage ankle boots.\n\nsummary:\n[video editing + character replacement] Seamless vertical stage dance sequence (W14) preserving the EXACT framing, zoom scale, clean sparse charcoal-black stage backdrop with soft bokeh specks, ONE single warm tan-brown stitched western cowboy hat prop, energetic choreography, and cheerful expressions of <Video 1>, featuring <Subject 1> in her deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, and shoulder-length wavy jet-black hair.\n\nretention_analysis:\n- <Video 1> (appears in [Shot 1]): fully_preserved - Strictly lock <Video 1>'s exact camera framing, zoom scale, clean charcoal stage bokeh backdrop, exact head and limb positions, joyful smiles, and the SINGLE cowboy hat motion.\n- <Picture 1> (appears in [Shot 1]): reference - clean key frame at local frame 93 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Picture 2> (appears in [Shot 1]): reference - clean key frame at local frame 141 (BARE_HEAD_STRICT) anchoring exact appearance.\n- <Subject 1> (appears in [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial bone structure, strictly shoulder-length wavy jet-black hair, crimson-burgundy velvet top, cognac concho belt, and clean ivory-cream trousers. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n\ndetailed_description:\n- [Shot 1] {00:00.000 - 10.833}\n  - shot_cut_type: initial_shot\n  - camera: vertical stage framing matching <Video 1>'s exact camera distance, zoom transitions, and pixel crop.\n  - environment: clean deep charcoal-black stage backdrop with soft scattered warm-gold, crimson, and emerald bokeh specks (ZERO text or overlaid glyphs).\n  - subjects: <Subject 1> matching the exact screen scale and position of <Video 1>, wearing deep crimson-burgundy cap-sleeve velvet top, cognac gold-concho belt, clean ivory-cream wide-leg pleated trousers, ivory ankle boots when full body is visible, and strictly shoulder-length wavy jet-black hair.\n  - actions: <Subject 1> mirrors every dance step, arm swing, single-hat gesture, head turn, blink, and radiant smile of <Video 1> in exact frame lockstep across 141.75s-152.08s. STRICT BARE-HEAD & SINGLE-HAT LAW: In EVERY frame of this segment, <Subject 1>'s head is 100% BARE-HEADED with ONLY her wavy jet-black hair on top (ZERO hat on her head in ANY frame!). Only the ONE single warm tan-brown cowboy hat moves/spins in her hand/chest/air matching <Video 1>.\n  - sound_effects: upbeat festive brass and drum stage dance accompaniment.\n\noverall_soundscape:\nUpbeat live stage dance music.\n\nnon_diegetic_music:\nEnergetic Chinese folk-pop stage dance track from <Video 1>.",
      "seed": 890518,
      "sourceMode": "v2_generated_window_face_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-00a7e75f833c920c0f01.jpg",
      "refs": [
        {
          "label": "QA01_V2_全片24拍_原片vsV2终版",
          "src": "media/img-5201881bbc0f8b2c9d9a.webp"
        }
      ]
    }
  ],
  "generation": {
    "model": "MiniMax H3 Viggle Remake + FaceFusion",
    "params": [
      {
        "k": "终版规格",
        "v": "1080×2160 · 24/1 · 152.083s"
      },
      {
        "k": "版本",
        "v": "V2"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "逐窗文本由 V2 生产函数和原 pin 计划重建，非平台提交日志逐字存证；V2 双帽与动态马赛克专项 QA 已归档。",
      "替代牛仔帽舞 V1；按用户反馈重新锁定单帽、服装与脸部，15 窗 V2 重制，152.083 秒 1080×2160。"
    ]
  },
  "deliverables": [
    {
      "name": "武丹丹_牛仔帽舞台舞_新造型换角成片_V2终版_1080p.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-cowboy-stage-dance-v2-152s--42bb0dffeb58d31819d3.mp4",
      "note": "V2 终版 · 152.083s"
    }
  ]
});
