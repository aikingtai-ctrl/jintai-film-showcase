window.registerProject({
  "id": "combat-hongkong-wooden-gallery-5s",
  "title": "双人打戏｜港风暗调木楼轻功交锋",
  "subtitle": "2026-12-02 · 独立成片 · 已验收本地终版",
  "logline": "四风格打戏实测中的独立短片：港风暗调木楼轻功交锋。四条原片分别生成，未合成一部长片。",
  "date": "2026-12-02",
  "tags": [
    "独立成片",
    "已生成",
    "终版归档",
    "16:9",
    "MiniMax H3 SelfLift · 四风格打戏"
  ],
  "model": "MiniMax H3 SelfLift · 四风格打戏",
  "modelShort": "MiniMax H3 SelfLift · 四风格打戏",
  "poster": "media/img-d83f4afd7ea234f8beba.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-hongkong-wooden-gallery-5s--095e8f7fd0483e530cea.mp4",
    "duration": 5.167,
    "width": 1664,
    "height": 928,
    "fps": "24/1"
  },
  "meta": {
    "shots": 1,
    "generated": 1,
    "durationSec": 5.167,
    "resolution": "1664×928",
    "fps": "24/1",
    "aspect": "16:9",
    "style": "四风格打戏实测中的独立短片：港风暗调木楼轻功交锋。四条原片分别生成，未合成一部长片。"
  },
  "synopsis": [
    "四风格打戏实测中的独立短片：港风暗调木楼轻功交锋。四条原片分别生成，未合成一部长片。",
    "该短片的完整提示词与 seed 来自原始 shots_4styles.json；四种风格各为独立 5 秒成片。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "该短片的完整提示词与 seed 来自原始 shots_4styles.json；四种风格各为独立 5 秒成片。"
    },
    {
      "stage": "成片与验收",
      "tool": "MiniMax H3 SelfLift · 四风格打戏",
      "note": "独立成片 终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "QC_01_hk",
      "image": "media/img-38dcce5d11640c088b24.jpg",
      "desc": "独立成片 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "双人打戏｜港风暗调木楼轻功交锋",
      "start": 0,
      "end": 5.166667,
      "duration": 5.166667,
      "framing": "生成镜段/接力窗",
      "action": "双人打戏｜港风暗调木楼轻功交锋",
      "prompt": "港风经典武侠电影实拍质感，low-key暗调氛围，35mm胶片细腻颗粒，复古冷暖电影调色，深夜微雨薄雾，仅以走廊摇曳烛火与斜射天窗月光照亮深夜古旧木楼二层回廊（地面木板、垂直木柱横梁、边界木雕护栏层次分明）。画面内仅有两位角色完整入画：<Picture 1>的年轻短发中国男子身穿藏青色粗布短打武服，神情凌厉；<Picture 2>佩戴细银边矩形眼镜的中年男子身穿深褐色中式长衫、手执乌木短棍，气场沉稳如老派武馆宗师。摄影机采用中景侧向连贯跟拍一镜到底。第0到1.5秒，两人已于木楼回廊正面交锋，年轻男子足尖重踏左侧木柱蹬点、借墙角横梁反力凌空腾身翻越。第1.5到3.3秒，年轻男子在空中完成拧腰旋踢单动作后落地屈膝缓冲踩裂脚下木板，木屑四溅，顺势抄起地面长条木凳迎面格挡中年宗师横向扫来的乌木短棍，棍凳重撞瞬间木凳崩裂、木片与尘灰向两侧炸飞，灯笼剧烈摇曳。第3.3到5.2秒，戴眼镜的中年宗师沉腕发力反震，将年轻男子震退两步滑擦木板撞上木格门，两人衣袍发丝被劲风狂卷，稳稳对峙定格。声音仅有鞋底踏木闷响、乌木棍砸裂木凳的清脆炸裂声、衣料破风与雨夜风声，两人全程紧闭双唇专注交锋。",
      "seed": 202612021,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-hongkong-wooden-gallery-5s--095e8f7fd0483e530cea.mp4",
      "status": "本片为独立生成短片；镜头播放与主片是同一文件。",
      "thumb": "media/img-0f3bc073d96c8e0b04fb.jpg",
      "refs": [
        {
          "label": "QC_01_hk",
          "src": "media/img-38dcce5d11640c088b24.jpg"
        }
      ]
    }
  ],
  "generation": {
    "model": "MiniMax H3 SelfLift · 四风格打戏",
    "params": [
      {
        "k": "终版规格",
        "v": "1664×928 · 24/1 · 5.167s"
      },
      {
        "k": "版本",
        "v": "独立成片"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "提示词为原始批次计划原文；用户上传的参考人像及本机路径不公开。",
      "四风格打戏实测中的独立短片：港风暗调木楼轻功交锋。四条原片分别生成，未合成一部长片。"
    ]
  },
  "deliverables": [
    {
      "name": "01_港风暗调木楼_轻功蹬点交锋.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-hongkong-wooden-gallery-5s--095e8f7fd0483e530cea.mp4",
      "note": "独立成片 终版 · 5.167s"
    }
  ]
});
