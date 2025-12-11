import { mockProfileData } from '../features/profile/data/mockProfileData';

const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_USERNAME = 'shreeramk';

/**
 * Profile service - handles data retrieval
 * Fetches real data from GitHub API and combines with mock data
 */
class ProfileService {
  /**
   * Fetches user profile data from GitHub API
   * @returns {Promise<Object>} User profile data
   */
  async getUserProfile() {
    try {
      const response = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`);
      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }
      const githubUser = await response.json();
      
      // Transform GitHub API response to our format
      return {
        name: githubUser.name || githubUser.login,
        username: githubUser.login,
        avatar: githubUser.avatar_url,
        role: githubUser.bio ? githubUser.bio.split('\n')[0] : 'Developer',
        organization: githubUser.company ? githubUser.company.replace('@', '') : 'GitHub',
        bio: githubUser.bio || '',
        location: githubUser.location || '',
        website: githubUser.blog || '',
        twitter: githubUser.twitter_username || '',
        email: githubUser.email || '',
        followers: githubUser.followers || 0,
        following: githubUser.following || 0,
        organizations: [], // Will be populated separately if needed
        hireable: githubUser.hireable || false,
        publicRepos: githubUser.public_repos || 0,
        publicGists: githubUser.public_gists || 0,
        createdAt: githubUser.created_at,
        updatedAt: githubUser.updated_at
      };
    } catch (error) {
      console.error('Error fetching GitHub user:', error);
      // Fallback to mock data
      return mockProfileData.user;
    }
  }

  /**
   * Fetches user repositories from GitHub API
   * @returns {Promise<Object>} Repository data
   */
  async getRepositories() {
    try {
      const response = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6`);
      if (!response.ok) {
        throw new Error('Failed to fetch repositories');
      }
      const repos = await response.json();
      
      // Transform GitHub repos to our format
      const popular = repos.map(repo => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || 'No description available',
        language: repo.language || 'Unknown',
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        visibility: repo.private ? 'Private' : 'Public',
        url: repo.html_url,
        forkedFrom: repo.fork && repo.parent ? `${repo.parent.owner.login}/${repo.parent.name}` : null,
        updatedAt: repo.updated_at
      }));
      
      return {
        total: repos.length,
        popular: popular
      };
    } catch (error) {
      console.error('Error fetching repositories:', error);
      // Fallback to mock data
      return mockProfileData.repositories;
    }
  }

  /**
   * Fetches contribution data
   * @returns {Promise<Object>} Contribution data
   */
  async getContributions() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProfileData.contributions);
      }, 100);
    });
  }

  /**
   * Fetches activity data
   * @returns {Promise<Object>} Activity data
   */
  async getActivity() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProfileData.activity);
      }, 100);
    });
  }

  /**
   * Fetches all profile data
   * @returns {Promise<Object>} Complete profile data
   */
  async getAllProfileData() {
    try {
      // Fetch real data from GitHub API
      const [user, repositories] = await Promise.all([
        this.getUserProfile(),
        this.getRepositories()
      ]);
      
      // Combine with mock data for other sections
      return {
        user,
        repositories,
        contributions: mockProfileData.contributions,
        activity: mockProfileData.activity,
        contributedRepositories: mockProfileData.contributedRepositories
      };
    } catch (error) {
      console.error('Error fetching profile data:', error);
      // Fallback to complete mock data
      return mockProfileData;
    }
  }
}

export default new ProfileService();
