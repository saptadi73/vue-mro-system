import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import aircraftData from '../assets/data/aircraft_dummy_50.json';

export const useAircraftStore = defineStore('aircraft', () => {
  // State - Load from JSON file (50 aircraft dummy data)
  const aircraftList = ref(aircraftData);

  const currentAircraft = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  // Computed
  const activeAircraft = computed(() => 
    aircraftList.value.filter(a => a.status_aircraft === 'active')
  );

  const totalAircraft = computed(() => aircraftList.value.length);

  const aircraftByStatus = computed(() => {
    return aircraftList.value.reduce((acc, aircraft) => {
      const status = aircraft.status_aircraft;
      if (!acc[status]) {
        acc[status] = 0;
      }
      acc[status]++;
      return acc;
    }, {});
  });

  // Actions
  const addAircraft = (aircraftData) => {
    const newAircraft = {
      id: aircraftList.value.length + 1,
      ...aircraftData,
      // Calculate computed fields
      dsg_percentage: aircraftData.flight_hours && aircraftData.design_service_goal 
        ? (aircraftData.flight_hours / aircraftData.design_service_goal) * 100 
        : 0,
      edsg_percentage: aircraftData.flight_hours && aircraftData.extended_design_service_goal 
        ? (aircraftData.flight_hours / aircraftData.extended_design_service_goal) * 100 
        : 0,
      remaining_useful_life: aircraftData.design_service_goal && aircraftData.flight_hours
        ? aircraftData.design_service_goal - aircraftData.flight_hours
        : 0
    };
    
    aircraftList.value.push(newAircraft);
    return newAircraft;
  };

  const updateAircraft = (id, aircraftData) => {
    const index = aircraftList.value.findIndex(a => a.id === id);
    if (index !== -1) {
      // Recalculate computed fields
      const updatedData = {
        ...aircraftData,
        dsg_percentage: aircraftData.flight_hours && aircraftData.design_service_goal 
          ? (aircraftData.flight_hours / aircraftData.design_service_goal) * 100 
          : aircraftList.value[index].dsg_percentage,
        edsg_percentage: aircraftData.flight_hours && aircraftData.extended_design_service_goal 
          ? (aircraftData.flight_hours / aircraftData.extended_design_service_goal) * 100 
          : aircraftList.value[index].edsg_percentage,
        remaining_useful_life: aircraftData.design_service_goal && aircraftData.flight_hours
          ? aircraftData.design_service_goal - aircraftData.flight_hours
          : aircraftList.value[index].remaining_useful_life
      };
      
      aircraftList.value[index] = { ...aircraftList.value[index], ...updatedData };
      return aircraftList.value[index];
    }
    return null;
  };

  const deleteAircraft = (id) => {
    const index = aircraftList.value.findIndex(a => a.id === id);
    if (index !== -1) {
      aircraftList.value.splice(index, 1);
      return true;
    }
    return false;
  };

  const getAircraftById = (id) => {
    return aircraftList.value.find(a => a.id === id);
  };

  const getAircraftByTailNumber = (tailNumber) => {
    return aircraftList.value.find(a => a.tail_number === tailNumber);
  };

  const setCurrentAircraft = (id) => {
    currentAircraft.value = getAircraftById(id);
  };

  // Simulate API call for future backend integration
  const fetchAircraftList = async () => {
    isLoading.value = true;
    error.value = null;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In production, replace with actual API call:
      // const response = await axios.get('/api/aircraft');
      // aircraftList.value = response.data;
      
      isLoading.value = false;
      return aircraftList.value;
    } catch (err) {
      error.value = err.message;
      isLoading.value = false;
      throw err;
    }
  };

  const saveAircraft = async (aircraftData) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In production, replace with actual API call:
      // const response = await axios.post('/api/aircraft', aircraftData);
      // return addAircraft(response.data);
      
      const newAircraft = addAircraft(aircraftData);
      isLoading.value = false;
      return newAircraft;
    } catch (err) {
      error.value = err.message;
      isLoading.value = false;
      throw err;
    }
  };

  return {
    // State
    aircraftList,
    aircraft: aircraftList, // Alias for compatibility
    currentAircraft,
    isLoading,
    error,
    
    // Computed
    activeAircraft,
    totalAircraft,
    aircraftByStatus,
    
    // Actions
    addAircraft,
    updateAircraft,
    deleteAircraft,
    getAircraftById,
    getAircraftByTailNumber,
    setCurrentAircraft,
    fetchAircraftList,
    saveAircraft
  };
});
