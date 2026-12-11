window.registerProject({
  "id": "kingtai-zaojie-sanctuary-180s",
  "title": "造界：光影圣殿｜金泰 AI 三维视觉盛宴｜180秒",
  "subtitle": "Three.js 1080p60 确定性程序化三维 × 五章 20 镜 × 06 对抗审计 9.13 / 10.0 PASS",
  "logline": "历时两轮对抗式审计打磨的 3 分钟 Three.js 程序化三维品牌视觉交响大片：汇聚 JTα/JTβ/JTΔ 算力集群、CAM A-F 六机位空间预演、半激光点云半唐代鎏金战甲 45° 斜切蜕变、十二黑曜方尖碑与双盲 ≥9.0 审计日全食奇观。",
  "date": "2026-11-10",
  "tags": [
    "Three.js",
    "60fps",
    "程序化三维",
    "Music 3",
    "双盲审计PASS",
    "金泰AI",
    "16:9",
    "已生成"
  ],
  "model": "Three.js Deterministic 60fps Renderer + MiniMax Music 3 (180s 整轨)",
  "modelShort": "Three.js + Music 3",
  "poster": "media/img-86fbf92489b12442f64b.webp",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-zaojie-sanctuary-180s--f83b408ce68ad117c75e.mp4",
    "duration": 180,
    "width": 1920,
    "height": 1080,
    "fps": "60"
  },
  "meta": {
    "shots": 10,
    "generated": 1,
    "durationSec": 180,
    "resolution": "1920×1080",
    "fps": "60",
    "aspect": "16:9",
    "style": "玄墨镜海 × 拉丝赤金 × 激光点云青蓝，l>6.0 软肩高光滚降搭配径向暗墨衬底。"
  },
  "synopsis": [
    "五章 20 镜全景展示金泰自研 AI 影视工业体系：从底层算力集群、六机位 3D 导演台、半点云半金甲实拍转换，到 06 视觉挑刺 × 07 交叉复核 ≥ 9.0 分才予放行的双盲质控机制，最后归宗至拉丝赤金 K 字巨碑。",
    "v2 终审由 06 视觉对抗审计官逐一核验封闭 6 大 P0/P1 缺陷（高光过曝、遮幅切字、棋子雕像退化、半点云同框、三棱镜数量、检视板汉字乱码），拿下 9.13 / 10.0 PASS（-14.41 LUFS、decode_errors=0；站内展映采用 crf 20 + faststart 网页流畅版，原始 1.02GB 母带归档于工作目录）。"
  ],
  "concept": {
    "rules": [
      "软肩高光滚降（l > 6.0）：防止白平衡过曝吞没字母与金属雕刻细节。",
      "2.39:1 遮幅安全钳位：所有 JTα/JTβ/JTΔ 标签与字幕严禁越界触边。",
      "双盲 9.0 门槛可视化：将 06/07 双审计门禁直接筑成三维日全食与三棱镜奇观。"
    ],
    "directorMethod": "代码级 Three.js 确定性状态机渲染 10,800 帧（180.0s），搭配 MiniMax Music 3 一次性合成 3 分钟交响电子音轨并按音乐段落精准踩拍切镜。"
  },
  "pipeline": [
    {
      "stage": "① 节拍图谱与 K 字轮廓提取",
      "tool": "Audio Envelope + k_contours.json",
      "note": "锁定 180.0s 音轨节拍落点与片尾拉丝 K 字矢量轮廓。"
    },
    {
      "stage": "② Three.js 60fps 三维群落构建",
      "tool": "Three.js + Custom GLSL + 软肩后处理",
      "note": "v2 升级重檐大殿、全身青铜雕像、踏水涟漪与 45° 斜切点云战甲。"
    },
    {
      "stage": "③ 06 对抗式视觉终审",
      "tool": "06-jintai-adversarial-visual-critic",
      "note": "由初审 6.80 返工打磨至 9.13 / 10.0 PASS 放行。"
    },
    {
      "stage": "④ 网页端 faststart 转码优化",
      "tool": "FFmpeg H.264 crf20 +faststart",
      "note": "将 1.02GB 超高码率母带优化为展示站秒开 1080p60 流媒体版。"
    }
  ],
  "props": [
    {
      "id": "QA-4V",
      "name": "影视四联标准检视板 (9.13 PASS)",
      "desc": "终审签发板，NotoSansSC-VF 中文无乱码、全项指标汇总。",
      "image": "media/img-b6257a6d03dc965a8c47.webp"
    },
    {
      "id": "QA-20",
      "name": "全片 20 镜抽帧总览接触表",
      "desc": "f_0005.00 至 f_0177.00 二十帧完整时间轴检视。",
      "image": "media/img-32ecb9c93597b298d6a0.webp"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "序章 · 玄墨镜面与金泰算力脉冲觉醒",
      "start": 0,
      "duration": 15,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "Three.js 径向光影圣殿揭幕，低照高对比弦乐与脉冲同频。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 序章 · 玄墨镜面与金泰算力脉冲觉醒 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-zaojie-sanctuary-180s--a8c9fba91a01696d621a.mp4",
      "thumb": "media/img-2518bdfa960b36d10c1f.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S02",
      "title": "第一幕 · JTα / JTβ / JTΔ 算力集群矩阵",
      "start": 15,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "在 2.39:1 遮幅安全区内稳健呈现金泰集群三节点核心命名与拓扑光束。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第一幕 · JTα / JTβ / JTΔ 算力集群矩阵 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-9c72eeccf14d66de3ca2.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S03",
      "title": "第二幕 · 弘文典籍四库与历史纹样解析",
      "start": 33,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "将传统古籍典制与唐代甲胄制式转译为高精度三维结构光纹。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第二幕 · 弘文典籍四库与历史纹样解析 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-29bae379c4d202d7cdba.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S04",
      "title": "第三幕 · 影视殿堂廊柱与斗拱重檐",
      "start": 51,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "软肩高光滚降算法根除过曝眩光，展现廊柱飞檐翼角建筑群。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第三幕 · 影视殿堂廊柱与斗拱重檐 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-1d58c0d9c489dba5f1d8.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S05",
      "title": "第四幕 · CAM A–F 六机位三维导演预演台",
      "start": 69,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "统帅青铜鎏金雕像居于核心，六台虚拟摄影机沿 米制轨道同步环绕校验。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第四幕 · CAM A–F 六机位三维导演预演台 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-ed33034994162a0cc885.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S06",
      "title": "第五幕 · 夕照古战场统帅与谋士双雕像",
      "start": 87,
      "duration": 15,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "暖赤斜阳驱动青铜鎏金质感与长影透视，地面涟漪零伪影。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第五幕 · 夕照古战场统帅与谋士双雕像 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-dac0be4f353fa9744098.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S07",
      "title": "第六幕 · 半点云半鎏金甲 45° 光学刀锋蜕变（精华预览）",
      "start": 102,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "左上半唐代鎏金山文甲战神 × 右下半青蓝激光点云同框 45° 对角线实时生成切换。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第六幕 · 半点云半鎏金甲 45° 光学刀锋蜕变（精华预览） · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-08c0da0bb46409364af9.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S08",
      "title": "第七幕 · 十二座黑曜金棱方尖碑阵",
      "start": 120,
      "duration": 18,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "十二方尖碑加粗强化工业体量，受控顶光与地面倒影形成建筑级纵深。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第七幕 · 十二座黑曜金棱方尖碑阵 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-c9c2391c63856b1d0a87.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S09",
      "title": "第八幕 · 双盲对抗审计门禁（≥ 9.0 PASS）与日全食钻石环",
      "start": 138,
      "duration": 21,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "同屏呈现 06 视觉挑刺 × 07 交叉复核 ≥9.0 放行闸门、三重八面体棱镜与翡翠双螺旋。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 第八幕 · 双盲对抗审计门禁（≥ 9.0 PASS）与日全食钻石环 · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-1e0d21c0623298cff977.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    },
    {
      "id": "S10",
      "title": "终章 · 拉丝赤金「K」字巨碑与“万象归宗，光影有序”",
      "start": 159,
      "duration": 21,
      "framing": "2.39:1 超宽银幕 Three.js 实时程序化三维",
      "camera": "60fps 确定性时间轴摄像机轨道 · PostProcessing 软肩滚降",
      "action": "玄墨镜海之上拉丝赤金巨碑稳重加冕，GB 45438-2025 合规收束 10,800 帧。",
      "prompt": "Three.js deterministic procedural WebGL cinema · 终章 · 拉丝赤金「K」字巨碑与“万象归宗，光影有序” · soft-shoulder bloom rolloff · radial dark subtitle scrim.",
      "refs": [
        {
          "label": "影视四联标准检视板 (9.13 PASS)",
          "src": "media/img-b6257a6d03dc965a8c47.webp"
        }
      ],
      "video": "",
      "thumb": "media/img-d2b0369122f4e886f910.webp",
      "model": "Three.js 60fps Engine + MiniMax Music 3",
      "params": "1920×1080 @ 60fps · Web 优化压制版 (原母带 1.02 GB)",
      "status": "已合入成片 (9.13 PASS)"
    }
  ],
  "generation": {
    "model": "Three.js 60fps 确定性程序化引擎 + MiniMax Music 3",
    "params": [
      {
        "k": "原母带指纹",
        "v": "10,800 帧 · 180.0s · -14.41 LUFS · 1,046.8 MB"
      },
      {
        "k": "站内流媒体版",
        "v": "1920×1080 @ 60fps · 285.42 MB (+faststart)"
      },
      {
        "k": "06 二审裁决",
        "v": "9.13 / 10.0 PASS (构图9.1 · 三维8.8 · 叙事9.3 · 合规9.1 · 技术9.5)"
      }
    ],
    "notes": [
      "展示站内 film.mp4 为保留 1080p60 丝滑度的网页优化版本（原始 1.02GB 高码母带仍留存于 Claude产出 目录）。"
    ]
  },
  "deliverables": [
    {
      "name": "金泰AI_造界光影圣殿_1080p60_站内流媒体版.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/kingtai-zaojie-sanctuary-180s--f83b408ce68ad117c75e.mp4",
      "note": "180.0s · 1080p60 · 285.42 MB"
    },
    {
      "name": "影视四联标准检视板.jpg",
      "src": "media/img-b6257a6d03dc965a8c47.webp",
      "note": "06 终审 9.13 PASS 四联板"
    },
    {
      "name": "全片20镜接触表_sheet.jpg",
      "src": "media/img-32ecb9c93597b298d6a0.webp",
      "note": "20 镜抽帧总表"
    }
  ]
});
