import React from "react";
import styles from "./ActivitySection.module.css";

const ActivitySection = ({ activity }) => {
  if (!activity) return null;

  const { recent } = activity;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Contribution activity</h2>

      <div className={styles.timeline}>
        {recent.map((entry, mIndex) => (
          <div key={mIndex} className={styles.monthBlock}>
            
            {/* MONTH HEADING – e.g., "October 2025" */}
            <div className={styles.monthHeader}>{entry.date}</div>

            {/* ACTIVITY ENTRY */}
            <div className={styles.entryRow}>

              {/* MAIN CONTENT */}
              <div className={styles.entryContent}>

                {/* Header Row */}
                <div className={styles.entryHeader}>
                  {entry.type === "commits" && (
                    <>
                      <svg className={styles.icon} viewBox="0 0 16 16" fill="#57606a">
                        <path fillRule="evenodd" d="M11.93 8.5a4.002 4.002 0 01-7.86 0H.75a.75.75 0 010-1.5h3.32a4.002 4.002 0 017.86 0h3.32a.75.75 0 010 1.5h-3.32zM8 6a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                      <span>
                        Created <strong>{entry.count} commits</strong> in{" "}
                        <strong>{entry.repositories} repositories</strong>
                      </span>
                    </>
                  )}

                  {entry.type === "pullRequests" && (
                    <>
                      <svg className={styles.icon} viewBox="0 0 16 16" fill="#57606a">
                        <path fillRule="evenodd" d="M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z" />
                      </svg>
                      <span>
                        Opened <strong>{entry.count} pull requests</strong> in{" "}
                        <strong>{entry.repositories} repositories</strong>
                      </span>
                    </>
                  )}

                  {/* Arrow */}
                  <button className={styles.arrowButton}>
                    <svg viewBox="0 0 16 16" fill="#57606a">
                      <path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z" />
                    </svg>
                  </button>
                </div>

                {/* PR / REPO LIST */}
                {entry.items && entry.items.length > 0 && (
                  <div className={styles.detailSection}>
                    <ul className={styles.detailList}>
                      {entry.items.map((repo, i) => (
                        <li key={i} className={styles.repoItem}>
                          <a href="#" className={styles.repoLink}>{repo.repo}</a>

                          <div className={styles.repoRight}>
                            <span
                              className={`${styles.countBadge} ${
                                repo.status === "merged"
                                  ? styles.merged
                                  : styles.open
                              }`}
                            >
                              {repo.count}
                            </span>
                            <span className={styles.statusText}>
                              {repo.status}
                            </span>

                            <button className={styles.menuButton}>
                              <svg viewBox="0 0 16 16" width="16" height="16" fill="#57606a">
                                <path d="M8 9a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM1.5 9a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm13 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                              </svg>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.showMore}>Show more activity</button>
    </div>
  );
};

export default ActivitySection;
