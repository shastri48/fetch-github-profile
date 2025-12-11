import { useState, useEffect } from 'react';
import profileService from '../services/profileService';

/**
 * Custom hook to fetch and manage profile data
 * @returns {Object} Profile data, loading state, and error state
 */
const useProfileData = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        const data = await profileService.getAllProfileData();
        setProfileData(data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load profile data');
        setProfileData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  return { profileData, loading, error };
};

export default useProfileData;
