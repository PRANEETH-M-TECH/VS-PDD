import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation Screen Router State
  // Valid screens: 'LANDING', 'CONNECTION', 'PROFILE', 'USER_SELECTION', 'DASHBOARD', 'EDUCATION'
  const [currentScreen, setCurrentScreen] = useState(() => {
    const savedConfig = localStorage.getItem('intellibag_device_config');
    const savedProfiles = localStorage.getItem('intellibag_profiles');
    
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      if (config.isConnected) {
        if (savedProfiles && JSON.parse(savedProfiles).length > 0) {
          return 'USER_SELECTION';
        }
        return 'PROFILE';
      }
    }
    return 'LANDING';
  });

  // Device Config (ThingSpeak)
  const [deviceConfig, setDeviceConfig] = useState(() => {
    const saved = localStorage.getItem('intellibag_device_config');
    return saved ? JSON.parse(saved) : {
      channelId: '',
      apiKey: '',
      isDemoMode: false,
      isConnected: false
    };
  });

  // User Profiles
  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem('intellibag_profiles');
    return saved ? JSON.parse(saved) : [];
  });

  // Active Profile ID
  const [activeProfileId, setActiveProfileId] = useState(() => {
    return localStorage.getItem('intellibag_active_profile_id') || '';
  });

  // Real-time weights and graphs
  const [currentWeight, setCurrentWeight] = useState(0);
  const [simulatedTargetWeight, setSimulatedTargetWeight] = useState(3.5); // Default simulation target weight (kg)
  const [weightHistory, setWeightHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const pollingTimerRef = useRef(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('intellibag_device_config', JSON.stringify(deviceConfig));
  }, [deviceConfig]);

  useEffect(() => {
    localStorage.setItem('intellibag_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('intellibag_active_profile_id', activeProfileId);
  }, [activeProfileId]);

  // Helper: Active Profile object
  const activeProfile = profiles.find(p => p.id === activeProfileId) || null;

  // Generate simulated history or fetch starting feeds
  const generateSimulatedHistory = (targetWeight) => {
    const history = [];
    const now = new Date();
    for (let i = 9; i >= 0; i--) {
      const timeLabel = new Date(now.getTime() - i * 30000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      // add minor variations
      const variation = (Math.random() - 0.5) * 0.2;
      const weight = Math.max(0.1, Number((targetWeight + variation).toFixed(2)));
      history.push({ time: timeLabel, weight });
    }
    return history;
  };

  // Screen Transition helper
  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  // ThingSpeak Connect Validator
  const connectDevice = async (channelId, apiKey, isDemoMode) => {
    setIsLoading(true);
    setApiError('');

    if (isDemoMode) {
      // Setup demo mode
      const newConfig = {
        channelId: 'SIMULATOR_101',
        apiKey: 'DEMO_KEY',
        isDemoMode: true,
        isConnected: true
      };
      setDeviceConfig(newConfig);
      setCurrentWeight(simulatedTargetWeight);
      setWeightHistory(generateSimulatedHistory(simulatedTargetWeight));
      setIsLoading(false);
      
      // Navigate: if profiles exist, go to profile switcher, else profile creation
      if (profiles.length > 0) {
        navigateTo('USER_SELECTION');
      } else {
        navigateTo('PROFILE');
      }
      return true;
    }

    // Real API Validation
    try {
      const url = `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=1`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Verification failed. Please check the Channel ID and API Key.');
      }

      const data = await response.json();
      
      if (!data.channel || !data.feeds) {
        throw new Error('Invalid channel response.');
      }

      // Successful connection!
      const newConfig = {
        channelId,
        apiKey,
        isDemoMode: false,
        isConnected: true
      };
      setDeviceConfig(newConfig);
      
      // Parse the latest value if available
      if (data.feeds.length > 0) {
        const lastFeed = data.feeds[0];
        // ThingSpeak returns fields (field1, field2, etc.)
        // We will inspect field1 first, then field2, otherwise fallback to 0
        const parsedVal = parseFloat(lastFeed.field1 || lastFeed.field2 || 0);
        setCurrentWeight(isNaN(parsedVal) ? 0 : parsedVal);
      } else {
        setCurrentWeight(0);
      }

      setIsLoading(false);
      
      if (profiles.length > 0) {
        navigateTo('USER_SELECTION');
      } else {
        navigateTo('PROFILE');
      }
      return true;
    } catch (err) {
      setIsLoading(false);
      setApiError(err.message || 'Unable to connect. Check internet connection and API parameters.');
      return false;
    }
  };

  // Disconnect Device
  const disconnectDevice = () => {
    if (pollingTimerRef.current) {
      clearInterval(pollingTimerRef.current);
    }
    setDeviceConfig({
      channelId: '',
      apiKey: '',
      isDemoMode: false,
      isConnected: false
    });
    setActiveProfileId('');
    setCurrentWeight(0);
    setWeightHistory([]);
    navigateTo('CONNECTION');
  };

  // Add/Save User Profiles
  const saveProfile = (name, weightStr, ageStr) => {
    const weight = parseFloat(weightStr);
    const age = ageStr ? parseInt(ageStr) : '';
    
    if (!name || isNaN(weight) || weight <= 0) {
      return false;
    }

    const safeWeightLimit = Number((weight * 0.1).toFixed(2)); // Safe limit is 10% of body weight
    const newProfile = {
      id: Date.now().toString(),
      name,
      weight,
      age,
      safeWeightLimit
    };

    const updatedProfiles = [...profiles, newProfile];
    setProfiles(updatedProfiles);
    setActiveProfileId(newProfile.id);
    navigateTo('DASHBOARD');
    return true;
  };

  // Select profile
  const selectProfile = (profileId) => {
    setActiveProfileId(profileId);
    navigateTo('DASHBOARD');
  };

  // Delete profile
  const deleteProfile = (profileId) => {
    const updated = profiles.filter(p => p.id !== profileId);
    setProfiles(updated);
    if (activeProfileId === profileId) {
      if (updated.length > 0) {
        setActiveProfileId(updated[0].id);
      } else {
        setActiveProfileId('');
        navigateTo('PROFILE');
      }
    }
  };

  // Update target simulation weight
  const updateSimulatedWeight = (newWeight) => {
    setSimulatedTargetWeight(newWeight);
    if (deviceConfig.isDemoMode) {
      setCurrentWeight(newWeight);
    }
  };

  // Dynamic Polling Logic (runs when connected)
  useEffect(() => {
    if (!deviceConfig.isConnected) {
      if (pollingTimerRef.current) {
        clearInterval(pollingTimerRef.current);
      }
      return;
    }

    const pollData = async () => {
      if (deviceConfig.isDemoMode) {
        // Generate simulated drift weight
        // Slight fluctuation around target
        const drift = (Math.random() - 0.5) * 0.08;
        const newWeight = Math.max(0.1, Number((simulatedTargetWeight + drift).toFixed(2)));
        setCurrentWeight(newWeight);
        
        setWeightHistory(prev => {
          const now = new Date();
          const timeLabel = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const updated = [...prev, { time: timeLabel, weight: newWeight }];
          if (updated.length > 15) {
            updated.shift();
          }
          return updated;
        });
      } else {
        // Fetch from actual ThingSpeak API
        try {
          const resultsCount = weightHistory.length === 0 ? 10 : 1;
          const url = `https://api.thingspeak.com/channels/${deviceConfig.channelId}/feeds.json?api_key=${deviceConfig.apiKey}&results=${resultsCount}`;
          const res = await fetch(url);
          if (res.ok) {
            const data = await res.json();
            if (data.feeds && data.feeds.length > 0) {
              if (resultsCount > 1) {
                // Populate history
                const fetchedHistory = data.feeds.map(feed => {
                  const timestamp = new Date(feed.created_at);
                  const timeLabel = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                  const parsed = parseFloat(feed.field1 || feed.field2 || 0);
                  return {
                    time: timeLabel,
                    weight: isNaN(parsed) ? 0 : parsed
                  };
                });
                setWeightHistory(fetchedHistory);
                setCurrentWeight(fetchedHistory[fetchedHistory.length - 1].weight);
              } else {
                // Add single new feed item
                const latestFeed = data.feeds[0];
                const timestamp = new Date(latestFeed.created_at);
                const timeLabel = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                const parsed = parseFloat(latestFeed.field1 || latestFeed.field2 || 0);
                const val = isNaN(parsed) ? 0 : parsed;

                setCurrentWeight(val);
                setWeightHistory(prev => {
                  const updated = [...prev, { time: timeLabel, weight: val }];
                  if (updated.length > 15) {
                    updated.shift();
                  }
                  return updated;
                });
              }
            }
          }
        } catch (err) {
          console.error("Error polling ThingSpeak:", err);
        }
      }
    };

    // Run first pull immediately
    pollData();

    // Set interval for every 15s (ThingSpeak rate limits)
    pollingTimerRef.current = setInterval(pollData, 15000);

    return () => {
      if (pollingTimerRef.current) {
        clearInterval(pollingTimerRef.current);
      }
    };
  }, [deviceConfig, simulatedTargetWeight, weightHistory.length]);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        deviceConfig,
        profiles,
        activeProfileId,
        activeProfile,
        currentWeight,
        weightHistory,
        isLoading,
        apiError,
        simulatedTargetWeight,
        navigateTo,
        connectDevice,
        disconnectDevice,
        saveProfile,
        selectProfile,
        deleteProfile,
        updateSimulatedWeight
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
