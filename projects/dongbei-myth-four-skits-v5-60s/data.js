window.registerProject({
  "id": "dongbei-myth-four-skits-v5-60s",
  "title": "东北神话四段｜图六全角色替换｜V32 Fix7 封盘终版",
  "subtitle": "2026-12-01 · V32 Fix7 · 已验收封盘",
  "logline": "V32 对 12 个替换窗进行整片重渲与面部稳定修复；Fix5–Fix7 进一步修正胡须鬓角、同框构图、镜片反光和 S04 面部漂移及肤色，保留四段小品与结尾彩蛋。",
  "date": "2026-12-01",
  "tags": [
    "V32 Fix7",
    "已生成",
    "终版归档",
    "16:9",
    "MiniMax H3 Viggle Remake"
  ],
  "model": "MiniMax H3 Viggle Remake + FaceFusion / LC",
  "modelShort": "MiniMax H3 Viggle Remake",
  "poster": "media/img-48fabf7708e0cc877075.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-myth-four-skits-v5-60s--9562fae5737885e719b1.mp4",
    "duration": 59.916667,
    "width": 1280,
    "height": 720,
    "fps": "24/1"
  },
  "meta": {
    "shots": 19,
    "generated": 12,
    "durationSec": 59.916667,
    "resolution": "1280×720",
    "fps": "24/1",
    "aspect": "16:9",
    "style": "V32 对 12 个替换窗进行整片重渲与面部稳定修复；Fix5–Fix7 进一步修正胡须鬓角、同框构图、镜片反光和 S04 面部漂移及肤色，保留四段小品与结尾彩蛋。"
  },
  "synopsis": [
    "V32 对 12 个替换窗进行整片重渲与面部稳定修复；Fix5–Fix7 进一步修正胡须鬓角、同框构图、镜片反光和 S04 面部漂移及肤色，保留四段小品与结尾彩蛋。",
    "19 个镜段的时间边界取自原始 1438 帧计划；旧 V4 提示词属于前驱版本，不冒充 V32 实际生成词。"
  ],
  "pipeline": [
    {
      "stage": "前驱版本与镜段计划",
      "tool": "原生产工程",
      "note": "V5 入站记录与 19 镜分段保留在私有来源库；本页按 V32 1438 帧校准时间码。"
    },
    {
      "stage": "V32 全片重渲",
      "tool": "MiniMax H3 Viggle Remake + 面部稳定锁",
      "note": "针对脸与帽轮廓漂移、镜片反光和跨镜身份一致性重新生成并合成。"
    },
    {
      "stage": "Fix5–Fix7 定点精修",
      "tool": "A 机 H3 / FaceFusion / 后期封装",
      "note": "修正 S03、S11、S15a、S04 等镜头；最终锁定 1438 帧。"
    },
    {
      "stage": "验收",
      "tool": "逐镜 QA / 完整解码 / 音轨复核",
      "note": "V32 图板、Fix7 审核板与源媒体一致性记录已留存。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "QA01_V32_All12Shots_Overview",
      "image": "media/img-0c8a0b5a05fa1591a9b9.webp",
      "desc": "V32 Fix7 终版验收图卡；来源记录保存在私有档案。"
    },
    {
      "id": "QA02",
      "name": "QA07_V32_Fix9_Audit",
      "image": "media/img-096d9d74688d3987aec1.webp",
      "desc": "V32 Fix7 终版验收图卡；来源记录保存在私有档案。"
    },
    {
      "id": "QA03",
      "name": "QA11_Fix6_Audit",
      "image": "media/img-05f4ddddf41a257886ae.webp",
      "desc": "V32 Fix7 终版验收图卡；来源记录保存在私有档案。"
    },
    {
      "id": "QA04",
      "name": "QA12_S04_Fix7_Audit",
      "image": "media/img-63e4223eab2ba0650e1e.jpg",
      "desc": "V32 Fix7 终版验收图卡；来源记录保存在私有档案。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "S01 · Skit1 wide: Demon gate + Scrap collector riding tricycle",
      "start": 0,
      "end": 1.541667,
      "duration": 1.541667,
      "framing": "生成镜段/接力窗",
      "action": "S01 · Skit1 wide: Demon gate + Scrap collector riding tricycle",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-d5dc1d9e214a891c5a1f.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S02",
      "title": "S02 · Skit1 closeup: Scrap collector facing right + Demon back/gourd",
      "start": 1.541667,
      "end": 5.041667,
      "duration": 3.5,
      "framing": "生成镜段/接力窗",
      "action": "S02 · Skit1 closeup: Scrap collector facing right + Demon back/gourd",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-28e3d44eb8d668c49881.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S03",
      "title": "S03 · Skit1 OTS behind scrap hat onto Silver-horned Demon",
      "start": 5.041667,
      "end": 8.541667,
      "duration": 3.5,
      "framing": "源切镜",
      "action": "S03 · Skit1 OTS behind scrap hat onto Silver-horned Demon",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-9aba2f2f2ea5624e4b45.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S04",
      "title": "S04 · Skit1 wide: Scrap collector behind cardboard sign + rides away",
      "start": 8.541667,
      "end": 14.208333,
      "duration": 5.666667,
      "framing": "生成镜段/接力窗",
      "action": "S04 · Skit1 wide: Scrap collector behind cardboard sign + rides away",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-ba5e61e9337653edb7e5.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S05",
      "title": "S05 · Skit2 entry: Houyi solo at f0 (keep clean!), Ranger enters -> clear at +78",
      "start": 14.208333,
      "end": 18.541667,
      "duration": 4.333333,
      "framing": "生成镜段/接力窗",
      "action": "S05 · Skit2 entry: Houyi solo at f0 (keep clean!), Ranger enters -> clear at +78",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-f617b405584d675bd071.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S06",
      "title": "S06 · Skit2 OTS back of navy hat onto Houyi (no face visible)",
      "start": 18.541667,
      "end": 20.083333,
      "duration": 1.541667,
      "framing": "源切镜",
      "action": "S06 · Skit2 OTS back of navy hat onto Houyi (no face visible)",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-25a9f69d99b5c8d15521.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S07",
      "title": "S07 · Skit2 two-shot: Ranger left grabs Houyi bow right",
      "start": 20.083333,
      "end": 24.791667,
      "duration": 4.708333,
      "framing": "生成镜段/接力窗",
      "action": "S07 · Skit2 two-shot: Ranger left grabs Houyi bow right",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-dd57066bf3cf84ed2b37.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S08",
      "title": "S08 · Skit2 OTS back of navy hat onto Houyi",
      "start": 24.791667,
      "end": 27.416667,
      "duration": 2.625,
      "framing": "源切镜",
      "action": "S08 · Skit2 OTS back of navy hat onto Houyi",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-e49b52636ca70915d8e3.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S09",
      "title": "S09 · Skit2 two-shot: Ranger left holding bow facing Houyi",
      "start": 27.416667,
      "end": 29.208333,
      "duration": 1.791667,
      "framing": "生成镜段/接力窗",
      "action": "S09 · Skit2 two-shot: Ranger left holding bow facing Houyi",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-6dd3b8f1b502ad781f3b.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S10",
      "title": "S10 · Skit3 wide kang: Nezha foreground + Grandma->LC Grandpa on kang",
      "start": 29.208333,
      "end": 31.833333,
      "duration": 2.625,
      "framing": "生成镜段/接力窗",
      "action": "S10 · Skit3 wide kang: Nezha foreground + Grandma->LC Grandpa on kang",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-60a66f3e860a2bdbc259.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S11",
      "title": "S11 · Skit3 side two-shot: Nezha left hands ribbon to Grandma->LC Grandpa right",
      "start": 31.833333,
      "end": 35.041667,
      "duration": 3.208333,
      "framing": "生成镜段/接力窗",
      "action": "S11 · Skit3 side two-shot: Nezha left hands ribbon to Grandma->LC Grandpa right",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-697a12b0e9a011f47484.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S12",
      "title": "S12 · Skit3 front medium: Nezha back left + Grandma->LC Grandpa bundling noodles",
      "start": 35.041667,
      "end": 42.75,
      "duration": 7.708333,
      "framing": "生成镜段/接力窗",
      "action": "S12 · Skit3 front medium: Nezha back left + Grandma->LC Grandpa bundling noodles",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-f76efae50cbfb4cb2147.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S13",
      "title": "S13 · Skit3 hands closeup tying noodles on dark grey jacket lap",
      "start": 42.75,
      "end": 44.25,
      "duration": 1.5,
      "framing": "源切镜",
      "action": "S13 · Skit3 hands closeup tying noodles on dark grey jacket lap",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-1c33fc53bb5945d69f1b.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S14",
      "title": "S14 · Skit4 entry: Staff solo at f0 (keep clean!), Carrier enters -> clear at +54",
      "start": 44.25,
      "end": 48.75,
      "duration": 4.5,
      "framing": "生成镜段/接力窗",
      "action": "S14 · Skit4 entry: Staff solo at f0 (keep clean!), Carrier enters -> clear at +54",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-48812e34428e4e5c2e90.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S15a",
      "title": "S15a · Skit4 OTS back of black hat onto Sun Wukong",
      "start": 48.75,
      "end": 50.958333,
      "duration": 2.208333,
      "framing": "源切镜",
      "action": "S15a · Skit4 OTS back of black hat onto Sun Wukong",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-ebd4bba82d6c49d0d3d0.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S15b",
      "title": "S15b · Skit4 OTS behind Wukong left armor onto Carrier facing camera",
      "start": 50.958333,
      "end": 56.083333,
      "duration": 5.125,
      "framing": "生成镜段/接力窗",
      "action": "S15b · Skit4 OTS behind Wukong left armor onto Carrier facing camera",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-c51e1a45407407bb3f7e.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S16",
      "title": "S16 · Skit4 Wukong solo closeup",
      "start": 56.083333,
      "end": 59.25,
      "duration": 3.166667,
      "framing": "源切镜",
      "action": "S16 · Skit4 Wukong solo closeup",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-086cddd3c7a85198ddce.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S17a",
      "title": "S17a · Ending 3f transition card",
      "start": 59.25,
      "end": 59.375,
      "duration": 0.125,
      "framing": "源切镜",
      "action": "S17a · Ending 3f transition card",
      "prompt": null,
      "seed": null,
      "sourceMode": "source_passthrough",
      "video": null,
      "status": "原片直通镜段；终版中保留。",
      "thumb": "media/img-d88814abd982c8a21341.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    },
    {
      "id": "S17b",
      "title": "S17b · Ending Easter Egg: Demon gate + Scrap collector riding tricycle",
      "start": 59.375,
      "end": 59.916667,
      "duration": 0.541667,
      "framing": "生成镜段/接力窗",
      "action": "S17b · Ending Easter Egg: Demon gate + Scrap collector riding tricycle",
      "prompt": null,
      "seed": null,
      "sourceMode": "v32_rerender_or_reused_stage1",
      "video": null,
      "status": "V32 重渲或复用已验收镜段，并经 Fix5–Fix7 精修；当前版逐镜提交提示词未在站内归档，旧 V4 词不作现版词展示。",
      "thumb": "media/img-cfd92be56167afd5678d.jpg",
      "refs": [
        {
          "label": "QA01_V32_All12Shots_Overview",
          "src": "media/img-0c8a0b5a05fa1591a9b9.webp"
        }
      ]
    }
  ],
  "generation": {
    "model": "MiniMax H3 Viggle Remake + FaceFusion / LC",
    "params": [
      {
        "k": "终版规格",
        "v": "1280×720 · 24 fps · 59.917s"
      },
      {
        "k": "终版",
        "v": "V32 Fix7 · 1438 帧"
      }
    ],
    "notes": [
      "meta.generated 统计原计划中 12 个动态替换窗；7 个原片直通窗不计入。",
      "V4 历史提示词和 seed 已保留在私有旧版备份；V32 的阶段脚本与 Fix5–Fix7 记录已归档，站内不把 V4 词冒称当前版。",
      "V32 对 12 个替换窗进行整片重渲与面部稳定修复；Fix5–Fix7 进一步修正胡须鬓角、同框构图、镜片反光和 S04 面部漂移及肤色，保留四段小品与结尾彩蛋。"
    ]
  },
  "deliverables": [
    {
      "name": "东北神话四段_图6LC全角色替换_东北原味配音_改奶奶版_V32全片终版_720p.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/dongbei-myth-four-skits-v5-60s--9562fae5737885e719b1.mp4",
      "note": "V32 Fix7 封盘终版 · 59.917s"
    }
  ]
});
