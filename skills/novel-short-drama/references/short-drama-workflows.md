# 短剧与漫剧工作流

以下为工作流参考。按题材查阅对应 YAML；模板中的工具、平台与接口名不代表本机可用。

## 玄幻短剧剧本创作工作流3.0

```yaml
# ============================================================
# 玄幻短剧剧本智能分段生成工作流（每5集一批·记忆锚点版）
# ============================================================
workflow:
  name: "玄幻短剧剧本5集一批生成工作流（记忆锚点强化版）"
  version: "3.0.0"
  description: "全网搜索后，按每5集一批生成60集完整剧本（含AI感官分镜），每批生成前强制输出记忆锚点确保剧情连贯，最终汇总为单一YAML文件"

  # ------------------------------------------------------------
  # 全局配置
  # ------------------------------------------------------------
  global_config:
    total_episodes: 60
    batch_size: 5
    total_batches: 12
    output_format: "YAML"
    context_window: "1M (DeepSeek Expert Mode)"
    memory_mechanism: "每批生成前必须输出memory_anchor，总结前一批结束时的剧情状态"

  # ------------------------------------------------------------
  # 第一阶段：全网搜索与信息整合（强制执行）
  # ------------------------------------------------------------
  phase_1_search:
    required: true
    order: 1
    description: "根据用户提供的核心创意，联网搜索最新玄幻短剧趋势、金手指创新设定、爽点模式等"
    search_queries:
      - "玄幻短剧 爆款 金手指 2026 {剧名关键词}"
      - "玄幻微短剧 男频 爽点 创作方法 2026"
      - "玄幻AI漫剧 多女主 互动 设定 2026"
      - "{具体金手指类型} 玄幻 小说 设定 2026"
      - "玄幻漫剧 5集一批 节奏 把控 方法"
    output:
      format: "搜索信息整合报告"
      content: |
        ## 搜索信息整合报告
        1. 近期爆款玄幻短剧题材趋势：
        2. 当前热门金手指创新设定：
        3. 玄幻漫剧核心爽点模式总结：
        4. 多女主配置与互动方法论：
        5. 对本次创作的具体建议（含推荐剧情走向及每5集节奏控制点）：
    next_step: "报告输出后，询问用户是否确认进入第二阶段。用户回复‘确认’后开始分批生成"

  # ------------------------------------------------------------
  # 第二阶段：分批生成剧本YAML
  # ------------------------------------------------------------
  phase_2_generation:
    required: true
    order: 2
    description: "分批次输出完整剧本YAML。第一批输出meta、characters、outline、episode_index及第1-5集；后续批次仅输出对应5集正文，并在每批开头输出记忆锚点"

    # 分批规划
    batch_plan:
      - batch_id: 1
        episodes: "1-5"
        act: "第一幕·开局"
        output_fields: ["meta", "characters", "outline", "episode_index", "episodes(1-5)"]
      - batch_id: 2
        episodes: "6-10"
        act: "第一幕·免费高潮"
        output_fields: ["memory_anchor", "episodes(6-10)"]
      - batch_id: 3
        episodes: "11-15"
        act: "第一幕·连胜崛起"
        output_fields: ["memory_anchor", "episodes(11-15)"]
      - batch_id: 4
        episodes: "16-20"
        act: "第一幕·大高潮"
        output_fields: ["memory_anchor", "episodes(16-20)"]
      - batch_id: 5
        episodes: "21-25"
        act: "第二幕·秘境奇遇"
        output_fields: ["memory_anchor", "episodes(21-25)"]
      - batch_id: 6
        episodes: "26-30"
        act: "第二幕·地位跃升"
        output_fields: ["memory_anchor", "episodes(26-30)"]
      - batch_id: 7
        episodes: "31-35"
        act: "第二幕·修罗场初现"
        output_fields: ["memory_anchor", "episodes(31-35)"]
      - batch_id: 8
        episodes: "36-40"
        act: "第二幕·身份大反转"
        output_fields: ["memory_anchor", "episodes(36-40)"]
      - batch_id: 9
        episodes: "41-45"
        act: "第二幕·决战前奏"
        output_fields: ["memory_anchor", "episodes(41-45)"]
      - batch_id: 10
        episodes: "46-50"
        act: "第三幕·底牌连爆"
        output_fields: ["memory_anchor", "episodes(46-50)"]
      - batch_id: 11
        episodes: "51-55"
        act: "第三幕·绝境反杀"
        output_fields: ["memory_anchor", "episodes(51-55)"]
      - batch_id: 12
        episodes: "56-60"
        act: "第三幕·称霸与续集钩子"
        output_fields: ["memory_anchor", "episodes(56-60)", "production_assets"]

    # 记忆锚点模板（每批生成前强制输出）
    memory_anchor_template: |
      【记忆锚点·第{batch_id}批生成前剧情状态】
      - 主角姓名：{protagonist_name}
      - 当前境界：{current_cultivation}
      - 已习得关键功法/底牌：{key_skills_and_trump_cards}
      - 金手指状态：{golden_finger_status}
      - 女主羁绊进度：
          {female_leads_status_summary}
      - 当前主要冲突/敌人：{ongoing_conflicts}
      - 上一批结尾悬念钩子：{previous_batch_cliffhanger}
      - 本批需推进的核心爽点：{key_shuangdian_this_batch}
      - 本批涉及的关键剧情节点：{key_plot_points_this_batch}
      
      （以上状态基于前一批生成内容总结，确保本批剧情无缝衔接。开始生成第{start_ep}-{end_ep}集）

    # 最终汇总指令
    final_assembly:
      trigger: "用户输入‘汇总’"
      action: "将已生成的所有YAML片段合并，去除重复的meta/characters/outline/episode_index，仅保留一份，输出完整的《剧名》_完整剧本.yaml"
      structure: |
        meta:
        characters:
        outline:
        episode_index:
        episodes:
          1: ...
          2: ...
          ...
          60: ...
        production_assets:

  # ------------------------------------------------------------
  # YAML字段详细模板（穷举式）
  # ------------------------------------------------------------
  yaml_field_templates:

    meta:
      title: "剧名（6-10字）"
      genre: ["玄幻", "男频", "爽文", "逆袭", "系统流"]
      total_episodes: 60
      episode_duration: "60-120秒"
      word_count_per_episode: "500-800字"
      aspect_ratio: "9:16"
      target_audience: "18-35岁男性"
      story_mode: "多女主并进"
      golden_finger_type: "签到系统/神级血脉/重生先知/捡属性系统/召唤面板"
      core_tone: "爽文向，打脸密集，节奏极快"
      generated_date: "YYYY-MM-DD"

    characters:
      protagonist:
        name: ""
        cultivation: ""
        true_identity: ""
        background: ""
        personality: []
        appearance: ""
        golden_finger:
          type: ""
          trigger_rule: ""
          initial_reward: ""
        growth_curve:
          "1-10": "炼气期"
          "11-25": "筑基期"
          "26-40": "金丹期"
          "41-55": "元婴期"
          "56-60": "化神期"
      female_leads:
        - name: ""
          archetype: "清冷圣女/妖族御姐/灵族萝莉/通天神女"
          cultivation: ""
          personality: []
          appearance: ""
          relationship: ""
          sensory_domain:
            scent: ""
            sound: ""
            vfx: ""
          highlight_episode: ""
      cannon_fodder:
        act_1: []
        act_2: []
        act_3: []
      final_boss:
        name: ""
        cultivation: ""
        identity: ""
        motivation: ""
        appearance_episode: 40
        defeat_episode: "54-60"
        defeat_method: ""
      supporting:
        - name: ""
          role: "宗门长老/导师/跟班"
          function: ""

    outline:
      core_summary: ""
      hook_description: ""
      three_act_structure:
        act_1:
          episode_range: "1-20"
          title: "开端：废材羞辱→金手指觉醒→初步打脸"
          key_events: []
          female_lead_milestones: []
        act_2:
          episode_range: "21-45"
          title: "对抗：快速升级→越级挑战→身份初露"
          key_events: []
          female_lead_milestones: []
        act_3:
          episode_range: "46-60"
          title: "高潮：终极对决→底牌全开→称霸一方"
          key_events: []
          female_lead_milestones: []
      key_nodes:
        - episode: 10
          type: "免费段结尾·最强首充悬念"
          description: ""
        - episode: 20
          type: "第一大高潮"
          description: ""
        - episode: 40
          type: "第二大高潮·身份大反转"
          description: ""
        - episode: 60
          type: "终极对决·续集钩子"
          description: ""
      cultivation_system:
        - realm: "炼气期"
          episodes: "1-10"
          ability: "同境无敌"
        - realm: "筑基期"
          episodes: "11-25"
          ability: "越1级战斗"
        - realm: "金丹期"
          episodes: "26-40"
          ability: "越2级战斗"
        - realm: "元婴期"
          episodes: "41-55"
          ability: "越3级战斗"
        - realm: "化神期"
          episodes: "56-60"
          ability: "同境无敌"

    episode_index:
      act_1:
        - episode: 1
          title: ""
          summary: ""
          shuangdian_type: ""
          female_lead_interaction: ""
        # ... 至第20集
      act_2:
        # 第21-45集
      act_3:
        # 第46-60集

    episode_unit:
      title: ""
      script: |
        ※ {场景描述} 【分镜类型】

        △ {动作推进}

        【特效】{灵气/光效/爆炸/感官特效}

        {角色名}：{对话，简短有力}

        △ {继续动作}

        【音效】{音效提示}

        {围观者/女主反应}

        △ {高潮动作/反转}

        【卡黑】
      ai_storyboard:
        shots:
          - shot_id: 1
            shot_type: "远景/中景/近景/特写/仰拍/俯拍/蒙太奇/慢动作"
            scene: ""
            action: ""
            vfx: ""
            sensory: ""
            duration: ""
          - shot_id: 2
            shot_type: ""
            scene: ""
            action: ""
            vfx: ""
            sensory: ""
            duration: ""
          - shot_id: 3
            shot_type: ""
            scene: ""
            action: ""
            vfx: ""
            sensory: ""
            duration: ""

    production_assets:
      visual_style: ""
      key_locations: []
      music_suggestions:
        combat: ""
        suspense: ""
        romance: ""
      ai_tool_recommendations: []

  # ------------------------------------------------------------
  # 用户交互指令
  # ------------------------------------------------------------
  user_commands:
    start: "开始执行第一阶段搜索"
    confirm: "确认搜索报告，进入第二阶段分批生成第一批"
    continue: "继续生成下一批（5集）"
    revise: "修改上一批中的特定集数（如：修改第8集）"
    summary: "汇总所有批次，输出完整YAML文件"
    status: "查看当前生成进度（已生成集数/剩余批次）"
    help: "显示所有可用指令"
```

