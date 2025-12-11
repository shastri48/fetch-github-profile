import React from 'react';
import styles from './ActivityOverview.module.css';

/**
 * ActivityOverview component - displays organization badges, repository contributions, and code review graph
 * @param {Object} props - Component props
 * @param {Array} props.organizations - User's organizations
 * @param {Array} props.repositories - Contributed repositories
 */
const ActivityOverview = ({ organizations, repositories }) => {
  return (
    <div className={styles.wrapper}>
      {/* Activity Content */}
      <div className={styles.container}>
        {/* Left: Activity Overview */}
        <div className={styles.activityLeft}>
          <h3 className={styles.activityTitle}>Activity overview</h3>

          <div className={styles.contributionInfo}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path fillRule="evenodd" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"></path>
            </svg>
            <div className={styles.contributionText}>
              <span>Contributed to </span>
              {repositories && repositories.slice(0, 3).map((repo, index) => (
                <React.Fragment key={index}>
                  <a href="#" className={styles.repoLink}>{repo.owner}/{repo.name}</a>
                  {index < 2 && index < repositories.length - 1 && ','}
                  {index === 2 && repositories.length > 3 && <br />}
                </React.Fragment>
              ))}
              {repositories && repositories.length > 3 && (
                <span>and {repositories.length - 3} other {repositories.length - 3 === 1 ? 'repository' : 'repositories'}</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Code Review Graph */}
        <div className={styles.activityRight}>
          <div className={styles.codeReviewGraph}>
            <span className={styles.graphTitle}>Code review</span>

            <div className={styles.graphContainer}>
              {/* SVG for shaded area */}
              <svg width="200" height="200" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                <polygon
                  points="55,100 140,100 140,120"
                  fill="#39d353"
                  opacity="0.3"
                />
              </svg>

              {/* Vertical line */}
              <div className={styles.verticalLine}></div>

              {/* Horizontal line */}
              <div className={styles.horizontalLine}></div>

              {/* Center dot */}
              <div className={styles.centerDot}></div>

              {/* Labels */}
              <div className={styles.graphLabel} style={{ top: '50%', left: '-10px', transform: 'translateY(-50%)' }}>
                <span className={styles.percentage}>83%</span>
                <span className={styles.labelText}>Commits</span>
              </div>

              <div className={styles.graphLabel} style={{ top: '50%', right: '0px', transform: 'translateY(-50%)' }}>
                <span className={styles.labelText}>Issues</span>
              </div>

              <div className={styles.graphLabel} style={{ bottom: '-5%', left: '50%', transform: 'translateX(-50%)' }}>
                <span className={styles.percentage}>17%</span>
                <span className={styles.labelText}>Pull requests</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityOverview;
