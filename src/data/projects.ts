export interface Project {
  id: number
  title: string
  description: string
  image: string
  techStack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: '电商平台',
    description: '一个现代化的全栈电商平台，支持商品浏览、购物车、订单管理等功能。采用响应式设计，提供流畅的购物体验。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20e-commerce%20website%20dashboard%20dark%20theme%20screenshot&image_size=landscape_16_9',
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    link: '#'
  },
  {
    id: 2,
    title: '任务管理应用',
    description: '直观的任务管理工具，支持看板视图、任务拖拽、团队协作等功能。帮助用户高效管理工作流程。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=task%20management%20dashboard%20kanban%20board%20dark%20mode&image_size=landscape_16_9',
    techStack: ['Vue.js', 'Tailwind CSS', 'Firebase', 'Vite'],
    link: '#'
  },
  {
    id: 3,
    title: '数据可视化仪表板',
    description: '强大的数据分析仪表板，支持多种图表类型、实时数据更新和交互式报表生成。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20dashboard%20charts%20dark%20theme%20screenshot&image_size=landscape_16_9',
    techStack: ['React', 'D3.js', 'Python', 'FastAPI'],
    link: '#'
  },
  {
    id: 4,
    title: '社交媒体应用',
    description: '功能完整的社交平台，包含用户认证、动态发布、好友互动和消息通知等核心功能。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=social%20media%20app%20interface%20dark%20mode%20mobile%20first&image_size=landscape_16_9',
    techStack: ['Next.js', 'PostgreSQL', 'Redis', 'WebSocket'],
    link: '#'
  },
  {
    id: 5,
    title: 'AI 图像生成器',
    description: '基于人工智能的图像生成工具，支持文本到图像转换、风格迁移和图像编辑功能。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20image%20generator%20interface%20futuristic%20design%20dark&image_size=landscape_16_9',
    techStack: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    link: '#'
  },
  {
    id: 6,
    title: '在线学习平台',
    description: '综合性的在线教育平台，提供视频课程、直播教学、作业管理和学习进度追踪。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=online%20learning%20platform%20dashboard%20dark%20theme%20modern&image_size=landscape_16_9',
    techStack: ['Angular', 'Node.js', 'MySQL', 'Docker'],
    link: '#'
  }
]
