window.registerProject({
  "id": "wdd-livehouse-yueding-v3-29s",
  "title": "武丹丹｜酒馆现场《约定》｜V3 人脸与音轨终版",
  "subtitle": "2026-11-30 · V3 · 已验收本地终版",
  "logline": "替代酒馆 V2；V3 在原九个生成窗底片上做话筒安全的人脸稳态锁与音轨精修，保留歌词字幕。",
  "date": "2026-11-30",
  "tags": [
    "V3",
    "已生成",
    "终版归档",
    "9:16",
    "MiniMax H3 Viggle Remake"
  ],
  "model": "MiniMax H3 Viggle Remake + FaceFusion / 声音精修",
  "modelShort": "MiniMax H3 Viggle Remake",
  "poster": "media/img-88e10386e41304d53f4d.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-livehouse-yueding-v3-29s--8955c90734237d650813.mp4",
    "duration": 29.375,
    "width": 720,
    "height": 1280,
    "fps": "24/1"
  },
  "meta": {
    "shots": 9,
    "generated": 9,
    "durationSec": 29.375,
    "resolution": "720×1280",
    "fps": "24/1",
    "aspect": "9:16",
    "style": "替代酒馆 V2；V3 在原九个生成窗底片上做话筒安全的人脸稳态锁与音轨精修，保留歌词字幕。"
  },
  "synopsis": [
    "替代酒馆 V2；V3 在原九个生成窗底片上做话筒安全的人脸稳态锁与音轨精修，保留歌词字幕。",
    "九窗边界及原 V2 提示词/seed 来自源计划与 V2 生产函数；V3 是后期声脸精修，并非重新生成九窗。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "九窗边界及原 V2 提示词/seed 来自源计划与 V2 生产函数；V3 是后期声脸精修，并非重新生成九窗。"
    },
    {
      "stage": "成片与验收",
      "tool": "MiniMax H3 Viggle Remake + FaceFusion / 声音精修",
      "note": "V3 终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "QA01_V3_全片16帧_原片vsV3终版",
      "image": "media/img-dc1850e434ac74102f01.webp",
      "desc": "V3 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA02",
      "name": "QA02_V3_人脸锁校与14秒零漂移_2.5倍铁证板",
      "image": "media/img-39b63bd18f5d8e2fbf2d.jpg",
      "desc": "V3 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "W0",
      "title": "W0 · 酒馆现场接力窗",
      "start": 0,
      "end": 3.75,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W0 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {00.000 - 04.458s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53400,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-2221361e2ac35af97db8.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W1",
      "title": "W1 · 酒馆现场接力窗",
      "start": 3.75,
      "end": 7.5,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W1 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, As the camera smoothly pans rightward away from <Subject 1> onto the empty dark leather bistro chair and tropical leaves, preserve the empty bistro chair, wooden table, and dark green foliage cleanly untouched until she smoothly re-enters.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {03.750 - 08.208s} Following <Video 1>'s exact coordinates and mouth articulation, <Subject 1> sings warmly before the handheld camera pans cleanly across the empty dark leather bistro chair and dark tropical plants, then pans smoothly back toward her.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53401,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-e3ec735fe04b8c92f6ac.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W2",
      "title": "W2 · 酒馆现场接力窗",
      "start": 7.5,
      "end": 11.25,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W2 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {07.500 - 11.958s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53402,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-27a81758b4ece6e15553.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W3",
      "title": "W3 · 酒馆现场接力窗",
      "start": 11.25,
      "end": 15,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W3 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {11.250 - 15.708s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53403,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-114a8a65db66117006da.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W4",
      "title": "W4 · 酒馆现场接力窗",
      "start": 15,
      "end": 18.75,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W4 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, Early frames preserve the seated male guest in a crisp white crew-neck T-shirt holding his beer glass cleanly untouched, followed by a brief warm indoor camera flash and smooth camera pan back to <Subject 1> singing warmly into her black microphone.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {15.000 - 19.458s} Early frames keep the seated white-shirted male guest and beer bottles 100% untouched matching <Video 1>, followed by the natural warm indoor flash and pan back to <Subject 1> in her burgundy silk blouse singing with wide-open expressive lip sync into the black microphone.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53404,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-b63429e81e37a6003655.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W5",
      "title": "W5 · 酒馆现场接力窗",
      "start": 18.75,
      "end": 22.5,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W5 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {18.750 - 23.208s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53405,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-43555d4d16cb6a3bd22e.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W6",
      "title": "W6 · 酒馆现场接力窗",
      "start": 22.5,
      "end": 26.25,
      "duration": 3.75,
      "framing": "生成镜段/接力窗",
      "action": "W6 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {22.500 - 26.958s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53406,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-efeceb451c325a5fb6a9.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W7",
      "title": "W7 · 酒馆现场接力窗",
      "start": 26.25,
      "end": 28.75,
      "duration": 2.5,
      "framing": "生成镜段/接力窗",
      "action": "W7 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, <Subject 1> replaces only the original singer while tracking 100% of <Video 1>'s exact facial screen position, scale, head tilt, wide-open singing jaw and lip articulation, black wireless handheld microphone, golden beer bottles, blurred patrons, and dark warm indoor exposure.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {26.250 - 28.667s} Matching 100% of <Video 1>'s screen coordinates, mouth openness to every lyric syllable, black microphone contact at her lips, and warm dark indoor lighting, <Subject 1> sings affectionately in her deep wine-burgundy mulberry-silk cowl-V blouse while blurred bistro patrons and tropical plants fill the background.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53407,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-7beeb69be8c55c7c07c9.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    },
    {
      "id": "W8",
      "title": "W8 · 酒馆现场接力窗",
      "start": 28.75,
      "end": 29.375,
      "duration": 0.625,
      "framing": "生成镜段/接力窗",
      "action": "W8 · 酒馆现场接力窗",
      "prompt": "subject_definitions:\n<Video 1> is the source vertical cozy livehouse music-bistro singing clip for the editing task.\n<Picture 1>, <Picture 2>, <Picture 3> are dark-calibrated character identity and styling reference portraits of <Subject 1>.\n<Subject 1> is a mature graceful 40-year-old East Asian female singer with her high smooth rounded forehead, natural delicate arched eyebrows, warm expressive almond-phoenix eyes, straight refined soft-tip nose, gentle oval cheekbones, softly rounded natural jawline, warm rose-bean velvet lips, and shoulder-length side-parted soft-wavy jet-black hair (parted on her left side catching warm bistro rim light), wearing a bespoke tailored deep wine-burgundy heavy draped mulberry-silk satin livehouse blouse with a softly draped cowl-V neckline and fluid sleeves, delicate champagne-gold collarbone pendant necklace, and petite pearl-and-gold drop earrings.\n\nsummary:\n[video editing + character replacement] Continuing seamlessly with the intimate livehouse performance of <Video 1>, In this cheerful finale cut, <Subject 1> laughs brightly and turns softly toward the right while gently lowering her black wireless handheld microphone amid lively cheering patrons and golden beer bottles on the wooden table.\n\nretention_analysis:\n- <Video 1> (source video editing): fully_preserved - Strictly lock every frame's exact head screen coordinates, body framing, exact singing mouth openness and jaw drop, natural eye gaze and blinks, black wireless handheld microphone, foreground glass and two golden beer bottles, dark tropical foliage, warm moody bistro exposure, and all other guests.\n- <Picture 1> (appearance reference): reference - dark-bistro appearance reference showing <Subject 1>'s burgundy mulberry-silk cowl-V blouse, champagne-gold pendant, wavy shoulder-length jet-black hair, and black microphone.\n- <Picture 2> (appearance reference): reference - dark-calibrated beauty close-up locking <Subject 1>'s authentic 40-year-old facial structure and natural indoor skin tone.\n- <Picture 3> (appearance reference): reference - dark-calibrated real-life portrait locking <Subject 1>'s genuine facial landmarks.\n- <Subject 1> (appears across [Shot 1]): fully_preserved - Maintain <Subject 1>'s exact facial likeness, wavy jet-black hair, wine-burgundy silk blouse, and dark warm indoor exposure consistently whenever she appears.\n\ndetailed_description:\nA cinematic vertical cozy livehouse bistro video with natural warm dark indoor exposure, crisp 3D microphone depth separation, and frame-locked lip sync.\n[Shot 1] {28.750 - 29.375s} Matching <Video 1>'s exact laughing expression, body scale, screen coordinates, and moody warm indoor bistro lighting, <Subject 1> radiates a joyful smile while lowering her black microphone amid cheering bistro guests.\n\noverall_soundscape:\nIntimate livehouse singing performance accompanied by acoustic piano, applause, and warm room ambience.\n\nnon_diegetic_music:\nHeartfelt Chinese live ballad vocal and acoustic accompaniment from <Video 1>.",
      "seed": 53408,
      "sourceMode": "v2_generated_window_v3_face_audio_refined",
      "video": null,
      "status": "终版成片内的时间段；独立片段未归档",
      "thumb": "media/img-f3f877b62afb496755ab.jpg",
      "refs": [
        {
          "label": "QA01_V3_全片16帧_原片vsV3终版",
          "src": "media/img-dc1850e434ac74102f01.webp"
        }
      ]
    }
  ],
  "generation": {
    "model": "MiniMax H3 Viggle Remake + FaceFusion / 声音精修",
    "params": [
      {
        "k": "终版规格",
        "v": "720×1280 · 24/1 · 29.375s"
      },
      {
        "k": "版本",
        "v": "V3"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "逐窗 prompt 为 V2 源函数和计划重建，不等于平台任务提交日志；V3 的人脸、音轨改动见私有生产脚本和回归报告。",
      "替代酒馆 V2；V3 在原九个生成窗底片上做话筒安全的人脸稳态锁与音轨精修，保留歌词字幕。"
    ]
  },
  "deliverables": [
    {
      "name": "武丹丹_酒馆现场演唱约定_全新酒馆高定造型_全3DViggleH3_V3终版_带原版歌词字幕_24fps.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/wdd-livehouse-yueding-v3-29s--8955c90734237d650813.mp4",
      "note": "V3 终版 · 29.375s"
    }
  ]
});
