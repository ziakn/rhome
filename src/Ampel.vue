<template>
  <div v-if="verdict == 'GREEN'" class="form-check form-check-custom form-check-solid form-check-success" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
  <div v-if="verdict == 'ORANGE'" class="form-check form-check-custom form-check-solid form-check-warning" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
  <div v-if="verdict == 'RED'" class="form-check form-check-custom form-check-solid form-check-danger" style="display:inline-flex">
      <input class="form-check-input" :class="{ 'h-40px': large == 1, 'w-40px': large == 1 }" type="radio" value="" id="flexRadioChecked" checked="checked" readonly />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "Ampel",
  props: {
    verdict: { type: String },
    large: { type: Boolean },
  },
  components: {},
});
</script>
