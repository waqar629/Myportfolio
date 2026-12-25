import React from 'react';
import { motion } from 'framer-motion';

import experiences from './experienceData';
import './Experience.scss';

const Experience = ({ language }) => {
  const lang = language === 'de' ? 'de' : 'en';

  return (
    <ol className="app__exp">
      {experiences.map((job) => (
        <li className={`app__exp-item${job.current ? ' is-current' : ''}`} key={job.id}>
          <motion.article
            className="app__exp-card"
            whileInView={{ opacity: [0, 1], y: [30, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <header className="app__exp-header">
              <span className="app__exp-period">{job.period[lang]}</span>
              <h3>{job.role[lang]}</h3>
              <p className="app__exp-company">
                <strong>{job.company}</strong> · {job.location[lang]}
              </p>
            </header>

            <ul className="app__exp-stats">
              {job.stats.map((stat) => (
                <li key={stat.label.en}>
                  <span>{stat.value[lang]}</span>
                  {stat.label[lang]}
                </li>
              ))}
            </ul>

            <ul className="app__exp-points">
              {job.points[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="app__exp-tags">
              {job.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </motion.article>
        </li>
      ))}
    </ol>
  );
};

export default Experience;
