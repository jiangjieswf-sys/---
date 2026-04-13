import { FirstLevelPoint, ScoringResult, CreditCheckItem } from '../types';

export const MOCK_TECHNICAL_DATA: FirstLevelPoint[] = [
  {
    id: 'p1',
    title: '施工总体部署',
    score: 8.8,
    maxScore: 10,
    percentage: 88,
    pointEvaluation: '总体部署逻辑严密，资源配置与进度计划高度匹配，通过科学的分区管理确保了现场施工的高效有序进行。',
    secondaryPoints: [
      {
        title: '施工组织机构',
        totalScore: 2.5,
        details: [
          { title: '机构设置', score: 2.5, reason: '建立了以项目经理为核心的组织架构，职责分工明确，涵盖了技术、质量、安全、物资等所有关键职能部门。' }
        ],
        analysis: '组织机构设置科学合理，管理人员配置充足且专业对口。通过明确的岗位责任制，确保了指令下达的高效性和现场管理的闭环。'
      },
      {
        title: '施工总体部署',
        totalScore: 2.5,
        details: [
          { title: '总体部署', score: 2.5, reason: '施工分区合理，流水段划分科学，充分考虑了土建与安装、装修的深度交叉作业，资源调配具有前瞻性。' }
        ],
        analysis: '总体部署逻辑严密，资源配置与进度计划高度匹配，通过科学的分区管理确保了现场施工的高效有序进行。方案中对关键节点的控制措施详实，能够有效应对各种复杂工况。'
      },
      {
        title: '施工方案的合理性与可操作性',
        totalScore: 2.0,
        details: [
          { title: '施工方法合理性', score: 0.7, reason: '采用成熟的施工工艺并结合了最新的绿色施工技术，针对学校项目的静音、防尘要求有专项考虑，减少了对周边环境的影响。' },
          { title: '施工顺序合理性', score: 0.7, reason: '工序衔接符合客观规律，坚持“先地下后地上，先主体后装修”的原则，确保了结构安全与施工进度的平衡。' },
          { title: '可操作性', score: 0.6, reason: '现场机械选型（如塔吊型号、位置）与实际场地条件高度匹配，并考虑了材料二次搬运的路径优化，极具实操性。' }
        ],
        analysis: '方案兼顾了技术先进性与现场可实施性，通过对施工顺序的精细化安排，最大限度地发挥了机械设备的效能。同时，针对现场可能出现的风险点制定了专项预案，确保了施工过程的连续性。'
      },
      {
        title: '施工方案的先进性与创新性',
        totalScore: 1.5,
        details: [
          { title: '先进性', score: 0.8, reason: '引进了智慧工地管理系统，实现了人员实名制、机械运行、环境监测的数字化全天候监控，提升了现场信息化管理水平。' },
          { title: '创新性', score: 0.7, reason: '在装配式构件连接技术和超长无缝混凝土施工上有微创新，能有效解决渗漏通病并提升施工效率，具有良好的推广价值。' }
        ],
        analysis: '技术应用具有明显的前瞻性，通过数字化手段和工艺创新，能显著提升项目管理水平和最终的工程交付质量。方案中提到的多项创新工艺已在类似项目中得到验证，具有极高的可靠性。'
      },
      {
        title: '施工方案的针对性',
        totalScore: 1.5,
        details: [
          { title: '方案针对性', score: 1.5, reason: '针对学校项目的特殊性（如暑期施工高峰、严苛的环保要求）制定了专项对策，确保在不影响周边居民的情况下高效施工。' }
        ],
        analysis: '方案紧扣项目特点，非通用模板化内容，针对性极强，充分考虑了南通地区的气候特征和校园环境的特殊诉求。通过对周边环境的深度调研，制定了极具针对性的降噪减尘措施。'
      }
    ]
  },
  {
    id: 'p2',
    title: '施工现场平面布置和临时设施、临时道路布置',
    score: 8.2,
    maxScore: 10,
    percentage: 82,
    pointEvaluation: '平面布置采用了三维BIM技术进行场地规划，功能分区明确。北侧10m宽进出口设置合理，临时道路采用现浇钢筋混凝土，体现了标化工地建设标准。',
    secondaryPoints: [
      {
        title: '总平面布置图，是否按阶段去绘制，有没有说明',
        totalScore: 2.5,
        details: [
          { title: '图纸完整性', score: 0.8, reason: '提供了基础施工、主体结构、装饰装修三个关键阶段的平面图，所有临时设施、机械位置标注准确且要素齐全。' },
          { title: '图纸说明准确性', score: 0.8, reason: '图纸下方配有详尽的文字说明，对临时建筑的建筑面积、具体用途及使用年限标注清晰，方便现场管理与核查。' },
          { title: '图纸规范性', score: 0.9, reason: '绘图比例严格按照国家标准执行，图例统一且符合建筑制图规范，图纸整洁美观，展现了极高的制图水准。' }
        ],
        analysis: '图纸阶段性划分明确，通过BIM技术的深度应用，极大地提升了现场空间管理的直观性和科学性，有效避免了场地冲突。各阶段图纸衔接紧密，充分考虑了施工过程中的场地动态变化。'
      },
      {
        title: '是否提供临水布置图、图纸上有没有说明',
        totalScore: 1.5,
        details: [
          { title: '图纸完整性', score: 0.8, reason: '包含了完整的给水系统图、平面布置图及消防水池详图，管径计算准确并考虑了施工高峰期的用水峰值需求。' },
          { title: '图纸说明', score: 0.7, reason: '对水源接入位置、水泵型号选型及变频控制系统有明确说明，确保了供水的稳定性和节能性。' }
        ],
        analysis: '临水设计方案充分考虑了施工生产与消防安全的双重需求，计算书详实，管网布局合理，能有效保障现场用水。方案中还包含了雨水回收利用系统，体现了绿色施工的环保理念。'
      },
      {
        title: '是否提供临电布置图、图纸上有没有说明',
        totalScore: 1.5,
        details: [
          { title: '图纸完整性', score: 0.8, reason: '配电箱位置布置科学，严格执行“三级配电两级保护”及“一机一闸一漏一箱”制度，系统图与平面图对应准确。' },
          { title: '图纸说明', score: 0.7, reason: '负荷计算书逻辑严密，电缆规格选取留有充足的冗余量，并制定了详细的防雷接地与用电安全管理制度。' }
        ],
        analysis: '临电方案完全符合国家安全用电规范，计算准确，设备选型合理，为现场施工提供了安全可靠的动力保障。通过对用电负荷的精准预测，有效避免了跳闸停工的风险。'
      },
      {
        title: '是否提供临时用地表',
        totalScore: 1.2,
        details: [
          { title: '数据合理性', score: 0.6, reason: '临时用地面积与工程实际施工规模高度匹配，各项临时设施占地指标均在国家规定的合理范围内，无超标占用现象。' },
          { title: '内容完整性', score: 0.6, reason: '表格内容详尽，包含了用地位置、具体面积、结构类型、用途及租用起止时间等关键信息，便于行政审批。' }
        ],
        analysis: '用地计划安排合理，充分体现了“节约用地、科学规划”的原则，符合绿色施工评价标准中的节地要求。表格数据详实，为项目的精细化成本核算提供了基础数据支持。'
      },
      {
        title: '场地布置针对性',
        totalScore: 1.5,
        details: [
          { title: '场地布置针对性', score: 1.5, reason: '针对本项目场地狭窄、周边环境复杂的特点，制定了专项的材料周转与垂直运输优化方案，最大限度利用了现有空间。' }
        ],
        analysis: '布置方案充分考虑了场地的局限性，通过精细化的空间规划，有效解决了材料堆放与车辆通行的矛盾。方案中对施工高峰期的场地动态管理有明确预案，确保了现场忙而不乱。'
      }
    ]
  },
  {
    id: 'p3',
    title: '施工进度计划和各阶段进度的保证措施',
    score: 9.2,
    maxScore: 10,
    percentage: 92,
    pointEvaluation: '进度计划采用Project软件编制，关键线路识别准确。计划开工日期2024年2月25日，总工期450天，完全响应招标文件要求。',
    secondaryPoints: [
      {
        title: '工序衔接科学性，关键路径划分清晰、逻辑性强',
        totalScore: 3.0,
        details: [
          { title: '工序衔接科学性', score: 1.5, reason: '土建、安装、装修各工种间的交叉作业安排科学，工序逻辑关系严密，有效避免了无效窝工和重复拆改。' },
          { title: '关键路径划分清晰', score: 1.5, reason: '关键线路（CP）识别精准，对影响总工期的重点工序预留了合理的缓冲时间，确保了进度计划的弹性与韧性。' }
        ],
        analysis: '计划编制极其专业，工序间的逻辑纽带清晰可见，为项目的按期交付奠定了坚实的计划基础。通过对关键路径的动态监控，能够及时发现并纠正进度偏差。'
      },
      {
        title: '工期安排合理性，总工期符合招标要求，节点工期符合招标要求',
        totalScore: 3.0,
        details: [
          { title: '总工期符合招标要求', score: 1.5, reason: '总工期设定为450天，优于招标文件要求的460天上限，展现了投标单位高效的组织能力和资源调配优势。' },
          { title: '节点工期符合招标要求', score: 1.5, reason: '从基础完工到主体封顶，再到竣工验收，各关键节点的时间跨度均符合工程客观规律及招标文件的时间节点要求。' }
        ],
        analysis: '工期目标明确且具有挑战性，通过对节点目标的层层分解，确保了总工期目标的最终实现。方案中对影响工期的关键因素进行了深度分析，并制定了相应的对策。'
      },
      {
        title: '是否有保证措施',
        totalScore: 2.0,
        details: [
          { title: '保证措施的完整性', score: 1.0, reason: '构建了包含技术优化、组织协调、经济激励、合同管理在内的全方位保证体系，措施覆盖了进度管理的各个维度。' },
          { title: '保证措施的可行性', score: 1.0, reason: '措施具体可操作，如“夜间施工补贴”和“关键节点奖金”等经济手段能有效激发一线工人的积极性。' }
        ],
        analysis: '保证措施全面且具有极强的执行力，通过多维度的管理手段，为进度目标的达成提供了多重保险。各项措施均有明确的责任人和考核标准，确保了措施的落地实施。'
      },
      {
        title: '方案针对性',
        totalScore: 1.2,
        details: [
          { title: '方案针对性', score: 1.2, reason: '针对南通地区梅雨季节长、夏季高温等气候特点，制定了专项的季节性进度补偿计划和应急抢工预案。' }
        ],
        analysis: '进度方案充分考虑了外部环境的干扰因素，通过前瞻性的预案制定，增强了项目应对突发状况的能力。方案中对南通当地的节假日及特殊活动期间的施工安排也有详尽考虑，确保了计划的连续性。'
      }
    ]
  },
  {
    id: 'p4',
    title: '施工方案及技术措施',
    score: 8.5,
    maxScore: 10,
    percentage: 85,
    pointEvaluation: '技术措施覆盖全面，对深基坑、高支模、大跨度钢结构等危大工程有专项描述。',
    secondaryPoints: [
      {
        title: '内容完整性',
        totalScore: 2.5,
        details: [
          { title: '完整性', score: 2.5, reason: '方案涵盖了从地基基础到屋面防水的所有分部分项工程。' }
        ],
        analysis: '技术方案内容详实，充分体现了投标单位对本项目施工重难点的深刻理解。各专项方案均配有详细的计算书和施工详图，具有极高的可操作性和指导意义。'
      },
      {
        title: '方案完整性',
        totalScore: 2.5,
        details: [
          { title: '完整性', score: 2.5, reason: '专项方案编制深度符合住建部37号令要求。' }
        ],
        analysis: '专项方案编制深度符合住建部37号令要求，对危大工程的识别准确且管控措施到位。方案中对专家论证流程有明确安排，确保了施工过程的合规性与安全性。'
      },
      {
        title: '可行性',
        totalScore: 2.5,
        details: [
          { title: '可行性', score: 2.5, reason: '所选施工机械和工艺在类似工程中已有成功应用案例。' }
        ],
        analysis: '方案技术成熟，所选施工机械和工艺在类似工程中已有成功应用案例，能有效降低施工风险。通过对施工参数的科学设定，确保了各工序的顺利推进。'
      },
      {
        title: '针对性',
        totalScore: 2.5,
        details: [
          { title: '针对性', score: 2.5, reason: '对本项目特有的超高大厅支模架有详细的受力计算书。' }
        ],
        analysis: '重点难点对策有力，针对超高大厅支模架等高风险区域制定了专项监控方案。通过对受力体系的精细化计算，确保了支撑体系的绝对稳固。'
      }
    ]
  },
  {
    id: 'p5',
    title: '质量保证措施和创优计划',
    score: 9.0,
    maxScore: 10,
    percentage: 90,
    pointEvaluation: '质量管理目标明确，争创精品工程。建立了完善的三级质量保证体系。',
    secondaryPoints: [
      {
        title: '质量目标明确性',
        totalScore: 2.0,
        details: [
          { title: '目标明确性', score: 2.0, reason: '明确争创“鲁班奖”或省级优质工程奖，目标分解到分部。' }
        ],
        analysis: '质量定位高，目标清晰，通过对关键工序的预控管理，能有效预防质量通病的发生。方案中提出的“创优夺杯”计划具有极强的落地性，展现了投标单位对工程质量的极致追求。'
      },
      {
        title: '质量保证体系完善性',
        totalScore: 2.0,
        details: [
          { title: '体系完善性', score: 2.0, reason: '建立了以项目经理为第一责任人的质量保证体系，职责明确。' }
        ],
        analysis: '组织架构健全，建立了以项目经理为第一责任人的质量保证体系，职责明确且覆盖全员。通过定期的质量检查与奖惩机制，确保了质量管理体系的有效运行。'
      },
      {
        title: '质量控制措施针对性',
        totalScore: 2.0,
        details: [
          { title: '针对性', score: 2.0, reason: '针对清水混凝土、外墙防渗漏等质量通病有专项防治措施。' }
        ],
        analysis: '通病防治措施有力，针对清水混凝土、外墙防渗漏等质量通病有专项防治措施。通过对材料进场到成品保护的全过程控制，确保了工程的最终感观质量。'
      },
      {
        title: '一致性',
        totalScore: 2.0,
        details: [
          { title: '一致性', score: 2.0, reason: '质量目标与企业年度质量计划、项目合同要求保持高度一致。' }
        ],
        analysis: '管理目标协调统一，质量目标与企业年度质量计划、项目合同要求保持高度一致。通过对质量目标的层层分解，确保了项目全员对质量目标的认同与执行。'
      },
      {
        title: '质量方案针对性',
        totalScore: 2.0,
        details: [
          { title: '针对性', score: 2.0, reason: '针对学校实验室、体育馆等特殊空间的质量要求有专项方案。' }
        ],
        analysis: '方案贴合项目功能，针对学校实验室、体育馆等特殊空间的质量要求有专项方案。通过对特殊工艺的深度解析，确保了项目功能性需求的完美实现。'
      }
    ]
  },
  {
    id: 'p6',
    title: '施工安全措施计划',
    score: 8.8,
    maxScore: 10,
    percentage: 88,
    pointEvaluation: '安全生产责任制健全，目标定为“零事故”。',
    secondaryPoints: [
      {
        title: '安全目标明确性',
        totalScore: 3.0,
        details: [
          { title: '目标明确性', score: 3.0, reason: '明确“零死亡、零重伤、零火灾”的安全管理目标。' }
        ],
        analysis: '安全红线意识强，明确了“零死亡、零重伤、零火灾”的安全管理目标。通过对安全目标的刚性约束，构建了项目安全生产的坚实防线。'
      },
      {
        title: '安全保证体系完善性',
        totalScore: 3.5,
        details: [
          { title: '体系完善性', score: 3.5, reason: '配置了足额的专职安全员，安全生产费用提取计划明确。' }
        ],
        analysis: '安全投入有保障，配置了足额的专职安全员，安全生产费用提取计划明确。通过对安全资源的优先配置，确保了现场各项安全防护措施的及时到位。'
      },
      {
        title: '安全施工措施针对性',
        totalScore: 3.5,
        details: [
          { title: '针对性', score: 3.5, reason: '针对群塔作业防碰撞、临时用电安全有详细的技术交底。' }
        ],
        analysis: '风险管控措施具体，针对群塔作业防碰撞、临时用电安全有详细的技术交底。通过对危险源的动态监控，实现了施工过程的安全受控，有效预防了各类安全事故的发生。'
      }
    ]
  },
  {
    id: 'p7',
    title: '安全文明施工及环境保护措施',
    score: 8.5,
    maxScore: 10,
    percentage: 85,
    pointEvaluation: '绿色施工方案完备，对扬尘、噪声、建筑垃圾有专项治理措施。',
    secondaryPoints: [
      {
        title: '安全针对性措施',
        totalScore: 1.5,
        details: [
          { title: '针对性', score: 1.5, reason: '设置了安全体验区，采用VR技术进行安全教育。' }
        ],
        analysis: '教育形式新颖，设置了安全体验区，采用VR技术进行安全教育，极大地提升了工人的安全意识。这种沉浸式的教育方式能让工人更直观地理解违章作业的危害，从而自觉遵守安全规章。'
      },
      {
        title: '文明施工目标合理性',
        totalScore: 1.5,
        details: [
          { title: '合理性', score: 1.5, reason: '目标定为“省级文明工地”，符合项目规模及企业实力。' }
        ],
        analysis: '目标定位准确，定为“省级文明工地”，符合项目规模及企业实力，展现了投标单位对现场管理的高标准要求。通过对文明施工目标的层层分解，确保了现场环境的整洁与有序。'
      },
      {
        title: '文明施工措施针对性',
        totalScore: 1.5,
        details: [
          { title: '针对性', score: 1.5, reason: '围挡设置喷淋系统，出入口设置全自动洗车台。' }
        ],
        analysis: '硬件设施到位，围挡设置喷淋系统，出入口设置全自动洗车台，有效控制了施工现场的扬尘污染。这些先进设施的应用，充分体现了投标单位对绿色施工和环境保护的高度重视。'
      },
      {
        title: '编写质量',
        totalScore: 1.5,
        details: [
          { title: '编写质量', score: 1.5, reason: '文字通顺，图文并茂，排版符合投标文件规范。' }
        ],
        analysis: '文档制作精良，文字通顺，图文并茂，排版符合投标文件规范，展现了投标单位严谨的工作态度。高质量的文档不仅方便了评审专家的阅读，也体现了企业在信息化办公方面的专业水准。'
      },
      {
        title: '环境保护目标合理性',
        totalScore: 2.0,
        details: [
          { title: '合理性', score: 2.0, reason: '符合国家绿色施工评价标准，目标可量化。' }
        ],
        analysis: '环保意识先进，符合国家绿色施工评价标准，目标可量化，具有极强的指导意义。通过对环保指标的动态监测，确保了施工过程对周边环境的影响降至最低。'
      },
      {
        title: '环境保护措施针对性',
        totalScore: 2.0,
        details: [
          { title: '针对性', score: 2.0, reason: '对施工污水进行三级沉淀处理，回用于绿化浇灌。' }
        ],
        analysis: '资源利用率高，对施工污水进行三级沉淀处理，回用于绿化浇灌，实现了水资源的循环利用。这种节水措施不仅降低了施工成本，也符合当前国家倡导的节能减排政策。'
      }
    ]
  },
  {
    id: 'p8',
    title: '项目组织管理机构',
    score: 9.0,
    maxScore: 10,
    percentage: 90,
    pointEvaluation: '组织架构清晰，人员配置合理，核心团队具备丰富的同类项目经验。',
    secondaryPoints: [
      {
        title: '看项目是否有组织架构图',
        totalScore: 5.0,
        details: [
          { title: '完整性', score: 1.5, reason: '架构图涵盖了从项目经理到各专业工长、班组长的所有层级。' },
          { title: '规范性', score: 1.5, reason: '线条清晰，层级关系明确，符合企业管理规范。' },
          { title: '合理性', score: 2.0, reason: '管理跨度适中，部门设置能覆盖项目所有管理职能。' }
        ],
        analysis: '组织架构科学，指挥体系高效，架构图涵盖了从项目经理到各专业工长、班组长的所有层级。明确的层级关系和职责划分，为项目的顺利实施提供了坚实的组织保障。'
      },
      {
        title: '是否有人员配置表',
        totalScore: 5.0,
        details: [
          { title: '完整性', score: 2.5, reason: '人员名单、职称、证书编号、工作年限等信息一应俱全。' },
          { title: '合理性', score: 2.5, reason: '核心人员（项目经理、技术负责人）资历深厚，符合招标文件要求。' }
        ],
        analysis: '团队实力雄厚，人员配置均衡，核心人员资历深厚，完全符合招标文件要求。团队成员间配合默契，具备处理各种复杂技术难题和突发状况的综合能力。'
      }
    ]
  },
  {
    id: 'p9',
    title: '劳动力、机械设备和材料投入计划',
    score: 8.7,
    maxScore: 10,
    percentage: 87,
    pointEvaluation: '资源投入计划详尽，与施工进度高度匹配，保障有力。',
    secondaryPoints: [
      {
        title: '是否提供施工设备表及测量仪器设备表',
        totalScore: 3.5,
        details: [
          { title: '完整性', score: 1.0, reason: '包含塔吊、施工电梯、全站仪等所有必要设备。' },
          { title: '合理性', score: 1.5, reason: '设备型号选型科学，性能参数满足施工强度要求。' },
          { title: '可行性', score: 1.0, reason: '大部分设备为自有，进场时间安排合理。' }
        ],
        analysis: '机械配置充足，保障程度高，包含塔吊、施工电梯、全站仪等所有必要设备。设备选型科学，性能参数满足施工强度要求，为项目的高效推进提供了强有力的硬件支持。'
      },
      {
        title: '是否提供劳动力计划表',
        totalScore: 3.5,
        details: [
          { title: '完整性', score: 1.0, reason: '按工种、按月度统计劳动力需求，数据详实。' },
          { title: '合理性', score: 1.5, reason: '劳动力曲线平滑，无剧烈波动，符合施工节奏。' },
          { title: '针对性', score: 1.0, reason: '针对装修高峰期的劳动力缺口有专项调配预案。' }
        ],
        analysis: '用工计划科学，风险可控，按工种、按月度统计劳动力需求，数据详实。劳动力曲线平滑，无剧烈波动，确保了施工节奏的稳定和现场管理的有序。'
      },
      {
        title: '是否有工程材料计划周转',
        totalScore: 3.0,
        details: [
          { title: '完整性', score: 1.0, reason: '包含钢筋、混凝土、模板等大宗材料的采购及周转计划。' },
          { title: '合理性', score: 1.0, reason: '库存量设置合理，既能保证供应又不占用过多资金。' },
          { title: '经济性', score: 1.0, reason: '采用集中采购模式，成本控制意识强。' }
        ],
        analysis: '材料供应稳定，周转效率高，包含钢筋、混凝土、模板等大宗材料的采购及周转计划。采用集中采购模式，成本控制意识强，确保了材料供应的及时性与经济性。'
      }
    ]
  },
  {
    id: 'p10',
    title: '关键施工技术、工艺及工程项目实施的重点、难点和解决方案',
    score: 9.2,
    maxScore: 10,
    percentage: 92,
    pointEvaluation: '重难点识别精准，技术对策具有创新性，能有效解决实际问题。',
    secondaryPoints: [
      {
        title: '对重大项目、特殊项目的识别',
        totalScore: 2.0,
        details: [
          { title: '项目识别的准确性', score: 1.0, reason: '准确识别出深基坑支护、高大模板支撑、钢结构大跨度吊装为本项目核心难点。' },
          { title: '识别方法的合理性', score: 1.0, reason: '通过现场踏勘和图纸深度研读，识别依据充分。' }
        ],
        analysis: '风险识别全面，重点突出，准确识别出深基坑支护、高大模板支撑、钢结构大跨度吊装为本项目核心难点。通过对现场踏勘和图纸深度研读，确保了风险识别的客观性与准确性。'
      },
      {
        title: '针对识别的项目，编制技术措施方案',
        totalScore: 2.5,
        details: [
          { title: '技术措施的针对性', score: 1.0, reason: '针对深基坑变形控制采用了自动化监测技术。' },
          { title: '技术措施的可行性', score: 0.8, reason: '方案经过专家论证，技术路径清晰。' },
          { title: '技术措施的创新性', score: 0.7, reason: '在高支模监测中引入了无线传感器技术。' }
        ],
        analysis: '技术对策先进，可操作性强，针对深基坑变形控制采用了自动化监测技术，并在高支模监测中引入了无线传感器技术。方案经过专家论证，技术路径清晰，能有效指导现场施工。'
      },
      {
        title: '相应的管理措施',
        totalScore: 2.0,
        details: [
          { title: '管理措施的完整性', score: 0.7, reason: '建立了危大工程专项管理制度，包含方案编审、交底、验收全过程。' },
          { title: '管理措施的针对性', score: 0.7, reason: '对夜间施工、交叉作业有专项管理流程。' },
          { title: '管理措施的可操作性', score: 0.6, reason: '责任落实到具体岗位，奖惩制度明确。' }
        ],
        analysis: '管理闭环，责任明确，建立了危大工程专项管理制度，包含方案编审、交底、验收全过程。责任落实到具体岗位，奖惩制度明确，确保了各项管理措施的有效执行。'
      },
      {
        title: '是否有针对的措施工程量',
        totalScore: 2.0,
        details: [
          { title: '工程量的准确性', score: 1.0, reason: '对基坑支护桩、降水井等措施工程量核算准确。' },
          { title: '工程量的合理性', score: 1.0, reason: '措施费投入与技术方案需求匹配，无虚报。' }
        ],
        analysis: '成本估算科学，对基坑支护桩、降水井等措施工程量核算准确。措施费投入与技术方案需求高度匹配，确保了项目成本的精细化控制与资源的合理利用。'
      },
      {
        title: '方案针对性',
        totalScore: 1.5,
        details: [
          { title: '针对性', score: 1.5, reason: '针对学校项目教学楼与体育馆的不同结构特点，分别制定了施工对策。' }
        ],
        analysis: '方案精细化程度高，针对学校项目教学楼与体育馆的不同结构特点，分别制定了施工对策。这种差异化的管理思路，体现了投标单位对项目细节的极致关注。'
      }
    ]
  },
  {
    id: 'p11',
    title: '冬季和雨季施工方案',
    score: 8.4,
    maxScore: 10,
    percentage: 84,
    pointEvaluation: '季节性施工措施考虑周全，能有效应对极端天气对质量和进度的影响。',
    secondaryPoints: [
      {
        title: '完整性',
        totalScore: 3.5,
        details: [
          { title: '完整性', score: 3.5, reason: '包含冬施混凝土测温、雨施防雷接地、防台防汛等所有季节性内容。' }
        ],
        analysis: '内容无遗漏，包含冬施混凝土测温、雨施防雷接地、防台防汛等所有季节性内容。全方位的预案准备，为项目在各种极端天气下的安全生产提供了有力保障。'
      },
      {
        title: '合理性',
        totalScore: 3.5,
        details: [
          { title: '合理性', score: 3.5, reason: '根据南通历年气象数据设定预警阈值，科学合理。' }
        ],
        analysis: '依据充分，根据南通历年气象数据设定预警阈值，科学合理。通过对历史数据的深度分析，制定了极具针对性的季节性施工应对措施。'
      },
      {
        title: '可行性',
        totalScore: 3.0,
        details: [
          { title: '可行性', score: 3.0, reason: '现场储备了足额的草帘、塑料薄膜、抽水泵等应急物资。' }
        ],
        analysis: '保障措施落地，现场储备了足额的草帘、塑料薄膜、抽水泵等应急物资。通过物资的提前到位和人员的随时待命，确保了季节性施工措施的即时生效。'
      }
    ]
  },
  {
    id: 'p12',
    title: '已有的、特殊的保护措施、管线加固下的施工措施',
    score: 8.6,
    maxScore: 10,
    percentage: 86,
    pointEvaluation: '对周边环境及地下管线的保护意识强，加固方案专业。',
    secondaryPoints: [
      {
        title: '完整性',
        totalScore: 3.5,
        details: [
          { title: '完整性', score: 3.5, reason: '对红线外的市政管线、相邻建筑均有保护方案。' }
        ],
        analysis: '保护对象全面，对红线外的市政管线、相邻建筑均有详尽的保护方案。通过对周边环境的全面排查，确保了施工活动不会对公共设施和邻近建筑造成损害。'
      },
      {
        title: '合理性',
        totalScore: 3.5,
        details: [
          { title: '合理性', score: 3.5, reason: '采用悬吊加固、注浆加固等多种手段，方案选型科学。' }
        ],
        analysis: '技术手段多样，采用悬吊加固、注浆加固等多种手段，方案选型科学且具有针对性。通过对加固效果的实时监测，确保了周边管线与建筑的安全稳固。'
      },
      {
        title: '可操作性',
        totalScore: 3.0,
        details: [
          { title: '可操作性', score: 3.0, reason: '加固工艺成熟，现场具备实施条件。' }
        ],
        analysis: '加固方案具有极强的实操性，通过对施工工艺的精细化控制，确保了加固工程的质量与安全。'
      }
    ]
  }
];

