window.registerProject({
  "id": "study-duo-dance-v2-22s",
  "title": "书房白膜双人夸张戏服舞｜V2 重制",
  "subtitle": "2026-11-13 · V2 · 已验收本地终版",
  "logline": "V2 两段原生生成，213+308 帧；V1 失败基线排除。",
  "date": "2026-11-13",
  "tags": [
    "V2",
    "已生成",
    "终版归档",
    "16:9",
    "MiniMax H3 FeiHou Easy"
  ],
  "model": "MiniMax H3 FeiHou Easy + SeedVR2.5",
  "modelShort": "MiniMax H3 FeiHou Easy",
  "poster": "media/img-c153fd4be62651099702.jpg",
  "film": {
    "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/study-duo-dance-v2-22s--dd274531de3c59ea25ed.mp4",
    "duration": 21.711,
    "width": 1920,
    "height": 1080,
    "fps": "24/1"
  },
  "meta": {
    "shots": 2,
    "generated": 2,
    "durationSec": 21.711,
    "resolution": "1920×1080",
    "fps": "24/1",
    "aspect": "16:9",
    "style": "V2 两段原生生成，213+308 帧；V1 失败基线排除。"
  },
  "synopsis": [
    "V2 两段原生生成，213+308 帧；V1 失败基线排除。",
    "逐镜时间码和提示词以原生产计划及提示词构建函数为准；原片直通段明确标出。"
  ],
  "pipeline": [
    {
      "stage": "源素材与镜段计划",
      "tool": "原生产工程",
      "note": "逐镜边界、seed 和提示词按生产计划重建；未归档项在镜头卡明示。"
    },
    {
      "stage": "成片与验收",
      "tool": "MiniMax H3 FeiHou Easy + SeedVR2.5",
      "note": "V2 终版；QA 图卡和本地来源账本已归档。"
    }
  ],
  "props": [
    {
      "id": "QA01",
      "name": "11月13日_05_全片十六帧抽检总表",
      "image": "media/img-bde0ba8f69a1eddc40b7.webp",
      "desc": "V2 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA02",
      "name": "11月13日_06_白膜参考vs成片夸张戏服_1比1动作与造型对比表",
      "image": "media/img-5d608023a57ae4571973.webp",
      "desc": "V2 终版验收图卡；来源与哈希见本地账本。"
    },
    {
      "id": "QA03",
      "name": "11月13日_00_双人书房夸张戏服造型设计定妆总卡",
      "image": "media/img-aa5b78854a65c49a50e5.webp",
      "desc": "V2 终版验收图卡；来源与哈希见本地账本。"
    }
  ],
  "shots": [
    {
      "id": "S01",
      "title": "书房双人舞 · 第一段",
      "start": 0,
      "duration": 8.875,
      "framing": "生成窗 / 终版时间段",
      "action": "书房双人舞 · 第一段",
      "prompt": "[video editing]\nsubject_definitions:\n- <Subject 1> (from <Picture 1>): 东亚青年男士，短而蓬松的黑发，阳光灿烂的笑容，头戴朱红金绣双绒球醒狮发带，身穿夸张上翘金色云龙立体肩甲与哑光朱红暗纹织锦短上衣，前臂束利落黑金刺绣护腕（无宽袖遮挡双手），腰系宽幅金色大蝴蝶结腰封，下穿极其蓬松夸张的哑光朱红大灯笼裤并束脚于黑金刺绣武术短靴。<Picture 1> 的灰色纯色底只是参考底色，绝不进画面。\n- <Subject 2> (from <Picture 2>): 东亚中年男士，圆润和蔼面容，佩戴银色半框细长方眼镜，黑色微卷短发顶束精致青玉金饰逍遥小发冠，身穿夸张层叠云白与青玉色祥云刺绣云肩、哑光云白棉丝交领上衣，手腕为利落青玉刺绣窄袖口（无宽袖遮挡双手），腰系青玉金饰飘带腰封，下穿极其蓬松夸张的哑光云白大灯笼裤与白玉青纹短靴。<Picture 2> 的灰色纯色底只是参考底色，绝不进画面。\n- <Subject 3> (in <Video 1> left): 原视频左侧无五官纯红光滑3D人偶。\n- <Subject 4> (in <Video 1> right): 原视频右侧无五官灰白光滑3D人偶。\n\nsummary:\n在中式书法书房宽敞明亮的浅灰石砖地面上，画面左侧用 <Subject 1> 从头到脚整个人替换掉 <Subject 3>，画面右侧用 <Subject 2> 从头到脚整个人替换掉 <Subject 4>，两位真人舞者按 <Video 1> 的精确节拍欢快跳双人夸张国风喜剧舞。\n\nretention_analysis:\n- <Subject 1> (appears in [Shot 1]): fully_preserved - 完整保留 <Picture 1> 青年男士的五官脸型、笑容、红金绒球发带、金色云龙翘肩甲、哑光朱红短衣、黑金束袖护腕、金腰封、朱红大灯笼裤与黑金战靴。\n- <Subject 2> (appears in [Shot 1]): fully_preserved - 完整保留 <Picture 2> 眼镜中年男士的圆脸五官、银色半框细长方眼镜、青玉发冠、云白青玉层叠云肩、哑光云白上衣、青玉窄袖口、青玉腰封、云白大灯笼裤与白玉短靴。\n- <Video 1> (scene, camera and motion of the current fragment): weak_reference - 提供纯白色平整现代吊顶与嵌入式明亮白色矩形LED平板顶灯（绝无深色木梁或暗角压暗）、四周纯白带淡灰细纹的大理石大板墙面、后墙九幅黑框装裱行书条幅、靠墙远置的五把红木明式太师椅、右侧木柜笔架、宽敞明亮的浅灰白色亚光石材地砖、柔和顶光漫射光影、固定平视广角机位以及双人舞蹈动作节奏；画面里左右两位舞者的真人面容、发型与夸张国风戏服完全来自 <Picture 1> 与 <Picture 2>。\n- <Subject 3> (appears in [Shot 1]): attribute_transfer - 左侧动作迁移给 <Subject 1>，排除原红色人偶的无五官光滑头部与纯红塑胶表面。\n- <Subject 4> (appears in [Shot 1]): attribute_transfer - 右侧动作迁移给 <Subject 2>，排除原灰白人偶的无五官光滑头部与灰白塑胶表面。\n\ndetailed_description:\n- [Shot 1] 专业电影摄影机实拍的真人双人舞蹈视频，真实细腻的人类皮肤毛孔纹理与哑光织物垂坠褶皱，纯白色平整现代吊顶与嵌入式明亮白色矩形LED平板顶灯（绝无深色木梁或暗角压暗）、四周纯白带淡灰细纹的大理石大板墙面与宽敞明亮的浅灰白色亚光石材地砖，室内明亮柔和白色漫射光均匀照亮全屋并在浅灰地砖投下柔和接触暗影。从这一块的第一帧起、每个镜头的第一帧起，画面左侧的人从头到脚已经是 <Subject 1>，画面右侧的人从头到脚已经是 <Subject 2>。原片左侧是无五官纯红光滑人偶，换成 <Subject 1> 后是头戴红金绒球发带、身披金色云龙翘肩甲、穿朱红织锦衣与黑金束袖护腕及朱红大灯笼裤的阳光东亚青年；原片右侧是无五官灰白光滑人偶，换成 <Subject 2> 后是戴银色半框细长方眼镜、束青玉发冠、披云白青玉层叠云肩、穿云白窄袖上衣与云白大灯笼裤的和蔼东亚中年男士。两人在宽敞明亮的浅灰地砖前景地面上欢快起舞：<Subject 1> 与 <Subject 2> 双手利落叉腰随节拍扭胯律动，<Subject 2> 兴奋原地高高跃起双臂高举欢呼，落地后与双臂高举摇摆的 <Subject 1> 默契转身相视互动，夸张大灯笼裤与腰带随舞步灵动起伏，手掌手指清晰自然，后墙九幅书法条幅与五把红木椅静止清晰。\n\noverall_soundscape:\n室内安静明亮的书房环境声，伴随轻快欢腾的国风电子舞曲节拍。\n\nnon_diegetic_music:\n欢快动感的国风流行舞曲配乐。",
      "seed": null,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/study-duo-dance-v2-22s--c6d13c2bfe5281096d77.mp4",
      "status": "V2 原生生成段已归档；终版使用该段",
      "thumb": "media/img-bdae0934ee7908477d28.jpg",
      "refs": [
        {
          "label": "11月13日_05_全片十六帧抽检总表",
          "src": "media/img-bde0ba8f69a1eddc40b7.webp"
        }
      ]
    },
    {
      "id": "S02",
      "title": "书房双人舞 · 第二段",
      "start": 8.875,
      "duration": 12.833333,
      "framing": "生成窗 / 终版时间段",
      "action": "书房双人舞 · 第二段",
      "prompt": "[video editing]\nsubject_definitions:\n- <Subject 1> (from <Picture 1>): 东亚青年男士，短而蓬松的黑发，阳光灿烂的笑容，头戴朱红金绣双绒球醒狮发带，身穿夸张上翘金色云龙立体肩甲与哑光朱红暗纹织锦短上衣，前臂束利落黑金刺绣护腕（无宽袖遮挡双手），腰系宽幅金色大蝴蝶结腰封，下穿极其蓬松夸张的哑光朱红大灯笼裤并束脚于黑金刺绣武术短靴。<Picture 1> 的灰色纯色底只是参考底色，绝不进画面。\n- <Subject 2> (from <Picture 2>): 东亚中年男士，圆润和蔼面容，佩戴银色半框细长方眼镜，黑色微卷短发顶束精致青玉金饰逍遥小发冠，身穿夸张层叠云白与青玉色祥云刺绣云肩、哑光云白棉丝交领上衣，手腕为利落青玉刺绣窄袖口（无宽袖遮挡双手），腰系青玉金饰飘带腰封，下穿极其蓬松夸张的哑光云白大灯笼裤与白玉青纹短靴。<Picture 2> 的灰色纯色底只是参考底色，绝不进画面。\n- <Subject 3> (in <Video 1> left): 原视频左侧无五官纯红光滑3D人偶。\n- <Subject 4> (in <Video 1> right): 原视频右侧无五官灰白光滑3D人偶。\n\nsummary:\n在中式书法书房宽敞明亮的浅灰石砖地面上，画面左侧用 <Subject 1> 从头到脚整个人替换掉 <Subject 3>，画面右侧用 <Subject 2> 从头到脚整个人替换掉 <Subject 4>，两位真人舞者按 <Video 1> 的精确节拍欢快跳双人夸张国风喜剧舞。\n\nretention_analysis:\n- <Subject 1> (appears in [Shot 1]): fully_preserved - 完整保留 <Picture 1> 青年男士的五官脸型、笑容、红金绒球发带、金色云龙翘肩甲、哑光朱红短衣、黑金束袖护腕、金腰封、朱红大灯笼裤与黑金战靴。\n- <Subject 2> (appears in [Shot 1]): fully_preserved - 完整保留 <Picture 2> 眼镜中年男士的圆脸五官、银色半框细长方眼镜、青玉发冠、云白青玉层叠云肩、哑光云白上衣、青玉窄袖口、青玉腰封、云白大灯笼裤与白玉短靴。\n- <Video 1> (scene, camera and motion of the current fragment): weak_reference - 提供纯白色平整现代吊顶与嵌入式明亮白色矩形LED平板顶灯（绝无深色木梁或暗角压暗）、四周纯白带淡灰细纹的大理石大板墙面、后墙九幅黑框装裱行书条幅、靠墙远置的五把红木明式太师椅、右侧木柜笔架、宽敞明亮的浅灰白色亚光石材地砖、柔和顶光漫射光影、固定平视广角机位以及双人舞蹈动作节奏；画面里左右两位舞者的真人面容、发型与夸张国风戏服完全来自 <Picture 1> 与 <Picture 2>。\n- <Subject 3> (appears in [Shot 1]): attribute_transfer - 左侧动作迁移给 <Subject 1>，排除原红色人偶的无五官光滑头部与纯红塑胶表面。\n- <Subject 4> (appears in [Shot 1]): attribute_transfer - 右侧动作迁移给 <Subject 2>，排除原灰白人偶的无五官光滑头部与灰白塑胶表面。\n\ndetailed_description:\n- [Shot 1] 专业电影摄影机实拍的真人双人舞蹈视频，真实细腻的人类皮肤毛孔纹理与哑光织物垂坠褶皱，室内顶部柔光自然包裹人物面部与衣褶并在浅灰地砖投下柔和接触暗影。从这一块的第一帧起、每个镜头的第一帧起，画面左侧的人从头到脚已经是 <Subject 1>，画面右侧的人从头到脚已经是 <Subject 2>。原片左侧是无五官纯红光滑人偶，换成 <Subject 1> 后是头戴红金绒球发带、身披金色云龙翘肩甲、穿朱红织锦衣与黑金束袖护腕及朱红大灯笼裤的阳光东亚青年；原片右侧是无五官灰白光滑人偶，换成 <Subject 2> 后是戴银色半框细长方眼镜、束青玉发冠、披云白青玉层叠云肩、穿云白窄袖上衣与云白大灯笼裤的和蔼东亚中年男士。两人在宽敞的书法书房前景地面上默契合舞：<Subject 1> 与 <Subject 2> 先背对镜头彼此牵手随节拍欢快扭胯摇摆，随即轻盈转身面向镜头，手拉手同步单腿平衡跳跃与俏皮踢腿，最后两人双手利落叉腰、神气十足地面向镜头欢笑定格，夸张大灯笼裤与云肩随舞步自然摆动，双手清晰不遮脸，后墙九幅书法条幅与五把红木椅稳固清晰。\n\noverall_soundscape:\n室内安静明亮的书房环境声，伴随轻快欢腾的国风电子舞曲节拍。\n\nnon_diegetic_music:\n欢快动感的国风流行舞曲配乐。",
      "seed": null,
      "sourceMode": "generated_clip",
      "video": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/study-duo-dance-v2-22s--115f8dd6c0dc2c7028a7.mp4",
      "status": "V2 原生生成段已归档；终版使用该段",
      "thumb": "media/img-be26fc95c89b0e76c2e3.jpg",
      "refs": [
        {
          "label": "11月13日_05_全片十六帧抽检总表",
          "src": "media/img-bde0ba8f69a1eddc40b7.webp"
        }
      ]
    }
  ],
  "generation": {
    "model": "MiniMax H3 FeiHou Easy + SeedVR2.5",
    "params": [
      {
        "k": "终版规格",
        "v": "1920×1080 · 24/1 · 21.711s"
      },
      {
        "k": "版本",
        "v": "V2"
      }
    ],
    "notes": [
      "meta.generated 统计生产计划明确的生成窗/替换镜段；只在拥有独立成片文件时才给逐镜 video。",
      "逐镜 prompt 为源脚本函数和源计划重建的文本，不等同于平台提交日志逐字存证。",
      "V2 两段原生生成，213+308 帧；V1 失败基线排除。"
    ]
  },
  "deliverables": [
    {
      "name": "11月13日_书房白膜双人夸张戏服舞_A机H3生成成片_1080p.mp4",
      "src": "https://github.com/aikingtai-ctrl/jintai-film-showcase/releases/download/media-v1/study-duo-dance-v2-22s--dd274531de3c59ea25ed.mp4",
      "note": "V2 终版 · 21.711s"
    }
  ]
});
