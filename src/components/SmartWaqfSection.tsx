import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe, BookOpen, Users, ChevronRight, TrendingUp, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface WaqfAllocation {
  categoryKey: string;
  percentage: number;
  amount: string;
  icon: React.ReactNode;
  color: string;
  descKey: string;
}

export const SmartWaqfSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const allocations: WaqfAllocation[] = [
    {
      categoryKey: 'waqf.alloc1Category',
      percentage: 40,
      amount: '$20,000',
      icon: <Globe className="w-6 h-6" />,
      color: '#C7A977',
      descKey: 'waqf.alloc1Desc',
    },
    {
      categoryKey: 'waqf.alloc2Category',
      percentage: 30,
      amount: '$15,000',
      icon: <BookOpen className="w-6 h-6" />,
      color: '#60A5FA',
      descKey: 'waqf.alloc2Desc',
    },
    {
      categoryKey: 'waqf.alloc3Category',
      percentage: 20,
      amount: '$10,000',
      icon: <Users className="w-6 h-6" />,
      color: '#34D399',
      descKey: 'waqf.alloc3Desc',
    },
    {
      categoryKey: 'waqf.alloc4Category',
      percentage: 10,
      amount: '$5,000',
      icon: <TrendingUp className="w-6 h-6" />,
      color: '#A78BFA',
      descKey: 'waqf.alloc4Desc',
    },
  ];

  const totalWaqfFund = '$50,000';
  const mosquesGoal = '100';
  const visitorsTarget = '1,000,000';

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url(https://d64gsuwffb70l.cloudfront.net/68dcb0cecd04329fa4b2388b_1768026963756_6d996dc7.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D14] via-[#0A0D14]/95 to-[#0A0D14]" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#C7A977]/10 border border-[#C7A977]/30 rounded-full px-5 py-2 mb-6">
            <Heart className="w-4 h-4 text-[#C7A977]" />
            <span className="text-sm text-[#C7A977] font-medium">{t('waqf.badge')}</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {t('waqf.title')}
            <span className="block bg-gradient-to-r from-[#C7A977] to-[#E8D5B7] bg-clip-text text-transparent">
              {t('waqf.titleHighlight')}
            </span>
          </h2>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {t('waqf.subtitle')}
          </p>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { value: totalWaqfFund, label: t('waqf.statsWaqfFund'), sublabel: t('waqf.statsWaqfFundSub'), icon: <Heart className="w-6 h-6" /> },
            { value: mosquesGoal, label: t('waqf.statsMosques'), sublabel: t('waqf.statsMosquesSub'), icon: <Target className="w-6 h-6" /> },
            { value: visitorsTarget, label: t('waqf.statsVisitors'), sublabel: t('waqf.statsVisitorsSub'), icon: <Users className="w-6 h-6" /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center"
            >
              <div className="w-12 h-12 bg-[#C7A977]/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-[#C7A977]">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#C7A977] mb-2">{stat.value}</div>
              <div className="text-lg text-white font-medium">{stat.label}</div>
              <div className="text-sm text-slate-500">{stat.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Allocation Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            {t('waqf.allocationTitle')}
          </h3>

          {/* Progress Bar */}
          <div className="relative h-8 bg-white/10 rounded-full overflow-hidden mb-8">
            {allocations.map((item, i) => {
              const previousPercentages = allocations.slice(0, i).reduce((sum, a) => sum + a.percentage, 0);
              return (
                <motion.div
                  key={item.categoryKey}
                  className="absolute top-0 bottom-0 transition-all duration-300"
                  style={{
                    left: `${previousPercentages}%`,
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                    opacity: hoveredIndex === null || hoveredIndex === i ? 1 : 0.3,
                  }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                />
              );
            })}
          </div>

          {/* Allocation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {allocations.map((item, i) => (
              <motion.div
                key={item.categoryKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-6 transition-all cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1">{item.percentage}%</div>
                <div className="text-sm font-medium text-white mb-1">{t(item.categoryKey)}</div>
                <div className="text-lg text-[#C7A977] font-semibold mb-2">{item.amount}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-[#C7A977]/20 hover:bg-[#C7A977]/30 border border-[#C7A977]/50 text-[#C7A977] font-semibold px-8 py-4 rounded-xl transition-all"
          >
            {t('waqf.cta')}
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