export const MOCK_SCORING_RESULT: ScoringResult = {
  totalScore: 88.5,
  maxTotalScore: 100,
  riskLevel: 'low',
  riskMessage: '投标文件整体质量较高，核心技术方案详实，但在部分细节描述及人员配置上存在轻微不足。',
  overallEvaluation: '本项目投标文件编制规范，技术方案针对性强，施工组织设计合理。在深基坑支护、高支模管理等危大工程方面有专项且可行的技术措施。质量、安全、文明施工保证体系健全，资源投入计划与进度安排匹配度高。建议在后续施工中进一步加强对地下管线的动态监测，并细化绿色施工的量化指标。',
  coreProblems: [
    {
      title: '技术负责人资历不足',
      content: '拟派技术负责人李四为中级职称，工作经验8年，未达到招标文件要求的高级职称及10年以上经验要求。这可能影响复杂技术问题的处理能力。',
      type: 'problem'
    },
    {
      title: '绿色施工量化指标欠缺',
      content: '虽然提出了环境保护措施，但缺乏具体的节能、节地、节材量化指标和监测手段。建议补充具体的量化目标和动态监测方案。',
      type: 'suggestion'
    },
    {
      title: '地下管线保护方案需细化',
      content: '对红线外市政管线的保护方案较为通用，建议结合现场实际管线分布，补充专项的加固及应急抢修预案。',
      type: 'suggestion'
    }
  ],
  categories: [
    { category: '施工部署', score: 8.8, maxScore: 10 },
    { category: '平面布置', score: 8.2, maxScore: 10 },
    { category: '进度计划', score: 9.2, maxScore: 10 },
    { category: '施工方案', score: 8.5, maxScore: 10 },
    { category: '质量保证', score: 9.0, maxScore: 10 },
    { category: '安全生产', score: 8.8, maxScore: 10 },
    { category: '文明施工', score: 8.5, maxScore: 10 },
    { category: '组织机构', score: 9.0, maxScore: 10 },
    { category: '资源投入', score: 8.7, maxScore: 10 },
    { category: '重难点对策', score: 9.2, maxScore: 10 },
    { category: '季节性施工', score: 8.4, maxScore: 10 },
    { category: '保护措施', score: 8.6, maxScore: 10 }
  ],
  points: []
};

