<template>
  <div class="space-y-2">
    <label class="block text-sm font-medium text-gray-700">{{ label }}</label>
    
    <div class="relative">
      <!-- Input dengan dropdown -->
      <div class="flex gap-2">
        <div class="flex-1 relative">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="placeholder"
            @focus="isOpen = true"
            @input="filterAircraft"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          
          <!-- Dropdown list -->
          <div
            v-if="isOpen && filteredAircraftList.length > 0"
            class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto"
          >
            <div
              v-for="aircraft in filteredAircraftList"
              :key="aircraft.id"
              @click="selectAircraft(aircraft)"
              class="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <p class="font-semibold text-gray-900">{{ aircraft.tail_number }}</p>
                  <p class="text-sm text-gray-600">{{ aircraft.model_name }}</p>
                  <p class="text-xs text-gray-500">{{ aircraft.operator_id }} | {{ aircraft.location_aircraft }}</p>
                </div>
                <div class="text-right ml-2">
                  <p class="text-xs font-semibold" :class="getStatusColor(aircraft.status_aircraft)">
                    {{ aircraft.status_aircraft.toUpperCase() }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- No results message -->
          <div
            v-if="isOpen && searchQuery && filteredAircraftList.length === 0"
            class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 p-4 text-center text-gray-500"
          >
            Tidak ada aircraft yang sesuai
          </div>
        </div>

        <!-- Clear button -->
        <button
          v-if="selectedAircraft"
          @click="clearSelection"
          type="button"
          class="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-medium"
        >
          Hapus
        </button>
      </div>

      <!-- Selected aircraft info -->
      <div v-if="selectedAircraft" class="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div>
            <p class="text-gray-600 text-xs font-semibold">TAIL NUMBER</p>
            <p class="font-bold text-gray-900">{{ selectedAircraft.tail_number }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">MODEL</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.model_name }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">OPERATOR</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.operator_id }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">STATUS</p>
            <p class="font-semibold" :class="getStatusColor(selectedAircraft.status_aircraft)">
              {{ selectedAircraft.status_aircraft }}
            </p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">LOKASI</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.location_aircraft }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">FLIGHT HOURS</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.flight_hours.toLocaleString() }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">CYCLES</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.cycles.toLocaleString() }}</p>
          </div>
          <div>
            <p class="text-gray-600 text-xs font-semibold">DSG %</p>
            <p class="font-semibold text-gray-900">{{ selectedAircraft.dsg_percentage.toFixed(2) }}%</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useAircraftStore } from '../stores/aircraft'

const props = defineProps({
  modelValue: {
    type: Number,
    default: null
  },
  label: {
    type: String,
    default: 'Aircraft'
  },
  placeholder: {
    type: String,
    default: 'Cari aircraft (tail number, model, operator...)'
  },
  onlyActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'aircraft-selected'])

const aircraftStore = useAircraftStore()
const searchQuery = ref('')
const isOpen = ref(false)
const selectedAircraft = ref(null)

// Watch modelValue to sync selected aircraft
watch(() => props.modelValue, (newValue) => {
  if (newValue && aircraftStore.aircraftList.length > 0) {
    const aircraft = aircraftStore.getAircraftById(newValue)
    if (aircraft) {
      selectedAircraft.value = aircraft
      searchQuery.value = aircraft.tail_number
    }
  }
}, { immediate: true })

const aircraftList = computed(() => {
  if (props.onlyActive) {
    return aircraftStore.activeAircraft
  }
  return aircraftStore.aircraftList
})

const filteredAircraftList = computed(() => {
  if (!searchQuery.value.trim()) {
    return aircraftList.value
  }

  const query = searchQuery.value.toLowerCase()
  return aircraftList.value.filter(aircraft => {
    return (
      aircraft.tail_number?.toLowerCase().includes(query) ||
      aircraft.model_name?.toLowerCase().includes(query) ||
      aircraft.operator_id?.toLowerCase().includes(query) ||
      aircraft.location_aircraft?.toLowerCase().includes(query) ||
      aircraft.msn?.toLowerCase().includes(query)
    )
  })
})

const selectAircraft = (aircraft) => {
  selectedAircraft.value = aircraft
  searchQuery.value = aircraft.tail_number
  isOpen.value = false
  
  emit('update:modelValue', aircraft.id)
  emit('aircraft-selected', aircraft)
}

const clearSelection = () => {
  selectedAircraft.value = null
  searchQuery.value = ''
  emit('update:modelValue', null)
  emit('aircraft-selected', null)
}

const filterAircraft = () => {
  // If input changes, clear selection until user confirms
  if (selectedAircraft.value && selectedAircraft.value.tail_number !== searchQuery.value) {
    selectedAircraft.value = null
    emit('update:modelValue', null)
  }
}

const getStatusColor = (status) => {
  const colors = {
    active: 'text-green-600 font-semibold',
    inactive: 'text-gray-600 font-semibold',
    maintenance: 'text-orange-600 font-semibold',
    retired: 'text-red-600 font-semibold'
  }
  return colors[status] || 'text-gray-600'
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  const element = event.target
  if (!element.closest('.relative')) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Smooth animations */
div[class*="mt-1"] {
  animation: slideDown 0.2s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
