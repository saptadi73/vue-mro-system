import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import workorderData from '../assets/data/workorder_dummy_50.json';
import { useAircraftStore } from './aircraft';

export const useWorkorderStore = defineStore('workorder', () => {
  // State
  const workorderList = ref(workorderData);
  const currentWorkorder = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  const aircraftStore = useAircraftStore();

  // Computed - Get workorder with linked aircraft data
  const workordersWithAircraft = computed(() => {
    return workorderList.value.map(wo => {
      const aircraft = aircraftStore.getAircraftById(wo.aircraft_id);
      return {
        ...wo,
        aircraft: aircraft || null,
        aircraft_tail_number: aircraft?.tail_number || 'Unknown',
        aircraft_model: aircraft?.model_name || 'Unknown',
        aircraft_status: aircraft?.status_aircraft || 'Unknown'
      };
    });
  });

  // Computed - Filter by aircraft
  const workordersByAircraft = computed(() => {
    return (aircraftId) => {
      return workordersWithAircraft.value.filter(wo => wo.aircraft_id === aircraftId);
    };
  });

  // Computed - Group by aircraft
  const workordersGroupedByAircraft = computed(() => {
    const grouped = {};
    workordersWithAircraft.value.forEach(wo => {
      const aircraftId = wo.aircraft_id;
      if (!grouped[aircraftId]) {
        grouped[aircraftId] = {
          aircraft_id: aircraftId,
          aircraft_tail_number: wo.aircraft_tail_number,
          aircraft_model: wo.aircraft_model,
          workorders: []
        };
      }
      grouped[aircraftId].workorders.push(wo);
    });
    return grouped;
  });

  // Computed - Statistics by aircraft
  const workorderStatsByAircraft = computed(() => {
    const stats = {};
    workordersWithAircraft.value.forEach(wo => {
      const aircraftId = wo.aircraft_id;
      if (!stats[aircraftId]) {
        stats[aircraftId] = {
          aircraft_id: aircraftId,
          aircraft_tail_number: wo.aircraft_tail_number,
          aircraft_model: wo.aircraft_model,
          total_workorders: 0,
          completed: 0,
          in_progress: 0,
          pending: 0,
          total_labor_hours: 0,
          total_cost_estimate: 0,
          total_cost_actual: 0
        };
      }
      stats[aircraftId].total_workorders++;
      stats[aircraftId].total_labor_hours += wo.labor_hours || 0;
      stats[aircraftId].total_cost_estimate += wo.cost_estimate || 0;
      stats[aircraftId].total_cost_actual += wo.cost_actual || 0;

      if (wo.status === 'completed') {
        stats[aircraftId].completed++;
      } else if (wo.status === 'progress') {
        stats[aircraftId].in_progress++;
      } else {
        stats[aircraftId].pending++;
      }
    });
    return stats;
  });

  // Computed - Total workorders
  const totalWorkorders = computed(() => workorderList.value.length);

  // Computed - Workorders by status
  const workordersByStatus = computed(() => {
    return workorderList.value.reduce((acc, wo) => {
      const status = wo.status;
      if (!acc[status]) {
        acc[status] = 0;
      }
      acc[status]++;
      return acc;
    }, {});
  });

  // Computed - Workorders by type
  const workordersByType = computed(() => {
    return workorderList.value.reduce((acc, wo) => {
      const type = wo.wo_type;
      if (!acc[type]) {
        acc[type] = 0;
      }
      acc[type]++;
      return acc;
    }, {});
  });

  // Actions
  const addWorkorder = (workorderData) => {
    const newWorkorder = {
      id: workorderList.value.length + 1,
      ...workorderData
    };
    
    workorderList.value.push(newWorkorder);
    return newWorkorder;
  };

  const updateWorkorder = (id, workorderData) => {
    const index = workorderList.value.findIndex(w => w.id === id);
    if (index !== -1) {
      workorderList.value[index] = { ...workorderList.value[index], ...workorderData };
      return workorderList.value[index];
    }
    return null;
  };

  const deleteWorkorder = (id) => {
    const index = workorderList.value.findIndex(w => w.id === id);
    if (index !== -1) {
      workorderList.value.splice(index, 1);
      return true;
    }
    return false;
  };

  const getWorkorderById = (id) => {
    return workorderList.value.find(w => w.id === id);
  };

  const getWorkorderWithAircraft = (id) => {
    const wo = getWorkorderById(id);
    if (!wo) return null;

    const aircraft = aircraftStore.getAircraftById(wo.aircraft_id);
    return {
      ...wo,
      aircraft: aircraft || null,
      aircraft_tail_number: aircraft?.tail_number || 'Unknown',
      aircraft_model: aircraft?.model_name || 'Unknown',
      aircraft_status: aircraft?.status_aircraft || 'Unknown'
    };
  };

  const setCurrentWorkorder = (id) => {
    currentWorkorder.value = getWorkorderWithAircraft(id);
  };

  const getWorkordersByAircraftTailNumber = (tailNumber) => {
    const aircraft = aircraftStore.getAircraftByTailNumber(tailNumber);
    if (!aircraft) return [];
    return workordersWithAircraft.value.filter(wo => wo.aircraft_id === aircraft.id);
  };

  // Simulate API call for future backend integration
  const fetchWorkorderList = async () => {
    isLoading.value = true;
    error.value = null;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      isLoading.value = false;
      return workorderList.value;
    } catch (err) {
      error.value = err.message;
      isLoading.value = false;
      throw err;
    }
  };

  const saveWorkorder = async (workorderData) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newWorkorder = addWorkorder(workorderData);
      isLoading.value = false;
      return newWorkorder;
    } catch (err) {
      error.value = err.message;
      isLoading.value = false;
      throw err;
    }
  };

  return {
    // State
    workorderList,
    currentWorkorder,
    isLoading,
    error,
    
    // Computed
    workordersWithAircraft,
    workordersByAircraft,
    workordersGroupedByAircraft,
    workorderStatsByAircraft,
    totalWorkorders,
    workordersByStatus,
    workordersByType,
    
    // Actions
    addWorkorder,
    updateWorkorder,
    deleteWorkorder,
    getWorkorderById,
    getWorkorderWithAircraft,
    setCurrentWorkorder,
    getWorkordersByAircraftTailNumber,
    fetchWorkorderList,
    saveWorkorder
  };
});

import { useWorkorderStore } from '@/stores/workorder'
const workorderStore = useWorkorderStore()

// Get all workorders with aircraft info
const allWorkorders = workorderStore.workordersWithAircraft

// Get workorders for specific aircraft
const aircraftWorkorders = workorderStore.workordersByAircraft(1)

// Get statistics grouped by aircraft
const statsByAircraft = workorderStore.workorderStatsByAircraft
