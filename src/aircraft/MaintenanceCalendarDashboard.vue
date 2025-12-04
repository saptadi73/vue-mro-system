<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Maintenance Schedule Calendar
        </h1>
        <p class="text-gray-600 mt-1">View all maintenance schedules across your fleet</p>
      </div>

      <!-- Controls -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-4 mb-6">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <!-- Navigation -->
          <div class="flex items-center gap-4">
            <button
              @click="previousMonth"
              class="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Previous Month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div class="min-w-48 text-center">
              <h2 class="text-xl font-bold text-gray-900">{{ monthYearDisplay }}</h2>
              <p class="text-sm text-gray-600">{{ weekDisplay }}</p>
            </div>
            
            <button
              @click="nextMonth"
              class="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Next Month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              @click="goToToday"
              class="px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200"
            >
              Today
            </button>
          </div>

          <!-- Filters -->
          <div class="flex gap-3 w-full md:w-auto">
            <select
              v-model="filterCheckType"
              class="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="">All Check Types</option>
              <option value="a_check">A Check</option>
              <option value="b_check">B Check</option>
              <option value="c_check">C Check</option>
              <option value="d_check">D Check</option>
            </select>

            <select
              v-model="filterStatus"
              class="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="">All Status</option>
              <option value="planned">Planned</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Calendar Grid -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <!-- Day Headers -->
        <div class="grid grid-cols-7 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div v-for="day in dayLabels" :key="day" class="p-4 text-center font-semibold text-sm">
            {{ day }}
          </div>
        </div>

        <!-- Calendar Days -->
        <div class="grid grid-cols-7 gap-1 p-2 bg-gray-50">
          <!-- Empty cells for days before month starts -->
          <div
            v-for="_ in firstDayOfMonth"
            :key="`empty-start-${_}`"
            class="min-h-32 bg-white rounded-lg border border-gray-200 opacity-50"
          ></div>

          <!-- Days of current month -->
          <div
            v-for="day in daysInMonth"
            :key="`day-${day}`"
            class="min-h-32 bg-white rounded-lg border border-gray-200 p-2 hover:shadow-md transition-shadow cursor-pointer"
            :class="isToday(day) ? 'border-purple-500 bg-purple-50' : ''"
            @click="showDayDetail(day)"
          >
            <!-- Day Number -->
            <div class="flex justify-between items-start mb-1">
              <span class="text-sm font-bold text-gray-900" :class="isToday(day) ? 'text-purple-600' : ''">
                {{ day }}
              </span>
              <span v-if="isToday(day)" class="text-xs px-2 py-1 bg-purple-600 text-white rounded-full">
                Today
              </span>
            </div>

            <!-- Events for this day -->
            <div class="space-y-1">
              <div
                v-for="event in getEventsForDay(day)"
                :key="`${event.id}-${event.schedule_id}`"
                :class="getEventClass(event.status, event.check_type)"
                class="text-xs p-1 rounded truncate"
              >
                {{ event.short_name }}
              </div>
            </div>

            <!-- Event count badge -->
            <div v-if="getEventsForDay(day).length > 0" class="mt-1 text-xs text-gray-600">
              {{ getEventsForDay(day).length }} schedule{{ getEventsForDay(day).length !== 1 ? 's' : '' }}
            </div>
          </div>

          <!-- Empty cells for days after month ends -->
          <div
            v-for="_ in emptyDaysEnd"
            :key="`empty-end-${_}`"
            class="min-h-32 bg-white rounded-lg border border-gray-200 opacity-50"
          ></div>
        </div>
      </div>

      <!-- Legend -->
      <div class="mt-6 bg-white rounded-xl shadow-lg border border-gray-100 p-4">
        <h3 class="font-semibold text-gray-900 mb-3">Legend</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <!-- Check Types -->
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded bg-purple-100 border border-purple-800"></div>
            <span class="text-sm text-gray-700">A Check</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded bg-indigo-100 border border-indigo-800"></div>
            <span class="text-sm text-gray-700">B Check</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded bg-cyan-100 border border-cyan-800"></div>
            <span class="text-sm text-gray-700">C Check</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded bg-rose-100 border border-rose-800"></div>
            <span class="text-sm text-gray-700">D Check</span>
          </div>

          <!-- Status -->
          <div class="flex items-center gap-2 mt-2">
            <div class="w-4 h-4 rounded bg-blue-100 border border-blue-800"></div>
            <span class="text-sm text-gray-700">Planned</span>
          </div>
          <div class="flex items-center gap-2 mt-2">
            <div class="w-4 h-4 rounded bg-yellow-100 border border-yellow-800"></div>
            <span class="text-sm text-gray-700">In Progress</span>
          </div>
          <div class="flex items-center gap-2 mt-2">
            <div class="w-4 h-4 rounded bg-green-100 border border-green-800"></div>
            <span class="text-sm text-gray-700">Completed</span>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl shadow-lg border border-blue-100 p-4">
          <div class="text-blue-600 text-2xl font-bold">{{ totalSchedules }}</div>
          <div class="text-gray-600 text-sm mt-1">Total Schedules</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-yellow-100 p-4">
          <div class="text-yellow-600 text-2xl font-bold">{{ inProgressSchedules }}</div>
          <div class="text-gray-600 text-sm mt-1">In Progress</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-green-100 p-4">
          <div class="text-green-600 text-2xl font-bold">{{ completedSchedules }}</div>
          <div class="text-gray-600 text-sm mt-1">Completed</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-purple-100 p-4">
          <div class="text-purple-600 text-2xl font-bold">{{ upcomingSchedules }}</div>
          <div class="text-gray-600 text-sm mt-1">Upcoming (This Month)</div>
        </div>
      </div>
    </div>

    <!-- Day Detail Modal -->
    <div v-if="selectedDay" @click="selectedDay = null" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div @click.stop class="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-96 overflow-y-auto">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-lg font-bold text-gray-900">Maintenance Schedule Details</h3>
            <p class="text-sm text-gray-600 mt-1">{{ formatDateDisplay(selectedDay.date) }}</p>
          </div>
          <button
            @click="selectedDay = null"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Aircraft List for Selected Day -->
        <div v-if="selectedDay.schedules.length > 0" class="space-y-3">
          <div
            v-for="schedule in selectedDay.schedules"
            :key="schedule.id"
            class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
          >
            <div class="flex justify-between items-start mb-2">
              <div>
                <h4 class="font-semibold text-gray-900">{{ getAircraftName(schedule.aircraft_id) }}</h4>
                <p class="text-xs text-gray-600 mt-1">{{ schedule.name }}</p>
              </div>
              <span :class="getStatusBadgeClass(schedule.status)" class="px-2 py-1 rounded text-xs font-medium">
                {{ formatStatus(schedule.status) }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-3 text-sm mb-3">
              <div>
                <span class="text-gray-600">Check Type</span>
                <p class="font-medium text-gray-900">{{ formatCheckType(schedule.check_type) }}</p>
              </div>
              <div>
                <span class="text-gray-600">Items</span>
                <p class="font-medium text-gray-900">{{ schedule.program_item_ids?.length || 0 }} items</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3 text-xs mb-3">
              <div class="bg-gray-50 p-2 rounded">
                <span class="text-gray-600">Start</span>
                <p class="font-medium text-gray-900">{{ formatTime(schedule.start_date) }}</p>
              </div>
              <div class="bg-gray-50 p-2 rounded">
                <span class="text-gray-600">End</span>
                <p class="font-medium text-gray-900">{{ formatTime(schedule.end_date) }}</p>
              </div>
            </div>

            <button
              @click="navigateToSchedule(schedule.aircraft_id)"
              class="w-full px-3 py-2 text-sm bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              View Aircraft Schedule
            </button>
          </div>
        </div>

        <!-- No schedules message -->
        <div v-else class="text-center py-8">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p class="text-gray-500">No maintenance schedules on this date</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';
import maintenanceScheduleData from '../assets/data/maintenance_schedule_dummy_50.json';

const router = useRouter();
const aircraftStore = useAircraftStore();

const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// State
const currentDate = ref(new Date());
const selectedEvent = ref(null);
const selectedDay = ref(null);
const filterCheckType = ref('');
const filterStatus = ref('');

// Computed properties
const currentMonth = computed(() => currentDate.value.getMonth());
const currentYear = computed(() => currentDate.value.getFullYear());

const monthYearDisplay = computed(() => {
  return `${monthNames[currentMonth.value]} ${currentYear.value}`;
});

const weekDisplay = computed(() => {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1);
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0);
  return `${firstDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${lastDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
});

const firstDayOfMonth = computed(() => new Date(currentYear.value, currentMonth.value, 1).getDay());
const daysInMonth = computed(() => new Date(currentYear.value, currentMonth.value + 1, 0).getDate());

const emptyDaysEnd = computed(() => {
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0).getDay();
  return lastDay === 6 ? 0 : 6 - lastDay;
});

// Get all events (schedules)
const allEvents = computed(() => {
  let events = maintenanceScheduleData.map(schedule => ({
    ...schedule,
    id: schedule.id,
    schedule_id: schedule.id,
    short_name: schedule.name.replace('Maintenance Schedule ', 'MS-')
  }));

  // Apply filters
  if (filterCheckType.value) {
    events = events.filter(e => e.check_type === filterCheckType.value);
  }
  if (filterStatus.value) {
    events = events.filter(e => e.status === filterStatus.value);
  }

  return events;
});

// Statistics
const totalSchedules = computed(() => allEvents.value.length);
const inProgressSchedules = computed(() => allEvents.value.filter(e => e.status === 'in_progress').length);
const completedSchedules = computed(() => allEvents.value.filter(e => e.status === 'completed').length);
const upcomingSchedules = computed(() => {
  const monthStart = new Date(currentYear.value, currentMonth.value, 1);
  const monthEnd = new Date(currentYear.value, currentMonth.value + 1, 0);
  return allEvents.value.filter(e => {
    const startDate = new Date(e.start_date);
    return startDate >= monthStart && startDate <= monthEnd && e.status === 'planned';
  }).length;
});

// Helper functions
const isToday = (day) => {
  const today = new Date();
  return day === today.getDate() && 
         currentMonth.value === today.getMonth() && 
         currentYear.value === today.getFullYear();
};

const getEventsForDay = (day) => {
  return allEvents.value.filter(event => {
    const eventDate = new Date(event.start_date);
    return eventDate.getDate() === day &&
           eventDate.getMonth() === currentMonth.value &&
           eventDate.getFullYear() === currentYear.value;
  });
};

const getEventClass = (status, checkType) => {
  const statusClasses = {
    'planned': 'bg-blue-100 text-blue-800 border-l-2 border-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800 border-l-2 border-yellow-800',
    'completed': 'bg-green-100 text-green-800 border-l-2 border-green-800'
  };

  const checkTypeClasses = {
    'a_check': 'bg-purple-100 text-purple-800',
    'b_check': 'bg-indigo-100 text-indigo-800',
    'c_check': 'bg-cyan-100 text-cyan-800',
    'd_check': 'bg-rose-100 text-rose-800'
  };

  return statusClasses[status] || checkTypeClasses[checkType] || 'bg-gray-100 text-gray-800';
};

const getStatusBadgeClass = (status) => {
  const classes = {
    'planned': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const formatCheckType = (checkType) => {
  const map = {
    'a_check': 'A Check',
    'b_check': 'B Check',
    'c_check': 'C Check',
    'd_check': 'D Check'
  };
  return map[checkType] || checkType;
};

const formatStatus = (status) => {
  const map = {
    'planned': 'Planned',
    'in_progress': 'In Progress',
    'completed': 'Completed'
  };
  return map[status] || status;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatDateDisplay = (date) => {
  if (!date) return '';
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const getAircraftName = (aircraftId) => {
  const aircraft = aircraftStore.getAircraftById(aircraftId);
  return aircraft ? `${aircraft.tail_number} - ${aircraft.model_name}` : `Aircraft #${aircraftId}`;
};

// Navigation
const previousMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1);
};

const nextMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1);
};

const goToToday = () => {
  currentDate.value = new Date();
};

// Modal handlers
const showEventDetail = (event) => {
  selectedEvent.value = event;
};

const showDayDetail = (day) => {
  const schedules = getEventsForDay(day);
  const date = new Date(currentYear.value, currentMonth.value, day);
  selectedDay.value = {
    day,
    date,
    schedules
  };
};

const navigateToSchedule = (aircraftId) => {
  selectedEvent.value = null;
  selectedDay.value = null;
  router.push(`/aircraft/${aircraftId}/maintenance-schedule`);
};
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
