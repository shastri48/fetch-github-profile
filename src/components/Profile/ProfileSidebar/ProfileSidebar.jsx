import React from 'react';
import styles from './ProfileSidebar.module.css';

/**
 * ProfileSidebar component - displays user information and metadata
 * @param {Object} props - Component props
 * @param {Object} props.user - User data object
 */
const ProfileSidebar = ({ user }) => {
  if (!user) return null;

  return (
    <aside className={styles.sidebar}>
      {/* Profile Image */}
      <div className={styles.avatarContainer}>
        <img 
          src={user.avatar || 'https://via.placeholder.com/260'} 
          alt={user.name}
          className={styles.avatar}
        />
      </div>

      {/* Name and Username */}
      <div className={styles.userInfo}>
        <h1 className={styles.name}>{user.name}</h1>
        <p className={styles.username}>{user.username}</p>
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button className={styles.btnPrimary}>Edit profile</button>
      </div>

      {user.bio && <p className={styles.bio}>{user.bio}</p>}

      {/* Followers */}
      <div className={styles.followers}>
        <span className={styles.followerItem}>
          <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
            <path fillRule="evenodd" d="M5.5 3.5a2 2 0 100 4 2 2 0 000-4zM2 5.5a3.5 3.5 0 115.898 2.549 5.507 5.507 0 013.034 4.084.75.75 0 11-1.482.235 4.001 4.001 0 00-7.9 0 .75.75 0 01-1.482-.236A5.507 5.507 0 013.102 8.05 3.49 3.49 0 012 5.5zM11 4a.75.75 0 100 1.5 1.5 1.5 0 01.666 2.844.75.75 0 00-.416.672v.352a.75.75 0 00.574.73c1.2.289 2.162 1.2 2.522 2.372a.75.75 0 101.482-.236 4.001 4.001 0 00-2.078-2.938 3.005 3.005 0 00.467-4.583A3.005 3.005 0 0011 4z"></path>
          </svg>
          <strong>{user.followers}</strong> followers
        </span>
        <span className={styles.dot}>·</span>
        <span className={styles.followerItem}>
          <strong>{user.following}</strong> following
        </span>
      </div>

      {/* Contact Info */}
      <div className={styles.contactInfo}>
        {user.organization && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path fillRule="evenodd" d="M1.75 0A1.75 1.75 0 000 1.75v12.5C0 15.216.784 16 1.75 16h12.5A1.75 1.75 0 0016 14.25V1.75A1.75 1.75 0 0014.25 0H1.75zM1.5 1.75a.25.25 0 01.25-.25h12.5a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25H1.75a.25.25 0 01-.25-.25V1.75zM11.75 3a.75.75 0 00-.75.75v7.5a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75zm-8.25.75a.75.75 0 011.5 0v7.5a.75.75 0 01-1.5 0v-7.5zM8 3a.75.75 0 00-.75.75v7.5a.75.75 0 001.5 0v-7.5A.75.75 0 008 3z"></path>
            </svg>
            <span>{user.organization}</span>
          </div>
        )}
        
        {user.location && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path fillRule="evenodd" d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.535a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z"></path>
            </svg>
            <span>{user.location}</span>
          </div>
        )}
        
        {user.email && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path fillRule="evenodd" d="M1.75 2A1.75 1.75 0 000 3.75v.736a.75.75 0 000 .027v7.737C0 13.216.784 14 1.75 14h12.5A1.75 1.75 0 0016 12.25v-8.5A1.75 1.75 0 0014.25 2H1.75zM14.5 4.07v-.32a.25.25 0 00-.25-.25H1.75a.25.25 0 00-.25.25v.32L8 7.88l6.5-3.81zm-13 1.74v6.441c0 .138.112.25.25.25h12.5a.25.25 0 00.25-.25V5.809L8.38 9.397a.75.75 0 01-.76 0L1.5 5.809z"></path>
            </svg>
            <span>{user.email}</span>
          </div>
        )}
        
        {user.website && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path fillRule="evenodd" d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z"></path>
            </svg>
            <a href={user.website} target="_blank" rel="noopener noreferrer">{user.website}</a>
          </div>
        )}
      
        {user.linkedAccounts && user.linkedAccounts.map((account, index) => (
          <div key={index} className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path d="M13.5 0h-11C1.12 0 0 1.12 0 2.5v11C0 14.88 1.12 16 2.5 16h11c1.38 0 2.5-1.12 2.5-2.5v-11C16 1.12 14.88 0 13.5 0zM4.75 13.5H2.5V6h2.25v7.5zM3.62 4.99c-.72 0-1.31-.59-1.31-1.31s.59-1.31 1.31-1.31 1.31.59 1.31 1.31-.59 1.31-1.31 1.31zM13.5 13.5h-2.25V9.75c0-.84-.02-1.92-1.17-1.92-1.17 0-1.35.92-1.35 1.86v3.81H6.48V6h2.16v1.04h.03c.3-.57.99-1.17 2.04-1.17 2.18 0 2.58 1.44 2.58 3.31v4.32z"></path>
            </svg>
            <span>{account.username}</span>
          </div>
        ))}
        
        {user.twitter && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16">
              <path d="M9.52 6.77L15.49 0h-1.42L8.9 5.88L4.26 0H0l6.26 9.11L0 16h1.42l5.45-6.33L11.74 16H16L9.52 6.77zm-1.93 2.24l-.63-.9L2.4 1.07h2.16l4.05 5.8.63.9 5.28 7.56h-2.16l-4.3-6.15z"></path>
            </svg>
            <span>{user.twitter}</span>
          </div>
        )}
      </div>

      {/* Achievements */}
      {user.achievements && user.achievements.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Achievements</h2>
          <div className={styles.achievements}>
            {user.achievements.map((achievement) => (
              <div key={achievement.id} className={styles.achievementBadge}>
                <span className={styles.achievementIcon}>{achievement.icon}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Organizations */}
      {user.organizations && user.organizations.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Organizations</h2>
          <div className={styles.organizations}>
            {user.organizations.map((org) => (
              <div key={org.id} className={styles.orgItem}>
                <span className={styles.orgLogo}>{org.logo}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default ProfileSidebar;
