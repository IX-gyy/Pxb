import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/skills'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
}

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              关于我
            </span>
          </h2>
          <p className="text-gray-400 dark:text-gray-500 text-lg">
            了解更多关于我的背景和技能
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <div className="bg-gray-900 dark:bg-gray-100 rounded-xl p-8 border border-gray-800 dark:border-gray-200">
              <h3 className="text-2xl font-bold text-white dark:text-gray-900 mb-6">我的故事</h3>
              <div className="space-y-4 text-gray-400 dark:text-gray-600">
                <p>
                  我是一名充满热情的全栈开发者，拥有多年的 Web 开发经验。
                  我热爱将创意转化为优雅的代码，专注于构建美观、高性能的应用程序。
                </p>
                <p>
                  我的技术栈涵盖了前端和后端开发，从 React、Vue.js 到 Node.js、Python，
                  我始终保持对新技术的好奇心和学习热情。
                </p>
                <p>
                  在工作中，我注重代码质量、用户体验和团队协作。
                  我相信好的设计和清晰的代码可以创造出优秀的产品。
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-4">
                <motion.div 
                  className="text-center p-4 bg-gray-800 dark:bg-gray-200 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    5+
                  </div>
                  <div className="text-gray-400 dark:text-gray-500 text-sm mt-1">年经验</div>
                </motion.div>
                <motion.div 
                  className="text-center p-4 bg-gray-800 dark:bg-gray-200 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    50+
                  </div>
                  <div className="text-gray-400 dark:text-gray-500 text-sm mt-1">项目完成</div>
                </motion.div>
                <motion.div 
                  className="text-center p-4 bg-gray-800 dark:bg-gray-200 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    100+
                  </div>
                  <div className="text-gray-400 dark:text-gray-500 text-sm mt-1">满意客户</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <div className="bg-gray-900 dark:bg-gray-100 rounded-xl p-8 border border-gray-800 dark:border-gray-200">
              <h3 className="text-2xl font-bold text-white dark:text-gray-900 mb-6">技能栈</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 dark:text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-purple-400 dark:text-purple-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 dark:bg-gray-300 rounded-full h-2.5">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
