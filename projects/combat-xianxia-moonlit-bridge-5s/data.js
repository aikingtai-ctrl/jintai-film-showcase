window.registerProject({
  "id": "combat-xianxia-moonlit-bridge-5s",
  "title": "双人打戏｜月下石桥仙侠擦身对剑",
  "subtitle": "2026-12-02 · 独立成片 · 已验收本地终版",
  "logline": "四风格打戏实测中的独立短片：月下石桥仙侠擦身对剑。四条原片分别生成，未合成一部长片。",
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
  "poster": "media/img-08071b758177292f9542.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-xianxia-moonlit-bridge-5s--b9d9ea28d53519ba3da9.mp4",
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
    "style": "四风格打戏实测中的独立短片：月下石桥仙侠擦身对剑。四条原片分别生成，未合成一部长片。"
  },
  "synopsis": [
    "四风格打戏实测中的独立短片：月下石桥仙侠擦身对剑。四条原片分别生成，未合成一部长片。",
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
      "name": "QC_02_xianxia",
      "image": "media/img-d45340a34d18ed7f3881.jpg",
      "desc": "独立成片 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "双人打戏｜月下石桥仙侠擦身对剑",
      "start": 0,
      "end": 5.166667,
      "duration": 5.166667,
      "framing": "生成镜段/接力窗",
      "action": "双人打戏｜月下石桥仙侠擦身对剑",
      "prompt": "仿真人东方仙侠电影实拍质感，月色银辉笼罩薄雾弥漫的古石桥与平静河面，石桥栏杆挂着一盏暖黄古灯笼，能量色彩全程锁定清青色与深紫色各自独立。画面内仅有两位角色：<Picture 1>的年轻短发中国男子身穿月白绣青竹宽袖古装道袍、手持青锋长剑；<Picture 2>佩戴细银边矩形眼镜的中年男子身穿玄紫暗纹宽袍、手持玄铁折扇，儒雅凌厉。摄影机以柔和平稳跟拍结合微距推近呈现飘逸质感。第0到1.0秒为开场留白，暖黄灯笼倒映在静谧河面，微风吹动两人宽大衣袖与发梢。第1.0到2.8秒，年轻男子足尖点地轻跃腾空转体，落脚石桥青砖留下青色沙线与飞溅水花记分痕，青锋剑脊拉出一道线性可追踪的清青色能量尾迹掠过桥心。第2.8到4.2秒，戴眼镜的中年男子手腕轻抖将玄铁折扇展旋掷出，空中仅此一把折扇划出深紫色气丝与空气涟漪，随即旋腕接扇回握，两人在桥心高速贴面擦身错位交锋，宽大衣袂与袖摆始终慢半拍顺势曳尾飞扬。第4.2到5.2秒，擦身劲风轻削断年轻男子一缕鬓发并划开肩袖，青紫气丝缓缓衰减消散，石桥细微裂纹与水面涟漪渐渐平息。声音仅有夜风拂水声、折扇开合破空脆响、剑鸣清越与衣袖猎猎拂动声，两人全程静默闭口。",
      "seed": 202612022,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-xianxia-moonlit-bridge-5s--b9d9ea28d53519ba3da9.mp4",
      "status": "本片为独立生成短片；镜头播放与主片是同一文件。",
      "thumb": "media/img-70459bc85c9eac80e9c7.jpg",
      "refs": [
        {
          "label": "QC_02_xianxia",
          "src": "media/img-d45340a34d18ed7f3881.jpg"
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
      "四风格打戏实测中的独立短片：月下石桥仙侠擦身对剑。四条原片分别生成，未合成一部长片。"
    ]
  },
  "deliverables": [
    {
      "name": "02_仿真人仙侠_月下石桥擦身对剑.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/combat-xianxia-moonlit-bridge-5s--b9d9ea28d53519ba3da9.mp4",
      "note": "独立成片 终版 · 5.167s"
    }
  ]
});