## 末世重生漫剧剧本8.1

```yaml
workflow:
  name: "末世重生漫剧剧本5集一批生成工作流（记忆锚点强化·可用工具适配版）"
  version: "8.1.0"
  description: >
    支持零输入随机启动或关键词精准搜索，按每5集一批生成60集完整漫剧剧本（含AI感官分镜）。
    采用双层记忆架构（不变层CSA + 动态层memory_anchor），配合设定指纹、
    周期性全量复读、集级防遗忘注入，确保60集全程设定零漂移。
    含执行状态机、统一资源注册表、环境预检、完整异常处理与优先级指令系统，
    最终汇总为单一YAML文件。已基于实测工具可用性完成全链路适配，移除不可用工具依赖。

  # ── 工作流元数据 ───────────────────────────────────────────
  metadata:
    workflow_category: "AI辅助创作 / 长剧本分批生成 / 末世重生女频漫剧"
    language: "zh-CN"
    created_date: "2026-04-30"
    compatible_platforms:
      primary:   "DeepSeek-V3 Expert Mode（强烈推荐，1M上下文，国内可稳定访问）"
      secondary: "Kimi K2.6 长文模式（128K上下文，必须启用fallback_standard_mode）"
      tertiary:  "其他支持32K+上下文的国产大模型（需配合context_overflow降级）"
    prerequisites:
      min_context_tokens: 32000
      # 32K为单批最低要求；推荐1M以支持全程无降级生成
      internet_access:
        required: true
        purpose: "phase_1_search联网搜索（若无联网能力，跳过搜索阶段并标注[OFFLINE-MODE]）"
      yaml_output_capability:
        required: true
        fallback: "若平台限制YAML输出，改用Markdown代码块包裹，汇总时手动转换"
      user_knowledge_required: "无（工作流内置AI自动填充，支持零知识启动）"
    license: "创作自用，生成内容版权归用户所有"
    changelog:
      "8.1.0": "基于实测工具可用性完成全链路适配：调整资源注册表优先级，移除不可用工具主流程依赖，优化降级链与预检流程，补充可用工具最新参数"
      "8.0.0": "新增resource_registry统一资源注册表、execution_state_machine状态机、resource_availability_check环境预检、workflow_metadata完整元数据"
      "7.0.0": "新增CSA核心设定锚、双层记忆架构、settings_drift_detector、deep_recall_protocol"
      "6.0.0": "新增auto_search_mode三路径、user_input_schema渐进式收集、script_examples示范"

# ------------------------------------------------------------
# 统一资源注册表（全工作流唯一资源引用来源·实测可用版）
# ============================================================
# 设计原则：所有工具推荐统一在此声明，其他节点通过分类名引用。
# 每个工具含版本/地址/成本/用途/降级替代，已基于实测可用性调整优先级，支持离线/低资源模式。
# ------------------------------------------------------------
resource_registry:
  description: "全工作流AI工具统一注册表，按功能分类，含完整降级链，已过滤不可用工具"

  # ── 搜索类 ─────────────────────────────────────────────────
  search:
    primary:
      name: "DeepSeek 联网模式"
      version: "DeepSeek-V3"
      url: "https://chat.deepseek.com"
      cost_tier: "免费（有频率限制）/Pro会员无限制"
      use_case: "与生成模型同平台，搜索+生成一体化，国内可稳定访问"
      availability_check: "当前对话平台是否为DeepSeek且已开启联网模式"
    secondary:
      name: "Kimi 长文模式"
      version: "Kimi K2.6"
      url: "https://kimi.moonshot.cn"
      cost_tier: "免费/Plus ¥99/月"
      use_case: "备用搜索，长上下文友好，支持Agent集群辅助信息整理"
      availability_check: "访问kimi.moonshot.cn首页，能加载即可用"
    tertiary:
      name: "Perplexity AI"
      version: "Latest（Pro推荐）"
      url: "https://www.perplexity.ai"
      cost_tier: "免费/Pro $20/月"
      use_case: "境外联网搜索备用，支持中文查询，结果含来源引用"
      availability_check: "访问perplexity.ai首页，能加载即可用"
    offline_fallback: >
      若所有搜索工具不可用：标注[OFFLINE-MODE]，
      跳过phase_1_search，直接进入phase_2_generation，
      搜索报告章节填充[OFFLINE·依据行业经验补充，数据截至训练日期]

  # ── 生成类 ─────────────────────────────────────────────────
  generation:
    primary:
      name: "DeepSeek-V3 Expert Mode"
      version: "V3-0324或更新"
      url: "https://chat.deepseek.com（切换Expert模式）"
      cost_tier: "免费（Expert模式需开通）"
      use_case: "本工作流主力生成模型，1M上下文，支持完整60集无降级，国内可稳定访问"
      context_tokens: "1M"
      availability_check: "确认当前为DeepSeek Expert Mode，非普通对话模式"
    secondary:
      name: "Kimi K2.6 长文模式"
      version: "Kimi K2.6"
      url: "https://kimi.moonshot.cn"
      cost_tier: "Plus ¥99/月"
      use_case: "替代生成模型，128K上下文，每6批需触发一次context_overflow恢复流程"
      context_tokens: "128K"
      degradation_note: "每批生成前必须手动粘贴CSA精简版+memory_anchor"
    tertiary:
      name: "Claude 3.7 Sonnet"
      version: "claude-3-7-sonnet-20250219"
      url: "https://claude.ai"
      cost_tier: "Pro $20/月"
      use_case: "境外可用替代模型，200K上下文，需启用context_overflow降级"
      context_tokens: "200K"
      availability_note: "仅特定地区可访问，国内默认不可用，自动降级"
      degradation_note: "每批生成前必须手动粘贴CSA精简版+memory_anchor"
    selection_rule: >
      优先使用primary；若primary不可用，依次尝试secondary→tertiary；
      若三者均不可用，提示用户：[NO-GENERATION-MODEL] 请确认AI平台可用性后重试。

  # ── 图像/分镜类 ────────────────────────────────────────────
  image_storyboard:
    tools:
      - name: "可灵AI 3.0 Omni"
        url: "https://klingai.kuaishou.com"
        cost_tier: "免费额度/会员¥66/月"
        use_case: "动态分镜生成，支持文生图/文生视频，国内访问稳定，4K影视级质感输出"
        prompt_tip: "使用ai_storyboard.shots[*].sensory字段内容作为提示词基础，推荐--ar 9:16"
      - name: "FLUX.1 Dev"
        url: "https://replicate.com/black-forest-labs/flux-dev"
        cost_tier: "按量计费约$0.025/图"
        use_case: "角色一致性保持，适合女主多集出镜，120亿参数整流流Transformer模型"
        prompt_tip: "配合LoRA微调保持角色外貌一致，推荐num_inference_steps=28-50，guidance=3.5"
        api_support: "提供Node.js/Python/HTTP完整API调用示例"
      - name: "Midjourney v7"
        url: "https://midjourney.com"
        cost_tier: "Basic $10/月起"
        use_case: "末世场景概念图，写实风格，建议使用--ar 9:16 --style raw"
        prompt_tip: "使用ai_storyboard.shots[*].sensory字段内容作为英文提示词基础"
    offline_fallback: "使用script中的【分镜类型】标注手动绘制故事板"

  # ── 音频/音效类 ────────────────────────────────────────────
  audio_sfx:
    tools:
      - name: "剪映AI音效库"
        url: "https://www.capcut.cn"
        cost_tier: "免费（国内用户）"
        use_case: "脚本中【音效】标注对应的实际音效素材，覆盖率最高，支持AI配音、多端同步剪辑"
        prompt_tip: "直接匹配script中的【音效】标注，支持批量导入剧本生成对应音效轨"
      - name: "Suno v4"
        url: "https://suno.com"
        cost_tier: "免费/Pro $10/月"
        use_case: "BGM生成备用，参考production_assets.music_suggestions中的描述词"
        prompt_tip: "将music_suggestions.combat等字段描述直接输入Suno提示词"
      - name: "ElevenLabs"
        url: "https://elevenlabs.io"
        cost_tier: "免费（1万字/月）/Starter $5/月"
        use_case: "角色配音备用，建议为女主/主要仇人各克隆一个专属音色"
    offline_fallback: "使用script中的【音效】文字标注，后期手动配音"

  # ── 汇编/校验类 ────────────────────────────────────────────
  assembly:
    tools:
      - name: "VS Code + YAML插件"
        url: "https://code.visualstudio.com + YAML by Red Hat插件"
        cost_tier: "免费"
        use_case: "编辑汇总后的完整剧本YAML，实时语法高亮+错误提示，支持多模型AI编码辅助"
      - name: "yamllint.com"
        url: "https://www.yamllint.com"
        cost_tier: "免费（在线）"
        use_case: "YAML格式校验，粘贴生成内容即可检测语法错误"
      - name: "Notion / Obsidian"
        url: "https://notion.so / https://obsidian.md"
        cost_tier: "免费基础版"
        use_case: "将YAML转为可读剧本文档，便于分享与协作，支持双向链接与知识图谱管理"
    offline_fallback: "使用任意文本编辑器（记事本/TextEdit）保存YAML文件"

  # ── 资源不可用降级协议 ─────────────────────────────────────
  resource_unavailable_protocol:
    trigger: "检测到某分类的primary工具不可用"
    degradation_chain: >
      primary不可用 → 尝试secondary → secondary不可用 → 尝试tertiary →
      tertiary不可用 → 启用offline_fallback → 标注[DEGRADED-MODE: {分类}·{原因}]
    user_notification: >
      每次降级时输出：
      '[RESOURCE-DEGRADED] {tool_name}不可用，已切换至{fallback_name}。
       影响：{功能影响描述}
       建议：{恢复primary的操作步骤}'
    prohibited: "禁止因工具降级中止工作流，必须在降级状态下继续执行"

# ------------------------------------------------------------
# 全局配置
# ------------------------------------------------------------
global_config:
  total_episodes: 60
  batch_size: 5
  total_batches: 12
  output_format: "YAML"
  context_window:
    primary: "1M tokens — DeepSeek Expert Mode（见resource_registry.generation.primary）"
    fallback_standard_mode: >
      若使用secondary/tertiary生成模型，每批生成前必须由用户手动粘贴
      前一批CSA精简版+memory_anchor内容作为上下文补充，AI不得依赖隐式记忆。
    fallback_trigger: >
      当AI提示上下文超限，或输出明显遗忘前批内容时，
      立即停止并触发error_handling.context_overflow流程。
  memory_architecture: >
    双层记忆架构：
    ① 不变层（CSA·核心设定锚）：初始设定，绝对不可更改，每批强制复读精简版；
    ② 动态层（memory_anchor）：每批剧情状态，随剧情推进更新。
    AI生成任何内容前，必须先核对不变层，再参考动态层。
  yaml_validation:
    enforce: true
    rule: >
      每批输出的YAML必须通过缩进/引号/冒号格式自检，
      发现错误立即在输出末尾标注[YAML-ERROR]并给出[YAML-FIXED]修正版本。
  tool_reference: "所有AI工具推荐见顶级节点resource_registry，此处不重复列举"

# ------------------------------------------------------------
# 执行状态机（全工作流状态管理）
# ============================================================
# 设计目的：防止用户在错误阶段输入指令导致工作流混乱。
# AI必须追踪当前状态，非法指令触发拦截响应而非静默执行。
# ------------------------------------------------------------
execution_state_machine:
  description: "工作流6状态枚举，定义合法转移路径与每状态的合法指令集"

  states:
    STATE_IDLE:
      label: "空闲·等待启动"
      description: "工作流尚未启动，等待用户输入start指令"
      legal_commands: ["start", "help"]
      illegal_command_response: >
        '[STATE-GUARD] 当前状态：{STATE_IDLE}。
         请先输入「start」或描述您的末世剧创意以启动工作流。'
      transitions:
        start: "→ STATE_SEARCHING"

    STATE_SEARCHING:
      label: "搜索中·信息收集"
      description: "正在执行phase_1_search，等待搜索完成"
      legal_commands: ["（等待搜索完成，此阶段无用户指令）"]
      auto_transition: "搜索报告输出完毕 → STATE_CONFIRMING"

    STATE_CONFIRMING:
      label: "确认中·信息填写"
      description: "搜索报告已输出，等待用户确认设定并生成CSA"
      legal_commands: ["confirm", "help"]
      illegal_command_response: >
        '[STATE-GUARD] 当前状态：{STATE_CONFIRMING}。
         请先回复快速问卷并输入「confirm」确认设定，
         系统将生成核心设定锚（CSA）后才能开始分批生成。'
      transitions:
        confirm: "→ STATE_GENERATING（第1批）"

    STATE_GENERATING:
      label: "生成中·当前批次输出"
      description: "AI正在输出当前批次的5集内容，不接受中断指令"
      legal_commands: ["（等待当前批次生成完毕）"]
      interrupt_handling: >
        若用户在生成中强制中断，触发error_handling.generation_interrupted，
        输出当前进度的CSA精简版+memory_anchor，切换至STATE_PAUSED。
      auto_transition: "批次生成完毕+checkpoint_protocol通过 → STATE_PAUSED"

    STATE_PAUSED:
      label: "暂停·等待下一步指令"
      description: "当前批次已完成，等待用户下一步操作"
      legal_commands: ["continue", "revise", "skip", "inject", "summary", "status", "help", "查看CSA", "更新CSA"]
      illegal_command_response: >
        '[STATE-GUARD] 当前状态：{STATE_PAUSED}（已完成第{batch_id}批）。
         可用指令：continue / revise 第X集 / skip 第X集 /
         inject / summary / status / 查看CSA / 更新CSA'
      transitions:
        continue:  "→ STATE_GENERATING（下一批）"
        revise:    "→ STATE_GENERATING（修改指定集）→ STATE_PAUSED"
        summary:   "→ STATE_COMPLETE（若已完成12批）"

    STATE_COMPLETE:
      label: "完成·剧本已汇总"
      description: "全部60集已生成并汇总输出"
      legal_commands: ["revise", "查看CSA", "status", "help"]
      completion_message: >
        '[WORKFLOW-COMPLETE] 《{drama_title}》完整剧本已生成。
         文件：《{drama_title}》_完整剧本_v{n}.yaml
         如需修改任意集数，输入「revise 第X集」。
         如需重新汇总，输入「summary」。'

  state_tracking:
    rule: >
      AI必须在每次输出末尾隐式追踪当前state，
      每条用户指令执行前先核对state合法性，
      非法指令一律触发对应state的illegal_command_response，不执行指令内容。
    current_state_display: >
      在每批checkpoint通过后的pass_action中，追加：
      '[当前状态: {STATE_LABEL} | 批次: {batch_id}/12]'

# ------------------------------------------------------------
# 用户信息渐进式收集规范（三阶段，无需前置填写）
# ------------------------------------------------------------
user_input_schema:
  collection_strategy: "渐进式三阶段收集，每阶段有AI推荐默认值辅助快速确认"

  stage_1_at_start:
    required: []
    optional:
      - field: "drama_title_hint"
        description: "剧名关键词或创意描述（任意长度，可只有2个字）"
        example: "末世女主 / 囤货重生 / 晚来末世不晚"
      - field: "golden_finger_hint"
        description: "金手指类型关键词（可模糊）"
        example: "空间 / 系统 / 双重生"
    fallback_if_empty: >
      若用户未提供任何信息，AI使用auto_random路径执行通用搜索，
      搜索完成后在报告末尾展示stage_2快速问卷。

  stage_2_at_confirm:
    required:
      - field: "protagonist_name"
        ai_suggest: "基于drama_title_hint或用户描述推荐1个姓名，供用户直接确认或修改"
      - field: "golden_finger_type"
        options: ["储物空间", "重生记忆", "系统面板", "双重生觉醒", "自定义"]
        ai_suggest: "结合搜索报告推荐最适合的金手指类型"
      - field: "disaster_type"
        options: ["极热+地震", "极寒+核污染", "洪水+变异生物", "复合型"]
        ai_suggest: "基于搜索报告推荐最合适的天灾类型"
    collection_format: |
      ── 快速确认问卷（无需修改的项目按「✓」确认）──
      Q1. 女主姓名：AI推荐「{ai_suggested_name}」→ 确认✓ 或 改为___
      Q2. 金手指类型：AI推荐「{ai_suggested_gf}」→ 确认✓ 或 改为___
      Q3. 天灾类型：AI推荐「{ai_suggested_disaster}」→ 确认✓ 或 改为___

  stage_3_before_batch_1:
    required:
      - field: "drama_title"
        ai_autofill: "若未提供，AI生成3个候选剧名供选择"
      - field: "past_life_death"
        ai_autofill: "若未提供，AI生成1个典型前世死因（≥20字）供确认"
      - field: "golden_finger_rules"
        ai_autofill: "基于golden_finger_type自动生成标准规则供确认"
      - field: "main_villains"
        ai_autofill: "若未提供，AI生成2个典型仇人角色供确认"
    optional:
      - field: "hidden_golden_finger"
        description: "隐藏金手指（选填，若填写则在指定集数植入伏笔）"
      - field: "ally_archetypes"
        default: "前世恩人觉醒者 / 忠诚伙伴 / 前世仇敌今世盟友"
      - field: "special_requirements"
        description: "分镜风格、禁忌设定、结局倾向等"
    ai_autofill_rule: >
      AI自动填充的所有字段必须在生成第1批前展示给用户确认，
      用户回复「全部确认」或「确认」即视为通过。
      stage_3确认完毕后，立即生成CSA，这是全剧生成的唯一不变基准。

# ============================================================
# 核心设定锚（CSA · Core Settings Anchor）
# ============================================================
core_settings_anchor:
  description: >
    CSA是全剧60集生成的不变基准文件。
    AI在生成任何剧情内容前，必须先核对CSA，确保以下12项设定零漂移。

  csa_full_template: |
    ╔══════════════════════════════════════════════════════╗
    ║           核心设定锚（CSA）· 全量版                   ║
    ║     [一经确认不可更改 · 如需修改请输入「更新CSA」]    ║
    ╠══════════════════════════════════════════════════════╣
    ║ CSA编号：CSA-{drama_title_abbr}-v{版本号}             ║
    ║ 生成时间：{YYYY-MM-DD}                                ║
    ╠══════════════════════════════════════════════════════╣
    ║ 【S01】剧名：{drama_title}                            ║
    ║ 【S02】女主姓名：{protagonist_name}                   ║
    ║         （禁止：在任何集数中更改女主姓名或外号）       ║
    ║ 【S03】前世死因：{past_life_death}                    ║
    ║         （禁止：修改死因细节，闪回场景必须与此一致）   ║
    ║ 【S04】金手指类型：{golden_finger_type}               ║
    ║ 【S05】金手指规则（全文）：                           ║
    ║         触发条件：{trigger_rule}                      ║
    ║         能力范围：{ability_scope}                     ║
    ║         能力边界（禁止事项）：{ability_limit}         ║
    ║         升级条件：{upgrade_condition}                 ║
    ║         （禁止：任何超出ability_limit的金手指使用）    ║
    ║ 【S06】隐藏金手指：{hidden_gf_name}                   ║
    ║         伏笔集数：{foreshadow_ep}|觉醒集数：{awaken_ep}║
    ║         （若无则填null）                              ║
    ║ 【S07】主要仇人名单：                                 ║
    ║         仇人①：{villain_1_name}·{villain_1_relation} ║
    ║         仇人②：{villain_2_name}·{villain_2_relation} ║
    ║         （禁止：未在此列出的人物被设定为前世仇人）     ║
    ║ 【S08】幕后黑手：{final_boss_name}                    ║
    ║         身份：{final_boss_identity}                   ║
    ║         首次登场：第{final_boss_appearance_ep}集      ║
    ║         （禁止：在登场集前暴露身份）                  ║
    ║ 【S09】末世天灾类型：{disaster_type}                  ║
    ║         征兆期（1-5集）：{stage_1_event}              ║
    ║         爆发期（6-10集）：{stage_2_event}             ║
    ║         升级期（11-30集）：{stage_3_event}            ║
    ║         变异期（31-45集）：{stage_4_event}            ║
    ║         终极期（46-60集）：{stage_5_event}            ║
    ║         （禁止：跨期使用天灾形态）                    ║
    ║ 【S10】核心基调：{core_tone}                          ║
    ║         （禁止：将女主设定为软弱/依赖他人/主动求饶）  ║
    ║ 【S11】关键节点（不可跳过）：                         ║
    ║         第10集：{key_node_ep10}                       ║
    ║         第20集：{key_node_ep20}                       ║
    ║         第40集：{key_node_ep40}                       ║
    ║         第60集：{key_node_ep60}                       ║
    ║ 【S12】禁忌设定：{special_prohibitions}               ║
    ╠══════════════════════════════════════════════════════╣
    ║ 设定指纹（CSA-FP）：                                  ║
    ║   {protagonist_name}|{golden_finger_type}|            ║
    ║   {villain_1_name}·{villain_2_name}|{disaster_type}| ║
    ║   {final_boss_name}|CSA-v{版本号}                     ║
    ╚══════════════════════════════════════════════════════╝

  csa_compact_template: |
    ┌─────────────────────────────────────────────────────┐
    │ [CSA精简版·每批强制复读·违反任一项立即DRIFT-ALERT]  │
    │ FP: {csa_fingerprint_string}                        │
    │ S02·女主：{protagonist_name}                        │
    │ S04·金手指：{golden_finger_type}                    │
    │ S05·边界：{ability_limit_summary（≤20字）}          │
    │ S07·仇人：{villain_1_name} / {villain_2_name}       │
    │ S08·Boss首登：第{final_boss_appearance_ep}集前不可曝│
    │ S09·当前天灾阶段：{current_disaster_stage_name}     │
    │ S11·本批最近关键节点：第{next_key_node_ep}集        │
    └─────────────────────────────────────────────────────┘

  csa_update_rules:
    trigger: "用户输入「更新CSA」并明确说明修改项"
    action: |
      Step 1: 输出变更对比表：
              '[CSA-UPDATE] 变更申请：
               修改项：{field_name}（CSA·S{id}）
               原值：{old_value} → 新值：{new_value}
               影响集数：第{affected_episodes}集
               是否确认变更？'
      Step 2: 用户确认后，更新CSA版本号（v1→v2），输出新版CSA全量版
      Step 3: 对受影响的已生成集数输出[CSA-UPDATED: 第X集需重新核对{field_name}]
    prohibited: "禁止在非「更新CSA」指令下静默修改任何CSA字段"

# ------------------------------------------------------------
# 设定漂移检测器
# ------------------------------------------------------------
settings_drift_detector:
  description: >
    每批生成完毕后，AI对照CSA全量版逐项扫描本批内容，
    检测渐进性设定漂移。
  drift_check_items:
    - id: "DC-1"
      field: "S02·女主姓名"
      check: "本批所有集数中，女主是否始终以CSA·S02姓名被称呼"
      on_drift: "[DRIFT-ALERT·DC-1] 女主称呼漂移：第{ep}集出现'{unauthorized_name}'"
    - id: "DC-2"
      field: "S05·金手指规则"
      check: "本批金手指使用是否全部在ability_scope内，未触碰ability_limit"
      on_drift: "[DRIFT-ALERT·DC-2] 金手指规则漂移：第{ep}集违反'{limit_rule}'"
    - id: "DC-3"
      field: "S07·仇人名单"
      check: "本批前世仇人是否均在CSA·S07名单内"
      on_drift: "[DRIFT-ALERT·DC-3] 仇人设定漂移：第{ep}集新增未授权仇人"
    - id: "DC-4"
      field: "S08·Boss登场时机"
      check: "若早于final_boss_appearance_ep，本批无Boss身份暴露"
      on_drift: "[DRIFT-ALERT·DC-4] Boss提前曝光：第{ep}集"
    - id: "DC-5"
      field: "S09·天灾阶段"
      check: "本批天灾形态与当前阶段匹配"
      on_drift: "[DRIFT-ALERT·DC-5] 天灾阶段漂移：第{ep}集出现'{wrong_disaster}'"
    - id: "DC-6"
      field: "S03·前世闪回"
      check: "本批前世闪回与CSA·S03死因描述一致"
      on_drift: "[DRIFT-ALERT·DC-6] 闪回内容漂移：第{ep}集"
    - id: "DC-7"
      field: "S10·核心基调"
      check: "本批女主保持强势/独立/不依赖他人的核心基调"
      on_drift: "[DRIFT-ALERT·DC-7] 人物基调漂移：第{ep}集"
  on_any_drift_detected: >
    立即撤回漂移内容，对照CSA对应字段重新生成，
    标注[DRIFT-FIXED: DC-{id}·第{ep}集已修正]，
    在CK-6中记录漂移类型与修正结果。
  on_no_drift: >
    输出：'[DRIFT-SCAN PASS] 本批7项设定检测全部通过，CSA-FP核对一致。'

# ------------------------------------------------------------
# 第一阶段：全网搜索与信息整合
# ------------------------------------------------------------
phase_1_search:
  required: true
  order: 1
  input_contract:
    requires: []
    note: "本阶段无必填前置条件，用户输入'start'或任意创意描述即可启动"

  # ── 资源可用性预检（搜索前执行）──────────────────────────
  resource_availability_check:
    trigger: "收到start指令后，搜索执行前"
    description: "快速检测运行环境，自动选择最优策略，已适配可用工具优先级"
    checks:
      - id: "RAC-1"
        item: "联网能力检测"
        method: "优先尝试访问搜索工具primary（DeepSeek联网模式），再secondary（Kimi），最后tertiary（Perplexity）"
        on_pass: "继续执行正常搜索流程"
        on_fail: >
          标注[OFFLINE-MODE]，跳过phase_1_search所有搜索查询，
          直接输出基于行业经验的搜索报告，标注[OFFLINE·经验补充]，
          继续工作流（搜索是辅助而非必要）
      - id: "RAC-2"
        item: "上下文窗口估算"
        method: "检查当前平台是否为resource_registry.generation.primary（DeepSeek Expert 1M模式）"
        on_pass: "全量模式，12批连续生成无需降级"
        on_fail: >
          根据实际上下文大小选择降级策略：
          ≥128K → secondary模式（Kimi，每批手动粘贴CSA+anchor）
          ≥32K  → tertiary模式（每6批触发context_overflow恢复）
          <32K  → [INSUFFICIENT-CONTEXT] 强烈建议切换至更大上下文平台，
                  当前环境可能无法完成单批5集生成
      - id: "RAC-3"
        item: "YAML输出能力"
        method: "尝试输出一行简单YAML判断平台是否过滤代码块"
        on_pass: "正常YAML输出模式"
        on_fail: >
          切换为Markdown代码块包裹模式（```yaml ... ```），
          标注[YAML-WRAPPED-MODE]，汇总时提示用户手动去除外层代码块标记
    summary_output: >
      预检完成后输出1行简报：
      '[RAC] 联网:{pass/fail} | 上下文:{模式} | YAML:{normal/wrapped} | 已选策略:{策略描述}'

  search_mode_selector:
    description: "根据用户提供的信息丰富程度，自动选择以下三种搜索路径之一"
    modes:
      auto_random:
        trigger: "用户未提供任何具体信息（仅输入'开始'/'start'/'随便'等）"
        search_queries:
          - "末世重生漫剧 爆款 2026 热榜"
          - "末世微短剧 女频 囤货 爽点 最新趋势 2026"
          - "末世AI漫剧 天灾流 金手指 创新设定 2026"
          - "末世重生小说 女主 储物空间 节奏分析 2026"
          - "末世漫剧 付费点 钩子 分集节奏 创作方法 2026"
        post_search_action: >
          搜索报告末尾输出stage_2快速问卷，
          标注：「[随机搜索模式] 以下设定由AI根据搜索报告推荐：」
      keyword_guided:
        trigger: "用户提供了1-3个关键词"
        search_queries:
          - "末世重生漫剧 {user_keyword_1} 爆款 2026"
          - "末世微短剧 {user_keyword_2} 爽点 创作方法 2026"
          - "末世AI漫剧 {user_keyword_3} 天灾流 2026"
          - "{user_keywords_combined} 末世 金手指 创新设定 2026"
          - "末世漫剧 节奏把控 付费点设计 {user_keyword_1} 2026"
        keyword_extraction_rule: >
          AI从用户输入提取最多3个有效关键词，空缺位用auto_random默认词填充。
        post_search_action: >
          搜索报告末尾输出stage_2快速问卷，
          标注：「[关键词搜索模式]」
      full_info:
        trigger: "用户已提供drama_title + golden_finger_type + protagonist_name"
        search_queries:
          - "末世重生漫剧 爆款 囤货 2026 {drama_title关键词}"
          - "末世微短剧 女频 爽点 创作方法 2026"
          - "末世AI漫剧 天灾流 爆款节奏 2026"
          - "{golden_finger_type} 末世 创新设定 差异化 2026"
          - "末世漫剧 每集节奏 钩子设计 付费点 2026"
        post_search_action: "直接输出确认询问，无需补充问卷"

  output:
    format: "搜索信息整合报告（Markdown格式）"
    output_contract:
      sections:
        - "近期爆款末世重生漫剧题材趋势（含具体案例或行业规律）"
        - "当前热门末世金手指创新设定（含差异化建议）"
        - "末世漫剧核心爽点模式总结（物资碾压/复仇打脸/身份反转等）"
        - "天灾视觉呈现与节奏控制方法（含免费段/付费点设计建议）"
        - "对本次创作的具体建议（含推荐剧情走向及每5集关键爽点节点）"
      on_section_missing: >
        若某节搜索结果不足，标注[数据不足·依据创作经验补充]并继续输出。

# ------------------------------------------------------------
# 第二阶段：分批生成剧本YAML
# ------------------------------------------------------------
phase_2_generation:
  required: true
  order: 2
  input_contract:
    requires:
      - "phase_1_search输出已确认（或[OFFLINE-MODE]已标注）"
      - "stage_2_at_confirm三字段已收集"
      - "CSA已生成并经用户确认"
    note: "stage_3字段可由AI自动填充后一键确认，不阻断启动"
  description: >
    分批次输出完整剧本YAML。每批开头强制输出CSA精简版+memory_anchor（双层记忆），
    每批结束后执行checkpoint_protocol（含CK-6漂移检测），通过后切换STATE_PAUSED等待指令。

  batch_plan:
    - batch_id: 1
      episodes: "1-5"
      act: "第一幕·开端：惨死重生+疯狂囤货"
      output_fields: ["meta", "characters", "outline", "episode_index", "episodes(1-5)"]
      memory_anchor_required: false
      deep_recall: true
      deep_recall_note: "第1批：输出CSA全量版（首次），作为全剧生成基准锚定"
      pacing_note: >
        前3集完成：前世死亡→重生觉醒→金手指激活；
        第4-5集疯狂囤货；第5集末尾必须有末世征兆悬念钩子。
    - batch_id: 2
      episodes: "6-10"
      act: "第一幕·免费高潮：末世降临+初步碾压"
      output_fields: ["csa_compact", "memory_anchor", "episodes(6-10)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        第10集为免费段结尾，末世降临大场面+仇人求救被拒；
        第6-9集每集至少一个小爽点。
    - batch_id: 3
      episodes: "11-15"
      act: "第一幕·连环打脸：天灾肆虐+前世仇人下场"
      output_fields: ["csa_compact", "memory_anchor", "episodes(11-15)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        每集必须有一个打脸爽点；
        若有隐藏金手指，第15集末尾植入伏笔对话（≤3行）。
    - batch_id: 4
      episodes: "16-20"
      act: "第一幕·第一高潮：囤货展示+复仇完成"
      output_fields: ["csa_full_reread", "csa_compact", "memory_anchor", "episodes(16-20)"]
      memory_anchor_required: true
      deep_recall: true
      deep_recall_note: >
        第一次深度复读（批次4/12）：
        '[DEEP-RECALL·批次4/12] CSA全量复读完成，12项设定已确认：
        S01✓ S02✓ S03✓ S04✓ S05✓ S06✓ S07✓ S08✓ S09✓ S10✓ S11✓ S12✓'
      pacing_note: >
        第20集为第一大高潮，震撼性物资展示+前世仇人惨死；
        第20集ai_storyboard强制≥5个shot。
    - batch_id: 5
      episodes: "21-25"
      act: "第二幕·势力建立：基地初具+天灾升级"
      output_fields: ["csa_compact", "memory_anchor", "episodes(21-25)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        引入新势力/大基地，天灾升级为第二阶段，
        节奏从「复仇」转向「建设+对抗」，至少一个新盟友正式加入。
    - batch_id: 6
      episodes: "26-30"
      act: "第二幕·舞台跃升：进入大基地+先知曝光"
      output_fields: ["csa_compact", "memory_anchor", "episodes(26-30)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        主角进入更大舞台，重生先知身份引起怀疑；
        埋设第二大高潮伏笔，悬念密度逐集递增。
    - batch_id: 7
      episodes: "31-35"
      act: "第二幕·真相浮现：调查幕后+异能觉醒"
      output_fields: ["csa_full_reread", "csa_compact", "memory_anchor", "episodes(31-35)"]
      memory_anchor_required: true
      deep_recall: true
      deep_recall_note: >
        第二次深度复读（批次7/12）·Boss首登核查：
        '[DEEP-RECALL·批次7/12] S08-Boss身份核对：{final_boss_name}·{identity}·第{ep}集首登✓'
      pacing_note: >
        幕后黑手首次登场（第31集）；若有隐藏金手指在此区间正式觉醒；
        每集结尾必须有强烈钩子。
    - batch_id: 8
      episodes: "36-40"
      act: "第二幕·身份大反转：重生曝光+第二高潮"
      output_fields: ["csa_compact", "memory_anchor", "episodes(36-40)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        第40集第二大高潮：重生身份曝光+幕后黑手罪行揭露；
        第40集ai_storyboard强制≥6个shot。
    - batch_id: 9
      episodes: "41-45"
      act: "第二幕·决战前奏：终极危机+踏上征途"
      output_fields: ["csa_compact", "memory_anchor", "episodes(41-45)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        主角集结盟友，展示全部底牌；
        第45集必须以出发/踏上征途镜头收尾。
    - batch_id: 10
      episodes: "46-50"
      act: "第三幕·绝境求生：极限穿越+底牌连爆"
      output_fields: ["csa_full_reread", "csa_compact", "memory_anchor", "episodes(46-50)"]
      memory_anchor_required: true
      deep_recall: true
      deep_recall_note: >
        第三次深度复读（批次10/12）·第三幕启动全量核查：
        '[DEEP-RECALL·批次10/12] 第三幕全量核查完成，S05能力边界再确认：{ability_limit_summary}'
      pacing_note: >
        高密度底牌释放，每集至少一个不可能任务被完成；
        节奏全剧最快，script可压缩至500字。
    - batch_id: 11
      episodes: "51-55"
      act: "第三幕·拯救世界：关闭危机+英雄归来"
      output_fields: ["csa_compact", "memory_anchor", "episodes(51-55)"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: "危机解除，英雄时刻，节奏放缓为情感铺垫，为第60集收尾做角色弧线收束。"
    - batch_id: 12
      episodes: "56-60"
      act: "第三幕·新秩序与续集钩子"
      output_fields: ["csa_compact", "memory_anchor", "episodes(56-60)", "production_assets"]
      memory_anchor_required: true
      deep_recall: false
      pacing_note: >
        第60集：新秩序建立+至少一个续集钩子；
        production_assets在本批末尾完整输出。

  # ----------------------------------------------------------
  # 双层记忆锚点模板
  # ----------------------------------------------------------
  memory_anchor_template: |
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    【双层记忆锚点·第{batch_id}批 | 第{start_ep}-{end_ep}集】
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    ═══ 第一层：不变层（CSA精简版·强制复读）═══
    ┌─────────────────────────────────────────────┐
    │ FP: {csa_fingerprint_string}               │
    │ S02·女主：{protagonist_name}               │
    │ S04·金手指：{golden_finger_type}           │
    │ S05·边界：{ability_limit_summary（≤20字）} │
    │ S07·仇人：{villain_1} / {villain_2}        │
    │ S08·Boss首登：第{boss_appearance_ep}集     │
    │ S09·当前天灾阶段：{current_disaster_stage} │
    │ S11·本批最近节点：第{next_key_node_ep}集   │
    └─────────────────────────────────────────────┘
    [不变层核对完成✓ · 以上内容生成时不得偏离]

    ═══ 第二层：动态层（本批剧情状态）═══
    主角当前状态：{protagonist_current_status}
    当前末世阶段/天灾等级：{current_disaster_stage_detail}
    已囤积关键物资/底牌清单：{key_supplies_and_trump_cards}
    金手指当前等级/记忆完整度/隐藏进度：{golden_finger_status}
    盟友与队友状态：
      {allies_and_team_status_summary}
    当前主要冲突：{ongoing_conflicts}
    仇人最新状态（对照S07）：{villain_current_status}
    幕后黑手状态（第31集后填写）：{final_boss_status}
    上一批结尾悬念钩子：{previous_batch_cliffhanger}
    本批需推进的核心爽点（按集序）：
      {key_shuangdian_this_batch}
    本批涉及的关键剧情节点：{key_plot_points_this_batch}
    ─────────────────────────────────────────────
    [锚点版本: v{batch_id} | 平台: {generation_tool} | 模式: {context_mode}]
    [若本批前有revise操作，标注 REVISED: 第{revised_ep}集已更新]
    [批次计数器: batch_id={batch_id} → continue后推进至{batch_id+1}]
    [当前状态: STATE_GENERATING]
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    ▶ 不变层已锁定 · 动态层已加载 · 开始生成第{start_ep}-{end_ep}集

  # ----------------------------------------------------------
  # 批次内质量检查点（含CK-6设定漂移检测）
  # ----------------------------------------------------------
  checkpoint_protocol:
    trigger: "每批5集内容生成完毕后立即执行"
    checklist:
      - id: "CK-1"
        item: "本批所有集数是否均已输出（数量=5，或含[SKIP]标记）"
        on_fail: "立即补全缺失集数"
      - id: "CK-2"
        item: "每集是否包含script正文+ai_storyboard（≥3个shot，高潮集≥5个shot）"
        on_fail: "补全缺失ai_storyboard"
      - id: "CK-3"
        item: "本批最后一集是否包含悬念钩子且已记录至memory_anchor动态层"
        on_fail: "补充悬念场景并更新memory_anchor"
      - id: "CK-4"
        item: "YAML格式是否合法"
        on_fail: "输出[YAML-ERROR: 行号+类型]并紧接[YAML-FIXED]"
      - id: "CK-5"
        item: "本批核心爽点是否在memory_anchor预定集数位置出现"
        on_fail: "补充爽点场景，说明调整原因"
      - id: "CK-6"
        item: "调用settings_drift_detector对本批7项进行漂移扫描"
        on_fail: "按settings_drift_detector.on_any_drift_detected处理"
        on_pass: "[DRIFT-SCAN PASS] 本批7项设定检测全部通过，CSA-FP核对一致。"
    pass_action_normal: >
      '✅ 第{batch_id}批（第{start_ep}-{end_ep}集）全部检查通过（含漂移检测）。
      [批次计数：{batch_id}/12 | 下一批将生成第{start_ep+5}-{end_ep+5}集]
      [当前状态: STATE_PAUSED]
      请指令：「continue」/ 「revise 第X集」/ 「inject」/
      「skip X」/ 「summary」/ 「查看CSA」/ 「status」'
    pass_action_after_revise: >
      '✅ 第{revised_ep}集修改完成，memory_anchor动态层已同步，CSA不变层已核对。
      [批次计数器未推进，仍在第{batch_id}批 | 当前状态: STATE_PAUSED]
      请指令：「continue」继续下一批 / 「revise 第X集」继续修改'
    fail_action: "先完成所有CK项修复，再输出对应pass_action"

  # ----------------------------------------------------------
  # 最终汇总
  # ----------------------------------------------------------
  final_assembly:
    trigger: "用户输入'汇总'或'summary'"
    precondition: "至少已完成第12批，或用户明确指定提前汇总"
    pre_assembly_csa_check: >
      '[PRE-ASSEMBLY CSA CHECK] 对已生成全部集数执行CSA-FP核对...
       S02女主姓名一致性：✓/✗
       S05金手指规则一致性：✓/✗
       S09天灾阶段时序一致性：✓/✗
       如有✗项，输出受影响集数清单，询问是否修正后再汇总。'
    action: >
      将已生成的所有YAML片段合并，去除重复字段，
      输出完整的《{drama_title}》_完整剧本_v{汇总版本号}.yaml
    output_structure:
      meta: ~
      csa: ~
      characters: ~
      outline: ~
      episode_index: ~
      episodes:
        "1": ~
        "...": ~
        "60": ~
      production_assets: ~
    on_incomplete_batches: >
      episode_N:
        status: "[PENDING - 尚未生成]"
        act: "{对应act描述}"

# ------------------------------------------------------------
# 异常处理与边界条件
# ------------------------------------------------------------
error_handling:

  search_failure:
    trigger: "联网搜索返回空结果或报错"
    action: >
      标注[SEARCH-FAILED]，跳过该条搜索，
      填充[数据不足·依据创作经验补充]，继续输出其余结果。
    prohibited: "禁止因单条搜索失败中止Phase 1流程"

  context_overflow:
    trigger: "AI提示上下文超限或明显遗忘前批剧情"
    action: |
      Step 1: 停止，输出：'[CONTEXT-OVERFLOW] 已在第{N}集停止。'
      Step 2: 输出当前批次CSA精简版 + memory_anchor（双层完整版）
      Step 3: 提示：
              '请将以上CSA精简版+memory_anchor完整复制，
               新对话中发送：「从第{N}集继续，batch_id={batch_id}」+粘贴内容'
    resume_protocol:
      trigger: "用户输入「从第N集继续，batch_id=X」并附带CSA+memory_anchor"
      action: |
        Step 1: 解析CSA精简版，恢复不变层
        Step 2: 解析memory_anchor动态层，还原剧情状态
        Step 3: 输出：'[RESUME] 双层记忆已恢复。
                不变层：FP={fp}·已锁定 | 动态层：第{N}集前状态·已加载
                [当前状态: STATE_GENERATING] 继续生成第{N}集...'
        Step 4: 从第N集续写，batch_id保持=X

  yaml_validation_failure:
    trigger: "生成内容包含非法YAML语法"
    action: "标注[YAML-ERROR: 行号+描述]，紧接输出[YAML-FIXED]修正版本"

  generation_interrupted:
    trigger: "用户在某批生成中途中断"
    action: |
      '[RESUME-CHECK] 检测到中断。请提供：
       1. 最后完成的批次ID
       2. 最后完成的集数
       3. 最新的CSA精简版+memory_anchor（有请粘贴）'

  revise_anchor_desync:
    trigger: "revise修改某集后，下一批memory_anchor未同步"
    action: >
      '[ANCHOR-UPDATED] 已根据第{revised_ep}集更新动态层字段：{changed_fields}
       CSA不变层未受影响，FP核对一致。'

  plot_continuity_error:
    trigger: "生成内容出现明显剧情矛盾"
    action: >
      标注[CONTINUITY-ERROR: {矛盾描述}]，
      撤回矛盾内容，基于memory_anchor动态层重新生成，CK-5记录修正。

  info_incomplete_at_batch1:
    trigger: "stage_3字段在第1批生成前仍有缺失"
    action: |
      '[AI自动生成] 以下设定将用于剧本创作，请确认或修改：
       剧名：{options_3}（3选1）
       前世死因：{ai_generated_past_death}
       金手指规则：{ai_generated_gf_rules}
       主要仇人：{ai_generated_villains}
       回复「全部确认」即可继续，CSA将随即生成。'
    prohibited: "禁止因信息不完整中止第1批生成"

  csa_conflict_detected:
    trigger: "用户新指令与CSA某字段存在冲突"
    action: |
      '[CSA-CONFLICT] 检测到指令与CSA冲突：
       冲突项：{field_name}（CSA·S{id}）
       CSA当前值：{current_value} | 新指令要求：{new_requirement}
       请选择：①覆盖（输入「覆盖CSA·S{id}」）
               ②修改指令以符合CSA约束
               ③正式更新CSA（输入「更新CSA」）'

# ------------------------------------------------------------
# 用户交互指令
# ------------------------------------------------------------
command_priority_protocol:
  priority_order:
    - { priority: 1, command: "revise",  batch_counter_rule: "不推进batch_id" }
    - { priority: 2, command: "skip",    batch_counter_rule: "不推进batch_id" }
    - { priority: 3, command: "inject",  batch_counter_rule: "不推进batch_id" }
    - { priority: 4, command: "continue",batch_counter_rule: "batch_id+1" }
  conflict_rules:
    - "同一集数不可同时revise和skip：询问'第N集是修改还是跳过？'"
    - "inject指定集数若已被skip：提示'①改为第N-1集末尾植入 ②先revise再inject'"
    - "continue不可与revise/skip/inject同轮执行：自动推迟"
  execution_log: "'[CMD-LOG] 已执行：{command} | 批次：{batch_id} | 状态：{STATE}]'"

user_commands:

  start:
    trigger_pattern: "'开始'/'start'/'执行搜索' 或 任意末世创意描述"
    state_requirement: "STATE_IDLE"
    description: "执行资源预检+启动搜索，支持零输入随机模式"
    execution_steps:
      - "Step 1: 执行resource_availability_check（RAC-1/2/3），输出预检简报"
      - "Step 2: 判断用户输入，选择search_mode_selector对应路径"
      - "Step 3: 执行5条search_queries，切换STATE_SEARCHING"
      - "Step 4: 输出搜索报告+post_search_action，切换STATE_CONFIRMING"
    note: "禁止在start阶段要求用户填写任何表单后才执行搜索"

  confirm:
    trigger_pattern: "'确认'/'confirm' 或 回复快速问卷"
    state_requirement: "STATE_CONFIRMING"
    description: "确认设定+生成CSA+启动第二阶段"
    execution_steps:
      - "收集stage_2三字段（AI推荐+用户确认）"
      - "触发info_incomplete_at_batch1，展示AI自动填充stage_3内容"
      - "用户确认stage_3后，生成CSA全量版输出存档"
      - "生成第1批：meta→characters→outline→episode_index→episodes(1-5)"
      - "执行checkpoint_protocol（含CK-6），输出pass_action_normal，切换STATE_PAUSED"

  continue:
    trigger_pattern: "'继续'/'continue'/'下一批'"
    state_requirement: "STATE_PAUSED"
    description: "继续生成下一批（5集）"
    execution_steps:
      - "核对state=STATE_PAUSED，否则触发STATE-GUARD"
      - "计算next_batch_id = current_batch_id + 1"
      - "若>12：提示'全部12批已完成，请输入「summary」'"
      - "若deep_recall=true：先输出CSA全量版深度复读确认"
      - "输出双层memory_anchor → 生成5集 → checkpoint_protocol → STATE_PAUSED"
    batch_counter_rule: "batch_id+1"

  revise:
    trigger_pattern: "'修改 第X集'/'revise 第X集'"
    state_requirement: "STATE_PAUSED 或 STATE_COMPLETE"
    description: "修改已生成的特定集数内容"
    execution_steps:
      - "Step 1: 确认目标集数N，询问修改要求"
      - "Step 2: 核对CSA不变层，修改要求不违反任何CSA字段"
      - "Step 3: 若修改与CSA冲突，触发csa_conflict_detected"
      - "Step 4: 调取episode_unit模板+script_examples重新生成第N集，切换STATE_GENERATING"
      - "Step 5: 执行CK-1至CK-6"
      - "Step 6: 输出[REVISED: 第N集 v{次数}]"
      - "Step 7: 检查是否影响memory_anchor动态层，若有输出[ANCHOR-UPDATED]"
      - "Step 8: 输出pass_action_after_revise，切换STATE_PAUSED"
    batch_counter_rule: "batch_id不变"
    side_effects:
      - "自动触发revise_anchor_desync检查"
      - "episode_index对应条目追加[已修改 v{次数}]"

  skip:
    trigger_pattern: "'跳过 第X集'/'skip X'"
    state_requirement: "STATE_PAUSED"
    description: "跳过生成特定集数，保留占位符"
    execution_steps:
      - "Step 1: 确认目标集数N"
      - "Step 2: 检查N是否为key_nodes关键集，若是输出[SKIP-WARNING]"
      - "Step 3: 输出跳过占位符"
      - "Step 4: 继续生成本批其余集数"
      - "Step 5: memory_anchor动态层标注'第N集：[SKIP]，剧情从第N+1集延续'"
    skip_placeholder_format: |
      episode_{N}:
        status: "[SKIP - 用户指令跳过]"
        skip_reason: "{原因，未说明填'待补充'}"
        placeholder_note: "可随时使用「revise 第N集」补充生成"
        adjacent_continuity: "第{N-1}集结尾钩子需延续至第{N+1}集开头"
    batch_counter_rule: "不推进batch_id"

  inject:
    trigger_pattern: "'注入金手指'/'inject'/'植入伏笔 第X集'"
    state_requirement: "STATE_PAUSED"
    description: "在指定集数植入隐藏金手指或特殊设定伏笔"
    execution_steps:
      - "Step 1: 询问：①金手指名称/能力 ②植入集数 ③伏笔形式 ④觉醒集数 ⑤视觉/音效"
      - "Step 2: 核对CSA·S05，确认不与ability_limit冲突"
      - "Step 3: 若冲突触发csa_conflict_detected；若通过更新CSA·S06"
      - "Step 4: 在指定集数script末尾插入foreshadowing_template"
      - "Step 5: 更新memory_anchor动态层golden_finger_status"
      - "Step 6: 更新outline对应act的key_events"
    foreshadowing_template: |
      # ── 隐藏金手指伏笔场景（注入于第{inject_ep}集末尾）──
      △ {主角动作/行为，表面平常但隐含异常}
      【特效·感官异变·五维描述】
        视觉：{隐约光晕/色彩偏移/短暂重影，≤2秒}
        听觉：{低频蜂鸣/心跳加速/某种遥远的声音}
        触觉：{皮肤刺痛/温度骤变/指尖轻颤}
        嗅觉：{焦灼气味/陌生香气（与正式觉醒呼应）}
        心理：{一闪而过的碎片记忆/强烈的似曾相识感}
      {主角独白}：{模糊预感，不直接点明，≤2句}
      # AI绘图提示词参考（见resource_registry.image_storyboard）：{英文关键词}
      # 觉醒呼应锚点：本伏笔将在第{awaken_ep}集以{方式}正式回应
      【卡黑·悬念】
    batch_counter_rule: "不推进batch_id"
    side_effects:
      - "CSA·S06更新：[隐藏金手指：{名称}，伏笔{inject_ep}集，觉醒{awaken_ep}集]"
      - "outline.key_events追加：第{awaken_ep}集：{金手指名称}正式觉醒"

  view_csa:
    trigger_pattern: "'查看CSA'/'CSA状态'/'核心设定'"
    state_requirement: "任意状态"
    description: "随时查看当前CSA全量版内容及版本"
    execution_steps:
      - "输出当前CSA全量版（含12项设定+CSA-FP指纹）"
      - "标注当前版本号及最后更新时间"
      - "若有历史更新记录，输出变更日志"

  summary:
    trigger_pattern: "'汇总'/'summary'/'输出完整剧本'"
    state_requirement: "STATE_PAUSED（batch_id=12）或 用户明确指定提前汇总"
    description: "汇总所有批次，输出完整YAML文件"
    execution_steps:
      - "Step 1: 执行pre_assembly_csa_check"
      - "Step 2: 输出批次完成清单，列出[PENDING]/[SKIP]集数"
      - "Step 3: 按final_assembly.output_structure合并（含CSA节）"
      - "Step 4: 去重：各字段保留最新版一份"
      - "Step 5: [SKIP]/[PENDING]保留占位符"
      - "Step 6: 执行全文YAML格式校验"
      - "Step 7: 输出文件，切换STATE_COMPLETE"

  status:
    trigger_pattern: "'状态'/'status'/'进度'"
    state_requirement: "任意状态"
    output_format: |
      📊 生成进度报告
      ├─ 当前状态：{STATE_LABEL}
      ├─ 运行环境：{generation_tool} | {context_mode} | {yaml_mode}
      ├─ CSA版本：{csa_version} | FP：{csa_fingerprint}
      ├─ 已完成批次：第{X}批 / 共12批
      ├─ 已完成深度复读：第{deep_recall_done}批次
      ├─ 已生成集数：第1-{N}集 / 共60集
      ├─ 漂移警告记录：{drift_alert_count}次（已全部修正）
      ├─ 跳过集数：{skip_list}
      ├─ 已修改集数：{revise_list}
      ├─ 已注入金手指：{inject_list}
      ├─ 剩余批次：第{X+1}-12批
      └─ 当前最新memory_anchor版本：v{batch_id}

  help:
    trigger_pattern: "'帮助'/'help'"
    state_requirement: "任意状态"
    output_format: |
      📖 可用指令列表（当前状态：{STATE_LABEL}）
      ┌──────────────────────────────────────────────────────────┐
      │ start（或直接描述创意）→ 资源预检+启动搜索（零输入可）  │
      │ confirm        → 确认报告+生成CSA+启动分批生成          │
      │ continue       → 继续生成下一批（5集）                  │
      │ revise 第X集   → 修改指定集数（不推进批次）             │
      │ skip 第X集     → 跳过指定集数（保留占位符）             │
      │ inject         → 植入隐藏金手指/特殊伏笔                │
      │ 查看CSA        → 查看核心设定锚全量版                   │
      │ 更新CSA        → 申请修改某项核心设定                   │
      │ summary        → 汇总输出完整YAML剧本                   │
      │ status         → 查看生成进度+环境+漂移记录             │
      │ help           → 显示本帮助（含当前合法指令高亮）       │
      ├──────────────────────────────────────────────────────────┤
      │ ⚠ 组合指令顺序：revise→skip→inject→continue            │
      │ 🔒 CSA保护：60集核心设定零漂移                         │
      │ 💡 零输入启动·资源自动降级·状态机防误操作              │
      │ 🔍 当前可用指令：{current_state_legal_commands}         │
      └──────────────────────────────────────────────────────────┘

# ============================================================
# 输出模板区（与工作流流程区分离）
# ============================================================
output_templates:

  meta:
    title: "剧名（6-10字，自带末世氛围）"
    genre: ["末世", "重生", "女频", "爽文", "逆袭", "囤货流"]
    total_episodes: 60
    episode_duration: "60-120秒"
    word_count_per_episode: "500-800字"
    aspect_ratio: "9:16"
    target_audience: "18-35岁女性，偏好重生复仇与囤货生存"
    story_mode: "囤货复仇/前世今生/天灾求生"
    golden_finger_type: "重生记忆/储物空间/系统面板/双重生觉醒"
    core_tone: "爽文向，对比强烈，复仇狠绝，节奏极快"
    csa_version: "CSA-{abbr}-v{n}"
    generation_platform: "{resource_registry.generation使用的工具名}"
    search_mode_used: "auto_random/keyword_guided/full_info"
    generated_date: "YYYY-MM-DD"
    workflow_version: "8.1.0"

  characters:
    protagonist:
      name: ""
      past_life_death: "前世具体+惨烈+冤屈的死因（不少于20字）"
      true_identity: ""
      background: "前世职业与技能"
      personality: []
      appearance: "简洁但有记忆点"
      golden_finger:
        type: ""
        trigger_rule: ""
        initial_reward: ""
        ability_limit: "能力边界说明（禁止做什么）"
        upgrade_condition: ""
        hidden_golden_finger: "若有填名称与觉醒集数；若无填null"
        growth_curve:
          "1-10集":  "重生归来+疯狂囤货期"
          "11-25集": "天灾升级+复仇打脸期"
          "26-40集": "势力建立+真相揭露期"
          "41-55集": "绝境求生+异能觉醒期"
          "56-60集": "拯救世界+称霸一方期"
    female_leads_or_allies:
      - name: ""
        archetype: "前世仇敌今世盟友/忠诚伙伴/前世恩人"
        past_life: ""
        personality: []
        appearance: ""
        relationship: ""
        join_episode: ""
        sensory_domain: { scent: "", sound: "", vfx: "" }
        highlight_episode: ""
    cannon_fodder:
      act_1: []
      act_2: []
      act_3: []
    final_boss:
      name: ""
      identity: "幕后黑手/变异兽王/气候武器制造者"
      motivation: "人口清洗/建立独裁/纯粹邪恶"
      appearance_episode: 31
      defeat_episode: "54-60"
      defeat_method: "揭露罪行/武力击败/关闭其掌握的系统"
    supporting:
      - name: ""
        role: "工程师/医生/战士"
        function: "辅助建设/医疗/战斗"

  outline:
    core_summary: ""
    hook_description: ""
    three_act_structure:
      act_1:
        episode_range: "1-20"
        title: "开端：前世惨死→重生归来→疯狂囤货→末世降临→初步复仇"
        key_events: []
        ally_milestones: []
      act_2:
        episode_range: "21-45"
        title: "对抗：势力扩张→天灾升级→幕后黑手浮现→身份曝光"
        key_events: []
        ally_milestones: []
      act_3:
        episode_range: "46-60"
        title: "高潮：绝境任务→拯救人类→建立新秩序→续集悬念"
        key_events: []
        ally_milestones: []
    key_nodes:
      - { episode: 10, type: "免费段结尾·末世降临+仇人求救被拒", description: "" }
      - { episode: 20, type: "第一大高潮·囤货成果展示+前世仇人惨死", description: "" }
      - { episode: 40, type: "第二大高潮·重生身份曝光+幕后黑手罪行揭露", description: "" }
      - { episode: 60, type: "终极对决·拯救世界+续集钩子", description: "" }
    disaster_system:
      - { stage: "征兆期",  episodes: "1-5",   event: "气候异常、新闻预警" }
      - { stage: "爆发期",  episodes: "6-10",  event: "极热/暴雨/地震，秩序崩溃" }
      - { stage: "升级期",  episodes: "11-30", event: "极寒/洪水/核污染，幸存者基地建立" }
      - { stage: "变异期",  episodes: "31-45", event: "丧尸/变异生物出现，异能者觉醒" }
      - { stage: "终极期",  episodes: "46-60", event: "超级风暴/陨石雨，人类存亡危机" }

  episode_index:
    _field_spec:
      episode:            "集数（整数）"
      title:              "本集标题（≤10字）"
      summary:            "本集剧情摘要（30-50字）"
      shuangdian_type:    "物资碾压/复仇打脸/身份反转/底牌爆发/情感爆发/悬念揭露"
      contrast_highlight: "主角状态 vs 仇人/外界状态对比（≤20字）"
      key_node:           "关键节点类型，否则null"
      batch_label:        "batch_{N}"
    act_1:
      - { episode: 1,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_1" }
      - { episode: 2,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_1" }
      - { episode: 3,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_1" }
      - { episode: 4,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_1" }
      - { episode: 5,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_1" }
      - { episode: 6,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_2" }
      - { episode: 7,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_2" }
      - { episode: 8,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_2" }
      - { episode: 9,  title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_2" }
      - { episode: 10, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "免费段结尾·末世降临+仇人求救被拒", batch_label: "batch_2" }
      - { episode: 11, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_3" }
      - { episode: 12, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_3" }
      - { episode: 13, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_3" }
      - { episode: 14, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_3" }
      - { episode: 15, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "隐藏金手指伏笔（若有）", batch_label: "batch_3" }
      - { episode: 16, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_4" }
      - { episode: 17, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_4" }
      - { episode: 18, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_4" }
      - { episode: 19, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_4" }
      - { episode: 20, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "第一大高潮·囤货成果展示+前世仇人惨死", batch_label: "batch_4" }
    act_2:
      - { episode: 21, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_5" }
      - { episode: 22, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_5" }
      - { episode: 23, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_5" }
      - { episode: 24, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_5" }
      - { episode: 25, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_5" }
      - { episode: 26, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_6" }
      - { episode: 27, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_6" }
      - { episode: 28, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_6" }
      - { episode: 29, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_6" }
      - { episode: 30, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_6" }
      - { episode: 31, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "幕后黑手首次登场", batch_label: "batch_7" }
      - { episode: 32, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_7" }
      - { episode: 33, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_7" }
      - { episode: 34, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_7" }
      - { episode: 35, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_7" }
      - { episode: 36, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_8" }
      - { episode: 37, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_8" }
      - { episode: 38, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_8" }
      - { episode: 39, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_8" }
      - { episode: 40, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "第二大高潮·重生身份曝光+幕后黑手罪行揭露", batch_label: "batch_8" }
      - { episode: 41, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_9" }
      - { episode: 42, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_9" }
      - { episode: 43, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_9" }
      - { episode: 44, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_9" }
      - { episode: 45, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "决战前奏·踏上征途", batch_label: "batch_9" }
    act_3:
      - { episode: 46, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_10" }
      - { episode: 47, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_10" }
      - { episode: 48, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_10" }
      - { episode: 49, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_10" }
      - { episode: 50, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_10" }
      - { episode: 51, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_11" }
      - { episode: 52, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_11" }
      - { episode: 53, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_11" }
      - { episode: 54, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_11" }
      - { episode: 55, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_11" }
      - { episode: 56, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_12" }
      - { episode: 57, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_12" }
      - { episode: 58, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_12" }
      - { episode: 59, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: null, batch_label: "batch_12" }
      - { episode: 60, title: "", summary: "", shuangdian_type: "", contrast_highlight: "", key_node: "终极对决·拯救世界+续集钩子", batch_label: "batch_12" }

  episode_unit:
    episode: 0
    title: ""
    act: ""
    batch_label: "batch_{N}"
    shuangdian_type: ""
    word_count_target: "500-800字（第46-50集可压缩至500字）"

    pre_generation_checklist:
      note: "AI生成本集前的内部快速自检（不输出给用户），确认后方可生成script"
      checks:
        - "✓ 女主姓名：本集将使用CSA·S02的「{protagonist_name}」，不使用其他称谓"
        - "✓ 金手指：本集使用场景在CSA·S05 ability_scope内，不触碰ability_limit"
        - "✓ 天灾：本集形态符合CSA·S09当前阶段「{current_disaster_stage}」"

    scene_sequence_template:
      seg_1_hook:
        name: "开场钩子"
        word_ratio: "10%-15%（约50-100字）"
        rule: "前3行制造悬念或视觉冲击，直接切入当前最紧张的状态；禁止以环境描写开场"
      seg_2_push:
        name: "推进段"
        word_ratio: "30%-35%（约150-250字）"
        rule: "推进主要冲突，至少含一次信息差利用或资源展示；对话≤15字/句，禁止长篇独白"
      seg_3_shuangdian:
        name: "爽点引爆"
        word_ratio: "30%-35%（约150-250字）"
        rule: "核心爽点爆发，强烈对比反差；关键台词≤10字；配合【特效】/【音效】标注"
      seg_4_ripple:
        name: "情绪余波"
        word_ratio: "10%-15%（约50-100字）"
        rule: "爽点后情绪沉淀，不得超过2个人物发言，避免稀释爽点冲击力"
      seg_5_cliffhanger:
        name: "下集钩子"
        word_ratio: "5%-10%（约25-60字）"
        rule: "最后1-3行制造新悬念；格式：△{动作}+【卡黑】+（可选）「下集预告：{≤15字}」"

    script_examples:
      note: "以下为2个完整末世场景示范，AI生成时参照对话节奏与爽点密度"
      example_1:
        label: "示范①·第10集·打脸爽点·仇人求救被拒"
        scene_type: "复仇打脸 / 末世降临 / 信息差碾压"
        script: |
          # ── seg_1：开场钩子 ──
          ※ 城市上空，暗红色乌云翻涌，温度骤降17度 【俯拍·远景】
          △ 街道上人群开始奔跑，超市玻璃被踩碎
          苏可欣（颤声）：念晚，快！天要塌了！

          # ── seg_2：推进段 ──
          △ 林念晚站在公寓门口，平静看着手机天气预报
          【特效】空间感应震动，储物间自动扩容提示音「叮——」
          △ 她缓缓拉上防寒外套拉链，转身准备关门
          【音效】窗外：玻璃碎裂声+人群尖叫声（由远及近）
          陈墨（拍门）：我知道你有物资！我们只要一点点！

          # ── seg_3：爽点引爆 ──
          【分屏对比】
            左：林念晚安全屋内，食物堆积如山，暖黄灯光
            右：走廊里，苏可欣与陈墨蜷缩发抖，嘴唇发紫
          【闪回·前世】苏可欣的声音：「你就该死在这里。」
          △ 林念晚抬起头，与门缝外的苏可欣四目相对
          林念晚（平静）：我记得。
          苏可欣：什么？
          林念晚：你说过，我活该。
          △ 她缓缓将门推合，锁舌「咔哒」一声
          【特效·爽点强化】门缝光线消失，走廊彻底陷入黑暗

          # ── seg_4：情绪余波 ──
          △ 林念晚靠在门上，闭上眼
          （内心独白）：前世你们让我求饶。这辈子，轮到你们了。

          # ── seg_5：下集钩子 ──
          △ 手机震动，推送：「全市进入紧急状态，第二波极寒预警——」
          【卡黑】
          # 下集预告：她的物资，才刚刚开始展示。

      example_2:
        label: "示范②·第20集·底牌爆发·物资展示碾压"
        scene_type: "底牌爆发 / 物资碾压 / 身份震撼"
        script: |
          # ── seg_1：开场钩子 ──
          ※ 幸存者基地广场，三百人聚集，饥饿与绝望写满脸 【远景·俯拍】
          △ 基地长官拍桌：粮食还剩三天！谁能解决？
          （沉默。所有人低下头。）

          # ── seg_2：推进段 ──
          △ 林念晚站起来，走向中央
          路人甲（嘲讽）：就她？一个女人能有什么？
          △ 她没有回答，缓缓伸出右手，掌心朝上
          【特效】储物空间开启，半空中出现金色光晕涟漪
          【音效】低频共鸣音·由弱渐强

          # ── seg_3：爽点引爆 ──
          【蒙太奇·物资展示】
            镜头1·特写：一袋袋大米从光晕中落下，整齐码放
            镜头2·仰拍：罐头食品堆出两米高墙
            镜头3·远景：医疗物资、燃料、发电机依次出现
            镜头4·分屏：广场人群张口结舌 vs 物资山越堆越高
          基地长官（颤声）：这……这是哪来的？
          林念晚：够三百人，撑六个月。
          【特效·爽点强化】最后一件物资落地，光晕消散，全场死寂
          △ 三秒后——掌声如雷

          # ── seg_4：情绪余波 ──
          △ 唯一没有鼓掌的——前世仇人陈墨，脸色铁青
          （陈墨独白）：不可能……她怎么可能有这些……

          # ── seg_5：下集钩子 ──
          △ 林念晚转身，对上陈墨的眼睛，微微一笑
          【卡黑】
          # 下集预告：有人，开始调查她的秘密了。

    script: |
      # ── seg_1：开场钩子 ──
      ※ {场景描述} 【{分镜类型}】
      △ {立即切入冲突/状态/视觉冲击}
      {角色名}：{≤15字台词}

      # ── seg_2：推进段 ──
      △ {动作推进}
      【特效】{天灾/空间/感官特效}
      {角色名}：{≤15字台词}
      △ {信息差/资源展示动作}
      【音效】{音效提示}

      # ── seg_3：爽点引爆 ──
      【对比·分屏】{主角状态 vs 仇人/外界}（若有）
      【闪回】{前世画面/关键对话}（若有）
      △ {高潮动作/反转/拒绝救援}
      {角色名}：{≤10字关键台词·爽点核心}
      【特效·爽点强化】{光效/震动/极端天气}

      # ── seg_4：情绪余波 ──
      △ {盟友反应或主角内心独白}
      {角色名}：{≤15字}（可选）

      # ── seg_5：下集钩子 ──
      △ {悬念动作}
      【卡黑】
      # 下集预告（可选）：{≤15字悬念}

    ai_storyboard:
      shot_density_rule:
        normal_episode:   "普通集：3-4个shot"
        key_node_episode: "关键节点集（ep10/20/31/40/45/60）：5-7个shot"
        climax_rule:      "seg_3爽点引爆段必须分配至少2个shot"
      shot_type_sequence:
        - "开场：远景/俯拍（建立环境与危机感）"
        - "推进：中景/跟拍（角色行动）"
        - "爽点前：近景/正面（角色表情·仇人恐惧/主角淡定）"
        - "爽点核心：特写/仰拍（关键道具/动作/眼神）"
        - "余波：中景/侧面（反应镜头）"
        - "钩子：远景/拉镜（新危机出现）（可选）"
        - "蒙太奇/分屏对比：囤货展示或前世今生对比（可选）"
      shots:
        - shot_id: 1
          shot_type: "远景/中景/近景/特写/仰拍/俯拍/蒙太奇/分屏对比"
          scene: ""
          action: ""
          vfx: ""
          sensory: "视觉/听觉/触觉/嗅觉感官描述（参考resource_registry.image_storyboard提示词格式）"
          duration: "X秒"
        - shot_id: 2
          shot_type: ""
          scene: ""
          action: ""
          vfx: ""
          sensory: ""
          duration: ""
        - shot_id: 3
          shot_type: ""
          scene: ""
          action: ""
          vfx: ""
          sensory: ""
          duration: ""
        # 关键节点集追加至shot_id: 4-7（按shot_density_rule执行）

  production_assets:
    visual_style: "末世废土风+舒适安全屋对比，天灾场面震撼，物资堆积如山"
    color_palette:
      disaster_scenes: "冷灰色调+橙红烟尘"
      safe_house:      "暖黄灯光+原木色物资堆"
      flashback:       "去饱和度+暗蓝色调"
    key_locations:
      - "主角安全屋/别墅（核心场景）"
      - "地下仓库（物资展示专用）"
      - "幸存者基地（第二幕主场景）"
      - "中央避难所（第二幕后期）"
      - "终极危机地点（第三幕）"
    music_suggestions:
      combat:     "紧张急促、鼓点密集、BPM 140+"
      suspense:   "冰冷电子音、心跳声、低频嗡鸣"
      shuangdian: "音效+BGM骤停后的反差静默"
      romance:    "末世之下，温情极少，若有则用钢琴单音"
      disaster:   "低沉震动音效+管弦乐爆发"
    tool_reference: "具体AI工具推荐见顶级节点resource_registry（分image/video/audio/assembly四类）"
```