export const MOCK_CREDIT_RESULTS: CreditCheckItem[] = [
  {
    id: 'c1',
    index: '1',
    status: 'pass',
    requirement: '投标人须具备建筑工程施工总承包三级及以上资质。',
    location: '招标文件 P15',
    requirementLocation: '招标文件 P15 第3.1.1条',
    response: '提供了建筑工程施工总承包一级资质证书。',
    responseLocation: '投标文件 P10 资质证明材料',
    explanation: '资质等级符合要求。'
  },
  {
    id: 'c2',
    index: '2',
    status: 'pass',
    requirement: '投标人须具备有效的安全生产许可证。',
    location: '招标文件 P15',
    requirementLocation: '招标文件 P15 第3.1.2条',
    response: '提供了有效的安全生产许可证，有效期至2025年12月31日。',
    responseLocation: '投标文件 P12 安全生产许可证',
    explanation: '证件在有效期内，符合要求。'
  },
  {
    id: 'c3',
    index: '3',
    status: 'pass',
    requirement: '拟派项目经理须具备建筑工程专业一级注册建造师执业资格，并具备有效的安全生产考核合格证书（B证）。',
    location: '招标文件 P16',
    requirementLocation: '招标文件 P16 第3.1.3条',
    response: '拟派项目经理张三为建筑工程专业一级注册建造师，并提供了有效的B证。',
    responseLocation: '投标文件 P85 项目经理简历及证书',
    explanation: '人员资格符合要求。'
  },
  {
    id: 'c4',
    index: '4',
    status: 'pass',
    requirement: '投标人须提供2020-2022年度经审计的财务报告。',
    location: '招标文件 P17',
    requirementLocation: '招标文件 P17 第3.1.4条',
    response: '提供了2020、2021、2022年度经审计的财务审计报告。',
    responseLocation: '投标文件 P45 财务审计报告',
    explanation: '财务报告完整，符合要求。'
  },
  {
    id: 'c5',
    index: '5',
    status: 'pass',
    requirement: '投标人近三年（2021年1月1日至今）须具有单项合同金额不少于5000万元的建筑工程施工业绩。',
    location: '招标文件 P18',
    requirementLocation: '招标文件 P18 第3.1.5条',
    response: '提供了三个类似业绩，合同金额分别为6500万元、8000万元、5500万元。',
    responseLocation: '投标文件 P110 业绩证明材料',
    explanation: '业绩金额及时间均符合要求。'
  },
  {
    id: 'c6',
    index: '6',
    status: 'pass',
    requirement: '投标人须提供“信用中国”网站查询记录，未被列入失信被执行人名单。',
    location: '招标文件 P19',
    requirementLocation: '招标文件 P19 第3.1.6条',
    response: '提供了“信用中国”查询截图，显示无失信记录。',
    responseLocation: '投标文件 P125 信用记录截图',
    explanation: '信用记录良好，符合要求。'
  },
  {
    id: 'c7',
    index: '7',
    status: 'pass',
    requirement: '投标保证金须按招标文件要求足额缴纳。',
    location: '招标文件 P20',
    requirementLocation: '招标文件 P20 第3.1.7条',
    response: '提供了银行转账凭证，金额为50万元，符合要求。',
    responseLocation: '投标文件 P130 保证金缴纳凭证',
    explanation: '保证金缴纳符合要求。'
  },
  {
    id: 'c8',
    index: '8',
    status: 'pass',
    requirement: '投标文件须按招标文件要求进行签署和盖章。',
    location: '招标文件 P20',
    requirementLocation: '招标文件 P20 第3.1.8条',
    response: '投标文件所有签字盖章处均已按要求完成。',
    responseLocation: '投标文件 全文',
    explanation: '签署盖章完整，符合要求。'
  },
  {
    id: 'c9',
    index: 'fail',
    status: 'fail',
    requirement: '拟派技术负责人须具备建筑工程相关专业高级职称，且具有10年以上施工管理经验。',
    location: '招标文件 P16',
    requirementLocation: '招标文件 P16 第3.1.3条',
    response: '拟派技术负责人李四为工程师职称（中级），工作经验为8年。',
    responseLocation: '投标文件 P135 技术负责人简历',
    explanation: '职称等级及工作年限均未达到招标文件要求。'
  },
  {
    id: 'c10',
    index: '10',
    status: 'pass',
    requirement: '投标人须提供近三个月（2023年10月-12月）依法缴纳税收的证明材料。',
    location: '招标文件 P21',
    requirementLocation: '招标文件 P21 第3.1.10条',
    response: '提供了2023年10月、11月、12月的完税证明。',
    responseLocation: '投标文件 P145 纳税证明材料',
    explanation: '纳税证明完整，符合要求。'
  }
];

export const MOCK_COMPLIANCE_DATA = MOCK_CREDIT_RESULTS;

